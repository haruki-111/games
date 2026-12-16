/* ---------- 狐みくじ（ガチャ）と小判 ---------- */
const RAR={n:{n:'並',c:'#b9adb6',w:60,dup:1},r:{n:'上',c:'#58b8ff',w:28,dup:3},sr:{n:'極',c:'#c58bff',w:9.5,dup:10},ssr:{n:'神',c:'#f2c14e',w:2.2,dup:30},ur:{n:'幻',c:'#ff5ab0',w:.3,dup:100}};
const RORD=['n','r','sr','ssr','ur'],TENJO=200;
const rbc=(o,s,l,a)=>`hsla(${(performance.now()/11+(o||0))%360},${s||95}%,${l||66}%,${a==null?1:a})`;
const GSK=[
 ['cha','茶狐','n',{body:'#c98a52',mark:'#5a2a0a',f1:'#ffb070',f2:'#ffb07055',shot:'#ffc48aaa',core:'#fff3e0',home:'#ffd8a8',eye:'#2a1408'}],
 ['yukik','雪狐','n',{body:'#f4fbff',mark:'#7fb6e0',f1:'#bfe6ff',f2:'#bfe6ff55',shot:'#d6f0ffaa',core:'#ffffff',home:'#a8d8ff',eye:'#23415c'}],
 ['hai','灰狐','n',{body:'#9a9aa6',mark:'#3a3a46',f1:'#d0d0e0',f2:'#d0d0e055',shot:'#e0e0f0aa',core:'#ffffff',home:'#b0b0c8',eye:'#15151c'}],
 ['momo','桃狐','n',{body:'#ffc9d6',mark:'#d0456c',f1:'#ff8fb1',f2:'#ff8fb155',shot:'#ffb0c8aa',core:'#ffffff',home:'#ffd0e0',eye:'#5a1a2a'}],
 ['wakaba','若葉狐','n',{body:'#cdeaa0',mark:'#3f7a2a',f1:'#8fd860',f2:'#8fd86055',shot:'#b4ec8aaa',core:'#f4ffe8',home:'#d8ffb0',eye:'#1f3a10'}],
 ['yuyake','夕焼け狐','n',{body:'#ffb36b',mark:'#b0302a',f1:'#ff6a3d',f2:'#ffd04a55',shot:'#ff9a5aaa',core:'#fff0d0',home:'#ffd04a',eye:'#4a1408'}],
 ['fujik','藤狐','n',{body:'#d9c8f0',mark:'#6a3fa8',f1:'#b48cff',f2:'#b48cff55',shot:'#c8a8ffaa',core:'#ffffff',home:'#e0d0ff',eye:'#2a1648'}],
 ['kouyou','紅葉狐','r',{body:'#e85a3a',mark:'#fff2d0',f1:'#ffb347',f2:'#e8402a55',shot:'#ff8a3daa',core:'#fff3d6',home:'#ffd06a',eye:'#2a0a04',tails:2}],
 ['gekkou','月光狐','r',{body:'#e8eef8',mark:'#6a7fa8',f1:'#fff7c2',f2:'#c8d8ff55',shot:'#f0f4ffaa',core:'#ffffff',home:'#fff7c2',eye:'#1a2440',tails:2,glow:'rgba(220,230,255,.2)'}],
 ['sumi','墨狐','r',{body:'#1a1a1e',mark:'#f4f0e8',f1:'#f4f0e8',f2:'#88888855',shot:'#ffffffaa',core:'#ffffff',home:'#cccccc',eye:'#f4f0e8',crest:1}],
 ['sakurak','桜狐','r',{body:'#fff0f5',mark:'#e85a8a',f1:'#ffb7d0',f2:'#ffb7d055',shot:'#ffc8dcaa',core:'#ffffff',home:'#ffd6e4',eye:'#5a1a30',tails:3}],
 ['raik','雷狐','r',{body:'#fff27a',mark:'#3a2a8a',f1:'#ffe066',f2:'#8a7aff55',shot:'#fff3a0aa',core:'#ffffff',home:'#b0a8ff',eye:'#2a1a5a',spark:'#fff3a0',crest:1}],
 ['hyou','氷狐','r',{body:'#dff6ff',mark:'#3aa0d0',f1:'#86ecff',f2:'#86ecff55',shot:'#b8f4ffaa',core:'#ffffff',home:'#c8f8ff',eye:'#0b3a50',tails:2,glow:'rgba(134,236,255,.18)'}],
 ['hoshik','星狐','sr',{body:'#1e2a5a',mark:'#f2c14e',f1:'#8fb8ff',f2:'#f2c14e55',shot:'#c8d8ffaa',core:'#ffffff',home:'#f2c14e',eye:'#fff7c2',tails:5,spark:'#fff7c2'}],
 ['honoo','炎狐','sr',{body:'#ff7a3a',mark:'#ffe066',f1:'#ff3b1f',f2:'#ffb34755',shot:'#ff6a3daa',core:'#fff3c0',home:'#ffe066',eye:'#3a0a00',tails:5,glow:'rgba(255,90,40,.22)',crest:1}],
 ['hisui','翡翠狐','sr',{body:'#e8fff4',mark:'#1f8a6a',f1:'#2fd8a8',f2:'#58e6c055',shot:'#7cf0c8aa',core:'#ffffff',home:'#b8ffe8',eye:'#0a3a2a',tails:3,halo:'#58e6c0'}],
 ['yozak','夜桜狐','sr',{body:'#2a1a3a',mark:'#ff8fb1',f1:'#ffb7d0',f2:'#ff8fb155',shot:'#ffc8dcaa',core:'#ffffff',home:'#ffd6e4',eye:'#ffd6e4',tails:6,spark:'#ffb7d0',crest:1}],
 ['tenko','天狐','ssr',{body:'#fffdf0',mark:'#f2c14e',f1:'#ffe08a',f2:'#fff7c255',shot:'#fff0b0aa',core:'#ffffff',home:'#f2c14e',eye:'#8a5a10',tails:9,halo:'#f2c14e',spark:'#fff7c2',glow:'rgba(255,240,180,.25)',crest:1}],
 ['meiko','冥狐','ssr',{body:'#241430',mark:'#b48cff',f1:'#8b5cf6',f2:'#3a1a5a88',shot:'#b48cffaa',core:'#f0e0ff',home:'#d0b0ff',eye:'#ff4dff',tails:9,glow:'rgba(139,92,246,.25)',spark:'#d0b0ff',crest:1}],
 ['niji','虹ノ御狐','ur',{body:'#ffffff',mark:'#ff5ab0',f2:'#ffffff44',core:'#ffffff',eye:'#3a1450',tails:9,rb:1,crest:1,
   get f1(){return rbc(0)},get shot(){return rbc(0,95,72,.75)},get home(){return rbc(180)},get halo(){return rbc(90)},get spark(){return rbc(200,90,80)},get glow(){return rbc(0,95,70,.22)}}]];
