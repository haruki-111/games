const L=require('./logic.js');const {CARDS}=L;
const TIER={kyubi:9,senbon:9,tenko:9,taisai:8,kuji:8,orenda:7,shugorei:7,reimyaku:7,fudou:6,kekkaimon:6,bakejutsu:6,nagi:6,onigoroshi:6,ashibarai:6,kiai:6,gouka:6,yomeiri:6,tamakui:5,rinkou:5,kagerou:5,hibimai:5,niren:5,ukenagashi:5,kenkekkai:5,chinkon:5,mikiri:4,bakashi:4,hiuchi:4,utsushimi:3,suzu:3,tatetsuki:3,utsu:1,mamori:1,hidama:2,muda:-5};
const incoming=S=>{const F=S.F;let s=0;F.en.forEach((e,i)=>{if(e.hp>0){const it=L.intentOf(S,F,i);if(it&&it.atk)s+=it.a*it.h}});return s};
function playTurn(S){const F=S.F;let guard=0;
 const blkOf=c=>{const d=CARDS[c.id],v=L.cardVal(c);if(d.t!=='def')return c.id==='bakashi'?v[1]:0;return (Array.isArray(v)?v[0]:v)+(F.p.st.dex||0)};
 const dmgOf=(c,i)=>{const d=CARDS[c.id],v=L.cardVal(c);if(d.t!=='atk')return 0;const m={niren:2,orenda:3,kuji:2}[c.id]||1;const b=Array.isArray(v)?v[0]:v;if(c.id==='tatetsuki')return F.p.blk;if(c.id==='senbon')return L.dmgCalcP(S,F,i,v)*F.p.en;if(c.id==='kyubi')return L.dmgCalcP(S,F,i,14+(F.p.st.str||0)*(v-1));return L.dmgCalcP(S,F,i,b)*m};
 while(!F.over&&guard++<40){const need=incoming(S)-F.p.blk;let best=-1,bs=-1e9,bt=null;
  // まず倒せる相手を探す
  F.hand.forEach((c,ci)=>{if(!L.canPlay(S,ci))return;const d=CARDS[c.id];const k=L.cardCost(c);let sc=-99,tgt=null;
   if(d.t==='pow'){sc=need>6?3:20+(TIER[c.id]||0)}
   else if(c.id==='reimyaku'||c.id==='suzu'||c.id==='bakejutsu'){sc=18}
   else if(c.id==='utsushimi'){sc=F.hand.some(h=>CARDS[h.id].t==='atk'&&h!==c&&L.cardCost(h)<=F.p.en-1)?12:-9}
   else if(d.t==='def'||c.id==='bakashi'||c.id==='yomeiri'){const b=blkOf(c);sc=need>0?6+Math.min(b,need)/Math.max(1,k)*.8:(c.id==='yomeiri'?3:-9);if(c.id==='bakashi'){tgt=F.en.findIndex(e=>e.hp>0)}}
   else if(d.t==='atk'||d.tg==='one'||d.tg==='all'){
     if(d.tg==='all'){let tot=0;F.en.forEach((e,i)=>{if(e.hp>0)tot+=Math.min(e.hp+e.blk,dmgOf(c,i)||5)});sc=tot/Math.max(1,k)*.5+1}
     else{F.en.forEach((e,i)=>{if(e.hp<=0)return;const dm=c.id==='gouka'?(e.st.burn||0):dmgOf(c,i);const it=L.intentOf(S,F,i);const kill=dm>=e.hp+e.blk;let v=Math.min(dm,e.hp+e.blk)/Math.max(1,k)*.5+(kill?6+(it&&it.atk?it.a*it.h*.4:0):0)+(c.id==='ashibarai'?2:0)+(c.id==='hidama'||c.id==='hiuchi'?1:0);if(v>sc){sc=v;tgt=i}})}
     if(c.id==='hibimai'||c.id==='taisai')sc=6;
     if(c.id==='chinkon'){const t=F.en.reduce((a,e)=>a+(e.hp>0?(e.st.burn||0):0),0);sc=t>=8?t*.6:-9}
     if(need>4&&sc<6)sc-=3}
   if(sc>bs){bs=sc;best=ci;bt=tgt}});
  if(best<0||bs<=0)break;L.playCard(S,best,bt)}
 if(!F.over)L.endTurnAll(S)}
function pickReward(S){const cs=S.R.cards;let bi=null,bv=S.deck.length>22?5:3;cs.forEach((c,i)=>{const v=TIER[c.id]||2;if(v>bv){bv=v;bi=i}});L.takeReward(S,bi)}
function runOne(seed,asc){const S=L.newRun(seed,asc);let steps=0;
 while(steps++<5000){
  if(S.phase==='map'){let k=0;const ch=S.choices;const pref=t=>t==='rest'?(S.hp<S.mhp*(S.fl===7?.85:.5)?10:1):t==='elite'?(S.hp>S.mhp*.7?7:0):t==='shop'?(S.gold>=150?6:1):t==='fight'?5:t==='event'?4:t==='boss'?9:0;let bv=-1;ch.forEach((t,i)=>{if(pref(t)>bv){bv=pref(t);k=i}});L.chooseNode(S,k)}
  else if(S.phase==='fight')playTurn(S);
  else if(S.phase==='reward')pickReward(S);
  else if(S.phase==='bossrelic')L.takeBossRelic(S,0);
  else if(S.phase==='rest'){if(S.hp<S.mhp*(S.fl===7?.85:.6)&&!S.relics.includes('sakazuki'))L.doRest(S,'heal');else{let bi=-1,bv=-1;S.deck.forEach((c,i)=>{if(!c.u&&CARDS[c.id].t!=='cur'){const v=TIER[c.id]||1;if(v>bv){bv=v;bi=i}}});if(bi>=0)L.doRest(S,'up',bi);else L.doRest(S,'heal')}}
  else if(S.phase==='shop'){const ri=S.deck.findIndex(c=>c.id==='muda');const r2=ri>=0?ri:S.deck.findIndex(c=>c.id==='utsu');if(r2>=0)L.removeCard(S,r2);S.shop.cards.forEach((it,i)=>{if((TIER[it.c.id]||0)>=6)L.buyCard(S,i)});S.shop.rel.forEach((it,i)=>L.buyRelic(S,i));L.leaveShop(S)}
  else if(S.phase==='event'){const E=L.EVENTS[S.ev.k];let done=false;for(let i=0;i<E.o.length&&!done;i++){const o=E.o[i];if(o.ok&&!o.ok(S))continue;if(o.pickCard){const ci=S.deck.findIndex(c=>c.id==='muda'||c.id==='utsu');if(ci<0)continue;done=L.doEvent(S,i,ci)}else done=L.doEvent(S,i)}L.leaveEvent(S)}
  else break}
 return S}
const N=+process.argv[2]||400,asc=+process.argv[3]||0;const res={win:0,dead:{}};let hpEnd=[];
for(let i=0;i<N;i++){const S=runOne(1000+i*7919,asc);if(S.phase==='win'){res.win++;hpEnd.push(S.hp)}else{const k=`${S.ch}-${S.fl}${S.F&&S.F.boss?'主':S.F&&S.F.elite?'強':''}`;res.dead[k]=(res.dead[k]||0)+1}}
console.log('asc',asc,'win',(res.win/N*100).toFixed(1)+'%');const d=Object.entries(res.dead).sort((a,b)=>b[1]-a[1]).slice(0,10);console.log(d.map(x=>x[0]+':'+x[1]).join('  '));
