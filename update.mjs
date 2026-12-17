// Reprise · Run with Node.js 24. Only index.html and rapid.json go to Pages.
import {appendFileSync,copyFileSync,existsSync,mkdirSync,readFileSync,writeFileSync} from 'node:fs'
import {setTimeout as wait} from 'node:timers/promises'
// Used by the builder and the app. Keep only fields used in the list and chart.
export function validRapid(g) {
  return !!g && typeof g.id==="string" && /^\d+$/.test(g.id) &&
    Number.isSafeInteger(g.at) && g.at>0 && g.at<8640000000000000 &&
    Number.isInteger(g.rating) && g.rating>0 && ["w","b"].includes(g.side) &&
    typeof g.opponent==="string" && g.opponent.length>0 && Number.isInteger(g.oppRating) &&
    ["win","loss","draw"].includes(g.outcome) && typeof g.timeout==="boolean"
}

export function rapidGames(games) {
  if (!Array.isArray(games)) throw Error("Missing games")
  const draws = new Set(["agreed","stalemate","repetition","50move","insufficient","timevsinsufficient"])
  const results = []
  for (const game of games) {
    if (!game.rated || game.time_class!=="rapid" || game.rules!=="chess") continue
    const white = game.white.username.toLowerCase()==="ryoyaawano"
    const [me,other] = white ? [game.white,game.black] : [game.black,game.white]
    const id = /^https:\/\/www\.chess\.com\/game\/live\/(\d+)\/?$/.exec(game.url)?.[1]
    const outcome = me.result==="win" ? "win" : other.result==="win" ? "loss" : draws.has(me.result) ? "draw" : null
    if (!id || me.username.toLowerCase()!=="ryoyaawano" || !Number.isInteger(me.rating) ||
        !Number.isInteger(game.end_time) || !other.username || !outcome) throw Error("Incomplete Rapid record")
    results.push({id, at:game.end_time*1000, rating:me.rating, side:white?"w":"b",
      opponent:other.username, oppRating:other.rating, outcome, timeout:me.result==="timeout"})
  }
  return results.sort((a,b)=>a.at-b.at)
}


