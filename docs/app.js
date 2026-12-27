const $=s=>document.querySelector(s), main=$('main'), titles=Object.keys(games)
const groups=[['Generation IV',titles.slice(0,5)],['Generation V',titles.slice(5,9)],['Ranger',titles.slice(9)]]
const names=['Regigigas','Shiny Charm Postgame','My Pokémon Ranch','Cute Charm Postgame','Pokémon HOME Challenges','Darkrai','Sinjoh Ruins','Poké Radar Postgame','Ranger Net Rewards','Shaymin']
const home=[
 ['01–02','Venusaur, Charizard','Register each separately from FireRed or LeafGreen.'],
 ['03–05','Groudon, Kyogre, Rayquaza','Register each separately from Ruby, Sapphire or Emerald.'],
 ['06–08','Turtwig, Chimchar, Piplup','Register the starter trio from Diamond, Pearl or Platinum.'],
 ['09–11','Dialga, Palkia, Giratina','Register each from Diamond, Pearl or Platinum. All three together also complete the trio challenge.'],
 ['12–13','Ho-Oh, Lugia','Register each separately from HeartGold or SoulSilver.'],
 ['14–15','Reshiram, Zekrom','Register each separately from Black or White.'],
 ['16 + 18','Reshiram and Kyurem','Register this pair from Black 2 or White 2. Keep Kyurem unfused.'],
 ['17 + 18','Zekrom and Kyurem','Register this pair from Black 2 or White 2. The same Kyurem counts for both pairs.'],
 ['19','Shiny Genesect','Register a shiny Genesect. This bonus uses the Japanese movie event. The challenge does not require a specific origin.'],
 ['20','Eevee','Hidden challenge · Send this Unova Eevee through Poké Transporter and register it in HOME.'],
 ['21','Litwick','Hidden challenge · Send this Unova Litwick through Poké Transporter and register it in HOME.']]
const extras={
0:['Snowpoint Temple','Start one tile south of the statue. The three Regis are already in your party.',['Check your party','Keep Regirock, Regice and Registeel with you. Removing any one of them prevents the statue from awakening.'],['Wake the statue','Face north and press A. Read the inscription and wait for the battle to start.'],['Check for sparkles','Watch the entrance animation. If it isn’t shiny, press L + R + Start + Select together, then choose Continue.'],['Catch and save','Use sleep and a ball first. Avoid damage from weather or contact abilities. Save as soon as the catch succeeds.']],
1:['Aspertia City','Start at home after the League. Claim the Permit and both Charms in person.',['Walk out of your bedroom','Move left toward Mom to trigger Cedric’s visit. After the upgrade, check for 636 caught in the National Dex.'],['Visit the Juniper lab','In Nuvema Town, speak to Professor Juniper and Cedric. Have both Pokédexes evaluated. Talk to them again for any remaining rewards.'],['Check Key Items','Check Key Items for the Oval Charm and Shiny Charm. The White 2 test save still needs a fix before we can confirm the Permit.'],['Fly to the Nature Preserve','Show the Permit at Mistralton Airport. The guaranteed shiny Haxorus is waiting there.']],
2:['Wii · Hayley’s trades','Each save has 500 residents, a Leafeon and a trade Egg. Use both games to fill a new Ranch.',['Keep both saves','Allow for next-day expansions. Set aside Box 1. Deposit from Boxes 2–17 and the first 20 slots in Box 18. Keep the updated saves after each session for withdrawals.'],['250 residents · Phione','Quit after the expansion announcement. Return the next day. At level 15, wait for the Leafeon request and offer slot 21 in Box 18.'],['500 residents · More space','At level 20, capacity reaches 1,000. Hayley’s residents count toward growth. Watch the total and leave room for the trades.'],['999 residents · Mew','After level 25 opens, look for the Egg request. Offer slot 22 in Box 18. Withdraw both rewards before retiring a save.']],
3:['Gen IV · Cute Charm glitch','Hunt wild Pokémon with Clefairy.',['Lead','Keep the supplied Clefairy first in your party.'],['Shiny odds','With a male Clefairy, wild Pokémon that can be male or female have about a 21.34% chance of being shiny. With a female Clefairy, those odds apply only to species with the gender ratio you selected.']],
4:['Box 2 · 21 Pokémon','Includes two hidden Poké Transporter challenges. Keep both copies of each Unova dragon. Their origin games matter.',...home.map(([slot,name,goal])=>[name,goal])],
5:['Newmoon Island','The historical Member Card route leads to Darkrai. This is a reconstructed event checkpoint.',['Prerequisites','Save in front of Darkrai. Bring sleep recovery and a plan for Bad Dreams.'],['Start the encounter','Interact with Darkrai. Check the entrance animation and reset on a non-shiny encounter.']],
6:['Sinjoh Ruins','Choose Dialga, Palkia or Giratina through the historical Arceus event.',['Enter the ruins','Walk north through the doorway and talk to Cynthia. Keep Arceus alone in the party.'],['Choose a symbol','After Cynthia finishes, step on the left circle for Dialga, the right for Palkia or the upper one for Giratina. Confirm your choice. Keep the original download if you want another attempt.']],
7:['Sinnoh · Chain hunting','Build a chain yourself with the Radar, Repels and the Pokétch counter.',['Start the chain','Use Repel in a large patch of grass, activate the Radar and enter a shaking tile.'],['Keep the same species','Catch or defeat the target. Favor a distant tile with matching movement away from edges. At 40, recharge and reroll for sparkling grass.']],
8:['Ranger Net','Transfer rewards locally from the donor to a compatible Generation IV game.',['Prepare a second system','Keep an untouched copy of the donor before using Ranger Net.'],['Choose the reward','Use Check the Egg in Ranger or Send a Pokémon in the sequels. Start the link on the recipient game.']],
9:['Flower Paradise','Reach Shaymin through the historical Oak’s Letter event.',['Check the location','Keep a backup before interacting with Shaymin at the end of Seabreak Path.']]}
const ranchEvents=[
 ['Attention','Any resident'],['Zigzag Parade','25 Zigzagoon'],['Dash','Pikachu, Meowth, Bulbasaur, Munchlax, Teddiursa and Torchic'],
 ['Sky Parade','11 flying or levitating residents'],['Totem Pole','Any five residents'],['Hop-Hop Dance','20 Cleffa'],
 ['Pikachu Party','20 Pikachu'],['Circle Dance','20 of one random species'],['Ring Dance','20 random residents sharing a random type'],
 ['Zigzag Dance','20 Zigzagoon or Bidoof'],['Slow Waltz','10 Volbeat and 10 Illumise'],['Do the Wave','8 Plusle and 8 Minun'],
 ['Chorus','5 from the Jigglypuff family'],['Carousel','40 Ponyta and Stantler combined'],['Clock','18 residents including a Hoothoot'],['Keyboard','All 28 Unown forms']]
