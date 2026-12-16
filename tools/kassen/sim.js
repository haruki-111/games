/* ===== 百鬼合戦 シミュレーション（下の陣＝0、上の陣＝1。座標はいつも0の目線） ===== */
const AW=18,AH=32,RIVER=16,BRIDGES=[3.5,14.5],DT=0.1;
// tg: any=何でも / ground=地上だけ / build=建物だけ   air: 空も攻撃できる
const UN={
 koni:{n:'小鬼の群れ',c:2,cnt:3,hp:95,dmg:45,hit:1.0,rng:.6,spd:1.45,r:.33,tg:'ground',look:'oni',col:'#d9483a',d:'3匹の小鬼。安くて数が多い'},
 hitotsume:{n:'一つ目小僧',c:1,cnt:1,hp:190,dmg:58,hit:1.1,rng:.7,spd:1.45,r:.4,tg:'ground',look:'hitotsume',col:'#e6c9a0',d:'霊力1の足止め役'},
 kappa:{n:'河童',c:3,cnt:1,hp:320,dmg:95,hit:1.2,rng:5,spd:1.0,r:.45,tg:'any',air:1,look:'kappa',col:'#4fa36a',d:'水を飛ばす。空も撃てる'},
 itachi:{n:'鎌鼬',c:3,cnt:1,hp:390,dmg:78,hit:.6,rng:.8,spd:1.8,r:.42,tg:'ground',look:'itachi',col:'#c9c2b0',d:'とても速い連続斬り'},
 aka:{n:'赤鬼',c:5,cnt:1,hp:2000,dmg:165,hit:1.5,rng:.9,spd:.75,r:.75,tg:'build',look:'oni',col:'#d9483a',d:'とても硬い。建物しか殴らない'},
 yuki:{n:'雪女',c:4,cnt:1,hp:440,dmg:72,hit:1.4,rng:5.5,spd:1.0,r:.45,tg:'any',air:1,splash:1.3,slow:1.6,look:'yuki',col:'#dff6ff',d:'まとめて凍らせ、動きを遅くする'},
 onibi:{n:'鬼火の群れ',c:3,cnt:4,hp:85,dmg:46,hit:1.0,rng:.7,spd:1.8,r:.3,fly:1,tg:'any',air:1,look:'wisp',col:'#58b8ff',d:'空を飛ぶ4つの鬼火'},
 tengu:{n:'大天狗',c:5,cnt:1,hp:880,dmg:145,hit:1.6,rng:2.6,spd:1.0,r:.6,fly:1,tg:'any',air:1,splash:1.1,look:'tengu',col:'#d9483a',d:'空からまとめて攻撃する'},
 kasa:{n:'唐傘',c:2,cnt:1,hp:230,dmg:125,hit:1.2,rng:.7,spd:1.8,r:.4,tg:'build',look:'kasa',col:'#a83a5a',d:'跳ねて建物へ一直線'},
 ushi:{n:'牛鬼',c:7,cnt:1,hp:2600,dmg:270,hit:1.8,rng:1.0,spd:.7,r:.95,tg:'ground',splash:1.3,look:'ushioni',col:'#6a3a8a',d:'最強の巨体。まわりごと叩きつぶす'},
 gasha:{n:'餓者髑髏',c:6,cnt:1,hp:2200,dmg:185,hit:1.6,rng:.9,spd:.8,r:.85,tg:'build',death:'koni',look:'skull',col:'#efe7d4',d:'建物を狙う。倒れると小鬼が3匹出る'},
 nue:{n:'鵺',c:4,cnt:1,hp:720,dmg:115,hit:1.2,rng:.9,spd:1.25,r:.55,fly:1,tg:'any',air:1,look:'nue',col:'#b0853a',d:'空を飛んで何でも噛みつく'},
 chochin:{n:'化け提灯',c:4,bld:1,cnt:1,hp:950,life:35,dmg:82,hit:.9,rng:6,spd:0,r:.8,tg:'any',air:1,look:'chochin',col:'#f2a03a',d:'置くと近くの敵を撃つ。35秒で消える'},
 hibi:{n:'狐火の術',c:4,spell:1,rad:2.5,dmg:430,tw:.3,delay:.6,look:'fire',col:'#ff8a3d',d:'好きな場所を焼く（建物には弱い）'},
 rai:{n:'雷鳴',c:2,spell:1,rad:3,dmg:170,tw:.3,stun:1.0,delay:.2,look:'rai',col:'#ffe066',d:'広く打って、少しの間しびれさせる'},
};
for(const [k,u] of Object.entries(UN))u.k=k;
const DEFDECK=['koni','kappa','itachi','aka','yuki','onibi','hibi','rai'];
const TWR=[{k:'L',x:3.5,y:25.5,hp:1500,dmg:52,hit:.8,rng:7.2,r:1.3},{k:'R',x:14.5,y:25.5,hp:1500,dmg:52,hit:.8,rng:7.2,r:1.3},{k:'K',x:9,y:29,hp:2500,dmg:62,hit:1.0,rng:7.2,r:1.7}];
const shuffleR=(a,rnd)=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const mkRnd=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const newMatch=(decks,o={})=>{const rnd=mkRnd(o.seed||Date.now());const M={t:0,dur:o.dur||180,ot:60,units:[],nid:1,mana:[5,5],crowns:[0,0],over:null,fx:[],tw:[],hand:[[],[]],next:[null,null],queue:[[],[]],mx:o.manaMul||[1,1]};
 for(let s=0;s<2;s++){for(const t of TWR){const x=s?AW-t.x:t.x,y=s?AH-t.y:t.y;M.tw.push({id:M.nid++,s,k:t.k,x,y,hp:t.hp,mhp:t.hp,dmg:t.dmg,hit:t.hit,rng:t.rng,r:t.r,cd:0,on:t.k!=='K',tgt:null})}
  const q=shuffleR(decks[s].slice(),rnd);M.hand[s]=q.slice(0,4);M.next[s]=q[4];M.queue[s]=q.slice(5)}
 return M};