for(const [id,name,r,o] of GSK){const k=Object.defineProperties({id,name,r,g:1,how:'みくじ'},Object.getOwnPropertyDescriptors(o));SKINS.push(k)}
const owns=(t,id)=>!!(save.own||{})[t+':'+id];
const addCoin=n=>{save.coin=Math.max(0,(save.coin||0)+n);store()};
const CLRC={nami:10,oni:20,shura:30,mugen:100};
const clearCoin=id=>CLRC[String(id).replace(/2$/,'')]||0;
const coinLine=n=>n?`<p class="ctl" style="color:#f2c14e;font-weight:700;font-size:15px">小判 +${n}枚（いま ${save.coin||0}枚）</p>`:'';
const toast=(m,col)=>{const d=document.createElement('div');d.className='toast';d.innerHTML=m;if(col)d.style.borderColor=col;document.body.appendChild(d);setTimeout(()=>d.classList.add('go'),2600);setTimeout(()=>d.remove(),3300)};
{const d=new Date(),td=d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();let m=[];
 if(!save.gstart){save.gstart=1;addCoin(30);m.push('狐みくじ登場記念 小判+30')}
 if(save.day!==td){save.day=td;addCoin(5);m.push('今日のログインボーナス 小判+5')}
 store();if(m.length)setTimeout(()=>toast(m.join('<br>')),700)}

