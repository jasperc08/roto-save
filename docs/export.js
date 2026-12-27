// Data packs are built offline. No save data leaves this page.
const RotoPacks = Object.create(null)
const pendingPacks = new Map()
function loadPack(name) {
 if (RotoPacks[name]) return Promise.resolve(RotoPacks[name])
 if (!pendingPacks.has(name)) {
  const file = name.replaceAll(' ','')
  if (!/^[A-Za-z0-9]+$/.test(file)) throw Error('Invalid game.')
  const promise = new Promise((resolve,reject)=>{
   const script=document.createElement('script')
   script.src='templates/'+file+'.js?v=home21'
   script.onload=()=>RotoPacks[name]?resolve(RotoPacks[name]):reject(Error('Invalid template pack.'))
   script.onerror=()=>reject(Error('Could not load the game templates. Please retry.'))
   document.head.append(script)
  }).finally(()=>pendingPacks.delete(name))
  pendingPacks.set(name,promise)
 }
 return pendingPacks.get(name)
}
function crc16(bytes,start,end){
 let c=0xffff
 for(let i=start;i<end;i++){
  c^=bytes[i]<<8
  for(let bit=0;bit<8;bit++)c=((c<<1)^((c&0x8000)?0x1021:0))&0xffff
 }
 return c
}
const decode64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0))
function shuffle(items){
 for(let i=items.length-1;i>0;i--){
  const j=random(i+1)
  ;[items[i],items[j]]=[items[j],items[i]]
 }
 return items
}
function ranchBatch(pack,groups,fly,golgo=false,shinySpecials=false){
 const pool=pack.rows
 const specials=[]
 const variant=m=>shinySpecials?{...m,raw:m.shiny}:m
 if(fly)specials.push(variant(pack.balloon))
 if(golgo)specials.push(variant(pack.golgo))
 const count=500-specials.length
 const reserved=new Set()
 const has=id=>groups.includes(id)
 const choices=shuffle(pool.slice(28,-2))
 function reserve(match,total){
  let left=total-[...reserved].filter(match).length
  for(const m of choices)if(left>0&&match(m)&&!reserved.has(m)){reserved.add(m);left--}
  if(left>0)throw Error('The selected group could not be built.')
 }
 const need=(id,count)=>reserve(m=>m.id===id,count)
 if(has(2))need(263,25)
 if(has(3))for(const id of [25,52,1,446,216,255])need(id,1)
 if(has(4))need(92,11)
 if(has(6))need(173,20)
 if(has(7))need(25,20)
 if(has(8))need(shuffle([263,173,25,92,77,234,163,52,216,255,311,312,174])[0],20)
 if(has(9)){
  const type=shuffle([...new Set(choices.flatMap(m=>m.types))]).find(t=>choices.filter(m=>m.types.includes(t)).length>=20)
  reserve(m=>m.types.includes(type),20)
 }
 if(has(10)&&!has(2))need(399,20)
 if(has(11)){need(313,10);need(314,10)}
 if(has(12)){need(311,8);need(312,8)}
 if(has(13))need(174,5)
 if(has(14)){need(77,20);need(234,20)}
 if(has(15)){need(163,16);need(337,1);need(338,1)}
 if(has(16))for(const m of pool.slice(0,28))reserved.add(m)
 const species=new Set([...reserved].map(m=>m.id))
 for(const m of choices)if(reserved.size<count&&!species.has(m.id)){reserved.add(m);species.add(m.id)}
 for(const m of choices)if(reserved.size<count)reserved.add(m)
 if(reserved.size!==count)throw Error('Incomplete Ranch batch.')
 // Pick ten distinct residents uniformly, then roll each other eligible slot once.
 // Shuffle again so the guaranteed shinies are scattered across the PC.
 const residents=shuffle([...reserved]).map((m,i)=>
  i<10||random(8192)===0 ? {...m,raw:m.shiny} : m)
 return [...specials,...shuffle(residents),...pool.slice(-2)]
}
async function buildSave({game,preset,name,gender,tid,sid,femaleLead=false,groups=[],fly=false,golgo=false,shinySpecials=false}){
 const pack=await loadPack(game)
 const t=pack[preset+(femaleLead?'|female':'')]
 if(!t)throw Error('No clean template is available for that selection.')
 if(![tid,sid].every(n=>Number.isInteger(n)&&n>=0&&n<=65535)||![0,1].includes(gender))throw Error('Invalid trainer details.')
 if(!name.trim()||name.length>7||[...name].some(c=>!Object.hasOwn(t.font,c)))throw Error('Use 1–7 English letters, digits, spaces or simple punctuation.')
 const stream=new Blob([decode64(t.body)]).stream().pipeThrough(new DecompressionStream('gzip'))
 const bytes=new Uint8Array(await new Response(stream).arrayBuffer())
 const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('').toUpperCase()
 if(hash!==t.hash||bytes.length!==t.size)throw Error('Template verification failed.')
 const view=new DataView(bytes.buffer)
 const put=(at,value)=>view.setUint16(at,value,true)
 for(let i=0;i<8;i++)put(t.ot+2*i,i<name.length?t.font[name[i]]:i===name.length?65535:0)
 put(t.tid,tid);put(t.tid+2,sid);bytes[t.gender]=gender
 if(preset==='My Pokémon Ranch'){
  const batch=ranchBatch(await loadPack('Ranch'),groups,fly,golgo,shinySpecials)
  batch.forEach((m,i)=>bytes.set(decode64(m.raw),0xc104+(30+i)*136))
  put(0x1e2de,crc16(bytes,0xc100,0x1e2e0-20))
 }
 if(t.gen===4)put(({0xc100:0x25d4,0xcf2c:0x2858,0xf628:0x2348})[t.header]+18,198+gender)
 if(t.gen===4)put(t.header-2,crc16(bytes,0,t.header-(t.header===0xf628?16:20)))
 else{
  const start=0x19400,table=t.size-256,len=t.size===0x26000?148:140
  const check=crc16(bytes,start,start+t.header)
  put(start+t.header+2,check);put(table+54,check)
  put(table+len+14,crc16(bytes,table,table+len))
 }
 const output=new Uint8Array(524288)
 output.set(bytes);output.set(bytes,bytes.length)
 return {output,badges:t.badges,level:t.level,party:t.party,box:t.box,id:t.id}
}