const user = 'RyoyaAwano'
const api = 'https://api.chess.com/pub/player/'+user.toLowerCase()+'/games/'
const seed = [{"id":"188432918016","at":1796112799000,"rating":425,"side":"w","opponent":"ILoveThickThighs4","oppRating":551,"outcome":"loss","timeout":true},{"id":"188433603178","at":1796113267000,"rating":521,"side":"b","opponent":"AnticipatedMotorist","oppRating":440,"outcome":"win","timeout":false},{"id":"188434017338","at":1796113451000,"rating":594,"side":"b","opponent":"IntelligibleEvent","oppRating":520,"outcome":"win","timeout":false},{"id":"188434136104","at":1796114447000,"rating":534,"side":"w","opponent":"Kirbster-23","oppRating":595,"outcome":"loss","timeout":true},{"id":"188435301328","at":1796116639000,"rating":591,"side":"b","opponent":"nalamsobuj","oppRating":566,"outcome":"win","timeout":false},{"id":"188437909306","at":1796119045000,"rating":543,"side":"w","opponent":"Avinashi222","oppRating":576,"outcome":"loss","timeout":false},{"id":"188439052024","at":1796119549000,"rating":493,"side":"w","opponent":"Az_70m","oppRating":462,"outcome":"loss","timeout":false},{"id":"188439579402","at":1796121304000,"rating":459,"side":"w","opponent":"Vijay_x33","oppRating":513,"outcome":"loss","timeout":false},{"id":"188441212348","at":1796122274000,"rating":431,"side":"b","opponent":"Tripplek91167","oppRating":550,"outcome":"loss","timeout":true},{"id":"188442136456","at":1796122718000,"rating":401,"side":"w","opponent":"Dui81","oppRating":442,"outcome":"loss","timeout":false},{"id":"188442571164","at":1796123484000,"rating":429,"side":"b","opponent":"rohitnarsale","oppRating":393,"outcome":"win","timeout":false},{"id":"188443332836","at":1796123650000,"rating":452,"side":"b","opponent":"DeadDarling","oppRating":342,"outcome":"win","timeout":false},{"id":"188443498310","at":1796124284000,"rating":476,"side":"w","opponent":"jop204","oppRating":432,"outcome":"win","timeout":false},{"id":"188444341550","at":1796125489000,"rating":456,"side":"w","opponent":"BraidedArm","oppRating":568,"outcome":"loss","timeout":true},{"id":"188445463760","at":1796126551000,"rating":478,"side":"b","opponent":"TjDoom","oppRating":444,"outcome":"win","timeout":false},{"id":"188446651588","at":1796127299000,"rating":496,"side":"w","opponent":"Javoxirr_Sindarovv","oppRating":391,"outcome":"win","timeout":false},{"id":"188447362046","at":1796127961000,"rating":514,"side":"w","opponent":"wimFor","oppRating":435,"outcome":"win","timeout":false},{"id":"188448086314","at":1796128648000,"rating":533,"side":"b","opponent":"FunkyPomPano","oppRating":509,"outcome":"win","timeout":false},{"id":"188448844434","at":1796129502000,"rating":518,"side":"w","opponent":"davidrajukk","oppRating":624,"outcome":"loss","timeout":true},{"id":"188528999190","at":1796213843000,"rating":534,"side":"b","opponent":"uusmonoov1","oppRating":480,"outcome":"win","timeout":false},{"id":"188530079628","at":1796215378000,"rating":517,"side":"b","opponent":"Matjka_jarni","oppRating":538,"outcome":"loss","timeout":true},{"id":"188531875032","at":1796216260000,"rating":532,"side":"b","opponent":"AhmedMamdoh56","oppRating":482,"outcome":"win","timeout":false},{"id":"188533072446","at":1796216765000,"rating":545,"side":"w","opponent":"mohasadek","oppRating":479,"outcome":"win","timeout":false},{"id":"188533568126","at":1796217429000,"rating":558,"side":"w","opponent":"Kkmuca_Fx","oppRating":469,"outcome":"win","timeout":false},{"id":"188534364796","at":1796218766000,"rating":544,"side":"b","opponent":"ErasablePond","oppRating":562,"outcome":"loss","timeout":false},{"id":"188535932032","at":1796220211000,"rating":532,"side":"b","opponent":"Kokorina_Elena","oppRating":593,"outcome":"loss","timeout":true},{"id":"188539239838","at":1796222223000,"rating":542,"side":"w","opponent":"Champ_11MT","oppRating":440,"outcome":"win","timeout":false},{"id":"188540925622","at":1796222667000,"rating":553,"side":"b","opponent":"SlqXzi","oppRating":464,"outcome":"win","timeout":false},{"id":"188541217986","at":1796223144000,"rating":565,"side":"w","opponent":"Terrick9","oppRating":528,"outcome":"win","timeout":false},{"id":"188541841182","at":1796224429000,"rating":554,"side":"b","opponent":"kingmabitz","oppRating":596,"outcome":"loss","timeout":false},{"id":"188543632712","at":1796225572000,"rating":542,"side":"w","opponent":"siumbosss","oppRating":545,"outcome":"loss","timeout":true},{"id":"188545187328","at":1796226406000,"rating":530,"side":"b","opponent":"hellossi","oppRating":545,"outcome":"loss","timeout":false},{"id":"188546069686","at":1796227029000,"rating":538,"side":"w","opponent":"sanyer44","oppRating":410,"outcome":"win","timeout":false},{"id":"188547091200","at":1796228235000,"rating":548,"side":"w","opponent":"darrkyy13","oppRating":520,"outcome":"win","timeout":false},{"id":"188548693334","at":1796229444000,"rating":537,"side":"b","opponent":"FrothyWin","oppRating":526,"outcome":"loss","timeout":false},{"id":"188550125034","at":1796229544000,"rating":527,"side":"b","opponent":"Saipudin67","oppRating":555,"outcome":"loss","timeout":false},{"id":"188550246850","at":1796230596000,"rating":538,"side":"w","opponent":"TomLeiss","oppRating":560,"outcome":"win","timeout":false},{"id":"188551717778","at":1796231769000,"rating":530,"side":"w","opponent":"cao-ni-ma-der","oppRating":621,"outcome":"loss","timeout":true},{"id":"188553191128","at":1796232641000,"rating":521,"side":"b","opponent":"Panchosky_cs","oppRating":562,"outcome":"loss","timeout":false},{"id":"188554332212","at":1796234014000,"rating":528,"side":"w","opponent":"gats-09","oppRating":426,"outcome":"win","timeout":false},{"id":"188556399524","at":1796235904000,"rating":527,"side":"b","opponent":"mohammadkheirkhahh","oppRating":506,"outcome":"draw","timeout":false},{"id":"188588139856","at":1796270171000,"rating":585,"side":"w","opponent":"LOLLINKgd","oppRating":560,"outcome":"win","timeout":false},{"id":"188588292150","at":1796271407000,"rating":591,"side":"b","opponent":"AutonomousPrecision","oppRating":469,"outcome":"win","timeout":false},{"id":"188589214272","at":1796272282000,"rating":583,"side":"w","opponent":"Hsaikia06","oppRating":599,"outcome":"loss","timeout":false},{"id":"188589651270","at":1796273199000,"rating":589,"side":"b","opponent":"VLA4A4","oppRating":485,"outcome":"win","timeout":false},{"id":"188590327494","at":1796273837000,"rating":580,"side":"b","opponent":"Paval_26","oppRating":541,"outcome":"loss","timeout":false},{"id":"188590665426","at":1796274188000,"rating":572,"side":"w","opponent":"tanzahabe","oppRating":695,"outcome":"loss","timeout":false},{"id":"188590981700","at":1796275743000,"rating":570,"side":"w","opponent":"SupremeH3RO","oppRating":506,"outcome":"draw","timeout":false},{"id":"188591938406","at":1796276689000,"rating":577,"side":"b","opponent":"ramenoodles4777","oppRating":513,"outcome":"win","timeout":false},{"id":"188592634576","at":1796278023000,"rating":570,"side":"b","opponent":"jayms_071","oppRating":620,"outcome":"loss","timeout":false},{"id":"188601500462","at":1796288839000,"rating":578,"side":"w","opponent":"lukinommmm","oppRating":504,"outcome":"win","timeout":false},{"id":"188602261954","at":1796290663000,"rating":585,"side":"b","opponent":"Npat1511","oppRating":534,"outcome":"win","timeout":false},{"id":"188612218514","at":1796300194000,"rating":577,"side":"w","opponent":"Kholmurzaeva","oppRating":626,"outcome":"loss","timeout":false},{"id":"188613615902","at":1796300540000,"rating":584,"side":"w","opponent":"Leonid_Lopatin","oppRating":453,"outcome":"win","timeout":false},{"id":"188614213394","at":1796301757000,"rating":577,"side":"b","opponent":"Shahpur_German90","oppRating":656,"outcome":"loss","timeout":false},{"id":"188615387478","at":1796302646000,"rating":570,"side":"w","opponent":"SneakyDajan","oppRating":677,"outcome":"loss","timeout":false},{"id":"188616444610","at":1796302972000,"rating":562,"side":"w","opponent":"ChesssLarpMaxxer","oppRating":597,"outcome":"loss","timeout":false},{"id":"188616822438","at":1796303279000,"rating":569,"side":"b","opponent":"DanielGamerpro1234","oppRating":425,"outcome":"win","timeout":false},{"id":"188617304158","at":1796304727000,"rating":578,"side":"b","opponent":"KindlyAgency","oppRating":600,"outcome":"win","timeout":false},{"id":"188668579206","at":1796351723000,"rating":588,"side":"w","opponent":"Chrysthopher120BR","oppRating":636,"outcome":"win","timeout":false},{"id":"188780348546","at":1796470163000,"rating":579,"side":"b","opponent":"bilge_03","oppRating":553,"outcome":"loss","timeout":true},{"id":"188781923844","at":1796471318000,"rating":588,"side":"w","opponent":"Emircanpolt","oppRating":620,"outcome":"win","timeout":false},{"id":"188867562824","at":1796559011000,"rating":580,"side":"b","opponent":"UpliftingKing","oppRating":608,"outcome":"loss","timeout":true},{"id":"188868894378","at":1796560149000,"rating":588,"side":"w","opponent":"Taki2234","oppRating":553,"outcome":"win","timeout":false},{"id":"188950278252","at":1796644764000,"rating":589,"side":"b","opponent":"KomoliddinUZB","oppRating":612,"outcome":"draw","timeout":false},{"id":"189043770592","at":1796733631000,"rating":597,"side":"b","opponent":"bluded","oppRating":557,"outcome":"win","timeout":false},{"id":"189044091072","at":1796734261000,"rating":605,"side":"w","opponent":"AlexCh2502","oppRating":575,"outcome":"win","timeout":false},{"id":"189131982230","at":1796818267000,"rating":621,"side":"w","opponent":"NeoClias","oppRating":601,"outcome":"win","timeout":false},{"id":"189142706042","at":1796825999000,"rating":628,"side":"b","opponent":"Matija_Markovic","oppRating":589,"outcome":"win","timeout":false},{"id":"189224178740","at":1796903791000,"rating":636,"side":"w","opponent":"SeanLiu123-GM","oppRating":583,"outcome":"win","timeout":false},{"id":"189224378872","at":1796904769000,"rating":628,"side":"w","opponent":"abilnotlarper","oppRating":651,"outcome":"loss","timeout":true},{"id":"189225567136","at":1796905179000,"rating":620,"side":"b","opponent":"Diegoies","oppRating":625,"outcome":"loss","timeout":false},{"id":"189226171984","at":1796905799000,"rating":627,"side":"w","opponent":"venganza18","oppRating":585,"outcome":"win","timeout":false},{"id":"189228500114","at":1796907726000,"rating":619,"side":"b","opponent":"oscarvina","oppRating":649,"outcome":"loss","timeout":false},{"id":"189229407032","at":1796908514000,"rating":627,"side":"b","opponent":"Moonlitplayz","oppRating":485,"outcome":"win","timeout":false},{"id":"189478787830","at":1797125482000,"rating":635,"side":"b","opponent":"thiago-ayram","oppRating":559,"outcome":"win","timeout":false},{"id":"189528978906","at":1797174467000,"rating":643,"side":"w","opponent":"red73939","oppRating":639,"outcome":"win","timeout":false},{"id":"189530265026","at":1797176124000,"rating":635,"side":"b","opponent":"Altemarramos","oppRating":630,"outcome":"loss","timeout":true},{"id":"189531968884","at":1797176505000,"rating":643,"side":"b","opponent":"guilhermeaticoo","oppRating":612,"outcome":"win","timeout":false},{"id":"189532954818","at":1797177207000,"rating":651,"side":"w","opponent":"brilliantTibor","oppRating":632,"outcome":"win","timeout":false},{"id":"189533617888","at":1797178140000,"rating":659,"side":"w","opponent":"Hidaii","oppRating":637,"outcome":"win","timeout":false},{"id":"189595460014","at":1797237072000,"rating":666,"side":"w","opponent":"gyordanov-1337","oppRating":610,"outcome":"win","timeout":false},{"id":"189610187732","at":1797250233000,"rating":658,"side":"b","opponent":"Superman23745","oppRating":691,"outcome":"loss","timeout":false},{"id":"189611373474","at":1797251477000,"rating":650,"side":"w","opponent":"Andoni1926","oppRating":654,"outcome":"loss","timeout":true},{"id":"189612881818","at":1797252088000,"rating":642,"side":"b","opponent":"UltraPersistentExplorer","oppRating":687,"outcome":"loss","timeout":false},{"id":"189613632394","at":1797252690000,"rating":650,"side":"w","opponent":"argolabio","oppRating":608,"outcome":"win","timeout":false},{"id":"189614608098","at":1797253288000,"rating":641,"side":"b","opponent":"Pundhir05","oppRating":615,"outcome":"loss","timeout":false},{"id":"189706405048","at":1797332709000,"rating":643,"side":"w","opponent":"Chochko98","oppRating":732,"outcome":"loss","timeout":false},{"id":"189708318196","at":1797333877000,"rating":635,"side":"b","opponent":"Aluchhum7","oppRating":635,"outcome":"loss","timeout":false},{"id":"189709858250","at":1797335107000,"rating":628,"side":"b","opponent":"NaderTheGreat83","oppRating":698,"outcome":"loss","timeout":false},{"id":"189711425012","at":1797336406000,"rating":620,"side":"w","opponent":"Hock1810","oppRating":647,"outcome":"loss","timeout":false},{"id":"189713226352","at":1797337109000,"rating":629,"side":"w","opponent":"knightcrawler_09","oppRating":657,"outcome":"win","timeout":false}]
const monthPattern = /^20\d\d\/(0[1-9]|1[0-2])$/
const scheduled = process.env.GITHUB_EVENT_NAME === 'schedule'
const directory = new URL('./_site/',import.meta.url)
const file = new URL('rapid.json',directory)

