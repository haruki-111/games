/* ===== 百鬼合戦 通信（部屋を作った人が試合を動かし、入った人に様子を送る） ===== */
const SK='sb_publishable_9vM0npdzhWsdng9epUaImg_HhWTOqBj';
let NET=null,SBC=null;
const netSend=o=>{if(NET&&NET.ready){o.f=NET.cid;try{NET.tx(o)}catch(e){}}};
const netLeave=()=>{if(!NET)return;const n=NET;try{netSend({t:'bye'})}catch(e){}clearInterval(n.hello);clearInterval(n.watch);setTimeout(()=>{try{n.close&&n.close()}catch(e){}},200);NET=null};
const waitV=(t,m,back=true)=>view(`<div class="scr"><h2>${t}</h2><p class="ctl">${m}</p>${back?'<button class="btn g" data-title="1">やめる</button>':''}</div>`);
const netFail=msg=>{const was=NET;NET=null;try{was&&was.close&&was.close()}catch(e){}if(G){G.over=true;stopLoop();$('game').classList.remove('on')}G=null;view(`<div class="scr"><h2>つながらない</h2><p class="ctl">${msg||'通信できませんでした。電波のよいところでもう一度試してください。'}</p><button class="btn" data-title="1">タイトルへ</button></div>`)};
const netOpen=(code,role,onReady)=>{netLeave();const me={role,code,cid:Math.random().toString(36).slice(2,9),peer:null,last:performance.now(),ready:false};NET=me;
 const onMsg=m=>{if(NET!==me||!m||m.f===me.cid)return;if(me.peer&&m.f!==me.peer){if(m.t==='hello'&&me.role==='host')netSend({t:'full',to:m.f});return}if(m.to&&m.to!==me.cid)return;me.last=performance.now();netRecv(m)};
 if(location.hash==='#local'){const bc=new BroadcastChannel('hk-'+code);bc.onmessage=e=>onMsg(e.data);me.tx=o=>bc.postMessage(o);me.close=()=>bc.close();me.ready=true;setTimeout(()=>onReady(me),30);return}
 try{if(!window.supabase)throw new Error('no lib');
  if(!SBC)SBC=window.supabase.createClient('https://izitjkpbmqvmcxpuetyp.supabase.co',SK,{realtime:{params:{eventsPerSecond:40}}});
  const ch=SBC.channel('hyakki-'+code,{config:{broadcast:{self:false,ack:false}}});ch.on('broadcast',{event:'m'},({payload})=>onMsg(payload));
  me.tx=o=>ch.send({type:'broadcast',event:'m',payload:o});me.close=()=>{try{SBC.removeChannel(ch)}catch(e){}};
  const to=setTimeout(()=>{if(NET===me&&!me.ready)netFail()},10000);
  ch.subscribe(st=>{if(NET!==me)return;if(st==='SUBSCRIBED'){clearTimeout(to);if(!me.ready){me.ready=true;onReady(me)}}else if(st==='CHANNEL_ERROR'||st==='TIMED_OUT'){clearTimeout(to);netFail()}})}
 catch(e){netFail()}};
const watchNet=()=>{clearInterval(NET.watch);const me=NET;me.watch=setInterval(()=>{if(NET!==me){clearInterval(me.watch);return}if(me.peer&&performance.now()-me.last>9000){netFail('相手との通信が切れました。')}else if(me.peer&&me.role==='host')netSend({t:'p'})},2000)};
const netHost=()=>{au();const code=String(Math.floor(1000+Math.random()*9000));waitV('部屋を作っています…','合言葉 '+code);
 netOpen(code,'host',me=>{view(`<div class="scr"><h2>部屋ができた</h2><p class="ctl">この合言葉を友だちに伝えてください</p><div class="code">${code}</div><p class="ctl">相手を待っています…</p><button class="btn g" data-title="1">部屋を出る</button></div>`);watchNet()})};