/* 結界の見た目（みくじ） */
const shp=(c,t,z)=>{c.beginPath();
 if(t==='c'){c.arc(0,0,z,0,TAU);c.fill()}
 else if(t==='e'){c.ellipse(0,0,z,z*.5,0,0,TAU);c.fill()}
 else if(t==='s'||t==='m'){const ir=t==='s'?.45:.38;for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,r=i%2?z*ir:z;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.closePath();c.fill()}
 else if(t==='q'){c.fillRect(-z*.6,-z*.6,z*1.2,z*1.2)}
 else if(t==='d'){c.moveTo(0,-z);c.lineTo(z*.6,0);c.lineTo(0,z);c.lineTo(-z*.6,0);c.closePath();c.fill()}
 else if(t==='h'){c.moveTo(0,z*.7);c.bezierCurveTo(-z*1.2,-z*.1,-z*.5,-z,0,-z*.35);c.bezierCurveTo(z*.5,-z,z*1.2,-z*.1,0,z*.7);c.fill()}
 else if(t==='f'){c.fillRect(-z*.45,-z,z*.9,z*2);c.fillStyle='#e8402a';c.fillRect(-z*.12,-z*.8,z*.24,z*1.6)}
 else if(t==='b'){c.arc(0,0,z,0,TAU);c.stroke()}
 else if(t==='w'){c.arc(0,0,z,-Math.PI/2,Math.PI/2);c.arc(-z*.35,0,z*.85,Math.PI/2,-Math.PI/2,true);c.fill()}};
