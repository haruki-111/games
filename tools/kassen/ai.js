/* ===== 百鬼合戦 CPU ===== */
const CPUL=[{n:'見習い',think:1.8,save:9.5,smart:.3,mul:.75},{n:'手練れ',think:1.0,save:8,smart:.75,mul:1},{n:'大将',think:.6,save:8,smart:1,mul:1.25}];
const mkCpu=(s,lv)=>({s,lv,cd:1.5,plan:null,rnd:mkRnd(1234+s*99+lv*7)});
const cpuTick=(M,C)=>{if(M.over)return;const L=CPUL[C.lv],s=C.s,o=1-s;C.cd-=DT;if(C.cd>0)return;C.cd=L.think*(.7+C.rnd()*.6);
 const my=y=>s?AH-y:y; // 自分の目線のy（大きいほど自分の城に近い）
 const gx=x=>s?AW-x:x,gy=y=>s?AH-y:y; // 自分の目線→0の目線
 const hand=M.hand[s].map((k,i)=>({k,i,u:UN[k]})),mana=M.mana[s];
 const foes=M.units.filter(u=>u.s===o&&!u.spell&&u.hp>0);
 const threats=foes.filter(u=>my(u.y)>RIVER-2).sort((a,b)=>my(b.y)-my(a.y));
 const play=(h,x,y)=>deploy(M,s,h.i,gx(x),gy(y));
 const afford=h=>h.u.c<=mana;
 // 呪文：かたまりを狙う
 if(C.rnd()<L.smart){for(const h of hand){if(!h.u.spell||!afford(h))continue;let best=null,bv=0;
   for(const f of foes){let v=0;for(const g of foes)if(dist(f,g)<=h.u.rad)v+=UN[g.k].c/(UN[g.k].cnt||1)*(g.hp/g.mhp);if(v>bv){bv=v;best=f}}
   if(best&&bv>=h.u.c+(h.u.c>=4?.5:0)){const lead=best.y+(s?-1:1)*0;if(play(h,s?AW-best.x:best.x,my(lead)))return}
   const tw=M.tw.filter(t=>t.s===o&&t.hp>0&&t.hp<=h.u.dmg*h.u.tw);if(tw.length&&play(h,s?AW-tw[0].x:tw[0].x,my(tw[0].y)))return}}
 // 守る
 if(threats.length){const T=threats[0];const tx=s?AW-T.x:T.x,ty=my(T.y);
  const nearSwarm=foes.filter(f=>dist(f,T)<2.6).length>=3,air=T.fly,big=UN[T.k].hp>=1500,bldOnly=UN[T.k].tg==='build';
  let cand=hand.filter(h=>afford(h)&&!h.u.spell&&h.u.tg!=='build');
  if(C.rnd()<L.smart){if(air)cand=cand.filter(h=>h.u.air);
   const sc=h=>{let v=h.u.dmg/h.u.hit*(h.u.cnt||1)/h.u.c;if(nearSwarm&&h.u.splash)v*=2.2;if(nearSwarm&&h.u.cnt>1)v*=.5;if(big&&(h.u.cnt>1||h.u.k==='itachi'))v*=1.6;if(bldOnly&&h.u.bld)v*=1.8;if(h.u.c>mana-1&&my(T.y)<RIVER+4)v*=.6;return v};
   cand.sort((a,b)=>sc(b)-sc(a))}
  if(cand.length&&(my(T.y)>RIVER+3||mana>=L.save-2)){const h=cand[0];let px=tx,py=Math.min(AH-1.5,ty+2.2);if(h.u.bld){px=AW/2+(tx<AW/2?-1.5:1.5);py=AH-8}else if(h.u.rng>2){py=Math.min(AH-1.5,ty+4)}
   if(play(h,Math.max(1,Math.min(AW-1,px)),Math.max(RIVER+1.2,py)))return}}
 // 攻める
 if(mana>=L.save||(!threats.length&&mana>=6&&C.rnd()<.25)){
  const lane=(()=>{const a=M.tw.find(t=>t.s===o&&t.k===(s?'R':'L')),b=M.tw.find(t=>t.s===o&&t.k===(s?'L':'R'));const ha=a?a.hp:0,hb=b?b.hp:0;if(ha<=0)return 0;if(hb<=0)return 1;return ha<=hb?0:1})();
  const lx=lane?AW-3.5:3.5;
  const tank=hand.filter(h=>afford(h)&&(h.u.tg==='build'||h.u.hp>=900)&&!h.u.spell).sort((a,b)=>b.u.hp-a.u.hp)[0];
  const allies=M.units.filter(u=>u.s===s&&!u.spell&&u.hp>0&&my(u.y)<AH-3);
  const pushTank=allies.find(u=>UN[u.k].hp>=900&&my(u.y)<RIVER+6);
  if(pushTank){const sup=hand.filter(h=>afford(h)&&!h.u.spell&&!h.u.bld&&h.u.tg!=='build').sort((a,b)=>b.u.dmg/b.u.c-a.u.dmg/a.u.c)[0];if(sup&&play(sup,s?AW-pushTank.x:pushTank.x,Math.max(RIVER+1.2,my(pushTank.y)+2)))return}
  if(tank&&mana>=Math.min(10,tank.u.c+(L.smart>.5?2:0))){if(play(tank,lx,AH-2.5))return}
  const any=hand.filter(h=>afford(h)&&!h.u.spell&&!h.u.bld).sort((a,b)=>a.u.c-b.u.c);if(mana>=9.5&&any.length){const h=any[any.length>1&&C.rnd()<.5?1:0];play(h,lx+(C.rnd()-.5)*2,RIVER+1.5);return}}
};
if(typeof module!=='undefined')module.exports={CPUL,mkCpu,cpuTick};