// English Ranger Net donors. Only the two save slots and their directory
// are initialized. No story, player profile, or downloadable missions.
async function rangerDonor(game){
 if(game==='Ranger'){
  const bytes=new Uint8Array(0x40000)
  bytes.set(decode64((await loadPack('Ranger')).settings))
  const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('')
  if(hash!=='e03b8f455eff31b0d48fba466c2464a72c45b30c048f77f2f3dc587cd15d0805')throw Error('Ranger template verification failed.')
  return bytes
 }
 const almia=game==='Shadows of Almia'
 if(!almia&&game!=='Guardian Signs')throw Error('Unsupported Ranger game.')
 const bytes=new Uint8Array(0x40000)
 const view=new DataView(bytes.buffer)
 const u16=(i,n)=>view.setUint16(i,n,true)
 const u32=(i,n)=>view.setUint32(i,n,true)
 const start=almia?28:256,second=almia?0x949e:0x8e00
 const slot=bytes.subarray(start,second)
 bytes.set(new TextEncoder().encode(almia?'DSPRS':'DSRASA'))
 u32(8,start)
 u32(12,second)
 if(almia){
  u32(start+0x9464,0x1f2e3d4c)
  for(let i=0;i<3;i++){
   const entry=start+0x9468+8*i
   u16(entry,0xc68f)
   u16(entry+2,1<<i)
   u16(entry+6,0xe97c)
  }
 }else{
  u32(start+0x8bd0,0x01478c2d)
  u32(start+0x8bd4,0xa14b5f00)
  slot[0x8c28]=12
 }
 if(!almia)slot.fill(255,0x8c2c)
 bytes.set(slot,second)
 const sum=data=>data.reduce((a,b)=>a+b,0)
 const checksum=sum(slot.subarray(0,almia?slot.length:0x8c2c))
 u16(16,checksum)
 u16(18,checksum)
 u32(20,1)
 u32(24,sum(bytes.subarray(0,24)))
 return bytes
}