const ptc=(c,x,y,R,p,n,cols,t,z,spin,rot)=>{for(let i=0;i<n;i++){const an=i*TAU/n+p*(spin||1.6)+(i%3)*.07,rr=R*(.45+.55*((i*7)%10)/10);c.save();c.translate(x+Math.cos(an)*rr,y+Math.sin(an)*rr);c.rotate(rot===0?an+Math.PI/2:an*3+p*7);c.fillStyle=c.strokeStyle=cols[i%cols.length];shp(c,t,z);c.restore()}};
const rg=(c,x,y,r,col,w,dash,off)=>{c.strokeStyle=col;c.lineWidth=w;if(dash){c.setLineDash(dash);c.lineDashOffset=off||0}c.beginPath();c.arc(x,y,Math.max(0,r),0,TAU);c.stroke();c.setLineDash([])};
const GBX=[
 ['aoi','青の輪','n',(c,x,y,p,R,a,m)=>{rg(c,x,y,R,'#4aa8ff',7*(1-p)*m+1.5);rg(c,x,y,R*.82,'#9fd4ff',3*m+.5)}],
 ['beni','紅白の輪','n',(c,x,y,p,R,a,m)=>{rg(c,x,y,R,'#e8402a',7*(1-p)*m+1.5);rg(c,x,y,R*.88,'#fff7ea',4*m+.5);rg(c,x,y,R*.76,'#e8402a',2*m+.5)}],
 ['tenten','点線の輪','n',(c,x,y,p,R,a,m)=>{rg(c,x,y,R,'#fff7ea',6*m+1,[14*m+2,10*m+2],-p*120);rg(c,x,y,R*.8,'#f2c14e',4*m+1,[4*m+1,8*m+2],p*90)}],
 ['awa','泡','n',(c,x,y,p,R,a,m)=>{c.lineWidth=2*m+.5;ptc(c,x,y,R,p,40,['#9fe3ff','#ffffff','#6cc4ff'],'b',9*m,1)}],
 ['konoha','木の葉','n',(c,x,y,p,R,a,m)=>{ptc(c,x,y,R,p,46,['#8fd860','#4fa83a','#cdeaa0'],'e',8*m)}],
 ['yuki','雪','n',(c,x,y,p,R,a,m)=>{ptc(c,x,y,R,p,60,['#ffffff','#cfe9ff'],'c',3.6*m,.8);rg(c,x,y,R,'rgba(220,240,255,.6)',3*m+.5)}],
 ['hoshi','星の輪','n',(c,x,y,p,R,a,m)=>{ptc(c,x,y,R,p,32,['#ffe066','#fff7c2','#f2c14e'],'s',8*m)}],
 ['kaze','風','n',(c,x,y,p,R,a,m)=>{c.lineCap='round';for(let i=0;i<10;i++){const an=i*TAU/10+p*3,rr=R*(.6+.4*((i*3)%5)/5);c.strokeStyle=i%2?'#bff5e0':'#ffffff';c.lineWidth=(4-i%3)*m+.8;c.beginPath();c.arc(x,y,rr,an,an+1.1);c.stroke()}}],
 ['momiji','紅葉','r',(c,x,y,p,R,a,m)=>{ptc(c,x,y,R,p,46,['#e8402a','#ff8a3d','#f2c14e','#c0281a'],'m',8.5*m)}],
 ['hotaru','蛍','r',(c,x,y,p,R,a,m)=>{c.shadowColor='#d8ff7a';c.shadowBlur=10*m;for(let i=0;i<50;i++){const an=i*2.39996+p*1.2,rr=R*(.25+.75*((i*37)%50)/50),fl=.5+.5*Math.sin(i*5+p*30);c.fillStyle=`rgba(216,255,122,${fl})`;c.beginPath();c.arc(x+Math.cos(an)*rr,y+Math.sin(an)*rr,(2.5+fl*2)*m+.6,0,TAU);c.fill()}c.shadowBlur=0}],
 ['hanabi','花火','r',(c,x,y,p,R,a,m)=>{const cl=['#ff5a7a','#ffe066','#58e6c0','#8fb8ff','#ff9a3d'];c.lineCap='round';for(let b=0;b<6;b++){const ba=b*TAU/6+.3,bx=x+Math.cos(ba)*R*.62,by=y+Math.sin(ba)*R*.62,br=R*.42;c.strokeStyle=cl[b%5];c.lineWidth=2.6*m+.6;for(let i=0;i<12;i++){const an=i*TAU/12;c.beginPath();c.moveTo(bx+Math.cos(an)*br*.35,by+Math.sin(an)*br*.35);c.lineTo(bx+Math.cos(an)*br,by+Math.sin(an)*br);c.stroke()}}rg(c,x,y,R*.2,'#ffffff',3*m+.5)}],
 ['tsuki','月夜','r',(c,x,y,p,R,a,m)=>{c.fillStyle='rgba(30,40,90,.25)';c.beginPath();c.arc(x,y,R,0,TAU);c.fill();ptc(c,x,y,R,p,16,['#fff7c2','#ffe08a'],'w',10*m,1,0);ptc(c,x,y,R*.8,p*1.5,26,['#ffffff'],'s',3*m,-1)}],
 ['hoshikuzu','星屑','r',(c,x,y,p,R,a,m)=>{ptc(c,x,y,R,p,90,['#ffd6e4','#c8d8ff','#fff7c2','#b8ffe8','#e0d0ff'],'s',4.2*m,2.2);rg(c,x,y,R,'rgba(255,255,255,.5)',2*m+.5)}],
 ['ofuda','御札','r',(c,x,y,p,R,a,m)=>{ptc(c,x,y,R,p,22,['#fff7ea','#f6ecd2'],'f',9*m,1.2,0);rg(c,x,y,R*.6,'#e8402a',2.5*m+.5,[6*m+1,5*m+1],p*80)}],
 ['houou','鳳凰の羽','sr',(c,x,y,p,R,a,m)=>{for(let i=0;i<32;i++){const an=i*TAU/32+p*1.2;c.save();c.translate(x+Math.cos(an)*R*.78,y+Math.sin(an)*R*.78);c.rotate(an);const g=c.createLinearGradient(-R*.2,0,R*.25,0);g.addColorStop(0,'#ff3b1f');g.addColorStop(.6,'#ff9a3d');g.addColorStop(1,'#fff3a0');c.fillStyle=g;c.beginPath();c.ellipse(0,0,R*.24,6*m+1.4,0,0,TAU);c.fill();c.restore()}rg(c,x,y,R,'#f2c14e',5*m+1)}],
 ['uzu','龍の渦','sr',(c,x,y,p,R,a,m)=>{c.lineCap='round';for(let arm=0;arm<3;arm++){c.beginPath();for(let i=0;i<=40;i++){const q=i/40,an=arm*TAU/3+q*4.2+p*5,rr=R*q;i?c.lineTo(x+Math.cos(an)*rr,y+Math.sin(an)*rr):c.moveTo(x,y)}c.strokeStyle=arm?'#58e6c0':'#2fa58a';c.lineWidth=(9-arm*2)*m+1.5;c.stroke()}ptc(c,x,y,R,p,18,['#f2c14e'],'d',5*m,2)}],
 ['yozakura','夜桜','sr',(c,x,y,p,R,a,m)=>{c.fillStyle='rgba(60,20,80,.32)';c.beginPath();c.arc(x,y,R,0,TAU);c.fill();ptc(c,x,y,R,p,60,['#ffb7d0','#fff0f5','#ff8fb1'],'h',6*m);rg(c,x,y,R,'#ff8fb1',3*m+1)}],
 ['koorika','氷の華','sr',(c,x,y,p,R,a,m)=>{c.shadowColor='#bff4ff';c.shadowBlur=8*m;c.strokeStyle='#dff6ff';c.lineWidth=2*m+.6;for(let i=0;i<12;i++){const an=i*TAU/12+p,cx2=x+Math.cos(an)*R*.75,cy2=y+Math.sin(an)*R*.75,z=R*.13;for(let j=0;j<6;j++){const b=j*TAU/6+p*3;c.beginPath();c.moveTo(cx2,cy2);c.lineTo(cx2+Math.cos(b)*z,cy2+Math.sin(b)*z);c.stroke()}}c.shadowBlur=0;rg(c,x,y,R,'#86ecff',4*m+1)}],
 ['mandara','曼荼羅','ssr',(c,x,y,p,R,a,m)=>{for(let l=0;l<4;l++){const rr=R*(1-l*.2),n=8+l*4,dir=l%2?-1:1;c.strokeStyle=l%2?'#c58bff':'#f2c14e';c.lineWidth=(3.4-l*.5)*m+.6;c.beginPath();for(let i=0;i<n;i++){const an=i*TAU/n+p*2*dir;c.moveTo(x+Math.cos(an)*rr*.8,y+Math.sin(an)*rr*.8);c.quadraticCurveTo(x+Math.cos(an+Math.PI/n)*rr*1.05,y+Math.sin(an+Math.PI/n)*rr*1.05,x+Math.cos(an+TAU/n)*rr*.8,y+Math.sin(an+TAU/n)*rr*.8)}c.stroke();rg(c,x,y,rr*.8,l%2?'rgba(197,139,255,.6)':'rgba(242,193,78,.6)',1.4*m+.4)}
   c.fillStyle='rgba(242,193,78,.18)';c.beginPath();c.arc(x,y,R*.3,0,TAU);c.fill()}],
 ['amanogawa','天の川','ssr',(c,x,y,p,R,a,m)=>{c.save();c.translate(x,y);c.rotate(-.5+p*.8);c.scale(1,.42);const g=c.createRadialGradient(0,0,0,0,0,R);g.addColorStop(0,'rgba(200,180,255,.5)');g.addColorStop(1,'rgba(80,120,255,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,R*1.1,0,TAU);c.fill();c.restore();
   c.save();c.translate(x,y);c.rotate(-.5+p*.8);for(let i=0;i<120;i++){const u=((i*53)%120)/120*2-1,v=(((i*29)%37)/37*2-1)*.35*(1-Math.abs(u)*.5);c.fillStyle=['#ffffff','#fff7c2','#c8d8ff','#ffd6e4'][i%4];c.beginPath();c.arc(u*R*1.05,v*R,(1+(i%3))*m+.5,0,TAU);c.fill()}c.restore();
   for(let i=0;i<4;i++)rg(c,x,y,R*(1-i*.06),`hsla(${(p*400+i*60)%360},90%,72%,.7)`,2.4*m+.5)}]];
for(const [id,n,r,f] of GBX)BFX.push({id,n,r,g:1,how:'みくじ',ok:()=>owns('b',id),draw:f});
const GPOOL=[...GSK.map(x=>({t:'s',id:x[0],n:x[1],r:x[2]})),...GBX.map(x=>({t:'b',id:x[0],n:x[1],r:x[2]}))];
const gOwn=it=>owns(it.t,it.id);
const rollR=min=>{const L=RORD.slice(RORD.indexOf(min||'n'));let s=L.reduce((a,k)=>a+RAR[k].w,0),v=Math.random()*s;for(const k of L){v-=RAR[k].w;if(v<0)return k}return L[L.length-1]};
const pull=n=>{const cost=n>1?90:10;if((save.coin||0)<cost)return null;addCoin(-cost);save.own=save.own||{};const out=[];
 for(let i=0;i<n;i++){save.pity=(save.pity||0)+1;let r=save.pity>=TENJO?'ur':rollR();
  if(n>1&&i===n-1&&!out.some(o=>RORD.indexOf(o.r)>=2)&&RORD.indexOf(r)<2)r=rollR('sr');
  if(r==='ur')save.pity=0;
  const L=GPOOL.filter(x=>x.r===r),it=L[Math.floor(Math.random()*L.length)],key=it.t+':'+it.id,nw=!save.own[key];
  save.own[key]=(save.own[key]||0)+1;const back=nw?0:RAR[r].dup;if(back)save.coin=(save.coin||0)+back;out.push(Object.assign({nw,back},it))}
 save.gcount=(save.gcount||0)+n;achGet('gacha');if(out.some(o=>o.r==='ur'))achGet('gen');if(GPOOL.every(gOwn))achGet('gall');store();return out};
const paintSk=(cv,k,lock)=>{const g=cv.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);const z=cv.width/120;g.translate(60*z,50*z);g.scale(2.4*z,2.4*z);SPR.fox(g,.15,k);
 if(lock){g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-in';g.fillStyle='#3a2a33';g.fillRect(0,0,cv.width,cv.height);g.globalCompositeOperation='source-over'}};
const paintBf=(cv,f,lock)=>{const g=cv.getContext('2d'),z=cv.width/120;g.setTransform(z,0,0,z,0,0);g.fillStyle='#120d14';g.fillRect(0,0,120,120);drawBombFx(g,60,60,.55,f.id,curSkin(),95);g.save();g.translate(60,60);g.scale(1.3,1.3);SPR.fox(g,.15);g.restore();
 if(lock){g.globalCompositeOperation='source-in';g.fillStyle='#3a2a33';g.fillRect(0,0,120,120);g.globalCompositeOperation='source-over'}};
const paintIt=(cv,it,lock)=>it.t==='s'?paintSk(cv,SKINS.find(k=>k.id===it.id),lock):paintBf(cv,BFX.find(f=>f.id===it.id),lock);
const rb=r=>`<span class="rb r-${r}">${RAR[r].n}</span>`;
let gAnim=0;
const showGacha=()=>{const c=save.coin||0,have=GPOOL.filter(gOwn).length,ur=GPOOL.find(x=>x.r==='ur'),left=TENJO-(save.pity||0);
 showOv(`<div class="scr"><h2 class="big">狐みくじ</h2><p class="ctl">スキンと結界の見た目が出るおみくじ。強さは変わりません。</p>
 <div class="coin">小判 <b>${c}</b> 枚</div>
 <canvas id="gtop" width="300" height="150" style="width:100%;max-width:300px;height:auto;display:block;margin:6px auto 0"></canvas>
 <p class="ctl" style="margin:2px 0 10px">${gOwn(ur)?'<b class="r-ur">幻「'+ur.n+'」</b>を持っています':'いちばんの当たり　<b class="r-ur">幻「？？？」</b>　0.3%'}<br>あと <b style="color:var(--ink)">${left}</b> 回引くと幻が必ず出る</p>
 <div class="row" style="flex-wrap:nowrap"><button class="btn gbtn" data-pull="1" ${c<10?'disabled':''} style="flex:1">1回引く<small>小判10枚</small></button><button class="btn gbtn g10" data-pull="10" ${c<90?'disabled':''} style="flex:1">10連<small>小判90枚・極以上1つ確定</small></button></div>
 <p class="ctl">集めた数 ${have} / ${GPOOL.length}</p>
 <details class="gd"><summary>小判の集め方</summary><p>1日1回ログイン　<b>5枚</b><br>並をクリア　<b>10枚</b><br>修羅をクリア　<b>30枚</b><br>無間をクリア　<b>100枚</b><br>（第一幕・第二幕・ふたりで協力、どれでも同じ。何度でももらえる）<br>送り合い対戦で勝つ　<b>10枚</b><br>持っているものがまた出たら、小判が少し戻る（並1・上3・極10・神30・幻100）</p></details>
 <details class="gd"><summary>出る確率と中身</summary>${RORD.slice().reverse().map(r=>{const L=GPOOL.filter(x=>x.r===r);return`<p>${rb(r)} 合計 ${RAR[r].w}%（${L.length}種）<br><span style="color:var(--mute)">${L.map(x=>(x.r==='ur'&&!gOwn(x)?'？？？':x.n)+(x.t==='b'?'（結界）':'')+(gOwn(x)?' ✓':'')).join('・')}</span></p>`}).join('')}<p style="color:var(--mute)">${TENJO}回引いても幻が出なかったら、${TENJO}回目は必ず幻。幻が出たら数え直し。</p></details>
 <div class="row"><button class="btn g" data-skins="1">スキン・結界を見る</button><button class="btn g" data-title="1">もどる</button></div></div>`);
 const cv=$('gtop'),g=cv.getContext('2d'),id=++gAnim,k=SKINS.find(x=>x.id===ur.id),seen=gOwn(ur);
 const fr=()=>{if(id!==gAnim||!cv.isConnected)return;const t=performance.now()/1000;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,300,150);
  for(let i=0;i<12;i++){const a=i*TAU/12+t*.3;g.fillStyle=`hsla(${(t*60+i*30)%360},90%,70%,.12)`;g.beginPath();g.moveTo(150,75);g.arc(150,75,150,a,a+.18);g.fill()}
  g.translate(150,70);g.scale(2.6,2.6);SPR.fox(g,t,k);
  if(!seen){g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-atop';g.fillStyle='#1a1020';g.fillRect(0,0,300,150);g.globalCompositeOperation='source-over';g.fillStyle='#fff';g.font='bold 30px sans-serif';g.textAlign='center';g.fillText('？',150,86)}
  requestAnimationFrame(fr)};fr()};
const doPull=n=>{const res=pull(n);if(!res){showGacha();return}const best=res.reduce((b,o)=>RORD.indexOf(o.r)>RORD.indexOf(b)?o.r:b,'n');
 showOv(`<div class="scr"><canvas id="gan" width="300" height="300" style="width:100%;max-width:300px;height:auto;display:block;margin:0 auto"></canvas><p class="ctl" id="gmsg">みくじ箱をふっています…（タップでとばす）</p></div>`);
 const cv=$('gan'),g=cv.getContext('2d'),id=++gAnim,t0=performance.now(),dur=best==='ur'?3.2:RORD.indexOf(best)>=3?2.4:1.7;let done=false,last=0;
 const col=RAR[best].c,fin=()=>{if(done)return;done=true;gAnim++;showRes(res,n)};
 cv.parentNode.onclick=fin;
 const fr=()=>{if(id!==gAnim||done)return;const t=(performance.now()-t0)/1000;if(t>=dur){fin();return}
  g.setTransform(1,0,0,1,0,0);g.fillStyle='#120d14';g.fillRect(0,0,300,300);const up=Math.max(0,Math.min(1,(t-1)/.35)),lt=Math.max(0,t-1.1);
  if(lt>0){const rc=best==='ur';for(let i=0;i<16;i++){const a=i*TAU/16+t*.8;g.fillStyle=rc?`hsla(${(t*200+i*24)%360},95%,65%,${Math.min(.35,lt*.5)})`:col+'44';g.beginPath();g.moveTo(150,88);g.arc(150,88,lt*400,a,a+.14);g.fill()}}
  const sh=t<1?Math.sin(t*44)*.09*(1-t*.3):0;g.save();g.translate(150,190);g.rotate(sh);
  g.fillStyle='#2a1a12';g.beginPath();g.roundRect(-46,-70,92,140,12);g.fill();g.fillStyle='#8a5a30';g.beginPath();g.roundRect(-40,-64,80,128,10);g.fill();
  g.fillStyle='#e8402a';g.fillRect(-14,-40,28,86);g.fillStyle='#fff7ea';g.font='bold 20px sans-serif';g.textAlign='center';g.fillText('み',0,-14);g.fillText('く',0,12);g.fillText('じ',0,38);
  g.fillStyle='#120d14';g.beginPath();g.ellipse(0,-70,10,4,0,0,TAU);g.fill();g.restore();
  if(up>0){const sy=120-up*60;g.fillStyle='#f6ecd2';g.fillRect(146,sy,8,62);g.fillStyle=best==='ur'?rbc(0):col;g.shadowColor=g.fillStyle;g.shadowBlur=18;g.fillRect(144,sy-14,12,16);g.shadowBlur=0}
  if(best==='ur'&&t>1.8){g.fillStyle=rbc(0,95,75);g.font='bold 26px sans-serif';g.textAlign='center';g.fillText('……！？',150,40)}
  if(lt>0&&lt<.25){g.fillStyle=`rgba(255,255,255,${(.25-lt)*3})`;g.fillRect(0,0,300,300)}
  if(t>.95&&!last){last=1;snd(RORD.indexOf(best)>=3?880:660,.4,'triangle',.05,RORD.indexOf(best)>=3?1760:990)}
  requestAnimationFrame(fr)};
 snd(300,.6,'square',.02,200);fr()};
const showRes=(res,n)=>{const c=save.coin||0,ck=curSkin().id,cb=curBfx(),back=res.reduce((a,o)=>a+o.back,0);
 showOv(`<div class="scr"><h2 class="big">みくじの結果</h2>
 <div class="gres${n>1?' ten':''}">${res.map((o,i)=>`<button class="gc r-${o.r}b${(o.t==='s'?ck:cb)===o.id?' on':''}" data-gu="${o.t}:${o.id}" style="animation-delay:${i*.12}s"><span class="rb r-${o.r}">${RAR[o.r].n}</span><canvas data-gi="${i}" width="${n>1?96:180}" height="${n>1?96:180}"></canvas><b>${esc(o.n)}</b><small>${o.t==='b'?'結界':'スキン'}${o.nw?'<i>NEW</i>':' +'+o.back+'枚'}</small></button>`).join('')}</div>
 <p class="ctl">${back?'持っていたぶん 小判 +'+back+'枚<br>':''}タップするとすぐに使える　小判 いま <b style="color:#f2c14e">${c}</b> 枚</p>
 <div class="row" style="flex-wrap:nowrap"><button class="btn gbtn" data-pull="1" ${c<10?'disabled':''} style="flex:1">もう1回<small>小判10枚</small></button><button class="btn gbtn g10" data-pull="10" ${c<90?'disabled':''} style="flex:1">10連<small>小判90枚</small></button></div>
 <div class="row"><button class="btn g" data-gacha="1">みくじへ</button><button class="btn g" data-title="1">タイトルへ</button></div></div>`);
 for(const cv of ov.querySelectorAll('canvas[data-gi]'))paintIt(cv,res[+cv.dataset.gi]);
 const hasUr=res.some(o=>o.r==='ur'),hasS=res.some(o=>o.r==='ssr');if(hasUr)toast('<b class="r-ur">幻「'+GPOOL.find(x=>x.r==='ur').n+'」</b>を引き当てた！','#ff5ab0');
 if(hasUr||hasS)snd(hasUr?1046:880,.9,'triangle',.06,hasUr?2093:1320)};
const gUse=v=>{const [t,id]=v.split(':');if(t==='s'){save.skin=id}else save.bfx=id;store();
 for(const b of ov.querySelectorAll('[data-gu]')){const [t2,id2]=b.dataset.gu.split(':');if(t2===t)b.classList.toggle('on',id2===id)}snd(720,.1,'triangle',.04,980)};