function ranchOptions(){
 return `<details class="events"><summary>Ranch events <span id="total"></span></summary>
 <p>Reserve space within the 500 residents for groups you want. Other events can happen naturally. Attention and Totem Pole need no special group.</p>
 <div class="between"><button id="all">Select all</button><button id="none">Clear</button></div>
 ${ranchEvents.map(([name,desc],i)=>[0,4].includes(i)?'':`<label class="check"><input class="event" type="checkbox" value="${i+1}"><span>${name}<small>${desc}</small></span></label>`).join('')}
 </details>
 <div class="ranch-specials">
  <label class="check"><input type="checkbox" id="fly" aria-describedby="balloon-note">Flying Pikachu</label>
  <label class="check"><input type="checkbox" id="golgo">Golgo’s Octillery</label>
 </div>
 <label class="check ranch-shiny"><input type="checkbox" id="shinySpecials" disabled aria-describedby="balloon-note">Make selected specials shiny</label>
 <p class="sub" id="balloon-note">Balloon Pikachu and shiny Octillery are modified for Ranch. Keep them out of transfers and trades.</p>
 <p class="sub">At least 10 of 500 residents are shiny. Each remaining regular resident has a 1 in 8,192 chance.</p>`
}
function bindEvents(){
 const fly=$('#fly'), golgo=$('#golgo'), shiny=$('#shinySpecials')
 fly.onchange=golgo.onchange=()=>{
  shiny.disabled=!fly.checked&&!golgo.checked
  if(shiny.disabled)shiny.checked=false
 }
 const choices=[...document.querySelectorAll('.event')]
 const refresh=()=>$('#total').textContent=choices.filter(x=>x.checked).length+' selected'
 choices.forEach(x=>x.onchange=refresh)
 for(const k of ['all','none'])$('#'+k).onclick=()=>{choices.forEach(x=>x.checked=k==='all');refresh()}
 refresh()
}
function about(){
 main.innerHTML=`<article class="about"><h1>About Roto-Save</h1>
 <p>With Pokémon Bank shutting down on February 25, 2027, time is running out to hunt shinies in older games and bring them into Pokémon HOME. I figured some people might want to hunt them but wouldn’t have time to play through the same games again and again. That’s where this tool comes in.</p>
 <p>Roto-Save helps you start a shiny hunt without replaying an entire Pokémon game to reach one encounter.</p>
 <h2>How it works</h2><p>Choose a DS game, pick a checkpoint and set your trainer details. You start just before the encounter and make the catch yourself. The guide explains what’s unlocked and when to reset.</p>
 <p>The game rolls each encounter. Cute Charm uses a separate setup with compatible trainer IDs and one matching lead.</p>
 <h2>What’s in the save</h2><p>Gallade, Breloom, Bibarel and Dragonite normally start in your party. Smeargle waits in Box 1. For Regigigas, Dragonite moves to Box 1 to fit all three Regis. Sinjoh starts with Arceus alone. Each helper appears once, at the highest level guaranteed to obey. At Burned Tower, Farfetch’d replaces Dragonite.</p>
 <h2>Experimental downloads</h2><p>Main-series DS files are assembled in your browser using synthetic checkpoints. Test a copy in an emulator first. Story progression, resets, rewards and transfers are still being checked. No existing save is read or uploaded.</p>
 <p>Roto-Save is an unofficial fan project. Pokémon and the game images belong to their respective owners.</p></article>`
}
const shared={
 'Landorus':['Abundant Shrine',['Bring Tornadus and Thundurus to the shrine.','Save before interacting with Landorus.'],['Walk one tile north and press A.','Reset to the save before the encounter to try again.']],
 'Tornadus':['Route 7',['Reach the Route 7 house in Pokémon Black before Tornadus starts roaming.'],['Step right to start the storm scene. Finish the conversation indoors, then leave the house to see Tornadus.','Keep the save from before the scene to retry the release.']],
 'Thundurus':['Route 7',['Reach the Route 7 house in Pokémon White before Thundurus starts roaming.'],['Step right to start the storm scene. Finish the conversation indoors, then leave the house to see Thundurus.','Keep the save from before the scene to retry the release.']],
 'Legendary Birds':['Eterna City',['Meet Professor Oak at Pal Park first.','Start in Oak’s house before receiving the Up-Grade.'],['Talk to Oak and finish the conversation. He gives you the Up-Grade, then releases Articuno, Zapdos and Moltres.','Track the birds with the Marking Map. To reroll them, reset to before talking to Oak.']],
 'Latios':['Dreamyard',['Finish the chase up to the last ledge.'],['Walk one tile right to the end of the ledge. Latios appears during the encounter sequence.']],
 'Latias':['Dreamyard',['Finish the chase up to the last ledge.'],['Walk one tile right to the end of the ledge. Latias appears during the encounter sequence.']],
 'Raikou & Entei':['Burned Tower B1F',['Both beasts are still in the basement.','Keep the save from before their release.'],['Approach the trio to trigger their departure. Raikou and Entei now roam Johto.','Use the Pokégear map to track each one. Check for sparkles when you find it.','To reroll, reset to the basement save. Meeting the same roamer again preserves its shininess.']],
 'Latias & Latios — Roaming':['Vermilion City',['HeartGold has Latias. SoulSilver has Latios.','You have Copycat’s Lost Item and are still inside the Pokémon Fan Club.'],['Leave the Fan Club to meet Steven. Your version’s Pokémon begins roaming Kanto.','Track it on the Pokégear map and enter grass on its route.','For another roll, reset to the save inside the Fan Club. Repeated encounters with the same roamer keep the same result.']],
 'Latias & Latios — Enigma Stone':['Pewter City',['HeartGold has Latios. SoulSilver has Latias.','The historical Enigma Stone event is active.'],['Have the stone examined in the Pewter Museum of Science and collect the Soul Dew.','Outside the museum, save before interacting with the stationary Pokémon.','Start the battle. Reset to that save for another attempt.']]
}
const entries=[]