const twAlive=(M,s,k)=>M.tw.find(t=>t.s===s&&t.k===k&&t.hp>0);
// 置ける場所（0の目線の座標）。spellはどこでも
const canPlace=(M,s,k,x,y)=>{const u=UN[k];if(!u)return false;if(x<.5||x>AW-.5||y<.5||y>AH-.5)return false;if(u.spell)return true;
 const ly=s?AH-y:y,lx=s?AW-x:x; // 自分の目線
 if(ly>=RIVER+1)return true;
 const o=1-s;if(ly>=10&&lx<AW/2&&!twAlive(M,o,s?'R':'L'))return true;if(ly>=10&&lx>=AW/2&&!twAlive(M,o,s?'L':'R'))return true;return false};
const deploy=(M,s,hi,x,y)=>{if(M.over)return false;const k=M.hand[s][hi];const u=UN[k];if(!u||M.mana[s]<u.c||!canPlace(M,s,k,x,y))return false;
 M.mana[s]-=u.c;M.hand[s][hi]=M.next[s];M.queue[s].push(k);M.next[s]=M.queue[s].shift();
 if(u.spell){M.units.push({id:M.nid++,s,k,x,y,spell:1,t:u.delay});M.fx.push({e:'cast',s,k,x,y});return true}
 for(let i=0;i<u.cnt;i++){const a=i*Math.PI*2/u.cnt,rr=u.cnt>1?.55:0;spawn(M,s,k,x+Math.cos(a)*rr,y+Math.sin(a)*rr,1)}
 M.fx.push({e:'drop',s,k,x,y});return true};
