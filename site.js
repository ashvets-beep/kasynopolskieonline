// Static mockup. Each HTML file includes its own default view.
(function(){
'use strict'
const templates={"author":"author.html","home":"index.html","landing":"landing.html","payment":"payment.html","review":"review.html","service":"service.html","slot":"slot.html","article":"article.html","error":"404.html"}
const samples={"home":"/","landing":"/nowe-kasyna/","review":"/reviews/slotoro-casino/","author":"/authors/jeyson-peterson/","payment":"/payments/blik/","slot":"/slots/book-of-dead/","article":"/news/jak-wygrac-w-zdrapke/","service":"/o-nas/","error":"/404/"}
const pageTypes={"/":"home","/angielskie-kasyna/":"landing","/50-euro-bez-depozytu/":"landing","/25-euro-bez-depozytu/":"landing","/ruletka-online/":"landing","/darmowe-kody-do-kasyn/":"landing","/automaty-do-gry-na-pieniadze/":"landing","/nowe-kasyna/":"landing","/100-euro-bez-depozytu/":"landing","/10-euro-bez-depozytu/":"landing","/prawdziwe-pieniadze/":"landing","/kasyno-zagraniczne/":"landing","/aplikacja-kasyno/":"landing","/20-euro-bez-depozytu/":"landing","/kasyna-bez-konta/":"landing","/lotto-online/":"landing","/kasyno-bez-weryfikacji/":"landing","/casino-depozyt-5-zl/":"landing","/7-euro-bez-depozytu/":"landing","/5-euro-bez-depozytu/":"landing","/bonusy-kasyno/":"landing","/casino-depozyt-10-zl/":"landing","/mobilne-kasyna/":"landing","/kasyno-z-minimalnym-depozytem/":"landing","/live-casino/":"landing","/sloty-z-owocami/":"landing","/kasyno-z-depozytem-1-zl/":"landing","/gra-w-kosci/":"landing","/hot-spot/":"landing","/100-darmowych-spinow/":"landing","/kasyno-w-zlotowkach/":"landing","/gry-hazardowe-online/":"landing","/15-euro-bez-depozytu/":"landing","/50-zl-bez-depozytu/":"landing","/50-darmowych-spinow/":"landing","/minimalny-depozyt-20-zl/":"landing","/kasyna-online-w-niemczech/":"landing","/poker-online/":"landing","/bonus-bez-depozytu-w-kasynie-online/":"landing","/20-darmowych-spinow/":"landing","/60-darmowych-spinow/":"landing","/darmowe-spiny-za-rejestracje/":"landing","/darmowe-automaty-do-gry/":"landing","/kasyno-online-holandia/":"landing","/sloty-777/":"landing","/bonusy-urodzinowe/":"landing","/darmowe-spiny/":"landing","/zdrapki-online/":"landing","/100-zl-bez-depozytu/":"landing","/licencjonowane-kasyno/":"landing","/kasyno-bitcoin-i-crypto/":"landing","/reviews/slotoro-casino/":"review","/reviews/all-right-casino/":"review","/reviews/bison/":"review","/reviews/verde-casino/":"review","/reviews/mostbet/":"review","/reviews/lamabet-kasyno/":"review","/reviews/fieryplay-casino/":"review","/reviews/billybets-casino/":"review","/reviews/slotuna-casino/":"review","/reviews/gamblezen-casino/":"review","/reviews/fs-casino/":"review","/reviews/lolajack-casino/":"review","/reviews/spinbetter-casino/":"review","/reviews/snatch-casino/":"review","/reviews/fonbet-casino/":"review","/reviews/spinline-casino/":"review","/reviews/5gringos-casino/":"review","/reviews/icecasino/":"review","/reviews/voxcasino/":"review","/reviews/booi-casino/":"review","/reviews/lazybar-casino/":"review","/reviews/spincitycasino/":"review","/reviews/slottica-casino/":"review","/reviews/spin-bounty/":"review","/reviews/casino-lemon/":"review","/reviews/malina-casino/":"review","/reviews/slottyway-casino/":"review","/reviews/birdspin-casino/":"review","/reviews/romibet-casino/":"review","/reviews/sportuna-casino/":"review","/reviews/jetton-casino/":"review","/reviews/stonevegas-casino/":"review","/reviews/lolly-spins-casino/":"review","/reviews/vavada-casino/":"review","/reviews/novajackpot-casino/":"review","/reviews/fireball-casino/":"review","/reviews/luckybird/":"review","/reviews/v-vegas/":"review","/reviews/wildwinz-casino/":"review","/reviews/magic365/":"review","/reviews/playio-casino/":"review","/reviews/rockyspin-casino/":"review","/reviews/bethall-casino/":"review","/reviews/super-cat/":"review","/reviews/ggbet/":"review","/reviews/hitnspin-casino/":"review","/reviews/roostino-casino/":"review","/reviews/immerion-casino/":"review","/reviews/myempire-casino/":"review","/reviews/spinamba/":"review","/reviews/iwild-casino/":"review","/reviews/dazardbet-casino/":"review","/reviews/bdm-bet/":"review","/reviews/seven-casino/":"review","/reviews/hellspin-casino/":"review","/reviews/justbit/":"review","/reviews/gxmble-casino/":"review","/reviews/xon-bet-casino/":"review","/reviews/ritzo-casino/":"review","/reviews/hotslots-casino/":"review","/reviews/librabet-casino/":"review","/reviews/bruce-bet-casino/":"review","/reviews/rabona-casino/":"review","/reviews/vulkan-vegas-casino/":"review","/reviews/ninecasino/":"review","/reviews/20bet-casino/":"review","/reviews/burancasino/":"review","/reviews/pan-kasyno/":"review","/reviews/quickwin-casino/":"review","/reviews/energy-casino/":"review","/reviews/national-casino/":"review","/reviews/roby-casino/":"review","/reviews/sol-casino/":"review","/reviews/winwin-casino/":"review","/reviews/casino-x/":"review","/reviews/zet-casino/":"review","/reviews/ultra-casino/":"review","/reviews/irwin-casino/":"review","/reviews/sportaza-casino/":"review","/reviews/sg-casino/":"review","/reviews/nv-casino/":"review","/reviews/cashed-casino/":"review","/reviews/mr-bet/":"review","/reviews/wazamba-casino/":"review","/reviews/kajot/":"review","/reviews/jet-casino/":"review","/reviews/play-fortuna-casino/":"review","/reviews/wizebets/":"review","/reviews/rolling-slots/":"review","/reviews/slotspalace/":"review","/reviews/lilibet-casino/":"review","/reviews/rtbet-casino/":"review","/reviews/slotexo-casino/":"review","/reviews/bizzo/":"review","/reviews/stelario-casino/":"review","/reviews/spinanga/":"review","/reviews/888starz-casino/":"review","/reviews/rapid-casino/":"review","/reviews/smokace-casino/":"review","/reviews/need-for-spin/":"review","/reviews/spinsy-casino/":"review","/reviews/cashalot-casino/":"review","/reviews/winlegend-casino/":"review","/reviews/nomini/":"review","/reviews/winmachance/":"review","/reviews/total-casino/":"review","/reviews/22bet-casino/":"review","/reviews/betonred/":"review","/reviews/betflare-casino/":"review","/payments/revolut/":"payment","/payments/apple-pay/":"payment","/payments/maestro/":"payment","/payments/mifinity/":"payment","/payments/neosurf/":"payment","/payments/przelewy24/":"payment","/payments/payz/":"payment","/payments/skrill/":"payment","/payments/muchbetter/":"payment","/payments/neteller/":"payment","/payments/blik/":"payment","/payments/visa/":"payment","/payments/wplata-sms/":"payment","/payments/paysafecard/":"payment","/payments/google-play/":"payment","/payments/mastercard/":"payment","/payments/trustly/":"payment","/payments/jeton/":"payment","/payments/paypal/":"payment","/slots/sizzling-hot/":"slot","/slots/book-of-dead/":"slot","/news/jak-wygrac-w-zdrapke/":"article","/authors/jeyson-peterson/":"author","/polityka-cookies/":"service","/polityka-prywatnosci/":"service","/o-nas/":"service","/formularz-kontaktowy/":"service","/zagraniczne-kasyna-bez-depozytu/":"landing","/bonus-bez-obrotu/":"landing","/20-zl-bez-depozytu/":"landing","/25-zl-bez-depozytu/":"landing","/odpowiedzialna-gra/":"landing","/404/":"error"}
const hrefMap={"/":"index.html","/angielskie-kasyna/":"landing.html?slug=angielskie-kasyna","/50-euro-bez-depozytu/":"landing.html?slug=50-euro-bez-depozytu","/25-euro-bez-depozytu/":"landing.html?slug=25-euro-bez-depozytu","/ruletka-online/":"landing.html?slug=ruletka-online","/darmowe-kody-do-kasyn/":"landing.html?slug=darmowe-kody-do-kasyn","/automaty-do-gry-na-pieniadze/":"landing.html?slug=automaty-do-gry-na-pieniadze","/nowe-kasyna/":"landing.html","/100-euro-bez-depozytu/":"landing.html?slug=100-euro-bez-depozytu","/10-euro-bez-depozytu/":"landing.html?slug=10-euro-bez-depozytu","/prawdziwe-pieniadze/":"landing.html?slug=prawdziwe-pieniadze","/kasyno-zagraniczne/":"landing.html?slug=kasyno-zagraniczne","/aplikacja-kasyno/":"landing.html?slug=aplikacja-kasyno","/20-euro-bez-depozytu/":"landing.html?slug=20-euro-bez-depozytu","/kasyna-bez-konta/":"landing.html?slug=kasyna-bez-konta","/lotto-online/":"landing.html?slug=lotto-online","/kasyno-bez-weryfikacji/":"landing.html?slug=kasyno-bez-weryfikacji","/casino-depozyt-5-zl/":"landing.html?slug=casino-depozyt-5-zl","/7-euro-bez-depozytu/":"landing.html?slug=7-euro-bez-depozytu","/5-euro-bez-depozytu/":"landing.html?slug=5-euro-bez-depozytu","/bonusy-kasyno/":"landing.html?slug=bonusy-kasyno","/casino-depozyt-10-zl/":"landing.html?slug=casino-depozyt-10-zl","/mobilne-kasyna/":"landing.html?slug=mobilne-kasyna","/kasyno-z-minimalnym-depozytem/":"landing.html?slug=kasyno-z-minimalnym-depozytem","/live-casino/":"landing.html?slug=live-casino","/sloty-z-owocami/":"landing.html?slug=sloty-z-owocami","/kasyno-z-depozytem-1-zl/":"landing.html?slug=kasyno-z-depozytem-1-zl","/gra-w-kosci/":"landing.html?slug=gra-w-kosci","/hot-spot/":"landing.html?slug=hot-spot","/100-darmowych-spinow/":"landing.html?slug=100-darmowych-spinow","/kasyno-w-zlotowkach/":"landing.html?slug=kasyno-w-zlotowkach","/gry-hazardowe-online/":"landing.html?slug=gry-hazardowe-online","/15-euro-bez-depozytu/":"landing.html?slug=15-euro-bez-depozytu","/50-zl-bez-depozytu/":"landing.html?slug=50-zl-bez-depozytu","/50-darmowych-spinow/":"landing.html?slug=50-darmowych-spinow","/minimalny-depozyt-20-zl/":"landing.html?slug=minimalny-depozyt-20-zl","/kasyna-online-w-niemczech/":"landing.html?slug=kasyna-online-w-niemczech","/poker-online/":"landing.html?slug=poker-online","/bonus-bez-depozytu-w-kasynie-online/":"landing.html?slug=bonus-bez-depozytu-w-kasynie-online","/20-darmowych-spinow/":"landing.html?slug=20-darmowych-spinow","/60-darmowych-spinow/":"landing.html?slug=60-darmowych-spinow","/darmowe-spiny-za-rejestracje/":"landing.html?slug=darmowe-spiny-za-rejestracje","/darmowe-automaty-do-gry/":"landing.html?slug=darmowe-automaty-do-gry","/kasyno-online-holandia/":"landing.html?slug=kasyno-online-holandia","/sloty-777/":"landing.html?slug=sloty-777","/bonusy-urodzinowe/":"landing.html?slug=bonusy-urodzinowe","/darmowe-spiny/":"landing.html?slug=darmowe-spiny","/zdrapki-online/":"landing.html?slug=zdrapki-online","/100-zl-bez-depozytu/":"landing.html?slug=100-zl-bez-depozytu","/licencjonowane-kasyno/":"landing.html?slug=licencjonowane-kasyno","/kasyno-bitcoin-i-crypto/":"landing.html?slug=kasyno-bitcoin-i-crypto","/reviews/slotoro-casino/":"review.html","/reviews/all-right-casino/":"review.html?slug=all-right-casino","/reviews/bison/":"review.html?slug=bison","/reviews/verde-casino/":"review.html?slug=verde-casino","/reviews/mostbet/":"review.html?slug=mostbet","/reviews/lamabet-kasyno/":"review.html?slug=lamabet-kasyno","/reviews/fieryplay-casino/":"review.html?slug=fieryplay-casino","/reviews/billybets-casino/":"review.html?slug=billybets-casino","/reviews/slotuna-casino/":"review.html?slug=slotuna-casino","/reviews/gamblezen-casino/":"review.html?slug=gamblezen-casino","/reviews/fs-casino/":"review.html?slug=fs-casino","/reviews/lolajack-casino/":"review.html?slug=lolajack-casino","/reviews/spinbetter-casino/":"review.html?slug=spinbetter-casino","/reviews/snatch-casino/":"review.html?slug=snatch-casino","/reviews/fonbet-casino/":"review.html?slug=fonbet-casino","/reviews/spinline-casino/":"review.html?slug=spinline-casino","/reviews/5gringos-casino/":"review.html?slug=5gringos-casino","/reviews/icecasino/":"review.html?slug=icecasino","/reviews/voxcasino/":"review.html?slug=voxcasino","/reviews/booi-casino/":"review.html?slug=booi-casino","/reviews/lazybar-casino/":"review.html?slug=lazybar-casino","/reviews/spincitycasino/":"review.html?slug=spincitycasino","/reviews/slottica-casino/":"review.html?slug=slottica-casino","/reviews/spin-bounty/":"review.html?slug=spin-bounty","/reviews/casino-lemon/":"review.html?slug=casino-lemon","/reviews/malina-casino/":"review.html?slug=malina-casino","/reviews/slottyway-casino/":"review.html?slug=slottyway-casino","/reviews/birdspin-casino/":"review.html?slug=birdspin-casino","/reviews/romibet-casino/":"review.html?slug=romibet-casino","/reviews/sportuna-casino/":"review.html?slug=sportuna-casino","/reviews/jetton-casino/":"review.html?slug=jetton-casino","/reviews/stonevegas-casino/":"review.html?slug=stonevegas-casino","/reviews/lolly-spins-casino/":"review.html?slug=lolly-spins-casino","/reviews/vavada-casino/":"review.html?slug=vavada-casino","/reviews/novajackpot-casino/":"review.html?slug=novajackpot-casino","/reviews/fireball-casino/":"review.html?slug=fireball-casino","/reviews/luckybird/":"review.html?slug=luckybird","/reviews/v-vegas/":"review.html?slug=v-vegas","/reviews/wildwinz-casino/":"review.html?slug=wildwinz-casino","/reviews/magic365/":"review.html?slug=magic365","/reviews/playio-casino/":"review.html?slug=playio-casino","/reviews/rockyspin-casino/":"review.html?slug=rockyspin-casino","/reviews/bethall-casino/":"review.html?slug=bethall-casino","/reviews/super-cat/":"review.html?slug=super-cat","/reviews/ggbet/":"review.html?slug=ggbet","/reviews/hitnspin-casino/":"review.html?slug=hitnspin-casino","/reviews/roostino-casino/":"review.html?slug=roostino-casino","/reviews/immerion-casino/":"review.html?slug=immerion-casino","/reviews/myempire-casino/":"review.html?slug=myempire-casino","/reviews/spinamba/":"review.html?slug=spinamba","/reviews/iwild-casino/":"review.html?slug=iwild-casino","/reviews/dazardbet-casino/":"review.html?slug=dazardbet-casino","/reviews/bdm-bet/":"review.html?slug=bdm-bet","/reviews/seven-casino/":"review.html?slug=seven-casino","/reviews/hellspin-casino/":"review.html?slug=hellspin-casino","/reviews/justbit/":"review.html?slug=justbit","/reviews/gxmble-casino/":"review.html?slug=gxmble-casino","/reviews/xon-bet-casino/":"review.html?slug=xon-bet-casino","/reviews/ritzo-casino/":"review.html?slug=ritzo-casino","/reviews/hotslots-casino/":"review.html?slug=hotslots-casino","/reviews/librabet-casino/":"review.html?slug=librabet-casino","/reviews/bruce-bet-casino/":"review.html?slug=bruce-bet-casino","/reviews/rabona-casino/":"review.html?slug=rabona-casino","/reviews/vulkan-vegas-casino/":"review.html?slug=vulkan-vegas-casino","/reviews/ninecasino/":"review.html?slug=ninecasino","/reviews/20bet-casino/":"review.html?slug=20bet-casino","/reviews/burancasino/":"review.html?slug=burancasino","/reviews/pan-kasyno/":"review.html?slug=pan-kasyno","/reviews/quickwin-casino/":"review.html?slug=quickwin-casino","/reviews/energy-casino/":"review.html?slug=energy-casino","/reviews/national-casino/":"review.html?slug=national-casino","/reviews/roby-casino/":"review.html?slug=roby-casino","/reviews/sol-casino/":"review.html?slug=sol-casino","/reviews/winwin-casino/":"review.html?slug=winwin-casino","/reviews/casino-x/":"review.html?slug=casino-x","/reviews/zet-casino/":"review.html?slug=zet-casino","/reviews/ultra-casino/":"review.html?slug=ultra-casino","/reviews/irwin-casino/":"review.html?slug=irwin-casino","/reviews/sportaza-casino/":"review.html?slug=sportaza-casino","/reviews/sg-casino/":"review.html?slug=sg-casino","/reviews/nv-casino/":"review.html?slug=nv-casino","/reviews/cashed-casino/":"review.html?slug=cashed-casino","/reviews/mr-bet/":"review.html?slug=mr-bet","/reviews/wazamba-casino/":"review.html?slug=wazamba-casino","/reviews/kajot/":"review.html?slug=kajot","/reviews/jet-casino/":"review.html?slug=jet-casino","/reviews/play-fortuna-casino/":"review.html?slug=play-fortuna-casino","/reviews/wizebets/":"review.html?slug=wizebets","/reviews/rolling-slots/":"review.html?slug=rolling-slots","/reviews/slotspalace/":"review.html?slug=slotspalace","/reviews/lilibet-casino/":"review.html?slug=lilibet-casino","/reviews/rtbet-casino/":"review.html?slug=rtbet-casino","/reviews/slotexo-casino/":"review.html?slug=slotexo-casino","/reviews/bizzo/":"review.html?slug=bizzo","/reviews/stelario-casino/":"review.html?slug=stelario-casino","/reviews/spinanga/":"review.html?slug=spinanga","/reviews/888starz-casino/":"review.html?slug=888starz-casino","/reviews/rapid-casino/":"review.html?slug=rapid-casino","/reviews/smokace-casino/":"review.html?slug=smokace-casino","/reviews/need-for-spin/":"review.html?slug=need-for-spin","/reviews/spinsy-casino/":"review.html?slug=spinsy-casino","/reviews/cashalot-casino/":"review.html?slug=cashalot-casino","/reviews/winlegend-casino/":"review.html?slug=winlegend-casino","/reviews/nomini/":"review.html?slug=nomini","/reviews/winmachance/":"review.html?slug=winmachance","/reviews/total-casino/":"review.html?slug=total-casino","/reviews/22bet-casino/":"review.html?slug=22bet-casino","/reviews/betonred/":"review.html?slug=betonred","/reviews/betflare-casino/":"review.html?slug=betflare-casino","/payments/revolut/":"payment.html?slug=revolut","/payments/apple-pay/":"payment.html?slug=apple-pay","/payments/maestro/":"payment.html?slug=maestro","/payments/mifinity/":"payment.html?slug=mifinity","/payments/neosurf/":"payment.html?slug=neosurf","/payments/przelewy24/":"payment.html?slug=przelewy24","/payments/payz/":"payment.html?slug=payz","/payments/skrill/":"payment.html?slug=skrill","/payments/muchbetter/":"payment.html?slug=muchbetter","/payments/neteller/":"payment.html?slug=neteller","/payments/blik/":"payment.html","/payments/visa/":"payment.html?slug=visa","/payments/wplata-sms/":"payment.html?slug=wplata-sms","/payments/paysafecard/":"payment.html?slug=paysafecard","/payments/google-play/":"payment.html?slug=google-play","/payments/mastercard/":"payment.html?slug=mastercard","/payments/trustly/":"payment.html?slug=trustly","/payments/jeton/":"payment.html?slug=jeton","/payments/paypal/":"payment.html?slug=paypal","/slots/sizzling-hot/":"slot.html?slug=sizzling-hot","/slots/book-of-dead/":"slot.html","/news/jak-wygrac-w-zdrapke/":"article.html","/authors/jeyson-peterson/":"author.html","/polityka-cookies/":"service.html?slug=polityka-cookies","/polityka-prywatnosci/":"service.html?slug=polityka-prywatnosci","/o-nas/":"service.html","/formularz-kontaktowy/":"service.html?slug=formularz-kontaktowy","/zagraniczne-kasyna-bez-depozytu/":"landing.html?slug=zagraniczne-kasyna-bez-depozytu","/bonus-bez-obrotu/":"landing.html?slug=bonus-bez-obrotu","/20-zl-bez-depozytu/":"landing.html?slug=20-zl-bez-depozytu","/25-zl-bez-depozytu/":"landing.html?slug=25-zl-bez-depozytu","/odpowiedzialna-gra/":"landing.html?slug=odpowiedzialna-gra","/404/":"404.html"}
function hrefFor(u){return Object.hasOwn(hrefMap,u)?hrefMap[u]:'404.html'}
function resolveSlug(view,slug){
 if(slug===null)return samples[view]
 return Object.keys(pageTypes).find(u=>pageTypes[u]===view && u.split('/').filter(Boolean).at(-1)===slug)
}

const viewTypes=Object.keys(templates)
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
const safeJson=data=>JSON.stringify(data).replaceAll('<','\\u003c')
function pathOf(url){
 if(typeof url!=='string'||!/^\/(?!\/)/.test(url)||/[\\#?\s]/.test(url))throw Error('Expected an internal CMS path: '+url)
 return url
}
function fill(source,values){
 return source.replace(/\{\{\{(\w+)\}\}\}|\{\{(\w+)\}\}/g,(_,component,text)=>{
  if(!Object.hasOwn(values,component||text))throw Error('Missing field '+(component||text))
  return component ? values[component] : esc(values[text])
 })
}
const paths = {
  chevron:'M6 9l6 6 6-6',
  menu:'M3 6h18M3 12h18M3 18h18', close:'M5 5l14 14M19 5L5 19',
  calendar:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM7.5 3v4m9-4v4M3 10h18m-13.5 4h1m3.5 0h1m3.5 0h1m-10 3.5h1m3.5 0h1',
  list:'M9 6h12M9 12h12M9 18h12M3 6h1M3 12h1M3 18h1',
  gift:'M3 9h18v4H3zM5 13v8h14v-8M12 9v12M12 9C1 9 5 0 9 4q2 2 3 5Zm0 0c11 0 7-9 3-5q-2 2-3 5Z',
  star:'m12 2 3 6.5 7 1-5.1 5 1.2 7-6.1-3.4-6.1 3.4 1.2-7L2 9.5l7-1Z',
  shield:'M12 2q4 3 9 3v6q0 7-9 11-9-4-9-11V5q5 0 9-3ZM8 12l3 3 5-6',
  check:'M4 13l5 5L20 6',plus:'M5 12h14M12 5v14',minus:'M5 12h14',
  book:'M12 6q-4-3-10-2v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15',
  home:'M2 11 12 3l10 8m-17-2v12h5v-7h4v7h5V9',
  info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 11v5m0-9v.3',
  card:'M5 4h14q3 0 3 3v10q0 3-3 3H5q-3 0-3-3V7q0-3 3-3ZM2 9h20M6 15h4',
  wallet:'M20 9V7H4q-2 0-2-2v13q0 3 3 3h15V16M2 5q0-1.5 2-2h13v4m5 3h-6a3 3 0 0 0 0 6h6Zm-5.5 3h.5',
  dice:'M7 3h10q4 0 4 4v10q0 4-4 4H7q-4 0-4-4V7q0-4 4-4Zm0 5h.8m8.4 0h.8M7 16h.8m8.4 0h.8m-5.4-4h.8',
  trophy:'M6 4h12v5q0 6-6 7-6-1-6-7V4Zm0 2H2q0 7 5 7m11-7h4q0 7-5 7m-5 3v5m-4 0h8',
  mail:'M3 5h18v14H3zM3 5l9 8 9-8'
}
function icon(id,size=20){return `<svg class="icon i-${id}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${id==='star'?'currentColor':'none'}" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[id]}"/></svg>`}
const chip=`<svg aria-hidden="true" viewBox="0 0 64 64" width="44" height="44"><circle cx="32" cy="32" r="31" fill="#df1132"/><circle cx="32" cy="32" r="27" fill="none" stroke="white" stroke-dasharray="9.42 18.854" stroke-width="6" transform="rotate(-10 32 32)"/><circle cx="32" cy="32" r="21.3" fill="none" stroke="white" stroke-width="2"/><path fill="#fff" d="M21 19h6.7v10.6L38 19h8L34.2 31 46 45h-8.5l-9.8-12v12H21Z"/></svg>`
function approvedUrl(value){
 if(typeof value!=='string'||!/^https:\/\//i.test(value.trim()))return ''
 try{
  const parsed=new URL(value.trim())
  return parsed.protocol==='https:'&&parsed.hostname&&!parsed.username&&!parsed.password?parsed.href:''
 }catch{return ''}
}
function rating(b){return `<span class="rate" aria-label="Ocena ${b.rating.toFixed(1).replace('.',',')} na 5"><span class="stars" aria-hidden="true">${Array.from({length:5},(_,i)=>`<span class="${i+1<=b.rating?'gold':i<b.rating?'half':''}">${icon('star',16)}</span>`).join('')}</span><strong>${b.rating.toFixed(1).replace('.',',')}</strong><small>/5</small></span>`}
function rank(n){let leaf=`<path fill="currentColor" d="M19 43C8 40 2 30 4 17q0 17 15 26M5 20q-4-7 2-12 1 7-2 12M5 26Q0 24 0 17q5 3 5 9M7 32Q0 30 0 24q6 2 7 8m4 6Q4 38 2 32q7 1 9 6m7 5q-6 2-11-3 7-1 11 3M5 25q-1-6 5-9 0 6-5 9m2 6q-2-6 4-9-1 6-4 9m4 6q-5-3-1-9 2 5 1 9m6 5q-6-2-5-8 4 3 5 8Z"/>`;return `<span class="rank r${n}">${n<=3?`<svg viewBox="0 0 52 48" aria-hidden="true">${leaf}<g transform="translate(52 0) scale(-1 1)">${leaf}</g></svg>`:''}${n}</span>`}

// CMS media URLs are root-relative paths or HTTPS addresses.
// The offline preview embeds the same local assets instead of making network requests.
function mediaSource(value){
 if(typeof value!=='string')return ''
 const url=value.trim()
 return /^\/(?!\/)/.test(url)&&!/[\\\s<>"\x00-\x1F]/.test(url)?url:approvedUrl(url)
}
function imageBase(site){
 return './'
}
function defaults(site,preview){
 const prefix=imageBase(site)
 return Object.fromEntries(['casino-logo.svg','cards.webp','avatar.svg','payment.svg','blik.svg'].map(file=>
  [file,preview&&site.embedded?.[file]||prefix+file]))
}
function avatarImage(author,assets){
 const url=mediaSource(author?.photo)||assets['avatar.svg']
 return '<img class="av" data-field="author.photo" width="46" height="46" src="'+esc(url)+'" alt="" data-fallback="avatar.svg">'
}

// The trusted article body is supplied by the CMS after sanitization.
function renderPage(views,page,site={},preview=false){
 if(!viewTypes.includes(page.type)||!page.title)throw Error('A supported type and title are required')
 const current=pathOf(page.path),single=preview
 const menus=site.menus||[],footerMenu=site.footer||[],labels=site.labels||{},sections=site.sections||[]
 const groups=site.groups||menus.map(m=>m[0])
 const privacyUrl=site.privacyUrl||'/polityka-prywatnosci/',cookiesUrl=site.cookiesUrl||'/polityka-cookies/'
 const safeUrl=site.safeUrl||'/odpowiedzialna-gra/'
 const partners=site.partners||{}
 const assets=defaults(site,preview)
 const media=(value,file)=>mediaSource(value)||assets[file]
 function logoOf(brand){
  return mediaSource(brand?.logo)||mediaSource(site.brandLogos?.[brand?.slug])||assets['casino-logo.svg']
 }
 function logoTag(brand,alt='',lazy=false){
  return '<img class="logoBox" data-field="brand.logo" width="320" height="160" src="'+esc(logoOf(brand))+
   '" alt="'+esc(alt)+'" data-fallback="casino-logo.svg"'+(lazy?' loading="lazy"':'')+'>'
 }
 const label=u=>labels[u]||u
 function link(u,text=esc(label(u)),cl=''){
  pathOf(u)
  return `<a href="${esc(hrefFor(u))}" class="${cl}" data-route="${esc(u)}">${text}</a>`
 }
function wordmark(){return link('/',chip+'<span>POLSKIE<small>KASYNO ONLINE</small></span>','wordmark')}
function header(){return `<a href="#main" class="skip">Przejdź do treści</a><header class="siteHead"><div class="wrap headerin">${wordmark()}
<nav id="mainnav" aria-label="Menu główne">${menus.map(([name,ic,urls],i)=>`<details class="navItem ${current!=='/'&&page.group===i?'active':''}"><summary>${esc(name)} ${icon('chevron',15)}</summary><div class="drop">${urls.map(u=>link(u)).join('')}${sections[i]?.length?'<button data-catalog="'+i+'">Wszystkie strony w kategorii</button>':''}${i===0&&sections[5]?.length?'<button data-catalog="5">Recenzje kasyn</button>':''}</div></details>`).join('')}</nav>
<div class="headtools"><button type="button" class="round mailOpen" aria-haspopup="dialog" data-campaign="newsletter" aria-label="Newsletter" title="Newsletter">${icon('mail',20)}</button>${site.promo?`<button type="button" class="round giftOpen" aria-haspopup="dialog" data-campaign="bonus" aria-label="${esc(site.promo.label||'Bonus')}" title="${esc(site.promo.label||'Bonus')}">${icon('gift',20)}</button>`:''}<button id="burger"${menus.length?'':' hidden'} class="round" aria-expanded="false" aria-controls="mainnav" aria-label="Menu">${icon('menu',25)}</button></div></div></header>`}
function footer(){return `<footer><div class="wrap"><div class="footgrid"><div>${wordmark()}<p>Recenzje kasyn, porównania bonusów i przewodniki po płatnościach.</p></div>${footerMenu.map(([name,urls])=>`<div><b>${esc(name)}</b>${urls.map(u=>link(u)).join('')}</div>`).join('')}</div>
<div class="safety"><strong>18+</strong><p>Hazard wiąże się z ryzykiem utraty pieniędzy i uzależnienia. Możemy otrzymać prowizję, jeśli skorzystasz z linków partnerskich.</p></div>
<div class="credits"><span>© ${new Date().getFullYear()} Polskie Kasyno Online</span>${link(privacyUrl,'Polityka prywatności')}${link(cookiesUrl,'Polityka cookies')}<button data-campaign="newsletter" aria-haspopup="dialog">Newsletter</button>${sections.some(a=>a.length)?'<button data-catalog="all">Mapa serwisu</button>':''}</div></div></footer>`}
function faq(items){return heading('faq','Najczęściej zadawane pytania')+`<div class="faqs">${items.map(([q,a])=>`<details><summary>${esc(q)} ${icon('plus')}</summary><p>${esc(a)}</p></details>`).join('')}</div>`}
function article(html){const topicLinks=Array.from(html.matchAll(/<h2\b[^>]*\bid="([a-zA-Z0-9_-]+)"[^>]*>([\s\S]*?)<\/h2>/gi),a=>`<a href="#${a[1]}" data-jump="${a[1]}">${a[2].replace(/<[^>]*>/g,'')}</a>`).join('');return `<div class="articlegrid wrap"><article class="article">${html}</article><aside><div class="side"${topicLinks?'':' hidden'}><h3>${icon('list')}Spis treści</h3><nav class="toc" aria-label="Spis treści">${topicLinks}</nav></div><div class="warn">${icon('shield',23)}<div><b>Graj odpowiedzialnie</b><p>Hazard wiąże się z ryzykiem. Tylko dla osób pełnoletnich.</p>${link(safeUrl,'Zasady ochrony graczy')}</div></div></aside></div>`}
function newsletterContent(){
 return `<div class="campaignBody"><div class="mailIcon">${icon('mail',31)}</div>
 <h2 id="dialogTitle">Nowe bonusy w Twojej skrzynce</h2>
 <p>Otrzymuj e-maile o nowych promocjach, darmowych spinach i zmianach w rankingu.</p>
 <form id="newsletter"><label for="emailSignup">Adres e-mail</label>
 <input type="email" id="emailSignup" name="email" required autocomplete="email" maxlength="254" placeholder="twoj@email.pl">
 <div class="consent"><input id="acceptNews" type="checkbox" required name="consent" value="yes">
 <div><label for="acceptNews">Mam ukończone 18 lat i chcę otrzymywać newsletter.</label> ${link(privacyUrl,'Polityka prywatności')}</div></div>
 <button type="submit" class="btn">Zapisz się</button><div role="status" aria-live="polite"></div>
 </form><small>Możesz zrezygnować w każdej chwili.</small></div>`
}
 const heading=(id,text)=>`<h2 id="${id}">${esc(text)}</h2>`
 const validRating=b=>Number.isFinite(b.rating)&&b.rating>=0&&b.rating<=5
 const provider=brand=>approvedUrl(brand.partnerUrl)||approvedUrl(partners.brands?.[brand.slug])
 const promoDestination=(brand,promo)=>approvedUrl(promo.partnerUrl)||
   approvedUrl(partners.offers?.[brand.slug]?.[promo.key])||provider(brand)
 function cta(href,text,brand){
  const url=approvedUrl(href)
  if(!url)return preview?`<button class="btn partner" type="button" disabled>${esc(text)}</button>`:''
  return `<a class="btn partner" href="${esc(url)}" target="_blank" rel="sponsored nofollow noopener" aria-label="${esc(text)} – ${esc(brand)} (link partnerski)">${esc(text)}</a>`
 }
 function card(b,i){
  const url=b.url, title=esc(b.name)
  const label=b.offerLabel||'Bonus powitalny'
  const offer=b.offer?`<div class="deal"><div>${icon('gift',17)} ${esc(label)}</div><b>${esc(b.offer)}</b></div>`:
   `<div class="deal"><div>${icon('book',17)} W recenzji</div><b>Płatności i bonusy</b></div>`
  const main=(b.offer||provider(b))&&cta(provider(b),b.offer?'Odbierz bonus':'Przejdź do kasyna',b.name)
  const actions=main?`<div class="ctas">${main}${link(url,'Recenzja kasyna','reviewlink')}</div>`:
    `<div class="ctas profileLink">${link(url,'Zobacz recenzję','btn')}</div>`
  return `<article class="brandrow" data-brand="${i+1}">${rank(i+1)}
   ${link(url,logoTag(b,b.name,i>=3),'visual')}
   <div class="brandmain"><h3>${link(url,title)}</h3>${validRating(b)?rating(b):''}</div>
   ${offer}${actions}</article>`
 }
 function ranking(){
  const records=page.ranking
  if(!records?.length)return ''
  const rows=records.map(card)
  return `<section class="ranking wrap" id="ranking" data-component="global-vitrine">
   <div class="rankbar">${heading('lista-kasyn',page.rankingTitle||'Ranking kasyn online')}</div>
   <div id="rows">${rows.slice(0,10).join('')}</div>
   ${rows.length>10?`<div id="moreRows" hidden>${rows.slice(10).join('')}</div>
    <div class="more"><button class="tool" type="button" id="showMore" aria-controls="moreRows" aria-expanded="false"><span>Pokaż więcej kasyn</span>${icon('chevron',16)}</button></div>`:''}
  </section>`
 }
 const b=page.brand||{},name=page.title
 const author=page.author,authorLink=author?.url?link(author.url,esc(author.name)):''
 const tocButton=`<button type="button" class="tool" data-toc>${icon('list',18)} Spis treści</button>`
 function byline(){
  if(page.showMeta===false)return ''
  return `<div class="meta">
  ${author?.url?link(author.url,avatarImage(author,assets)+esc(author.name),'byline'):''}
  ${page.date?`<span class="date">${icon('calendar',16)}${esc(page.date)}</span>`:''}
  <button type="button" data-toc>${icon('list',18)} Spis treści ${icon('chevron',14)}</button></div>`
 }
 function promoList(){
  if(!b.bonuses?.length)return ''
  return heading('bonusy','Bonusy i promocje '+name)+
   `<div class="deals" data-component="brand-bonuses">${b.bonuses.map(item=>
   `<div>${logoTag(b,'',true)}<div><small>${esc(item.title)}</small><strong>${esc(item.amount)}</strong></div>
    ${cta(promoDestination(b,item),item.caption||'Odbierz bonus',name)}</div>`).join('')}</div>`
 }
 function offerBox(){
  const title=b.offer?'Bonus powitalny':name
  const action=(b.offer||provider(b))&&cta(provider(b),b.offer?'Odbierz bonus':'Przejdź do kasyna',name)
  return `<section class="offerbox"><small>${icon(b.offer?'gift':'book',20)} ${esc(title)}</small>
   <b>${esc(b.offer||'Oferta kasyna')}</b><p>${esc(b.detail||'Sprawdź dostępne płatności, zasady wypłat i bonusy.')}</p>
   ${action||link('/','Porównaj kasyna','btn')}</section>`
 }
 const crumb=Number.isInteger(page.group)&&sections[page.group]?.length?
  `<button data-catalog="${page.group}">${esc(groups[page.group])}</button> ${icon('chevron',13)}`:''
 const breadcrumbs=`<nav class="wrap crumbs" aria-label="Ścieżka nawigacji">${link('/','Strona główna')} ${icon('chevron',13)}${crumb}<span aria-current="page">${esc(name)}</span></nav>`
 const list=(entries,cls)=>`<div class="${cls}">${entries.map(e=>link(e.url,(cls==='pubs'?icon('book'):'')+esc(e.name))).join('')}</div>`
 let body=page.type==='review'?promoList():''
 if(page.type==='author'&&page.publications?.length)body+=heading('publikacje','Wybrane publikacje')+list(page.publications,'pubs')
 body+=page.contentHtml||''
 if(page.type==='payment'&&page.methods?.length)body+=heading('inne','Pozostałe metody płatności')+list(page.methods,'cloud')
 if(page.faq?.length)body+=faq(page.faq)
 if(page.related?.length)body+=heading('czytaj','Czytaj także')+list(page.related,'related')
 const heroImage=mediaSource(page.heroImage)||media(site.heroImage,'cards.webp')
 const paymentMethods=b.payments?.length?`<div class="paymentchips"><b>Metody płatności</b>${b.payments.map(m=>link(m.url,esc(m.name))).join('')}</div>`:''
 const html=fill(views[page.type],{
  title:name,intro:page.intro||'',year:page.year?`<em>${esc(page.year)}</em>`:'',
  brandLogo:logoOf(b),brandName:b.name||name,heroImage,heroAlt:page.heroAlt||'',
  hideArt:page.showHero===false?'hidden':'',
  authorPhoto:media(author?.photo||page.photo,'avatar.svg'),
  methodName:page.method||name,paymentLogo:media(page.paymentLogo,page.method==='BLIK'?'blik.svg':'payment.svg'),
  breadcrumbs,byline:byline(),tocButton,author:authorLink?`<p>Autor · ${authorLink}</p>`:'',
  rating:validRating(b)?rating(b):'',paymentMethods,offerBox:page.type==='review'?offerBox():'',
  ranking:ranking(),article:body?article(body):''
 })
 const promo=site.promo
 const promoHref=promo?promoDestination(promo,promo):''
 function bonusContent(){
  if(!promo)return ''
  const action=promoHref?cta(promoHref,promo.caption||'Odbierz bonus',promo.name):
    current===promo.url&&b.bonuses?.length?'<button class="btn" data-jump="bonusy">Zobacz bonusy</button>':
    link(promo.url||'/','Zobacz bonusy '+esc(promo.name),'btn')
  const source=promo.slug && (page.brand?.slug===promo.slug?page.brand:page.ranking?.find(item=>item.slug===promo.slug))
  const owner={...source,...promo,logo:mediaSource(promo.logo)||source?.logo}
  return `<div class="promoArt">
   <div class="offerLabel">${icon('gift',18)} ${esc(promo.name)} · ${esc(promo.label)}</div>
   ${logoTag(owner)}
   <img class="promoCards" data-field="site.promo.image" width="1660" height="948"
        src="${esc(media(promo.image,'cards.webp'))}" data-fallback="cards.webp" alt="">
  </div>
  <div class="campaignBody">
   <h2 id="dialogTitle"><em>${esc(promo.title)}</em> ${esc(promo.subtitle)}</h2>
   <p>${esc(promo.description)}</p>${action}<small>18+ · Graj odpowiedzialnie</small></div>`
 }
 const config={
  imageBase:imageBase(site),route:current,mode:single?'preview':'cms',groups,
  sections:sections.map(a=>a.map(u=>[pathOf(u),label(u)])),
  newsletterUrl:approvedUrl(partners.newsletterUrl),email:partners.email||'',
  auto:partners.automaticPopups&&page.allowPopups!==false?(page.type==='home'?(promoHref?'bonus':''):(approvedUrl(partners.newsletterUrl)?'newsletter':'')):''
 }
 return header()+`<main id="main" data-view="${page.type}">${html}</main>`+footer()+
  `<dialog aria-labelledby="dialogTitle" id="popup"></dialog>
  <template id="popup-close"><button type="button" aria-label="Zamknij" class="round" data-close>${icon('close',21)}</button></template>
  ${promo?'<template id="popup-bonus">'+bonusContent()+'</template>':''}
  <template id="popup-newsletter">${newsletterContent()}</template>
  <script type="application/json" id="site-config">${safeJson(config)}</script>`
}

const pages=[["/","Homepage"],["/angielskie-kasyna/","Internal Page"],["/50-euro-bez-depozytu/","Internal Page"],["/25-euro-bez-depozytu/","Internal Page"],["/ruletka-online/","Internal Page"],["/darmowe-kody-do-kasyn/","Internal Page"],["/automaty-do-gry-na-pieniadze/","Internal Page"],["/nowe-kasyna/","Internal Page"],["/100-euro-bez-depozytu/","Internal Page"],["/10-euro-bez-depozytu/","Internal Page"],["/prawdziwe-pieniadze/","Internal Page"],["/kasyno-zagraniczne/","Internal Page"],["/aplikacja-kasyno/","Internal Page"],["/20-euro-bez-depozytu/","Internal Page"],["/kasyna-bez-konta/","Internal Page"],["/lotto-online/","Internal Page"],["/kasyno-bez-weryfikacji/","Internal Page"],["/casino-depozyt-5-zl/","Internal Page"],["/7-euro-bez-depozytu/","Internal Page"],["/5-euro-bez-depozytu/","Internal Page"],["/bonusy-kasyno/","Internal Page"],["/casino-depozyt-10-zl/","Internal Page"],["/mobilne-kasyna/","Internal Page"],["/kasyno-z-minimalnym-depozytem/","Internal Page"],["/live-casino/","Internal Page"],["/sloty-z-owocami/","Internal Page"],["/kasyno-z-depozytem-1-zl/","Internal Page"],["/gra-w-kosci/","Internal Page"],["/hot-spot/","Internal Page"],["/100-darmowych-spinow/","Internal Page"],["/kasyno-w-zlotowkach/","Internal Page"],["/gry-hazardowe-online/","Internal Page"],["/15-euro-bez-depozytu/","Internal Page"],["/50-zl-bez-depozytu/","Internal Page"],["/50-darmowych-spinow/","Internal Page"],["/minimalny-depozyt-20-zl/","Internal Page"],["/kasyna-online-w-niemczech/","Internal Page"],["/poker-online/","Internal Page"],["/bonus-bez-depozytu-w-kasynie-online/","Internal Page"],["/20-darmowych-spinow/","Internal Page"],["/60-darmowych-spinow/","Internal Page"],["/darmowe-spiny-za-rejestracje/","Internal Page"],["/darmowe-automaty-do-gry/","Internal Page"],["/kasyno-online-holandia/","Internal Page"],["/sloty-777/","Internal Page"],["/bonusy-urodzinowe/","Internal Page"],["/darmowe-spiny/","Internal Page"],["/zdrapki-online/","Internal Page"],["/100-zl-bez-depozytu/","Internal Page"],["/licencjonowane-kasyno/","Internal Page"],["/kasyno-bitcoin-i-crypto/","Internal Page"],["/reviews/slotoro-casino/","Casino Review"],["/reviews/all-right-casino/","Casino Review"],["/reviews/bison/","Casino Review"],["/reviews/verde-casino/","Casino Review"],["/reviews/mostbet/","Casino Review"],["/reviews/lamabet-kasyno/","Casino Review"],["/reviews/fieryplay-casino/","Casino Review"],["/reviews/billybets-casino/","Casino Review"],["/reviews/slotuna-casino/","Casino Review"],["/reviews/gamblezen-casino/","Casino Review"],["/reviews/fs-casino/","Casino Review"],["/reviews/lolajack-casino/","Casino Review"],["/reviews/spinbetter-casino/","Casino Review"],["/reviews/snatch-casino/","Casino Review"],["/reviews/fonbet-casino/","Casino Review"],["/reviews/spinline-casino/","Casino Review"],["/reviews/5gringos-casino/","Casino Review"],["/reviews/icecasino/","Casino Review"],["/reviews/voxcasino/","Casino Review"],["/reviews/booi-casino/","Casino Review"],["/reviews/lazybar-casino/","Casino Review"],["/reviews/spincitycasino/","Casino Review"],["/reviews/slottica-casino/","Casino Review"],["/reviews/spin-bounty/","Casino Review"],["/reviews/casino-lemon/","Casino Review"],["/reviews/malina-casino/","Casino Review"],["/reviews/slottyway-casino/","Casino Review"],["/reviews/birdspin-casino/","Casino Review"],["/reviews/romibet-casino/","Casino Review"],["/reviews/sportuna-casino/","Casino Review"],["/reviews/jetton-casino/","Casino Review"],["/reviews/stonevegas-casino/","Casino Review"],["/reviews/lolly-spins-casino/","Casino Review"],["/reviews/vavada-casino/","Casino Review"],["/reviews/novajackpot-casino/","Casino Review"],["/reviews/fireball-casino/","Casino Review"],["/reviews/luckybird/","Casino Review"],["/reviews/v-vegas/","Casino Review"],["/reviews/wildwinz-casino/","Casino Review"],["/reviews/magic365/","Casino Review"],["/reviews/playio-casino/","Casino Review"],["/reviews/rockyspin-casino/","Casino Review"],["/reviews/bethall-casino/","Casino Review"],["/reviews/super-cat/","Casino Review"],["/reviews/ggbet/","Casino Review"],["/reviews/hitnspin-casino/","Casino Review"],["/reviews/roostino-casino/","Casino Review"],["/reviews/immerion-casino/","Casino Review"],["/reviews/myempire-casino/","Casino Review"],["/reviews/spinamba/","Casino Review"],["/reviews/iwild-casino/","Casino Review"],["/reviews/dazardbet-casino/","Casino Review"],["/reviews/bdm-bet/","Casino Review"],["/reviews/seven-casino/","Casino Review"],["/reviews/hellspin-casino/","Casino Review"],["/reviews/justbit/","Casino Review"],["/reviews/gxmble-casino/","Casino Review"],["/reviews/xon-bet-casino/","Casino Review"],["/reviews/ritzo-casino/","Casino Review"],["/reviews/hotslots-casino/","Casino Review"],["/reviews/librabet-casino/","Casino Review"],["/reviews/bruce-bet-casino/","Casino Review"],["/reviews/rabona-casino/","Casino Review"],["/reviews/vulkan-vegas-casino/","Casino Review"],["/reviews/ninecasino/","Casino Review"],["/reviews/20bet-casino/","Casino Review"],["/reviews/burancasino/","Casino Review"],["/reviews/pan-kasyno/","Casino Review"],["/reviews/quickwin-casino/","Casino Review"],["/reviews/energy-casino/","Casino Review"],["/reviews/national-casino/","Casino Review"],["/reviews/roby-casino/","Casino Review"],["/reviews/sol-casino/","Casino Review"],["/reviews/winwin-casino/","Casino Review"],["/reviews/casino-x/","Casino Review"],["/reviews/zet-casino/","Casino Review"],["/reviews/ultra-casino/","Casino Review"],["/reviews/irwin-casino/","Casino Review"],["/reviews/sportaza-casino/","Casino Review"],["/reviews/sg-casino/","Casino Review"],["/reviews/nv-casino/","Casino Review"],["/reviews/cashed-casino/","Casino Review"],["/reviews/mr-bet/","Casino Review"],["/reviews/wazamba-casino/","Casino Review"],["/reviews/kajot/","Casino Review"],["/reviews/jet-casino/","Casino Review"],["/reviews/play-fortuna-casino/","Casino Review"],["/reviews/wizebets/","Casino Review"],["/reviews/rolling-slots/","Casino Review"],["/reviews/slotspalace/","Casino Review"],["/reviews/lilibet-casino/","Casino Review"],["/reviews/rtbet-casino/","Casino Review"],["/reviews/slotexo-casino/","Casino Review"],["/reviews/bizzo/","Casino Review"],["/reviews/stelario-casino/","Casino Review"],["/reviews/spinanga/","Casino Review"],["/reviews/888starz-casino/","Casino Review"],["/reviews/rapid-casino/","Casino Review"],["/reviews/smokace-casino/","Casino Review"],["/reviews/need-for-spin/","Casino Review"],["/reviews/spinsy-casino/","Casino Review"],["/reviews/cashalot-casino/","Casino Review"],["/reviews/winlegend-casino/","Casino Review"],["/reviews/nomini/","Casino Review"],["/reviews/winmachance/","Casino Review"],["/reviews/total-casino/","Casino Review"],["/reviews/22bet-casino/","Casino Review"],["/reviews/betonred/","Casino Review"],["/reviews/betflare-casino/","Casino Review"],["/payments/revolut/","Payment Method"],["/payments/apple-pay/","Payment Method"],["/payments/maestro/","Payment Method"],["/payments/mifinity/","Payment Method"],["/payments/neosurf/","Payment Method"],["/payments/przelewy24/","Payment Method"],["/payments/payz/","Payment Method"],["/payments/skrill/","Payment Method"],["/payments/muchbetter/","Payment Method"],["/payments/neteller/","Payment Method"],["/payments/blik/","Payment Method"],["/payments/visa/","Payment Method"],["/payments/wplata-sms/","Payment Method"],["/payments/paysafecard/","Payment Method"],["/payments/google-play/","Payment Method"],["/payments/mastercard/","Payment Method"],["/payments/trustly/","Payment Method"],["/payments/jeton/","Payment Method"],["/payments/paypal/","Payment Method"],["/slots/sizzling-hot/","Slot Review"],["/slots/book-of-dead/","Slot Review"],["/news/jak-wygrac-w-zdrapke/","Blog Post"],["/authors/jeyson-peterson/","Author Page"],["/polityka-cookies/","Service Page"],["/polityka-prywatnosci/","Service Page"],["/o-nas/","Service Page"],["/formularz-kontaktowy/","Service Page"],["/zagraniczne-kasyna-bez-depozytu/","Internal Page"],["/bonus-bez-obrotu/","Internal Page"],["/20-zl-bez-depozytu/","Internal Page"],["/25-zl-bez-depozytu/","Internal Page"],["/odpowiedzialna-gra/","Internal Page"]]
const partners=/*PKO-CFG*/{"brands":{},"slotoro":{},"newsletterUrl":"","email":"","automaticPopups":false}/*PKO-END*/
const views={"author":"{{{breadcrumbs}}}\n\u003csection class=\"wrap innerhero\">\n  \u003cimg class=\"av big\" data-field=\"author.photo\" src=\"{{authorPhoto}}\" alt=\"{{title}}\"\n       width=\"192\" height=\"192\" data-fallback=\"avatar.svg\">\n  \u003cdiv>\n    \u003ch1>{{title}}\u003c/h1>\n    \u003cp>{{intro}}\u003c/p>\n  \u003c/div>\n\u003c/section>\n{{{article}}}\n","home":"\u003csection class=\"hero\">\n  \u003cdiv class=\"wrap intro\">\n    \u003cdiv class=\"lead\">\n      \u003ch1>{{title}} {{{year}}}\u003c/h1>\n      \u003cp>{{intro}}\u003c/p>\n      {{{byline}}}\n    \u003c/div>\n    \u003cdiv class=\"art\">\n      \u003cimg data-field=\"page.heroImage\" src=\"{{heroImage}}\" alt=\"{{heroAlt}}\"\n           width=\"1660\" height=\"948\" fetchpriority=\"high\" data-fallback=\"cards.webp\">\n    \u003c/div>\n  \u003c/div>\n\u003c/section>\n{{{ranking}}}\n{{{article}}}\n","landing":"{{{breadcrumbs}}}\n\u003csection class=\"wrap innerhero\">\n  \u003cdiv>\n    \u003ch1>{{title}}\u003c/h1>\n    \u003cp>{{intro}}\u003c/p>\n    {{{byline}}}\n  \u003c/div>\n  \u003cimg class=\"pageArt\" data-field=\"page.heroImage\" src=\"{{heroImage}}\" alt=\"{{heroAlt}}\"\n       width=\"1660\" height=\"948\" data-fallback=\"cards.webp\" {{{hideArt}}}>\n\u003c/section>\n{{{ranking}}}\n{{{article}}}\n","payment":"{{{breadcrumbs}}}\n\u003csection class=\"wrap innerhero\">\n  \u003cdiv>\n    \u003ch1>{{title}}\u003c/h1>\n    \u003cp>{{intro}}\u003c/p>\n    {{{byline}}}\n  \u003c/div>\n  \u003cimg class=\"paymentLogo\" data-field=\"page.paymentLogo\" src=\"{{paymentLogo}}\" alt=\"{{methodName}}\"\n       width=\"320\" height=\"160\" data-fallback=\"payment.svg\">\n\u003c/section>\n{{{ranking}}}\n{{{article}}}\n","review":"{{{breadcrumbs}}}\n\u003cdiv class=\"wrap reviewtop\">\n  \u003csection class=\"identity\">\n    \u003cimg class=\"logoBox\" data-field=\"brand.logo\" src=\"{{brandLogo}}\" alt=\"{{brandName}}\"\n         width=\"320\" height=\"160\" data-fallback=\"casino-logo.svg\">\n    \u003cdiv>\n      \u003ch1>{{title}}\u003c/h1>\n      {{{rating}}}\n      {{{author}}}\n    \u003c/div>\n    {{{paymentMethods}}}\n  \u003c/section>\n  {{{offerBox}}}\n\u003c/div>\n\u003cdiv class=\"wrap reviewnav\">{{{tocButton}}}\u003c/div>\n{{{article}}}\n","service":"{{{breadcrumbs}}}\n\u003csection class=\"wrap innerhero serviceHero\">\n  \u003cdiv>\n    \u003ch1>{{title}}\u003c/h1>\n    \u003cp>{{intro}}\u003c/p>\n  \u003c/div>\n\u003c/section>\n{{{article}}}","slot":"{{{breadcrumbs}}}\n\u003csection class=\"wrap innerhero slotHero\">\n  \u003cdiv>\n    \u003ch1>{{title}}\u003c/h1>\n    \u003cp>{{intro}}\u003c/p>\n  \u003c/div>\n  \u003cimg class=\"pageArt\" data-field=\"page.heroImage\" src=\"{{heroImage}}\" alt=\"{{heroAlt}}\"\n       width=\"1660\" height=\"948\" data-fallback=\"cards.webp\">\n\u003c/section>\n{{{article}}}","article":"{{{breadcrumbs}}}\n\u003csection class=\"wrap innerhero articleHero\">\n  \u003cdiv>\n    \u003ch1>{{title}}\u003c/h1>\n    \u003cp>{{intro}}\u003c/p>\n    {{{byline}}}\n  \u003c/div>\n  \u003cimg class=\"pageArt\" data-field=\"page.heroImage\" src=\"{{heroImage}}\" alt=\"{{heroAlt}}\"\n       width=\"1660\" height=\"948\" data-fallback=\"cards.webp\">\n\u003c/section>\n{{{article}}}","error":"\u003csection class=\"hero missing\">\n  \u003cdiv class=\"wrap intro\">\n    \u003cdiv class=\"lead\">\n      \u003cdiv class=\"errorCode\">404\u003c/div>\n      \u003ch1>Nie znaleźliśmy tej strony\u003c/h1>\n      \u003cp>Sprawdź adres lub wróć na stronę główną.\u003c/p>\n      \u003ca class=\"btn\" href=\"index.html\" data-route=\"/\">Wróć na stronę główną\u003c/a>\n    \u003c/div>\n    \u003cdiv class=\"art\">\n      \u003cimg data-field=\"page.heroImage\" src=\"{{heroImage}}\" alt=\"\" width=\"1660\" height=\"948\" fetchpriority=\"high\">\n    \u003c/div>\n  \u003c/div>\n\u003c/section>"}
const menus=[
 ['Kasyna online','trophy',['/','/nowe-kasyna/','/mobilne-kasyna/','/licencjonowane-kasyno/','/kasyno-zagraniczne/','/kasyno-w-zlotowkach/','/reviews/slotoro-casino/']],
 ['Bonusy','gift',['/bonusy-kasyno/','/bonus-bez-depozytu-w-kasynie-online/','/darmowe-spiny/','/50-darmowych-spinow/','/100-darmowych-spinow/','/bonus-bez-obrotu/']],
 ['Depozyty','wallet',['/kasyno-z-minimalnym-depozytem/','/kasyno-z-depozytem-1-zl/','/casino-depozyt-5-zl/','/casino-depozyt-10-zl/','/minimalny-depozyt-20-zl/']],
 ['Metody płatności','card',['/payments/blik/','/payments/revolut/','/payments/apple-pay/','/payments/visa/','/payments/mastercard/','/payments/paysafecard/']],
 ['Gry kasynowe','dice',['/gry-hazardowe-online/','/darmowe-automaty-do-gry/','/ruletka-online/','/poker-online/','/live-casino/','/slots/book-of-dead/','/slots/sizzling-hot/']]
]
const authorUrl='/authors/jeyson-peterson/', safeUrl='/odpowiedzialna-gra/', blik='/payments/blik/', firstReview='/reviews/slotoro-casino/'

const brands=[
 ['slotoro-casino','Slotoro Casino',5,'100% do 2 000 zł + 150 FS','Pierwszy depozyt w ciągu 60 minut od rejestracji'],
 ['fieryplay-casino','FieryPlay Casino',4,'Do 10 000 zł + 350 FS','Pakiet powitalny'],
 ['stonevegas-casino','Stonevegas Casino',4,'100% do 2 250 zł + 200 FS','Pakiet powitalny i Bonus Crab'],
 ['ggbet','GGbet Casino',4,'Do 200% bonusu + 100 FS','Pakiet powitalny'],
 ['lolajack-casino','LolaJack Casino',4,'400% do 67 500 zł + 400 FS','Pakiet powitalny'],
 ['roostino-casino','Roostino Casino',4.5,'100% do 2 250 zł + 200 FS','Pakiet powitalny'],
 ['22bet-casino','22Bet Casino',4,'100% do 1 300 zł','Pierwszy depozyt'],
 ['verde-casino','Verde Casino',4,'220 FS + 1 200 €','Pakiet powitalny'],
 ['nv-casino','NV Casino',4,'Do 100% + 100 FS','Pierwszy depozyt'],
 ['hitnspin-casino',"Hit’n’Spin Casino",4,'400% do 1 700 zł','Pakiet powitalny']
].map(([slug,name,rating,offer,detail],i)=>({slug,name,rating,offer,detail,id:i+1,url:'/reviews/'+slug+'/'}))
// Profiles that have a review page but no confirmed offer or rating.
for(const [slug,name] of [
 ['xon-bet-casino','XON Bet Casino'],
 ['fs-casino','FS Casino'],
 ['icecasino','IceCasino'],
 ['voxcasino','VoxCasino'],
 ['spinbetter-casino','SpinBetter Casino'],
 ['lolly-spins-casino','Lolly Spins Casino'],
 ['rockyspin-casino','Rockyspin Casino'],
 ['malina-casino','Malina Casino'],
 ['v-vegas','V. Vegas'],
 ['betflare-casino','Betflare Casino']
])brands.push({slug,name,id:brands.length+1,url:'/reviews/'+slug+'/'})
const labels={
 '/':'Ranking kasyn online','/aplikacja-kasyno/':'Aplikacje kasynowe','/kasyno-w-zlotowkach/':'Kasyno w złotówkach','/gry-hazardowe-online/':'Gry hazardowe online','/bonusy-kasyno/':'Bonusy kasynowe','/kasyno-z-minimalnym-depozytem/':'Minimalny depozyt','/kasyno-z-depozytem-1-zl/':'Depozyt 1 zł','/casino-depozyt-5-zl/':'Depozyt 5 zł','/casino-depozyt-10-zl/':'Depozyt 10 zł','/minimalny-depozyt-20-zl/':'Depozyt 20 zł','/kasyno-zagraniczne/':'Kasyna zagraniczne','/bonus-bez-depozytu-w-kasynie-online/':'Bonus bez depozytu','/licencjonowane-kasyno/':'Licencjonowane kasyna','/automaty-do-gry-na-pieniadze/':'Automaty do gry na pieniądze','/kasyna-online-w-niemczech/':'Kasyna online w Niemczech','/darmowe-kody-do-kasyn/':'Darmowe kody do kasyn','/sloty-z-owocami/':'Sloty z owocami','/kasyno-bitcoin-i-crypto/':'Bitcoin i kryptowaluty','/kasyno-online-holandia/':'Kasyna w Holandii','/prawdziwe-pieniadze/':'Gra na prawdziwe pieniądze','/gra-w-kosci/':'Gra w kości','/darmowe-spiny-za-rejestracje/':'Darmowe spiny za rejestrację','/odpowiedzialna-gra/':'Odpowiedzialna gra','/news/jak-wygrac-w-zdrapke/':'Jak wygrać w zdrapkę?','/slots/book-of-dead/':'Book of Dead','/slots/sizzling-hot/':'Sizzling Hot','/formularz-kontaktowy/':'Kontakt','/polityka-prywatnosci/':'Polityka prywatności',[authorUrl]:'Jeyson Peterson'
}
const paymentNames=['Revolut','Apple Pay','Maestro','MiFinity','Neosurf','Przelewy24','Payz','Skrill','MuchBetter','Neteller','BLIK','Visa','Wpłata SMS','Paysafecard','Google Play','Mastercard','Trustly','Jeton','PayPal']
pages.filter(p=>p[1]==='Payment Method').forEach(([u],i)=>labels[u]=paymentNames[i])
brands.forEach(b=>labels[b.url]=b.name)
const capitalize=s=>s.slice(0,1).toUpperCase()+s.slice(1)
function label(u){
 let s=u.split('/').filter(Boolean).pop()||''
 if(labels[u])return labels[u]
 if(u.startsWith('/reviews/')){
 const spell={mostbet:'MostBet',fs:'FS',spinbetter:'SpinBetter',icecasino:'IceCasino',voxcasino:'VoxCasino',spincitycasino:'SpinCity Casino',birdspin:'BirdSpin','5gringos':'5Gringos',v:'V.',xon:'XON',bm:'BM',sg:'SG',bdm:'BDM',iwild:'iWild',betflare:'Betflare',rtbet:'RTbet',hellspin:'HellSpin',ninecasino:'NineCasino',burancasino:'Buran Casino',myempire:'MyEmpire',winwin:'WinWin',betonred:'BetonRed',slotspalace:'SlotsPalace',novajackpot:'NovaJackpot'}
 return s.split('-').map(t=>spell[t]||capitalize(t)).join(' ')
 }
 return capitalize(s.replaceAll('-',' ').replace(/\bzl\b/g,'zł').replace('spinow','spinów'))
}
const typeByUrl=Object.fromEntries(pages)
function group(u){
 if(u===safeUrl||typeByUrl[u]==='Service Page'||typeByUrl[u]==='Author Page')return 6
 if(u.startsWith('/reviews/'))return 5
 if(u.startsWith('/payments/'))return 3
 if(/bonus|bez-depozytu|spin|kody/.test(u))return 1
 if(/depozyt/.test(u))return 2
 if(/slot|automat|gr[ay]-|ruletka|live-casino|zdrapk|lotto|hot-spot|poker/.test(u))return 4
 return 0
}
const groups=[...menus.map(m=>m[0]),'Recenzje kasyn','Redakcja']
const slotIds=['first','second-a','second-b','third','weekly','high-roller','cashback','no-deposit']
const link=(u,text=label(u),cl='')=>`<a href="${hrefFor(u)}" class="${cl}" data-route="${u}">${text}</a>`
const entry=url=>({name:label(url),url})
const author=entry(authorUrl)
const rankings=brands.map(b=>({...b,offerLabel:[1,7,9].includes(b.id)?'Bonus na pierwszy depozyt':'Bonus powitalny'}))
const site={embedded:{},menus,groups,partners:{...partners,offers:{...partners.offers,'slotoro-casino':partners.slotoro}},labels:Object.fromEntries(pages.map(([u])=>[u,label(u)])),sections:groups.map((_,i)=>pages.filter(([u])=>group(u)===i).map(([u])=>u)),
footer:[['Porównania',['/','/nowe-kasyna/','/bonusy-kasyno/',firstReview]],['Poradniki',[blik,'/kasyno-z-minimalnym-depozytem/','/gry-hazardowe-online/','/news/jak-wygrac-w-zdrapke/']],['Redakcja',['/o-nas/',authorUrl,'/formularz-kontaktowy/',safeUrl]]],
promo:{name:'Slotoro',url:firstReview,slug:'slotoro-casino',key:'no-deposit',label:'Bonus bez depozytu',title:'50 darmowych spinów',subtitle:'w Joker Stoker',description:'Potwierdź dane kontaktowe na koncie Slotoro, aby skorzystać z promocji.',caption:'Odbierz 50 spinów'}}
function heading(id,t){return `<h2 id="${id}">${t}</h2>`}
function faq(items){return heading('faq','Najczęściej zadawane pytania')+`<div class="faqs">${items.map(([q,a])=>`<details><summary>${q} ${icon('plus')}</summary><p>${a}</p></details>`).join('')}</div>`}
function pros(){return heading('plusy','Zalety i ograniczenia kasyn internetowych')+`<div class="pros">${[['Zalety','Polski interfejs','Możliwość rozliczeń w złotych','Dostęp z telefonu','Historia transakcji i limity wydatków'],['Ograniczenia','Ryzyko utraty pieniędzy','Możliwe opłaty za przewalutowanie','Dodatkowa weryfikacja danych','Ryzyko uzależnienia']].map(([title,...items],i)=>`<div><h3>${title}</h3>${items.map(x=>`<div>${icon(i?'minus':'plus',17)}${x}</div>`).join('')}</div>`).join('')}</div>`}
const commonFAQ=()=>[
 ['Jak czytać ranking kasyn online?','Sprawdź, co składa się na ocenę. Porównuj te same parametry, np. termin rozpatrzenia wypłaty, opłaty i możliwość ustawienia limitu. Sama pozycja w tabeli nie potwierdza uprawnień operatora.'],
 ['Jak sprawdzić legalność kasyna w Polsce?','Porównaj dokładną nazwę domeny i dane operatora z aktualnym wykazem Ministerstwa Finansów. Polska wersja językowa i płatności w złotych nie wystarczają do takiej oceny.'],
 ['Czy kasyna online obsługują BLIK?',`Dostępność zależy od operatora. Lista metod wpłat i lista metod wypłat mogą się różnić. Zobacz, co sprawdzić na stronie ${link(blik,'płatności BLIK')}.`],
 ['Co oznacza skrót FS?','Free spins to darmowe obroty w określonych grach. Przed aktywacją sprawdź termin ważności, limit wygranej i wymóg obrotu.'],
 ['Czy można wypłacić wirtualne środki z gry?','Nie. Wirtualne żetony służą do poznania mechaniki gry i nie mają wartości pieniężnej.']
]
function person(){return `<div class="profile">${avatarImage(author,defaults(site,true))}<div><strong>${link(authorUrl)}</strong><small>Ekspert w dziedzinie gier kasynowych</small></div></div>`}
function expert(){return heading('opinie','Opinie o polskich kasynach online')+`<section class="expert">${person()}<p>Opinie graczy mogą dostarczać informacji o jakości obsługi klienta, sprawności wypłat oraz sposobu naliczania opłat. Przy ich analizie warto zwracać uwagę na powtarzalność konkretnych problemów, np. dodatkowe koszty czy długi czas oczekiwania na odpowiedź.</p></section>`}
function table(head,rows){return `<div class="tablebox"><table><tbody><tr>${head.map(c=>`<th scope="col">${c}</th>`).join('')}</tr>${rows.map(row=>`<tr>${row.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`}
const comparison=()=>table(['Kryterium','Co porównać'],[['Operator','Nazwa spółki, domena i uprawnienia w Polsce'],[link('/kasyno-z-minimalnym-depozytem/','Depozyt'),'Minimum dla wybranej metody i waluta rachunku'],['Wypłaty','Limit transakcji, czas akceptacji i czas przelewu'],[link('/bonusy-kasyno/','Bonusy'),'Podstawa obrotu, termin ważności i ograniczenia'],[link(safeUrl,'Ochrona graczy'),'Limity wydatków, przerwy i samowykluczenie']])
function related(urls){return heading('czytaj','Czytaj także')+`<div class="related">${urls.map(u=>link(u,icon(menus[group(u)]?.[1]||'book',19)+label(u))).join('')}</div>`}
const slotOffers=[
 ['Standardowy bonus na pierwszy depozyt','100% do 2 000 zł + 100 FS'],['Drugi depozyt · wariant 1','75% do 2 000 zł + 50 FS'],['Drugi depozyt · wariant 2','125% do 4 000 zł + 75 FS'],['Trzeci depozyt','150% do 4 000 zł + 75 FS'],['Bonus tygodniowy','Do 150% + 100 FS'],['Bonus dla high rollerów','Do 100% i 8 000 zł'],['Cashback tygodniowy','Od 3% do 7%'],['Bonus bez depozytu','50 FS w Joker Stoker po potwierdzeniu danych kontaktowych']
]
const topicCopy=[
 ['Przy porównaniu operatorów sprawdź status prawny, obsługiwane waluty i zasady wypłat. Zobacz, co warto przeczytać w regulaminie jeszcze przed rejestracją.','Jak porównywać operatorów?','Przeczytaj regulamin serwisu. Zwróć uwagę na zasady rozpatrywania reklamacji i dostępność narzędzi do ustalania limitów.'],
 ['Porównaj zasady naliczania bonusów, terminy ważności i wymagania dotyczące obrotu. Te szczegóły decydują o tym, kiedy środki mogą być wypłacone.','Jak czytać regulamin promocji?','Sprawdź, czy obrót dotyczy samego bonusu, czy także wpłaty. Przy darmowych spinach uwzględnij wartość jednego obrotu oraz listę dostępnych gier.'],
 ['Minimalna kwota zależy od metody płatności. Porównaj limity w kasie, koszt przewalutowania i próg potrzebny do uruchomienia promocji.','Wpłata a próg bonusu','Minimalna wpłata i warunek aktywacji promocji to różne kwoty. W kasie sprawdź także, od jakiej sumy operator umożliwia wypłatę.'],
 [],
 ['Przeczytaj, jak działają poszczególne formaty gier, jakie informacje zawiera tabela wypłat i czym różni się gra na wirtualne żetony od gry na pieniądze.','Zasady i wersje gier','Opis gry powinien wskazywać jej dostawcę, wariant i zasady rozliczania wyniku. Nie przenoś parametrów z jednej wersji gry na inną.']
]
function reading(u){
 let title=label(u), main, desc, type=typeByUrl[u]
 if(type==='Slot Review'){
 desc='Karta gry • '+title+'. Zasady, symbole i tabela wypłat w jednym miejscu.'
 main=heading('gra','Jak czytać opis gry '+title+'?')+'<p>Przed porównaniem parametrów sprawdź nazwę dostawcy i wersję gry. Oznaczenia w tabeli wypłat pokazują układy symboli oraz sposób rozliczenia rundy.</p>'+table(['Parametr','Gdzie go szukać'],[['Wersja i dostawca','Informacje o grze'],['Symbole i ich funkcje','Tabela wypłat'],['RTP i zmienność','Regulamin danej wersji']])+faq([commonFAQ()[4],commonFAQ()[3]])+related(['/slots/sizzling-hot/','/slots/book-of-dead/','/darmowe-automaty-do-gry/'].filter(v=>v!==u))
 }else if(type==='Blog Post'){
 desc='Wynik zdrapki jest losowy. Numer kuponu, miejsce zakupu i pora dnia nie pozwalają przewidzieć wygranej.'
 main=heading('prawdopodobienstwo','Co oznacza szansa na wygraną?')+'<p>Jeśli wygrywa średnio co czwarta zdrapka, wśród czterech kolejnych kuponów może nie być żadnej wygranej. Statystyka opisuje całą pulę.</p>'+heading('nagrody','Wygrana a zysk')+'<p>Przy kuponie za 10 zł nagroda 10 zł zwraca koszt zakupu. W zestawieniu nagród warto rozróżnić zwrot stawki i dodatni wynik.</p>'+related(['/zdrapki-online/',safeUrl])
 }else if(u===authorUrl){
 desc='Ekspert w dziedzinie gier kasynowych. Recenzje operatorów, przejrzystość regulaminów oraz porównania metod płatności.'
 main=heading('oceny','Kryteria oceny')+comparison()
 }else if(u===safeUrl){
 desc='Hazard wiąże się z ryzykiem uzależnienia. Traktowanie gry jako sposobu na zarabianie lub odzyskanie strat może pogłębić problemy finansowe.'
 main=heading('limity','Limity i przerwy')+'<p>Jeśli gra zaczyna wpływać na budżet lub relacje z bliskimi, przerwij ją. Sprawdź narzędzia ograniczenia dostępu, w tym możliwość samowykluczenia.</p>'+heading('pomoc','Gdzie szukać wsparcia?')+'<p>Porozmawiaj z zaufaną osobą lub zwróć się do specjalisty terapii uzależnień. Gry hazardowe są przeznaczone dla dorosłych.</p>'
 }else if(u==='/formularz-kontaktowy/'){
 desc='Masz uwagę do recenzji? Wpisz nazwę strony i opisz, co wymaga sprawdzenia.'
 main=heading('kontakt','Wiadomość do redakcji')+`<form id="contact"><label>Twój e-mail<input type="email" required name="email" autocomplete="email" placeholder="adres@example.com"></label><label>Wiadomość<textarea name="message" rows="5" required maxlength="2000" placeholder="Opisz swoją uwagę"></textarea></label><button type="submit" class="btn">${partners.email?'Otwórz w poczcie':'Kopiuj wiadomość'}</button><p role="status"></p></form>`
 }else if(u==='/o-nas/'){
 desc='Polskie Kasyno Online to polskojęzyczny przewodnik po bonusach, metodach płatności i zasadach odpowiedzialnej gry.'
 main=heading('redakcja','Redakcja')+person()+heading('metodologia','Co sprawdzamy w recenzjach?')+comparison()
 }else{
 desc='Informacje o danych przetwarzanych podczas korzystania z serwisu Polskie Kasyno Online.'
 main=heading('dane','Dane w przeglądarce')+'<p>W ustawieniach przeglądarki możesz sprawdzić i usunąć dane witryny oraz zarządzać plikami cookie.</p>'+heading('formularz','Kontakt z redakcją')+'<p>W wiadomości podaj wyłącznie informacje potrzebne do udzielenia odpowiedzi. Nie dołączaj haseł, numerów kart ani skanów dokumentów.</p>'+heading('newsletter-info','Newsletter')+'<p>Po wyrażeniu zgody Twój adres e-mail służy do obsługi newslettera. Możesz zrezygnować z subskrypcji, korzystając z odnośnika w wiadomości.</p>'+heading('partnerzy','Linki partnerskie')+'<p>Po przejściu do serwisu partnera obowiązuje jego polityka prywatności. Partner może rejestrować przejścia w celu rozliczenia prowizji.</p>'
 }

 return {type:u===authorUrl?'author':'landing',title,intro:desc,contentHtml:main,showMeta:false,showHero:group(u)!==6,allowPopups:group(u)!==6,
 publications:u===authorUrl?['/',firstReview,blik].map(entry):[]}
}
function record(u){
 const model={path:u,group:group(u),date:'13.12.2026',author}
 if(u==='/')return {...model,type:'home',title:'Polskie kasyno online',year:'2026',intro:'Porównaj bonusy, metody płatności i limity wypłat. Sprawdź, jak oceniamy kasyna online i na co zwrócić uwagę przed wyborem operatora.',ranking:rankings,contentHtml:
  heading('kryteria','Jak oceniamy kasyna online?')+`<p>Wysokość bonusu to tylko jeden z elementów porównania. Najpierw sprawdź, kto prowadzi serwis i jakie zasady obowiązują przy wypłacie pieniędzy. Zwróć też uwagę na opłaty oraz dostępność narzędzi kontroli wydatków.</p>`+comparison()+expert()+pros()+faq(commonFAQ())+related([blik,'/nowe-kasyna/','/darmowe-spiny/','/ruletka-online/'])}
 if(u.startsWith('/reviews/')){
  const first=u===firstReview,name=label(u)
  const b={slug:u.split('/')[2],name,...brands.find(v=>v.url===u)}
  b.bonuses=first?slotOffers.map(([title,amount],i)=>({title,amount,key:slotIds[i],caption:i===6?'Odbierz cashback':'Odbierz bonus'})):b.offer?[{title:b.detail,amount:b.offer}]:[]
  if(first)b.payments=['visa','mastercard','skrill','neteller','mifinity','trustly'].map(x=>entry('/payments/'+x+'/'))
  return {...model,type:'review',title:name,brand:b,contentHtml:
   heading('operator','Operator i dostępność w Polsce')+`<p>Przed oceną serwisu ${name} warto porównać dane spółki w regulaminie z informacjami w oficjalnym wykazie. Nazwa marki może się różnić od nazwy podmiotu odpowiedzialnego za obsługę konta.</p>`+
 heading('platnosci','Depozyty i wypłaty')+`<p>Sprawdź, czy wybrana metoda obsługuje oba kierunki płatności. Czas weryfikacji konta i realizacji przelewu to dwa odrębne etapy. Warto uwzględnić je przy porównaniu terminów.</p>`+
 (first?table(['Metoda','Co sprawdzić'],[[link('/payments/visa/','Visa')+' i '+link('/payments/mastercard/','Mastercard'),'Obsługiwany typ karty i waluta'],[link('/payments/skrill/','Skrill')+', '+link('/payments/neteller/','Neteller')+', MiFinity','Zgodność danych konta i portfela'],[link('/payments/trustly/','Trustly'),'Lista banków i sposób zwrotu']]):comparison())+
 heading('obrot','Obrót i limity bonusu')+'<p>Procent bonusu określa relację do wpłaty, a wskazana kwota wyznacza maksymalną wartość. Osobno sprawdź, czy wymóg obrotu obejmuje sam bonus, czy także wpłatę. Liczba darmowych obrotów nie mówi, jaka jest wartość jednego obrotu.</p>'+faq([commonFAQ()[1],commonFAQ()[3],commonFAQ()[4]])+related([blik,'/darmowe-spiny/','/bonusy-kasyno/',safeUrl])}
 }
 if(u.startsWith('/payments/')){
 const method=label(u), name=u===blik?'Kasyno online BLIK':'Kasyno online – '+method
 const intro=u===blik?'Płatność BLIK potwierdzasz w aplikacji bankowej. Przy porównaniu serwisów sprawdź osobno dostępność wpłat, zasady wypłat i ewentualne limity.':'Sprawdź, jakie informacje o metodzie '+method+' powinny znaleźć się w kasie operatora. Porównaj walutę rozliczenia, limity transakcji i zasady wypłaty.'

 return {...model,type:'payment',method,title:name,intro,ranking:rankings,rankingTitle:'Porównanie ofert kasyn',
 methods:pages.filter(([v,t])=>v!==u&&t==='Payment Method').map(([v])=>entry(v)),contentHtml:
  heading('metoda',method+' – wpłaty i wypłaty')+`<p>Obecność logo ${method} przy wpłacie nie przesądza o sposobie wypłaty. Operator może wymagać weryfikacji danych oraz przelewu na rachunek należący do właściciela konta.</p>`+table(['Etap','Co sprawdzić'],[['Wpłata','Minimalna kwota i waluta transakcji'],['Potwierdzenie','Dane odbiorcy i kwota przed akceptacją'],['Wypłata','Obsługiwany rachunek i termin przelewu']])+faq([[`Czy każde kasyno obsługuje ${method}?`,'Nie. Dostępność zależy od operatora, kraju i rodzaju transakcji.'],['Czy obowiązują limity?','Porównaj ograniczenia operatora i dostawcy płatności. Limit jednorazowy może różnić się od dziennego.'],commonFAQ()[1]])}
 }
 if(typeByUrl[u]==='Internal Page'&&u!==safeUrl){
 const g=group(u), [desc,sub,copy]=topicCopy[g], name=label(u)
 const extra=g===4?['/slots/sizzling-hot/','/slots/book-of-dead/','/ruletka-online/','/poker-online/']:menus[g][2]

 return {...model,type:'landing',title:name,intro:desc,ranking:rankings,rankingTitle:'Porównanie kasyn online',icon:menus[g][1],contentHtml:
  heading('zasady',sub)+`<p>${copy}</p>`+comparison()+related(extra.filter(v=>v!==u).slice(0,4))+faq([commonFAQ()[0],commonFAQ()[1],commonFAQ()[g===1?3:g===4?4:2]])}
 }
 return {...model,...reading(u)}
}
function render(u){
 const model=u==='/404/'?{path:u,type:'error',title:'404',allowPopups:false}:record(u)
 model.type=pageTypes[u]
 if(model.type==='article')model.showMeta=true
 return renderPage(views,model,site,true)
}
function pageTitle(u){return u==='/'?'Polskie kasyno online 2026 – ranking i porównanie kasyn':(Object.hasOwn(typeByUrl,u)?label(u):'404')+' | Polskie Kasyno Online'}

function loadPage(){
 const current=document.querySelector('main[data-view]').dataset.view
 if(current==='error')return
 const query=new URLSearchParams(location.search)
 const slug=query.get('slug')
 const page=resolveSlug(current,slug)
 if(!page){ location.replace('404.html');return }
 if(page!==samples[current]){
   document.getElementById('app').innerHTML=render(page)
   document.title=pageTitle(page)
 }
}
loadPage()

;(()=>{'use strict'
let partners,current,single
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
function closeMenus(except){$$('details.navItem[open]').forEach(d=>{if(d!==except)d.open=false})}
function closeMenu(){closeMenus();$('#burger').setAttribute('aria-expanded','false');$('#mainnav').classList.remove('open')}
function modal(t,html){
 closeMenu();let d=$('#popup')
 d.className=''
 d.innerHTML=`<div class="popTop"><h2 id="dialogTitle">${esc(t)}</h2>${$('#popup-close').innerHTML}</div><div class="popBody">${html}</div>`
 if(!d.open)d.showModal()
 d.scrollTop=0
}
function catalog(g){
 const {groups,sections}=partners
 const list=urls=>'<div class="directory">'+urls.map(([u,t])=>`<a href="${esc(hrefFor(u))}" data-route="${esc(u)}">${esc(t)}</a>`).join('')+'</div>'
 if(g==='all')modal('Mapa serwisu',sections.map((items,i)=>items.length?`<section class="directoryBlock"><h3>${esc(groups[i])}</h3>${list(items)}</section>`:'').join(''))
 else modal(groups[+g],list(sections[+g]))
}
// The same native dialog is shared with the directory and table of contents.
const campaignSeenKey='pko-campaign-v1'
let campaignTimer=0,seenThisPage=false
function suppressCampaign(){
 clearTimeout(campaignTimer);seenThisPage=true
 try{sessionStorage.setItem(campaignSeenKey,'1')}catch{}
}
function scheduleCampaign(){
 clearTimeout(campaignTimer)
 if(seenThisPage||!partners.auto||typeof window==='undefined')return
 try{if(sessionStorage.getItem(campaignSeenKey))return}catch{}
 const kind=partners.auto
 campaignTimer=setTimeout(()=>{
  if(seenThisPage||document.hidden||$('#popup').open||$('#mainnav').classList.contains('open')||$('details.navItem[open]')||document.activeElement?.closest('input,textarea,select,[contenteditable]'))return
  showCampaign(kind)
 },25000)
}
async function subscribe(e){
 e.preventDefault()
 const form=e.currentTarget, status=form.querySelector('[role=status]'), btn=form.querySelector('button')
 if(btn.disabled||!form.reportValidity())return
 const url=partners.newsletterUrl
 const failure='Zapisy są chwilowo niedostępne. Spróbuj ponownie później.'
 if(!url){status.textContent=failure;return}
 const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),12000)
 btn.disabled=true;btn.textContent='Zapisywanie…';status.textContent=''
 try{
  const response=await fetch(url,{method:'POST',body:new FormData(form),signal:ctrl.signal,credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',headers:{Accept:'application/json'}})
  if(!response.ok)throw Error()
  const result=await response.json()
  if(result.success!==true)throw Error()
  form.innerHTML='<div class="confirmation" role="status" tabindex="-1">Dziękujemy! Sprawdź swoją skrzynkę e-mail.</div>'
  form.querySelector('.confirmation').focus()
 }catch{
  btn.disabled=false;btn.textContent='Zapisz się';status.textContent=failure
 }finally{clearTimeout(timer)}
}
function showCampaign(kind){
 const d=$('#popup')
 if(d.open)return
 closeMenu();suppressCampaign()
 d.className='campaign '+kind
 const source=$('#popup-'+kind)
 if(!source)return
 d.innerHTML=$('#popup-close').innerHTML+source.innerHTML
 d.querySelector('[data-close]').classList.add('closeCampaign')
 if(kind==='newsletter')d.querySelector('form').onsubmit=subscribe
 d.showModal();d.scrollTop=0
}

function toggleRanking(){
 const button=$('#showMore'), extra=$('#moreRows')
 const expand=extra.hidden
 extra.hidden=!expand
 button.setAttribute('aria-expanded',String(expand))
 button.querySelector('span').textContent=expand?'Pokaż mniej':'Pokaż więcej kasyn'
 if(expand){
  extra.querySelector('h3 a').focus({preventScroll:true})
  extra.scrollIntoView({block:'start'})
 }else{
  button.focus({preventScroll:true})
  button.scrollIntoView({block:'center',behavior:'instant'})
 }
}
function toc(){return $$('main h2[id]').map(h=>`<a href="#${esc(h.id)}" data-jump="${esc(h.id)}">${esc(h.textContent)}</a>`).join('')}
function jump(id){const h=document.getElementById(id);if(h){h.tabIndex=-1;h.focus({preventScroll:true});h.scrollIntoView({block:'start'})}}
// Handle unreachable CMS uploads once. Do not keep retrying a missing fallback.
function restoreMedia(img){
 const file=img?.dataset?.fallback
 if(!file||!partners?.imageBase||!['casino-logo.svg','avatar.svg','cards.webp','payment.svg','blik.svg'].includes(file))return
 const url=partners.imageBase+file
 if(img.getAttribute('src')===url)return
 delete img.dataset.fallback
 img.src=url
}
document.addEventListener('error',event=>restoreMedia(event.target),true)
function init(){
 const cfg=$('#site-config')
 if(!cfg)return
 partners=JSON.parse(cfg.textContent);current=partners.route;single=partners.mode==='preview'
 $$('img[data-fallback]').forEach(img=>{if(img.complete&&!img.naturalWidth)restoreMedia(img)})
 scheduleCampaign()
 const links=toc()
 if($('.toc')){$('.toc').innerHTML=links;$('.side').hidden=!links}
 $$('[data-toc]').forEach(b=>b.hidden=!links)
 if($('#showMore'))$('#showMore').onclick=toggleRanking
 if($('#contact'))$('#contact').onsubmit=async e=>{
  e.preventDefault()
  const form=e.currentTarget, msg=form.elements.message, email=form.elements.email.value
  const output=form.querySelector('[role=status]')
  const body=msg.value.trim()+'\n\n'+email
  if(!msg.value.trim()){msg.focus();output.textContent='Wpisz treść wiadomości.';return}
  if(partners.email){
   location.href='mailto:'+encodeURIComponent(partners.email).replace('%40','@')+'?subject=Polskie%20Kasyno%20Online&body='+encodeURIComponent(body)
  }else{
   try{await navigator.clipboard.writeText(body);output.textContent='Wiadomość skopiowana.'}
   catch{msg.focus();msg.select();output.textContent='Skopiuj zaznaczony tekst do swojej wiadomości e-mail.'}
  }
 }
 $('#popup').onclick=e=>{if(e.target===$('#popup')){let r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()}}
}
document.addEventListener('click',e=>{
 let x=e.target.closest('button,a,summary')
 closeMenus(e.target.closest('.navItem'))
 if(!e.target.closest('.siteHead'))closeMenu()
 if(!x)return
 let a=x.dataset
 if(a.route){closeMenu();if($('#popup').open)$('#popup').close();if(single&&a.route===current&&!e.metaKey&&!e.ctrlKey){e.preventDefault();window.scrollTo(0,0)}return}
 if(x.id==='burger'){let on=$('#mainnav').classList.toggle('open');x.setAttribute('aria-expanded',on)}
 if(a.close!=null)$('#popup').close()
 if(a.campaign)showCampaign(a.campaign)
 if(a.catalog)catalog(a.catalog)
 if(a.toc!=null)modal('Spis treści',`<nav class="toc">${toc()}</nav>`)
 if(a.jump||x.classList.contains('skip')){e.preventDefault();$('#popup').close();jump(a.jump||'main')}

})
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()})
document.addEventListener('pko:render',init)
init()
})()
})();