for(const [g,list] of Object.entries(games)) for(const [preset,type] of Object.entries(list)){
 const p=preset.replace(/^Lati[ao]s — /,'Latias & Latios — ')
 const family=p==='Cute Charm Postgame'?'Sinnoh':p==='Regigigas'&&g==='Platinum'?'Platinum':groups[2][1].includes(g)?g:titles.indexOf(g)<3?'Sinnoh':titles.indexOf(g)<5?'Johto':titles.indexOf(g)<7?'BW':'B2W2'
 let e=entries.find(x=>x.p===p&&x.family===family)
 if(!e){let i=names.indexOf(p);const info=i===0&&family!=='Sinnoh'&&family!=='Platinum'?null:extras[i]
 e={p,type,family,i,presets:{},versions:[],loc:info?.[0]||({BW:'Unova',B2W2:'Unova'}[family]||family),desc:info?.[1]||'',steps:info?.slice(2)||[]};if(shared[p]){
 const [loc,req,steps]=shared[p]
 Object.assign(e,{loc,req,steps:steps.map(x=>['',x])})
 }
 entries.push(e)}
 e.presets[g]=preset; e.versions.push(g)
 const guide=huntGuides[huntIndex[g+'|'+preset]]
 if(guide){
  e.guides??={}
  e.guides[g]=guide
 }
}
const slug=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
for(const e of entries)e.id=slug(e.family+'-'+e.p)
const rank=e=>e.i<0?100:e.i===0&&e.family!=='Platinum'?20:e.i
entries.sort((a,b)=>rank(a)-rank(b)||a.p.localeCompare(b.p))
const opts=(a,v='')=>a.map(x=>'<option '+(v===x?'selected':'')+'>'+x+'</option>').join('')
const gameOpts=(v='')=>groups.map(([name,list])=>'<optgroup label="'+name+'">'+opts(list,v)+'</optgroup>').join('')
function room(e,game){
 if(!e||[2,3,4,7,8].includes(e.i))return ''
 const key=captures[game+'|'+e.presets[game]]
 if(key)return `<div class="room"><img src="images/${key}.png" alt="${game} · ${e.presets[game]}" onerror="this.parentElement.remove()"></div>`
 return ''
}
const fmt=e=>e.i===3?'D / P / Pt / HG / SS':e.versions.join(' / ')
const categories=['Stationary','Spin-off','Progression','Other']
const label=e=>e.type==='Reward'?'Spin-off':[1,3,7].includes(e.i)?'Progression':['Hunt','Event hunt'].includes(e.type)&&e.i!==6?'Stationary':'Other'
const rangerRewards={
 Ranger:['Manaphy Egg'],
 'Shadows of Almia':['Manaphy Egg','Riolu','Darkrai'],
 'Guardian Signs':['Manaphy Egg','Heatran','Shaymin','Deoxys']
}
const ranchList=()=>ranchEvents.map(([name,group])=>'<div><dt>'+name+'</dt><dd>'+group+'</dd></div>').join('')
const searchState={q:'',game:'',method:''}
const pick=(id,title,items)=>`<select id="${id}" aria-label="${title}"><option value="">${title}</option>${items}</select>`
function guides(){
 main.innerHTML=`<h1>Guides</h1><div class="filters"><div class="search"><input type="search" id="q" aria-label="Search guides" placeholder="Search Pokémon, locations or rewards…"></div>${pick('game','All games',gameOpts())}${pick('method','All categories',opts(categories))}</div>
 <div class="between count"><span role="status"></span><button class="link">Clear filters</button></div><div class="grid"></div>`
 function update(){
 const {q,game,method}=searchState
 const list=entries.filter(e=>(!game||e.versions.includes(game))&&(!method||label(e)===method)&&slug([e.p,e.type,e.type==="Roamer"?"roaming":"",fmt(e),e.versions.join(" "),e.loc,...(rangerRewards[e.family]||[]),label(e),e.desc,e.steps.flat(),Object.values(e.guides||{}).flat(2),e.i===2?ranchEvents.flat():''].join(' ')).includes(slug(q)))
 $('.count span').textContent=list.length+' '+(list.length===1?'guide':'guides')
 $('.count button').hidden=!(q||game||method)
 $('.grid').innerHTML=list.map(e=>`<a class="entry" href="#guide/${e.id}${game?'/'+slug(game):''}"><strong>${e.p}</strong><small>${fmt(e)}</small></a>`).join('')||'<p>Try a different title or clear the filters.</p>'
 }
 for(const key of Object.keys(searchState)){
 const el=$('#'+key)
 el.value=searchState[key]
 el.addEventListener(key==='q'?'input':'change',()=>{
 searchState[key]=el.value
 update()
 })
 }
 $('.count button').onclick=()=>{for(const k in searchState)searchState[k]='';guides()}
 update()
}
function detail(e,v){
 const chosen=e.versions.find(g=>slug(g)===v)||(e.versions.includes(searchState.game)?searchState.game:e.versions[0])
 const regi=e.i===0&&e.family!=='B2W2'
 let req=[
 ['Hall of Fame and National Pokédex','Regirock, Regice and Registeel in the party','Regigigas still asleep on B5F'],
 ['First League victory recorded','297 qualifying Unova species seen','636 qualifying National entries caught'],
 ['Start inside the Jubilife City Pokémon Center.','English My Pokémon Ranch on Wii','Diamond and Pearl on a compatible DS system','Each save has 500 residents, including at least 10 shinies, plus Leafeon and a Bidoof Egg'],
 ['A wild Pokémon species that can be male or female'],
 ['Start inside the Castelia City Pokémon Center.','Poké Transporter and Pokémon Bank on 3DS','Pokémon HOME Premium for the move from Bank'],
 ['Member Card event unlocked in Platinum','Darkrai waiting on Newmoon Island'],
 ['Qualifying Arceus in the party','An unused Sinjoh Ruins event'],
 ['National Pokédex and Poké Radar','Repels and a large patch of grass'],
 ['Two DS systems and a compatible Gen IV recipient','An unclaimed Ranger Net reward'],
 ['Oak’s Letter event unlocked in Platinum','Shaymin waiting in Flower Paradise']
 ][e.i]
 if(e.req)req=e.req
 if(['Diamond','Pearl'].includes(chosen)&&['Dialga','Palkia'].includes(e.p)) req=['Spear Pillar story battle still available.','Start on the central path south of '+e.p+'.']
 if(['Diamond','Pearl'].includes(chosen)&&[3,7].includes(e.i)) req=['Start in the grass on Route 203.',...(e.i===3?[]:req)]
 if(!regi&&e.i===0)req=null
 const summit=['Diamond','Pearl'].includes(chosen)&&['Dialga','Palkia'].includes(e.p)
 const hunt=e.guides?.[chosen]
 if(hunt)req=hunt[0]
 const donor=e.i===8
 if(donor)req=['Two DS systems and a compatible Generation IV recipient','Use this save only for Ranger Net. It has no playable story.']
 if(chosen==='Ranger')req=['Two DS systems and a compatible Sinnoh game, such as Diamond or Pearl','Use this file only for Ranger Net. Keep your original save backed up.']
 const steps=chosen==='Ranger'?['Choose Ranger Net → Check the Egg. Skip Play a special mission and New Game.', 'Tap the lower screen in Manaphy Egg Watch. Choose Send message when the recruitment message appears.', 'Start the recipient game on the other DS and follow the local transfer prompts. The sender reached the recruitment broadcast screen in testing.']:donor?['Choose Ranger Net on the title screen. Do not select Continue or New Game.', 'Choose Send a Pokémon, then the reward.'+(chosen==='Guardian Signs'?' Deoxys is on the second page.':''),'Open the local link on the recipient system and follow the prompts. The menu was tested through Transmit. Wireless delivery is unverified.']:hunt?hunt[1]:summit?['Walk north between the pillars until the dialogue begins.','Advance the dialogue to start the level 47 battle. Reset to before the approach to retry.']:regi?['Face north and press A to wake Regigigas.','Watch for sparkles as the battle begins. If it isn’t shiny, hold L + R + Start + Select, then choose Continue.',e.family==='Platinum'?'At level 1, put it to sleep and throw a ball. Avoid damaging moves. Save after the catch.':'Put it to sleep and use False Swipe if needed. Catch it and save.']:e.steps.map(([a,b])=>b)
 const metadata=summit?chosen+' · Spear Pillar · Lv. 47':regi?`${fmt(e)} · Snowpoint Temple B5F · Lv. ${e.family==='Platinum'?1:70} · 1 in 8,192`:donor?chosen:fmt(e)+' · '+e.loc
 const heading=({1:'Claim the rewards',2:'Earn Phione and Mew',4:'Box 2 · HOME challenges',8:'Transfer the reward'})[e.i]||'Encounter and hunt process'
 main.innerHTML=`<a class="crumb" href="#guides">← Guides</a><div class="intro"><div><h1>${e.p}</h1><div class="sub">${metadata}</div></div><div class="line">${e.versions.length>1?`<select id="version" aria-label="Game">${opts(e.versions,chosen)}</select>`:''}<a class="btn" href="#generate/${e.id}/${slug(chosen)}">Download save file</a></div></div>
 ${req?`<div class="${room(e,chosen)?'withroom':''}"><section><h2>Prerequisites</h2><ul>${req.map(x=>`<li>${x}</li>`).join('')}</ul></section>${room(e,chosen)}</div>`:room(e,chosen)+'<p>Guide pending gameplay verification.</p>'}
 ${steps.length?`<h2>${heading}</h2>`:''}
 ${e.i===4?`<p>Keep Eevee and Litwick unevolved. Moving Pokémon from Bank to HOME also counts toward a separate hidden challenge.</p><dl class="goals">${home.map(([slot,name,goal])=>`<div><dt><span>${slot}</span>${name}</dt><dd>${goal}</dd></div>`).join('')}</dl><a class="link" href="https://bulbapedia.bulbagarden.net/wiki/Challenge_(HOME)" target="_blank" rel="noopener">Full HOME challenge list ↗</a>`:`<ol>${steps.map((x,j)=>`<li>${e.i===2?'<b>'+e.steps[j][0]+'. </b>':''}${x}</li>`).join('')}</ol>`}
 ${donor?`<h2>Reward list</h2><ul>${rangerRewards[chosen].map(name=>`<li>${name}</li>`).join('')}</ul>`:''}
 ${e.i===2?`<details><summary>Ranch events</summary><p>The optional Flying Pikachu and Golgo’s Octillery appear first in Box 2. Pikachu is modified to show balloons and should stay on Ranch. Octillery recreates the Japanese event and wears its Focus Band. Choose “Make selected specials shiny” to make either or both shiny. Shiny Octillery is also modified for Ranch.</p><p>Attention and Totem Pole can happen without a special group.</p><dl class="ranch-list">${ranchList()}</dl></details>`:''}`
 if($('#version'))$('#version').onchange=ev=>location.hash='#guide/'+e.id+'/'+slug(ev.target.value)
}
function random(n){
 const a=new Uint32Array(1)
 do{crypto.getRandomValues(a)}while(a[0]>=Math.floor(2**32/n)*n)
 return a[0]%n
}
function blocks(base){return Array.from({length:25},(_,i)=>base+i).filter(v=>v%8===0&&v+7<=base+24)}
function generate(initial,v){
 const start=initial?.versions.find(g=>slug(g)===v)||initial?.versions[0]||''
 main.innerHTML=`<h1 class="formtitle">Generate a save</h1><div class="layout formlayout"><section class="panel"><label class="field"><span>Game <small class="language-note">English saves only</small></span>${pick('game','Choose a game',gameOpts(start))}</label>
 <div class="field"><label for="preset" class="label">Preset</label><div class="line">${pick('preset','Choose a preset','')}<a class="info" target="_blank" rel="noopener">i</a></div></div>
 <div id="trainer"><div class="fields"><label class="field"><span>Trainer name</span><input id="ot" maxlength="7" placeholder="Up to 7 characters"></label><div><span class="label">Trainer gender</span><div class="seg"><button aria-pressed="true" class="sel">Male</button><button aria-pressed="false">Female</button></div></div></div>
 <label class="check"><input type="checkbox" id="auto" checked><b id="randomlabel"></b></label>
 <div class="fields">${['TID','SID'].map(k=>`<label class="field"><span>${k}</span><input inputmode="numeric" id="${k}" maxlength="5"></label>`).join('')}</div></div>
 <div id="special"></div><p id="warn" role="status"></p><button class="btn" id="preview">Download save file</button><p class="small">Experimental · Test in an emulator first. Keep your original save backed up.</p></section><aside class="side"></aside></div>
 <dialog aria-labelledby="saveTitle"><button class="dismiss" aria-label="Close">×</button><div id="saveGame"></div><h2 id="saveTitle"></h2><p id="result"></p><a class="btn" id="download" hidden>Download .sav</a><p id="exportStatus" role="status"></p></dialog>`
 let g,e,cute,ranger,base=0,downloadURL
 const game=$('#game'),pre=$('#preset'),auto=$('#auto'),tid=$('#TID'),sid=$('#SID'),ot=$('#ot'),info=$('.info')
 function changeGame(){
 g=game.value;ranger=groups[2][1].includes(g)
 $('#preview').textContent='Download save file'
 const choices=Object.keys(games[g]||{}).sort()
 const single=choices.length===1
 pre.disabled=!g||single
 pre.innerHTML=(single?'':'<option value="">Choose a preset</option>')+opts(choices,single?choices[0]:initial?.presets[g])
 initial=null;$('#trainer').hidden=ranger
 for(const el of document.querySelectorAll('#trainer button,#trainer input'))el.disabled=!g
 changePreset()
 }
 function changePreset(){
 e=entries.find(x=>x.versions.includes(g)&&x.presets[g]===pre.value);cute=e?.i===3
 info.hidden=!e
 if(e){info.href='#guide/'+e.id+'/'+slug(g);info.setAttribute('aria-label','Open guide for '+e.p)}
 $('#randomlabel').textContent=cute?'Randomize compatible IDs':'Randomize trainer IDs'
 const picture=room(e,g)
 const caption=(e?.i===1?'Shiny Charm':pre.value)+' · '+g
 $('.side').innerHTML=picture?picture+'<p>'+caption+'</p>':''
 $('#special').innerHTML=e?.i===2?ranchOptions():cute?`<details><summary>Advanced Cute Charm settings</summary><div class="fields"><label><span>Target gender</span><select id="target">${opts(['Female','Male'])}</select></label><label><span>Species male ratio</span><select id="ratio">${opts(['50%','87.5%','75%','25%'])}</select></label></div><label><span>Nature group</span><select id="block"></select></label></details><p id="odds"></p>`:e?.i===1?'<label class="check"><input type="checkbox" checked disabled>Eligible for both Charms and the Permit</label>':''
 if(e?.i===2)bindEvents()
 if(cute){$('#target').onchange=$('#ratio').onchange=setGroups;setGroups()}
 validate()
 }
 function setGroups(){
 const male=$('#target').value==='Male'
 $('#ratio').disabled=!male
 base=male?[150,50,75,200][$('#ratio').selectedIndex]:0
 const natures='Hardy Lonely Brave Adamant Naughty Bold Docile Relaxed Impish Lax Timid Hasty Serious Jolly Naive Modest Mild Quiet Bashful Rash Calm Gentle Sassy Careful Quirky'.split(' ')
 $('#block').innerHTML='<option value="">Random full group</option>'+blocks(base).map(b=>`<option value="${b}">${natures.slice(b-base,b-base+8).join(', ')}</option>`).join('')
 $('#odds').textContent=`${male?'Female':'Male'} Clefairy lead · ≈21.34% shiny chance for ${male?'wild species with the selected gender ratio':'wild species that can be male or female'}`
 validate()
 }
 function validate(){
 let msg=''
 for(const input of [tid,sid]){input.disabled=auto.checked||!g;input.placeholder=auto.checked?'Random':'0–65535';if(auto.checked)input.value=''}
 if(cute)$('#block').disabled=!auto.checked
 if(!ranger&&!auto.checked){
 if(![tid,sid].every(a=>/^\d{1,5}$/.test(a.value)&&+a.value<=65535))msg='Enter both IDs from 0 to 65535.'
 else if(cute&&!blocks(base).includes((+tid.value^+sid.value)&~7))msg='These IDs don’t match a full group for this target.'
 }
 if(!ranger&&ot.value.trim()&&!/^[A-Za-z0-9 .'-]{1,7}$/.test(ot.value))msg='Use up to seven English letters, digits, spaces, periods, apostrophes or hyphens.'
 $('#warn').textContent=msg
 $('#preview').disabled=!e||!!msg||(!ranger&&!ot.value.trim())
 }
 for(const b of document.querySelectorAll('.seg button'))b.onclick=()=>document.querySelectorAll('.seg button').forEach(x=>{x.classList.toggle('sel',x===b);x.setAttribute('aria-pressed',x===b)})
 game.onchange=changeGame;pre.onchange=changePreset;auto.onchange=ot.oninput=tid.oninput=sid.oninput=validate
 $('#preview').onclick=async()=>{
 const t=auto.checked?random(65536):+tid.value, bs=blocks(base)
 const s=!auto.checked?+sid.value:!cute?random(65536):t^((+($('#block').value||bs[random(bs.length)]))+random(8))
 $('#saveGame').textContent=g
 $('#result').hidden=ranger
 $('#result').textContent=ranger?'':ot.value.trim()+' · '+$('.sel').textContent+'\nTID '+t+'   ·   SID '+s
 const dialog=$('dialog'),link=$('#download'),status=$('#exportStatus')
 link.hidden=true;link.removeAttribute('href')
 $('#saveTitle').textContent=e.presets[g]
 status.textContent='Building and checking your save…'
 dialog.showModal()
 const opts={game:g,preset:e.presets[g],name:ot.value.trim(),gender:Number($('.sel').textContent==='Female'),tid:t,sid:s,
  femaleLead:cute&&$('#target').value==='Male',groups:[...document.querySelectorAll('.event:checked')].map(x=>+x.value),fly:!!$('#fly')?.checked,golgo:!!$('#golgo')?.checked,shinySpecials:!!$('#shinySpecials')?.checked}
 const job=Symbol()
 dialog.job=job
 try{
  const save=ranger?{output:await rangerDonor(g)}:await buildSave(opts)
  if(!dialog.isConnected||!dialog.open||dialog.job!==job)return
  if(downloadURL)URL.revokeObjectURL(downloadURL)
  downloadURL=URL.createObjectURL(new Blob([save.output],{type:'application/octet-stream'}))
  link.href=downloadURL
  link.hidden=false
  if(ranger){
   const menu=g==='Ranger'?'Check the Egg → Send message':'Send a Pokémon'
   status.textContent='Ranger Net → '+menu+'. No playable story.'
   link.download=g==='Ranger'?'Pokemon Ranger (USA).sav':'Pokemon Ranger - '+(g==='Shadows of Almia'?'Shadows of Almia (USA)':'Guardian Signs (USA, Australia)')+'.sav'
   return
  }
  status.textContent='Back up your original save before replacing it.'
  link.download='Pokemon - '+g.replace(/ 2$/, '')+' Version'+(g.endsWith(' 2')?' 2':'')+'.sav'
 }catch(error){if(dialog.job===job)status.textContent='No file was created. '+error.message}
 }
 const modal=$('dialog')
 modal.onclose=()=>{if(modal.open)return;modal.job=null;if(downloadURL)URL.revokeObjectURL(downloadURL);downloadURL=null}
 $('dialog button').onclick=()=>modal.close()
 changeGame()
}
function faq(){
 const helpers=[
  ['Gallade','False Swipe, Hypnosis, Thunder Wave, Taunt'],
  ['Breloom','False Swipe, Spore, Stun Spore, Substitute'],
  ['Smeargle','False Swipe, Spore, Thunder Wave, Foresight','False Swipe, Spore, Thunder Wave, Soak'],
  ['Bibarel','Surf, Waterfall, Cut, Rock Climb','Surf, Waterfall, Cut, Dive'],
  ['Dragonite','Fly, Strength, Rock Smash, Defog','Fly, Strength, Rock Smash, Earthquake']
 ]
 const contents=`<div class="kit">
  <div class="kit-bar">
   <div class="kit-switch" role="group" aria-label="Save contents">${['Gen IV','Gen V','Bag'].map((label,i)=>`<button aria-pressed="${i===0}">${label}</button>`).join('')}</div>
  </div>
  <div class="kit-team"></div>
  <p class="kit-note">Check your party and Box 1. Helper levels follow the obedience limit. Badges and key items depend on the preset.</p>
  <details class="kit-exceptions"><summary>Special teams</summary>
   <p><strong>Cute Charm</strong> adds Clefairy with Pound and Charm.</p>
   <p><strong>Raikou &amp; Entei</strong> starts at level 30. Farfetch’d replaces Dragonite with Fly, Cut, Aerial Ace and Defog. Bibarel knows Rock Smash instead of Waterfall.</p>
  </details>
  <div class="kit-bag" hidden>
   <p><strong>Poké Balls</strong> · 100 of each standard ball, including Master Balls. HeartGold and SoulSilver also include Apricorn Balls.</p>
   <p><strong>Healing</strong> · 100 each of Full Restore, Hyper Potion, Max Potion, Full Heal, Revive and Max Revive.</p>
   <p><strong>PP recovery</strong> · 100 each of Ether, Max Ether, Elixir and Max Elixir.</p>
   <p><strong>Travel</strong> · 100 each of Max Repel and Escape Rope.</p>
  </div>
 </div>`
 const items=[
 ['How do I use a save file?',`<ol><li>Close the game and copy your current save to a safe place. Keep the original backup.</li><li>Match the game, version and language. Give the new file the same name as the game, with a .sav extension. For example, <code>Platinum.nds</code> goes with <code>Platinum.sav</code>.</li><li>Use the folder or import option for your setup below. Start the game without loading a save state.</li><li>For a main-series game, choose Continue. Check your location and party, save in-game and restart. In the original Ranger, choose <strong>Ranger Net → Check the Egg</strong>. For Shadows of Almia and Guardian Signs, choose <strong>Ranger Net → Send a Pokémon</strong>. These files have no playable story.</li></ol>`],
 ['What’s included in a main-series save?', contents],
 ['Where does the file go on a flashcart?', '<p>With the usual TWiLight Menu++ settings, put it in the <code>saves</code> folder beside the game. For example, <code>roms/nds/Platinum.nds</code> uses <code>roms/nds/saves/Platinum.sav</code>.</p><p>If you launch directly from another menu, check where it created the existing save. Match that folder and filename after backing up.</p>'],
 ['How do I load it in an emulator?', '<p>Use the emulator’s raw save import option. If there is no importer, create an in-game save first, close the emulator and check the save folder and file format. Renaming a raw save does not convert it into an emulator-specific format.</p>'],
 ['Why did my old game load?', '<p>Restart without loading a save state. Check the active save folder, game name and file extension, including hidden duplicate extensions such as .sav.sav.</p>'],
 ['Can I use a physical cartridge?', '<p>A retail cartridge stores its own save. You need a compatible save backup and restore tool. Keep a verified backup before restoring another file.</p>'],
 ['Which languages does Roto-Save support?', '<p>Roto-Save currently generates saves for the English versions of the DS games only.</p>'],
 ['Can I download a save now?', '<p>Yes, for experimental English main-series DS checkpoints. Choose your settings, review the party and use Download .sav. All three Ranger games have experimental Ranger Net donors. Always keep your original save separate.</p>'],
 ['Is Mystery Gift enabled?', '<p>Yes, in all nine main-series DS games. Select Mystery Gift from the title menu. In HeartGold and SoulSilver, scroll down past Pokéwalker. The album starts empty. Ranger games use Ranger Net instead.</p>'],
 ['Was this vibecoded?', '<p>yes</p>'],
 ['Does the generator pick a shiny for me?', '<p>The game rolls your encounters. Ranch saves include at least 10 shiny residents. Check the guide for when to reset, especially for roamers. Cute Charm uses compatible trainer IDs and a matching lead.</p>']
 ]
 main.innerHTML=`<section class="faq"><h1>FAQ</h1>${items.map(([q,a],i)=>`<details ${i===0?'open':''}><summary>${q}</summary>${a}</details>`).join('')}</section>`
 const team=$('.kit-team'), tabs=main.querySelectorAll('.kit-switch button')
 function showKit(index){
  tabs.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)))
  $('.kit-bag').hidden=index!==2
  team.hidden=$('.kit-note').hidden=index===2
  $('.kit-exceptions').hidden=index!==0
  if(index===2)return
  const gen=index+4, example=index?2:0
  const [file,moves,alternate]=helpers[example]
  team.innerHTML=`<img loading="lazy" width="256" height="192" style="object-position:${index?'bottom':'top'}" src="images/helper${gen}-${file}.png" alt="${file} knows ${alternate||moves}">
   <dl>${helpers.map(([name,iv,v],i)=>i===example?'':`<div><dt>${name}</dt><dd>${index&&v?v:iv}</dd></div>`).join('')}</dl>`
 }
 tabs.forEach((b,i)=>b.onclick=()=>showKit(i))
 showKit(0)
}
function render(){
 if($('dialog')?.open)$('dialog').close()
 const [page,id,v]=location.hash.slice(1).split('/'), e=entries.find(x=>x.id===id||Object.values(x.presets).some(name=>slug(x.family+'-'+name)===id))
 document.querySelectorAll('nav a').forEach((a,i)=>a.classList.toggle('active',i===3?page==='about':i===2?['faq','help'].includes(page):i===1?page?.startsWith('guide'):!page||page==='generate'))
 if(page==='about')about()
 else if(page==='guides')guides()
 else if(page==='guide'&&e)detail(e,v)
 else if(page==='faq'||page==='help')faq()
 else generate(e,v)
 window.scrollTo(0,0)
}
window.onhashchange=render;render()