const spawn=(M,s,k,x,y,dep)=>{const u=UN[k];M.units.push({id:M.nid++,s,k,x:Math.max(.4,Math.min(AW-.4,x)),y:Math.max(.4,Math.min(AH-.4,y)),hp:u.hp,mhp:u.hp,cd:.3,dep:dep?1:0,life:u.life||0,slow:0,stun:0,tgt:null,fly:!!u.fly,bld:!!u.bld,r:u.r})};
const canHit=(a,b)=>{const u=UN[a.k]||a;if(b.fly&&!u.air)return false;if(u.tg==='build'&&!(b.bld||b.tower))return false;return true};
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const enemiesOf=(M,s)=>{const out=[];for(const u of M.units)if(u.s!==s&&!u.spell&&u.hp>0&&!u.dep)out.push(u);for(const t of M.tw)if(t.s!==s&&t.hp>0)out.push(Object.assign(t,{tower:1,bld:1}));return out};
const hurt=(M,v,dmg,src)=>{if(v.hp<=0)return;v.hp-=dmg;if(v.tower&&v.k==='K')v.on=true;if(v.hp<=0){v.hp=0;
  if(v.tower){M.fx.push({e:'twdie',s:v.s,k:v.k,x:v.x,y:v.y});if(v.k==='K'){M.crowns[1-v.s]=3;M.over={w:1-v.s,why:'king'}}else{M.crowns[1-v.s]++;const K=twAlive(M,v.s,'K');if(K)K.on=true;if(M.t>=M.dur)M.over={w:1-v.s,why:'ot'}}}
  else{M.fx.push({e:'die',s:v.s,k:v.k,x:v.x,y:v.y});const d=UN[v.k].death;if(d)for(let i=0;i<3;i++)spawn(M,v.s,d,v.x+Math.cos(i*2.1)*.6,v.y+Math.sin(i*2.1)*.6,0)}}};
const attack=(M,a,b,dmg,isTower)=>{const u=isTower?null:UN[a.k];M.fx.push({e:'atk',s:a.s,k:isTower?'tw':a.k,x:a.x,y:a.y,tx:b.x,ty:b.y,rg:isTower||u.rng>1.5});
 if(u&&u.splash){for(const v of enemiesOf(M,a.s))if(canHit(a,v)&&dist(v,b)<=u.splash+(v.r||0)){hurt(M,v,v.tower?Math.round(dmg*.8):dmg,a);if(u.slow&&!v.tower)v.slow=u.slow}}
 else{hurt(M,b,dmg,a);if(u&&u.slow&&!b.tower)b.slow=u.slow}};
const laneTarget=(M,u)=>{const o=1-u.s;const left=u.x<AW/2;const cand=M.tw.filter(t=>t.s===o&&t.hp>0);if(!cand.length)return null;
 const sameLane=cand.filter(t=>t.k!=='K'&&((t.x<AW/2)===left));if(sameLane.length)return sameLane[0];return cand.find(t=>t.k==='K')||cand[0]};