async function getJSON(url,allowMissing=false) {
  const headers = {'User-Agent':'Reprise/1.0 (personal chess practice for RyoyaAwano)',Accept:'application/json'}
  for(let attempt=1;attempt<=3;attempt++){
    try{
      const res = await fetch(url,{headers,signal:AbortSignal.timeout(20000)})
      if(allowMissing && res.status===404)return null
      if(!res.ok)throw Error('HTTP '+res.status)
      return await res.json()
    }catch(error){
      if(attempt===3)throw error
      await wait(attempt*5000)
    }
  }
}

function merge(...lists){
  const games=new Map()
  for(const list of lists)for(const game of list){
    if(!validRapid(game))throw Error('Invalid rated Rapid record')
    const {id,at,rating,side,opponent,oppRating,outcome,timeout}=game
    games.set(id,{id,at,rating,side,opponent,oppRating,outcome,timeout})
  }
  return [...games.values()].sort((a,b)=>a.at-b.at)
}

async function previous(){
  const url=process.env.PAGES_URL
  let old
  if(url){
    const endpoint=new URL(url.replace(/\/+$/,'')+'/rapid.json')
    if(endpoint.protocol!=='https:')throw Error('Expected an HTTPS Pages URL')
    endpoint.searchParams.set('run',String(Date.now()))
    old=await getJSON(endpoint,true)
  }else if(existsSync(file)){
    old=JSON.parse(readFileSync(file,'utf8'))
  }
  if(old==null)return null
  if(old.version!==1 || old.user!==user || !Number.isSafeInteger(old.checked) || old.checked<0 ||
     !Array.isArray(old.games) || !old.games.length ||
     !Array.isArray(old.months) || !old.months.every(m=>monthPattern.test(m))){
    throw Error('Invalid previous archive. Stopped before deployment.')
  }
  return {version:1,user,checked:old.checked,months:old.months,games:merge(old.games)}
}