const showJoin=()=>view(`<div class="scr"><h2>合言葉で入る</h2><p class="ctl">友だちの部屋の、4けたの合言葉</p><input id="code" class="codein" inputmode="numeric" maxlength="4" autocomplete="off"><p class="ctl" id="jm"></p><button class="btn" data-jgo="1">入る</button><button class="btn g" data-title="1">もどる</button></div>`);
const netJoinRoom=code=>{au();waitV('さがしています…','合言葉 '+code);netOpen(code,'guest',me=>{let n=0;const hi=()=>{if(NET!==me||me.peer){clearInterval(me.hello);return}if(++n>7){clearInterval(me.hello);netFail('部屋が見つかりませんでした。合言葉を確かめてください。');return}netSend({t:'hello',n:SV.name||'名無し',d:SV.deck})};hi();me.hello=setInterval(hi,1500);watchNet()})};
const netStartHost=()=>{const seed=(Math.random()*1e9)|0;const M=newMatch([SV.deck,NET.pdeck],{seed});netSend({t:'start',seed,d0:SV.deck,d1:NET.pdeck,n:SV.name||'名無し'});startMatch({M,me:0,net:NET,oppName:NET.pname})};
const netRematch=()=>{if(!NET||NET.role!=='host'||!NET.peer){title();return}netStartHost()};
// 様子を小さくして送る
const r1=v=>Math.round(v*10)/10;
const netSendState=fx=>{if(!NET||!G)return;const M=G.M;
 const u=M.units.map(x=>x.spell?[x.id,x.k,x.s,r1(x.x),r1(x.y),-1,0,r1(x.t)]:[x.id,x.k,x.s,r1(x.x),r1(x.y),Math.ceil(x.hp),x.mhp,(x.dep>0?1:0)|(x.slow>0?2:0)|(x.stun>0?4:0)]);
 const f=fx.filter(e=>e.e!=='atk'||Math.random()<.7).map(e=>e.e==='atk'?['a',e.s,e.k,r1(e.x),r1(e.y),r1(e.tx),r1(e.ty),e.rg?1:0]:[e.e,e.s,e.k,r1(e.x),r1(e.y),e.r||0]);
 netSend({t:'s',T:r1(M.t),m:[Math.round(M.mana[0]*100)/100,Math.round(M.mana[1]*100)/100],c:M.crowns,o:M.over,h:M.hand[1],n:M.next[1],u,w:M.tw.map(t=>[Math.ceil(t.hp),t.on?1:0]),fx:f})};
const applyState=d=>{if(!G)return;const M=G.M;G.prev=new Map(M.units.map(x=>[x.id,[x.x,x.y]]));G.psnap=1;G.sAt=performance.now();
 M.t=d.T;M.mana=d.m;M.crowns=d.c;M.hand[1]=d.h;M.next[1]=d.n;
 M.units=d.u.map(a=>a[5]===-1?{id:a[0],k:a[1],s:a[2],x:a[3],y:a[4],spell:1,t:a[7]}:{id:a[0],k:a[1],s:a[2],x:a[3],y:a[4],hp:a[5],mhp:a[6],dep:a[7]&1?1:0,slow:a[7]&2?1:0,stun:a[7]&4?1:0,fly:!!UN[a[1]].fly,bld:!!UN[a[1]].bld,r:UN[a[1]].r});
 d.w.forEach((w,i)=>{M.tw[i].hp=w[0];M.tw[i].on=!!w[1]});
 handleFx((d.fx||[]).map(e=>e[0]==='a'?{e:'atk',s:e[1],k:e[2],x:e[3],y:e[4],tx:e[5],ty:e[6],rg:!!e[7]}:{e:e[0],s:e[1],k:e[2],x:e[3],y:e[4],r:e[5]}));
 lastHand='';renderHand();
 if(d.o&&!M.over){M.over=d.o;finish()}};
const netRecv=m=>{const me=NET;switch(m.t){
 case 'hello':if(me.role!=='host')return;if(!me.peer){me.peer=m.f;me.pname=String(m.n||'相手').slice(0,10);me.pdeck=Array.isArray(m.d)&&m.d.length===8&&m.d.every(k=>UN[k])?m.d:DEFDECK.slice();netSend({t:'welcome',to:m.f});netStartHost()}return;
 case 'welcome':if(me.role!=='guest')return;if(!me.peer){me.peer=m.f;clearInterval(me.hello)}return;
 case 'full':if(me.role==='guest'&&!me.peer)netFail('その部屋はもういっぱいです。');return;
 case 'start':if(me.role!=='guest')return;if(!me.peer){me.peer=m.f;clearInterval(me.hello)}{const M=newMatch([m.d0,m.d1],{seed:m.seed});startMatch({M,me:1,net:me,guest:true,oppName:String(m.n||'相手').slice(0,10)})}return;
 case 's':if(me.role==='guest'&&G&&G.guest)applyState(m);return;
 case 'd':if(me.role!=='host'||!G||G.guest||G.over)return;{const M=G.M;let hi=m.h;if(M.hand[1][hi]!==m.k)hi=M.hand[1].indexOf(m.k);if(hi>=0&&deploy(M,1,hi,+m.x,+m.y)){const fx=M.fx;M.fx=[];handleFx(fx);netSendState(fx)}}return;
 case 'e':if(G)emotes.push({s:1-G.me,txt:String(m.x).slice(0,12),until:performance.now()+2200});return;
 case 'sur':if(me.role==='host'&&G&&!G.over){G.M.over={w:0,why:'king'};G.M.crowns[0]=3;netSendState([]);finish()}return;
 case 'bye':{NET=null;try{me.close&&me.close()}catch(e){}if(G&&!G.over){G.over=true;stopLoop()}G=null;$('game').classList.remove('on');view(`<div class="scr"><h2>相手が部屋を出ました</h2><p class="ctl">またあとで遊びましょう。</p><button class="btn" data-title="1">タイトルへ</button></div>`)}return;
}};