const step=(M)=>{if(M.over)return;M.t+=DT;
 const dbl=M.t>=M.dur-60?2:1;for(let s=0;s<2;s++)M.mana[s]=Math.min(10,M.mana[s]+DT/2.8*dbl*M.mx[s]);
 // 呪文
 for(const sp of M.units.filter(u=>u.spell)){sp.t-=DT;if(sp.t<=0){const u=UN[sp.k];for(const v of enemiesOf(M,sp.s))if(dist(v,sp)<=u.rad+(v.r||0)*.5){hurt(M,v,v.tower?Math.round(u.dmg*u.tw):u.dmg);if(u.stun&&!v.tower)v.stun=u.stun;if(u.stun&&v.tower)v.cd=Math.max(v.cd,u.stun)}M.fx.push({e:'boom',s:sp.s,k:sp.k,x:sp.x,y:sp.y,r:u.rad});sp.dead=1}}
 // 妖怪
 for(const a of M.units){if(a.spell||a.hp<=0)continue;const u=UN[a.k];
  if(a.dep){a.dep-=DT/1.0;if(a.dep>0)continue;a.dep=0}
  if(a.life){a.life-=DT;a.hp-=a.mhp/u.life*DT;if(a.life<=0||a.hp<=0){a.hp=0;M.fx.push({e:'die',s:a.s,k:a.k,x:a.x,y:a.y});continue}}
  if(a.stun>0){a.stun-=DT;continue}if(a.slow>0)a.slow-=DT;const sl=a.slow>0?.65:1;
  a.cd-=DT*sl;
  // 標的
  let t=a.tgt&&a.tgt.hp>0&&canHit(a,a.tgt)?a.tgt:null;
  if(!t||!t.tower&&dist(a,t)>6.5||(M.t*10|0)%5===a.id%5){let best=null,bd=1e9;const sight=u.bld?u.rng+.5:5.5;
   for(const v of enemiesOf(M,a.s)){if(!canHit(a,v))continue;const d=dist(a,v)-(v.r||0);if(d<sight&&d<bd){bd=d;best=v}}
   if(!best&&!u.bld)best=laneTarget(M,a);if(best)t=best}
  a.tgt=t;if(!t)continue;
  const reach=u.rng+(t.r||0)+a.r*.5;const d=dist(a,t);
  if(d<=reach){if(a.cd<=0){a.cd=u.hit;attack(M,a,t,u.dmg)}continue}
  if(u.bld)continue;
  // 移動（地上は橋をわたる）
  let gx=t.x,gy=t.y;const myBank=a.s===0?a.y>RIVER+.6:a.y<RIVER-.6,tBank=a.s===0?t.y>RIVER:t.y<RIVER;
  if(!a.fly&&myBank!==tBank&&Math.abs(a.y-RIVER)>.4||(!a.fly&&Math.abs(a.y-RIVER)<1.2&&Math.min(...BRIDGES.map(b=>Math.abs(b-a.x)))>.8)){const bx=BRIDGES.reduce((p,b)=>Math.abs(b-a.x)<Math.abs(p-a.x)?b:p,BRIDGES[0]);gx=bx;gy=a.s===0?RIVER-1.2:RIVER+1.2;if(Math.abs(a.x-bx)>.5&&Math.abs(a.y-RIVER)<2.2)gy=a.s===0?RIVER+1.8:RIVER-1.8}
  const dx=gx-a.x,dy=gy-a.y,dl=Math.hypot(dx,dy)||1,sp=u.spd*sl*DT;a.x+=dx/dl*Math.min(sp,dl);a.y+=dy/dl*Math.min(sp,dl)}
 // 押し合い
 const L=M.units.filter(u=>!u.spell&&u.hp>0&&!u.bld);
 for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j];if(a.fly!==b.fly)continue;const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy),m=a.r+b.r;if(d<m&&d>0.001){const p=(m-d)/2*.6,wa=b.r/(a.r+b.r),wb=a.r/(a.r+b.r);a.x-=dx/d*p*2*wa;a.y-=dy/d*p*2*wa;b.x+=dx/d*p*2*wb;b.y+=dy/d*p*2*wb}}
 for(const a of L){a.x=Math.max(.3,Math.min(AW-.3,a.x));a.y=Math.max(.3,Math.min(AH-.3,a.y));
  if(!a.fly&&Math.abs(a.y-RIVER)<.9&&Math.min(...BRIDGES.map(b=>Math.abs(b-a.x)))>1){a.y=a.y<RIVER?RIVER-.9:RIVER+.9}}
 // 塔
 for(const t of M.tw){if(t.hp<=0||!t.on)continue;t.cd-=DT;let tg=t.tgt&&t.tgt.hp>0&&dist(t,t.tgt)<=t.rng+(t.tgt.r||0)?t.tgt:null;
  if(!tg){let bd=1e9;for(const v of M.units)if(v.s!==t.s&&!v.spell&&v.hp>0&&!v.dep){const d=dist(t,v);if(d<=t.rng+(v.r||0)&&d<bd){bd=d;tg=v}}}t.tgt=tg;
  if(tg&&t.cd<=0){t.cd=t.hit;attack(M,t,tg,t.dmg,true)}}
 M.units=M.units.filter(u=>!u.dead&&(u.spell||u.hp>0));
 // 時間切れ
 if(!M.over&&M.t>=M.dur){if(M.crowns[0]!==M.crowns[1]){M.over={w:M.crowns[0]>M.crowns[1]?0:1,why:'time'}}
  else if(M.t>=M.dur+M.ot){const hp=s=>M.tw.filter(t=>t.s===s).reduce((a,t)=>a+t.hp/t.mhp,0);const a=hp(0),b=hp(1);M.over=Math.abs(a-b)<.01?{w:-1,why:'draw'}:{w:a>b?0:1,why:'hp'}}}};
if(typeof module!=='undefined')module.exports={UN,DEFDECK,newMatch,deploy,step,canPlace,AW,AH,RIVER,BRIDGES,DT,twAlive,dist,enemiesOf};