async function collect(old){
  const {archives}=await getJSON(api+'archives')
  if(!Array.isArray(archives) || !archives.length)throw Error('No monthly archives')
  const months=[...new Set(archives.map(url=>{
    const month=typeof url==='string' && url.startsWith(api) ? url.slice(api.length) : ''
    if(!monthPattern.test(month))throw Error('Unexpected archive URL')
    return month
  }))].sort()
  const known=old?.months??[]
  if(known.some(m=>!months.includes(m)))throw Error('Incomplete archive list')
  // Fetch sequentially. Include the previous open month across a month boundary.
  const pending=months.filter(m=>!known.includes(m) || m===known.at(-1) ||
    m===months.at(-1) || process.env.GITHUB_EVENT_NAME==='workflow_dispatch')
  const fresh=[]
  for(const month of pending){
    const {games}=await getJSON(api+month)
    if(!Array.isArray(games) || !games.length)throw Error('Missing games for '+month)
    fresh.push(...rapidGames(games))
  }
  const games=merge(seed,old?.games??[],fresh)
  if(!games.length)throw Error('No rated Rapid games')
  return {version:1,user,checked:Date.now(),months,games}
}

const old=await previous()
let next
try{
  next=await collect(old)
}catch(error){
  // On schedule, leave the previous deployment intact. A code push or first
  // install can still publish the app using the last known real game data.
  if(scheduled || process.env.GITHUB_EVENT_NAME==='workflow_dispatch')throw error
  console.warn('::warning::Chess.com update failed. Keeping the last known Rapid games.')
  console.warn(error.message)
  next=old??{version:1,user,checked:0,months:[],games:merge(seed)}
}
const publish=!scheduled || !old || !old.checked ||
  JSON.stringify(next.games)!==JSON.stringify(old.games) ||
  JSON.stringify(next.months)!==JSON.stringify(old.months)
if(publish){
  mkdirSync(directory,{recursive:true})
  copyFileSync(new URL('index.html',import.meta.url),new URL('index.html',directory))
  writeFileSync(file,JSON.stringify(next)+'\n')
}
if(process.env.GITHUB_OUTPUT)appendFileSync(process.env.GITHUB_OUTPUT,'publish='+publish+'\n')
console.log(next.games.length+' rated Rapid games. '+(publish?'Ready to publish.':'No changes.'))
