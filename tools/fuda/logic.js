/* ===== 狐札 ロジック（DOMなし。state はすべて JSON にできる形） ===== */
const RNG=S=>{let t=(S.seed=(S.seed+0x6D2B79F5)>>>0);t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};
const ri=(S,a,b)=>a+Math.floor(RNG(S)*(b-a+1));
const pick=(S,a)=>a[Math.floor(RNG(S)*a.length)];
const shuf=(S,a)=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(RNG(S)*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const clone=o=>JSON.parse(JSON.stringify(o));

/* ---------- 状態異常 ---------- */
const STN={str:'気合',dex:'守り',weak:'萎縮',vuln:'怯え',burn:'狐火',thorn:'棘'};
const STD={str:'攻撃のダメージが増える',dex:'結界が増える',weak:'与えるダメージが25%減る（ターンごとに減る）',vuln:'受けるダメージが50%増える（ターンごとに減る）',burn:'ターンの終わりにその数だけダメージ（結界を無視）、そのあと1減る',thorn:'攻撃されるたびに相手へその数のダメージ'};

/* ---------- 札 ---------- */
// t: atk 攻 / def 守 / skl 術 / pow 祈   r: s 初期 / n 並 / r 上 / sr 極   tg: one / all / none
const CARDS={
 utsu:{n:'打ち札',t:'atk',c:1,r:'s',tg:'one',v:[6,9],d:v=>`${v}ダメージ`,f:(S,F,i,v)=>hit(S,F,i,v)},
 mamori:{n:'守り札',t:'def',c:1,r:'s',tg:'none',v:[5,8],d:v=>`結界${v}`,f:(S,F,i,v)=>pblk(S,F,v)},
 hidama:{n:'狐火の札',t:'atk',c:1,r:'s',tg:'one',v:[[5,3],[7,4]],d:v=>`${v[0]}ダメージ\n狐火${v[1]}`,f:(S,F,i,v)=>{hit(S,F,i,v[0]);burnE(S,F,i,v[1])}},
 niren:{n:'二連打',t:'atk',c:1,r:'n',tg:'one',v:[4,6],d:v=>`${v}ダメージを2回`,f:(S,F,i,v)=>{hit(S,F,i,v);hit(S,F,i,v)}},
 nagi:{n:'薙ぎ払い',t:'atk',c:1,r:'n',tg:'all',v:[7,10],d:v=>`敵全体に${v}ダメージ`,f:(S,F,i,v)=>hitAll(S,F,v)},
 onigoroshi:{n:'鬼殺し',t:'atk',c:2,r:'n',tg:'one',v:[15,20],d:v=>`${v}ダメージ`,f:(S,F,i,v)=>hit(S,F,i,v)},
 ashibarai:{n:'足払い',t:'atk',c:1,r:'n',tg:'one',v:[[7,2],[9,3]],d:v=>`${v[0]}ダメージ\n怯え${v[1]}`,f:(S,F,i,v)=>{hit(S,F,i,v[0]);stE(S,F,i,'vuln',v[1])}},
 ukenagashi:{n:'受け流し',t:'def',c:1,r:'n',tg:'none',v:[[5,1],[8,1]],d:v=>`結界${v[0]}\n札を${v[1]}枚引く`,f:(S,F,i,v)=>{pblk(S,F,v[0]);draw(S,F,v[1])}},
 kenkekkai:{n:'堅結界',t:'def',c:2,r:'n',tg:'none',v:[13,17],d:v=>`結界${v}`,f:(S,F,i,v)=>pblk(S,F,v)},
 hibimai:{n:'狐火の舞',t:'skl',c:1,r:'n',tg:'all',v:[3,5],d:v=>`敵全体に狐火${v}`,f:(S,F,i,v)=>F.en.forEach((e,k)=>{if(e.hp>0)burnE(S,F,k,v)})},
 suzu:{n:'鈴の音',t:'skl',c:0,r:'n',tg:'none',v:[1,2],d:v=>`札を${v}枚引く`,f:(S,F,i,v)=>draw(S,F,v)},
 kiai:{n:'気合',t:'pow',c:1,r:'n',tg:'none',v:[2,3],d:v=>`気合+${v}\n（この戦いの間ずっと）`,f:(S,F,i,v)=>stP(S,F,'str',v)},
 tatetsuki:{n:'盾突き',t:'atk',c:[1,0],r:'n',tg:'one',v:[1,0],cv:true,d:v=>`今の結界と同じダメージ`,f:(S,F,i,v)=>hit(S,F,i,F.p.blk,true)},
 bakashi:{n:'化かし',t:'skl',c:1,r:'n',tg:'one',v:[[2,4],[3,7]],d:v=>`萎縮${v[0]}\n結界${v[1]}`,f:(S,F,i,v)=>{stE(S,F,i,'weak',v[0]);pblk(S,F,v[1])}},
 hiuchi:{n:'火打ち',t:'atk',c:0,r:'n',tg:'one',v:[[3,2],[4,3]],d:v=>`${v[0]}ダメージ\n狐火${v[1]}`,f:(S,F,i,v)=>{hit(S,F,i,v[0]);burnE(S,F,i,v[1])}},
 mikiri:{n:'見切り',t:'def',c:1,r:'n',tg:'none',v:[[4,4],[6,6]],d:v=>`結界${v[0]}\n次のターン結界${v[1]}`,f:(S,F,i,v)=>{pblk(S,F,v[0]);F.nextBlk+=v[1]}},
 gouka:{n:'業火',t:'atk',c:[2,1],r:'r',tg:'one',v:[2,1],cv:true,d:v=>`相手の狐火を2倍にする`,f:(S,F,i,v)=>{const e=F.en[i];if(e&&e.hp>0){const n=e.st.burn||0;burnE(S,F,i,n,true)}}},
 yomeiri:{n:'狐の嫁入り',t:'def',c:1,r:'r',tg:'none',v:[[6,1],[9,1]],d:v=>`結界${v[0]}\n次のターン霊力+${v[1]}`,f:(S,F,i,v)=>{pblk(S,F,v[0]);F.nextEn+=v[1]}},
 orenda:{n:'尾の連撃',t:'atk',c:1,r:'r',tg:'one',v:[3,4],d:v=>`${v}ダメージを3回`,f:(S,F,i,v)=>{hit(S,F,i,v);hit(S,F,i,v);hit(S,F,i,v)}},
 kuji:{n:'九字切り',t:'atk',c:2,r:'r',tg:'all',v:[5,7],d:v=>`敵全体に${v}ダメージを2回`,f:(S,F,i,v)=>{hitAll(S,F,v);hitAll(S,F,v)}},
 tamakui:{n:'魂喰い',t:'atk',c:1,r:'r',tg:'one',ex:true,v:[[9,3],[12,4]],d:v=>`${v[0]}ダメージ\n倒したら最大HP+${v[1]}\n燃え尽きる`,f:(S,F,i,v)=>{const e=F.en[i];const was=e&&e.hp>0;hit(S,F,i,v[0]);if(was&&e.hp<=0&&!e.minion){S.mhp+=v[1];S.hp+=v[1];fx(F,{k:'heal',t:'p',n:v[1],m:'最大HP'})}}},
 shugorei:{n:'守護霊',t:'pow',c:1,r:'r',tg:'none',v:[4,6],d:v=>`毎ターンの始めに結界${v}`,f:(S,F,i,v)=>{F.pw.guard=(F.pw.guard||0)+v}},
 rinkou:{n:'燐光',t:'pow',c:[1,0],r:'r',tg:'none',v:[1,1],d:v=>`狐火を与えるたび、さらに+1`,f:(S,F,i,v)=>{F.pw.phos=(F.pw.phos||0)+1}},
 utsushimi:{n:'写し身',t:'skl',c:[1,0],r:'r',tg:'none',ex:true,v:[1,1],d:v=>`次に使う攻撃札を\nもう1回使う\n燃え尽きる`,f:(S,F,i,v)=>{F.dbl=(F.dbl||0)+1}},
 chinkon:{n:'鎮魂',t:'skl',c:1,r:'r',tg:'all',v:[1,1],exu:[true,false],d:(v,u)=>`狐火のある敵全員に\n狐火と同じダメージ${u?'':'\n燃え尽きる'}`,f:(S,F,i,v)=>F.en.forEach((e,k)=>{if(e.hp>0&&e.st.burn)dmgE(S,F,k,e.st.burn,'pure')})},
 reimyaku:{n:'霊脈',t:'skl',c:0,r:'r',tg:'none',ex:true,v:[[1,2],[2,2]],d:v=>`霊力+${v[0]}\n札を${v[1]}枚引く\n燃え尽きる`,f:(S,F,i,v)=>{F.p.en+=v[0];draw(S,F,v[1])}},
 kagerou:{n:'陽炎',t:'def',c:1,r:'r',tg:'none',v:[[6,2],[8,3]],d:v=>`結界${v[0]}\n守り+${v[1]}を1ターン`,f:(S,F,i,v)=>{pblk(S,F,v[0]);stP(S,F,'dex',v[1]);F.dexTemp+=v[1]}},
 tenko:{n:'天狐降臨',t:'pow',c:[3,2],r:'sr',tg:'none',v:[1,1],d:v=>`毎ターン霊力+1`,f:(S,F,i,v)=>{F.pw.en=(F.pw.en||0)+1}},
 taisai:{n:'狐火大祭',t:'skl',c:2,r:'sr',tg:'all',v:[9,13],d:v=>`敵全体に狐火${v}`,f:(S,F,i,v)=>F.en.forEach((e,k)=>{if(e.hp>0)burnE(S,F,k,v)})},
 fudou:{n:'不動',t:'def',c:2,r:'sr',tg:'none',ex:true,v:[30,40],d:v=>`結界${v}\n燃え尽きる`,f:(S,F,i,v)=>pblk(S,F,v)},
 senbon:{n:'千本鳥居',t:'atk',c:'X',r:'sr',tg:'one',v:[9,12],d:v=>`霊力をすべて使う\n使った霊力1につき${v}ダメージ`,f:(S,F,i,v,x)=>{for(let k=0;k<x;k++)hit(S,F,i,v)}},
 kyubi:{n:'九尾の怒り',t:'atk',c:2,r:'sr',tg:'one',v:[3,5],d:v=>`14ダメージ\n気合が${v}倍に効く`,f:(S,F,i,v)=>hit(S,F,i,14+(F.p.st.str||0)*(v-1))},
 bakejutsu:{n:'化け狐の術',t:'skl',c:[1,0],r:'sr',tg:'none',ex:true,v:[1,1],d:v=>`手札をすべて強化\n（この戦いの間）\n燃え尽きる`,f:(S,F,i,v)=>{F.hand.forEach(c=>c.u=1)}},
 kekkaimon:{n:'結界紋',t:'pow',c:[2,1],r:'sr',tg:'none',v:[1,1],d:v=>`ターンの終わりに\n結界が消えない`,f:(S,F,i,v)=>{F.pw.keep=1}},
};
for(const [id,c] of Object.entries(CARDS))c.id=id;
const cardCost=(c)=>{const d=CARDS[c.id];return Array.isArray(d.c)?d.c[c.u?1:0]:d.c};
const cardVal=(c)=>CARDS[c.id].v[c.u?1:0];
const cardEx=(c)=>{const d=CARDS[c.id];return d.exu?d.exu[c.u?1:0]:!!d.ex};
const cardDesc=c=>CARDS[c.id].d(cardVal(c),c.u);
const cardName=c=>CARDS[c.id].n+(c.u?'+':'');

/* ---------- 御守（レリック） ---------- */
const RELICS={
 suzu:{n:'稲荷の鈴',d:'戦いに勝つとHPが6回復する',r:'s'},
 abura:{n:'油揚げ',d:'最大HP+10',r:'n',get:S=>{S.mhp+=10;S.hp+=10}},
 men:{n:'狐の面',d:'戦いの始めに敵全体へ怯え1',r:'n'},
 juzu:{n:'古い数珠',d:'戦いの始めに気合+1',r:'r'},
 hiuchiishi:{n:'火打石',d:'毎ターンの始めにランダムな敵へ狐火2',r:'n'},
 maneki:{n:'招き猫',d:'小判の入手が1.5倍',r:'n'},
 magatama:{n:'勾玉',d:'戦いの始めに結界10',r:'n'},
 uchiwa:{n:'天狗の団扇',d:'最初のターンに札を2枚多く引く',r:'n'},
 kanabou:{n:'鬼の金棒',d:'攻撃札を3枚使うたびに気合+1',r:'r'},
 kanzashi:{n:'雪女の簪',d:'ターンの終わりに結界の半分が残る',r:'r'},
 sara:{n:'河童の皿',d:'祠で休むとさらに15回復',r:'n'},
 touro:{n:'狐火の灯籠',d:'狐火を与えるたびに+1',r:'r'},
 nukegara:{n:'蛇の抜け殻',d:'一度だけ倒れずにHP30%で踏みとどまる',r:'r'},
 shiroke:{n:'白狐の毛',d:'札の報酬が4枚から選べる',r:'r'},
 karasu:{n:'鴉の羽',d:'戦いごとに最初に受けるダメージが半分',r:'n'},
 hyoutan:{n:'瓢箪',d:'エリートに勝つとHPが15回復',r:'n'},
 // 主の御守（ボスのあと）
 sakazuki:{n:'酒呑の盃',d:'毎ターン霊力+1\n祠で休めなくなる',r:'b'},
 houju:{n:'天狐の宝珠',d:'毎ターン霊力+1\n戦いの始めに自分に萎縮2',r:'b'},
 enma:{n:'閻魔の帳',d:'毎ターン霊力+1\n札の報酬が2枚になる',r:'b'},
 kyubike:{n:'九尾の毛',d:'毎ターン札を1枚多く引く',r:'b'},
 uroko:{n:'竜の鱗',d:'毎ターンの始めに結界4',r:'b'},
};
for(const [id,r] of Object.entries(RELICS))r.id=id;
const has=(S,id)=>S.relics.includes(id);

/* ---------- 敵 ---------- */
// m: 技 {n,a:ダメージ,h:回数,b:結界,str,weak,vuln,burn(自分へ),heal,ally:{blk,str},summon}
const EN={
 koni:{n:'小鬼',hp:[13,17],look:'oni',col:'#d9483a',m:{a:{n:'殴る',a:6},b:{n:'気合',b:4,str:1}},ai:'rand',w:{a:3,b:1}},
 kappa:{n:'河童',hp:[24,28],look:'kappa',col:'#4fa36a',m:{a:{n:'引っかく',a:8},b:{n:'甲羅',b:7,a:4}},ai:'cyc',seq:['a','b']},
 hitotsume:{n:'一つ目小僧',hp:[20,24],look:'hitotsume',col:'#e6c9a0',m:{a:{n:'にらむ',pw:1,a:4},b:{n:'体当たり',a:9}},ai:'cyc',seq:['a','b','b']},
 chochin:{n:'化け提灯',hp:[16,19],look:'chochin',col:'#f2a03a',m:{a:{n:'火の粉',pb:3},b:{n:'噛みつく',a:7}},ai:'cyc',seq:['a','b']},
 kitsunebi:{n:'鬼火',hp:[9,11],look:'wisp',col:'#58b8ff',m:{a:{n:'焦がす',a:3,pb:1}},ai:'cyc',seq:['a']},
 gama:{n:'大蝦蟇',elite:1,hp:[62,66],look:'gama',col:'#8a7a3a',m:{a:{n:'舌打ち',a:13},b:{n:'膨らむ',b:10,str:3},c:{n:'毒の霧',pw:2,pv:2}},ai:'cyc',seq:['c','a','b','a']},
 kamaitachi:{n:'鎌鼬',elite:1,hp:[48,52],look:'itachi',col:'#c9c2b0',m:{a:{n:'三連斬',a:4,h:3},b:{n:'研ぐ',str:2,b:6}},ai:'cyc',seq:['a','a','b']},
 ushioni:{n:'牛鬼',boss:1,hp:[118,118],look:'ushioni',col:'#6a3a8a',m:{a:{n:'角で突く',a:13},b:{n:'甲殻',b:16,str:2},c:{n:'乱れ打ち',a:5,h:3},d:{n:'咆哮',pv:1,pw:1,a:6}},ai:'cyc',seq:['d','a','c','b','a','c']},
 yukionna:{n:'雪女',hp:[34,38],look:'yuki',col:'#dff6ff',m:{a:{n:'吹雪',a:8,pw:1},b:{n:'氷の壁',b:12},c:{n:'凍てつく息',a:14}},ai:'cyc',seq:['a','b','c']},
 nue:{n:'鵺',hp:[38,42],look:'nue',col:'#b0853a',m:{a:{n:'雷鳴',a:6,h:2},b:{n:'不気味な声',pv:2,b:5},c:{n:'噛み砕く',a:13}},ai:'rand',w:{a:2,b:1,c:2}},
 amanojaku:{n:'天邪鬼',hp:[27,30],look:'jaku',col:'#3a8ad9',m:{a:{n:'いたずら',pw:2,pb:3},b:{n:'蹴る',a:10}},ai:'cyc',seq:['a','b','b']},
 karakasa:{n:'唐傘',hp:[22,26],look:'kasa',col:'#a83a5a',m:{a:{n:'跳ねる',a:7,b:5},b:{n:'回る',a:3,h:3}},ai:'rand',w:{a:1,b:1}},
 tengu:{n:'大天狗',elite:1,hp:[82,86],look:'tengu',col:'#d9483a',m:{a:{n:'羽団扇',a:9,h:2},b:{n:'神通力',str:3,b:12},c:{n:'突風',a:18,pw:1}},ai:'cyc',seq:['a','b','c','a','c']},
 mukade:{n:'大百足',boss:1,hp:[150,150],look:'mukade',col:'#8a3a2a',m:{a:{n:'毒牙',a:11,pb:3},b:{n:'締めつけ',a:5,h:3},c:{n:'脱皮',b:18,str:2},d:{n:'百の足',a:2,h:6}},ai:'cyc',seq:['a','b','c','d','a','b','d']},
 aka:{n:'赤鬼',hp:[44,48],look:'oni',col:'#d9483a',m:{a:{n:'金棒',a:13},b:{n:'雄叫び',str:3,ally:{str:2}}},ai:'cyc',seq:['b','a','a']},
 ao:{n:'青鬼',hp:[44,48],look:'oni',col:'#3a6ad9',m:{a:{n:'守りの構え',b:14,ally:{blk:10}},b:{n:'張り手',a:11,pw:1}},ai:'cyc',seq:['a','b']},
 gasha:{n:'餓者髑髏',hp:[52,56],look:'skull',col:'#efe7d4',m:{a:{n:'骨の雨',a:5,h:3},b:{n:'怨念',pv:2,pw:2},c:{n:'握りつぶす',a:16}},ai:'cyc',seq:['b','a','c']},
 nopperabou:{n:'のっぺらぼう',hp:[40,44],look:'noppera',col:'#f3e9d2',m:{a:{n:'驚かす',pv:3,a:6},b:{n:'掴む',a:12,b:6}},ai:'cyc',seq:['a','b','b']},
 ibaraki:{n:'茨木童子',elite:1,hp:[112,116],look:'ibaraki',col:'#c03a3a',m:{a:{n:'鬼の腕',a:19},b:{n:'怒り',str:4,b:15},c:{n:'連撃',a:8,h:3,pw:1}},ai:'cyc',seq:['b','c','a','c','a']},
 shuten:{n:'酒呑童子',boss:1,hp:[200,200],look:'shuten',col:'#b02a2a',m:{a:{n:'大盃',heal:20,str:3,b:15},b:{n:'鬼の宴',a:7,h:4},c:{n:'酔拳',a:22,pw:2},d:{n:'酒の霧',pv:2,pw:1,pb:4},e:{n:'鬼神',str:3,b:25}},ai:'cyc',seq:['d','b','c','a','b','c','e','b','c']},
};
for(const [id,e] of Object.entries(EN))e.id=id;
const ENC={
 1:{easy:[['koni','koni'],['kappa'],['hitotsume'],['chochin','kitsunebi']],hard:[['koni','koni','koni'],['kappa','chochin'],['hitotsume','kitsunebi','kitsunebi'],['kappa','koni']],elite:[['gama'],['kamaitachi']],boss:['ushioni']},
 2:{easy:[['yukionna'],['karakasa','karakasa'],['amanojaku','kitsunebi']],hard:[['nue'],['yukionna','karakasa'],['amanojaku','amanojaku'],['nue','kitsunebi']],elite:[['tengu'],['kamaitachi','kamaitachi']],boss:['mukade']},
 3:{easy:[['nopperabou'],['gasha']],hard:[['aka','ao'],['gasha','karakasa'],['nopperabou','amanojaku'],['nue','nue']],elite:[['ibaraki'],['tengu','kappa']],boss:['shuten']},
};

/* ---------- 段位 ---------- */
const ASC=['','敵の攻撃が少し強い','エリートが強い','はじめの最大HPが5減る','敵のHPが多い','ボスが強い','祠の回復が少ない','はじめに呪いの札（無駄札）が入る'];
const ascHp=(S,e)=>Math.round(e*(S.asc>=4?1.1:1));

/* ---------- 新しい旅 ---------- */
const newRun=(seed,asc)=>{const S={v:1,seed:seed>>>0,asc:asc||0,ch:1,fl:0,mhp:72,hp:72,gold:99,deck:[],relics:['suzu'],used:{},removeCost:75,phase:'map',choices:[],F:null,R:null,stats:{kills:0,fights:0,elites:0,dmg:0,cards:0},log:[]};
 if(S.asc>=3){S.mhp-=5;S.hp-=5}
 for(let i=0;i<5;i++)S.deck.push({id:'utsu',u:0});for(let i=0;i<4;i++)S.deck.push({id:'mamori',u:0});S.deck.push({id:'hidama',u:0});
 if(S.asc>=7)S.deck.push({id:'muda',u:0});
 nextFloor(S);return S};
CARDS.muda={id:'muda',n:'呪いの札',t:'cur',c:'-',r:'c',tg:'none',v:[0,0],d:()=>'使えない',f:()=>{}};

/* ---------- 道（マップ） ---------- */
const NODE={fight:'妖怪',elite:'強敵',rest:'祠',shop:'よろず屋',event:'？',boss:'主'};
const nextFloor=S=>{S.fl++;S.phase='map';
 if(S.fl===8){S.choices=['boss'];return}
 if(S.fl===1){S.choices=['fight'];return}
 if(S.fl===7){S.choices=['rest','shop'];return}
 const opts=new Set(),n=S.fl<=2?2:3;let guard=0;
 while(opts.size<n&&guard++<50){const r=RNG(S);let t=r<.42?'fight':r<.58?(S.fl>=3?'elite':'fight'):r<.76?'event':r<.88?'shop':'rest';if(S.fl===2&&t==='shop')t='event';opts.add(t)}
 if(!opts.has('fight')&&!opts.has('elite')){const a=[...opts];a[0]='fight';S.choices=a}else S.choices=[...opts]};
const chooseNode=(S,k)=>{const t=S.choices[k];if(t==null)return;S.node=t;
 if(t==='fight')startFight(S,pick(S,ENC[S.ch][S.fl<=3?'easy':'hard']),{});
 else if(t==='elite')startFight(S,pick(S,ENC[S.ch].elite),{elite:1});
 else if(t==='boss')startFight(S,ENC[S.ch].boss,{boss:1});
 else if(t==='rest')S.phase='rest';
 else if(t==='shop')makeShop(S);
 else if(t==='event')makeEvent(S)};

/* ---------- 戦い ---------- */
const fx=(F,o)=>{F.fx.push(o)};
const mkEnemy=(S,id,opt)=>{const d=EN[id];let hp=ri(S,d.hp[0],d.hp[1])+(S.ch-1)*0;hp=ascHp(S,hp);if(d.elite&&S.asc>=2)hp=Math.round(hp*1.12);if(d.boss&&S.asc>=5)hp=Math.round(hp*1.1);
 return{id,n:d.n,hp,mhp:hp,blk:0,st:{},mi:0,mv:null,last:[],minion:!!opt}};
const startFight=(S,ids,o)=>{S.phase='fight';S.stats.fights++;
 const F={turn:0,en:ids.map(id=>mkEnemy(S,id)),p:{blk:0,en:0,st:{}},draw:shuf(S,S.deck.map(c=>({id:c.id,u:c.u}))),hand:[],disc:[],exh:[],pw:{},fx:[],elite:!!o.elite,boss:!!o.boss,nextEn:0,nextBlk:0,dbl:0,atkCnt:0,dexTemp:0,firstHit:has(S,'karasu'),over:false};
 S.F=F;
 if(has(S,'men'))F.en.forEach((e,i)=>stE(S,F,i,'vuln',1));
 if(has(S,'juzu'))stP(S,F,'str',1);
 if(has(S,'magatama'))F.p.blk+=10;
 if(has(S,'houju'))stP(S,F,'weak',2);
 F.en.forEach((e,i)=>chooseIntent(S,F,i));
 startTurn(S)};
const chooseIntent=(S,F,i)=>{const e=F.en[i];if(e.hp<=0)return;const d=EN[e.id];let k;
 if(d.ai==='cyc'){k=d.seq[e.mi%d.seq.length];e.mi++}
 else{const ks=Object.keys(d.w);let tries=0;do{let s=0,tot=ks.reduce((a,b)=>a+d.w[b],0),r=RNG(S)*tot;for(const kk of ks){s+=d.w[kk];if(r<s){k=kk;break}}}while(tries++<10&&e.last.length>=2&&e.last[e.last.length-1]===k&&e.last[e.last.length-2]===k)}
 e.last.push(k);if(e.last.length>3)e.last.shift();e.mv=k};
const draw=(S,F,n)=>{for(let i=0;i<n;i++){if(F.hand.length>=10)break;if(!F.draw.length){if(!F.disc.length)break;F.draw=shuf(S,F.disc);F.disc=[]}F.hand.push(F.draw.pop())}};
const startTurn=(S)=>{const F=S.F;F.turn++;F.fx=[];
 if(!F.pw.keep){const keep=has(S,'kanzashi')&&F.turn>1?Math.floor(F.p.blk/2):0;F.p.blk=keep}
 if(F.dexTemp){F.p.st.dex=(F.p.st.dex||0)-F.dexTemp;if(!F.p.st.dex)delete F.p.st.dex;F.dexTemp=0}
 F.p.en=3+(F.pw.en||0)+F.nextEn+['sakazuki','houju','enma'].filter(r=>has(S,r)).length;F.nextEn=0;
 if(F.nextBlk){F.p.blk+=F.nextBlk;F.nextBlk=0}
 if(F.pw.guard)pblk(S,F,F.pw.guard,true);
 if(has(S,'uroko'))pblk(S,F,4,true);
 if(has(S,'hiuchiishi')){const al=F.en.map((e,i)=>e.hp>0?i:-1).filter(i=>i>=0);if(al.length)burnE(S,F,pick(S,al),2)}
 draw(S,F,5+(F.turn===1&&has(S,'uchiwa')?2:0)+(has(S,'kyubike')?1:0));
 F.cardsTurn=0};
const alive=F=>F.en.filter(e=>e.hp>0);
const canPlay=(S,ci)=>{const F=S.F,c=F.hand[ci];if(!c||F.over)return false;if(CARDS[c.id].t==='cur')return false;const k=cardCost(c);return k==='X'||F.p.en>=k};
const needsTarget=(c)=>CARDS[c.id].tg==='one';
const playCard=(S,ci,ti)=>{const F=S.F;if(!canPlay(S,ci))return false;const c=F.hand[ci],d=CARDS[c.id];
 if(d.tg==='one'){if(ti==null||!F.en[ti]||F.en[ti].hp<=0){ti=F.en.findIndex(e=>e.hp>0)}}
 const k=cardCost(c);let x=0;if(k==='X'){x=F.p.en;F.p.en=0}else F.p.en-=k;
 F.hand.splice(ci,1);F.fx=[];S.stats.cards++;
 const times=(d.t==='atk'&&F.dbl>0)?(F.dbl--,2):1;
 for(let t=0;t<times;t++){if(d.tg==='one'&&(!F.en[ti]||F.en[ti].hp<=0)){const n=F.en.findIndex(e=>e.hp>0);if(n<0)break;ti=n}d.f(S,F,ti,cardVal(c),x)}
 if(d.t==='atk'){F.atkCnt++;if(has(S,'kanabou')&&F.atkCnt%3===0)stP(S,F,'str',1)}
 F.cardsTurn++;
 if(d.t==='pow'){}else if(cardEx(c))F.exh.push(c);else F.disc.push(c);
 checkEnd(S);return true};
const dmgCalcP=(S,F,ei,base,raw)=>{const e=F.en[ei];let v=base+(raw?0:(F.p.st.str||0));if(!raw&&F.p.st.weak)v*=.75;if(e&&e.st.vuln)v*=1.5;return Math.max(0,Math.floor(v))};
const hit=(S,F,ei,base,raw)=>{const e=F.en[ei];if(!e||e.hp<=0)return;dmgE(S,F,ei,dmgCalcP(S,F,ei,base,raw));if(e.st.thorn){dmgP(S,F,e.st.thorn,true)}};
const hitAll=(S,F,base)=>F.en.forEach((e,i)=>{if(e.hp>0)hit(S,F,i,base)});
const dmgE=(S,F,ei,v,pure)=>{const e=F.en[ei];if(!e||e.hp<=0)return;let b=0;if(pure!=='pure'){b=Math.min(e.blk,v);e.blk-=b;v-=b}e.hp-=v;S.stats.dmg+=v;fx(F,{k:'hit',t:ei,n:v,b});if(e.hp<=0){e.hp=0;e.st={};e.blk=0;S.stats.kills++;fx(F,{k:'die',t:ei})}};
const burnE=(S,F,ei,n,raw)=>{const e=F.en[ei];if(!e||e.hp<=0||n<=0)return;if(!raw)n+=(F.pw.phos||0)+(has(S,'touro')?1:0);e.st.burn=(e.st.burn||0)+n;fx(F,{k:'st',t:ei,s:'burn',n})};
const stE=(S,F,ei,s,n)=>{const e=F.en[ei];if(!e||e.hp<=0)return;e.st[s]=(e.st[s]||0)+n;fx(F,{k:'st',t:ei,s,n})};
const stP=(S,F,s,n)=>{F.p.st[s]=(F.p.st[s]||0)+n;fx(F,{k:'st',t:'p',s,n})};
const pblk=(S,F,n,raw)=>{let v=n+(raw?0:(F.p.st.dex||0));if(!raw&&F.p.st.frail)v=Math.floor(v*.75);v=Math.max(0,v);F.p.blk+=v;fx(F,{k:'blk',t:'p',n:v})};
const dmgP=(S,F,v,pure)=>{if(F.firstHit&&v>0){v=Math.ceil(v/2);F.firstHit=false}let b=0;if(!pure){b=Math.min(F.p.blk,v);F.p.blk-=b;v-=b}S.hp-=v;fx(F,{k:'hit',t:'p',n:v,b});
 if(S.hp<=0&&has(S,'nukegara')&&!S.used.nukegara){S.used.nukegara=1;S.hp=Math.round(S.mhp*.3);fx(F,{k:'heal',t:'p',n:S.hp,m:'抜け殻'})}};
const checkEnd=S=>{const F=S.F;if(S.hp<=0){S.hp=0;F.over=true;S.phase='dead';return true}if(!alive(F).length){F.over=true;winFight(S);return true}return false};
const intentOf=(S,F,ei)=>{const e=F.en[ei],m=EN[e.id].m[e.mv];if(!m)return null;let a=0;if(m.a){a=m.a+(e.st.str||0)+(S.asc>=1?Math.ceil(m.a*.05):0);if(e.st.weak)a*=.75;if(F.p.st.vuln)a*=1.5;a=Math.floor(a)}
 return{n:m.n,a,h:m.h||1,atk:!!m.a,def:!!(m.b||m.ally&&m.ally.blk),buf:!!(m.str||m.heal||m.ally&&m.ally.str),deb:!!(m.pw||m.pv||m.pb)}};
// ターン終了：前半（手札を捨てる・自分の狐火）
const endTurnA=S=>{const F=S.F;F.fx=[];
 F.hand.forEach(c=>{if(CARDS[c.id].t==='cur'&&false)F.exh.push(c);else F.disc.push(c)});F.hand=[];
 if(F.p.st.burn){dmgP(S,F,F.p.st.burn,true);F.p.st.burn--;if(!F.p.st.burn)delete F.p.st.burn}
 ['weak','vuln','frail'].forEach(s=>{if(F.p.st[s]){F.p.st[s]--;if(!F.p.st[s])delete F.p.st[s]}});
 return !checkEnd(S)};
// 敵1体の行動
const enemyAct=(S,i)=>{const F=S.F,e=F.en[i];F.fx=[];if(!e||e.hp<=0||F.over)return;e.blk=0;const m=EN[e.id].m[e.mv];fx(F,{k:'act',t:i,n:m.n});
 if(m.b){e.blk+=m.b;fx(F,{k:'blk',t:i,n:m.b})}
 if(m.a){const h=m.h||1;for(let k=0;k<h;k++){let v=m.a+(e.st.str||0)+(S.asc>=1?Math.ceil(m.a*.05):0);if(e.st.weak)v*=.75;if(F.p.st.vuln)v*=1.5;dmgP(S,F,Math.floor(Math.max(0,v)));if(S.hp<=0)break}}
 if(m.str)stE(S,F,i,'str',m.str);
 if(m.heal){const h=Math.min(m.heal,e.mhp-e.hp);e.hp+=h;fx(F,{k:'heal',t:i,n:h})}
 if(m.pw)stP(S,F,'weak',m.pw);if(m.pv)stP(S,F,'vuln',m.pv);if(m.pb)stP(S,F,'burn',m.pb);
 if(m.ally)F.en.forEach((o,k)=>{if(k!==i&&o.hp>0){if(m.ally.blk){o.blk+=m.ally.blk;fx(F,{k:'blk',t:k,n:m.ally.blk})}if(m.ally.str)stE(S,F,k,'str',m.ally.str)}});
 if(checkEnd(S))return;
 if(e.st.burn){dmgE(S,F,i,e.st.burn,'pure');if(e.hp>0){e.st.burn--;if(!e.st.burn)delete e.st.burn}}
 ['weak','vuln'].forEach(s=>{if(e.st[s]){e.st[s]--;if(!e.st[s])delete e.st[s]}});
 if(e.hp>0)chooseIntent(S,F,i);checkEnd(S)};
const endTurnB=S=>{const F=S.F;if(F.over)return;startTurn(S)};
const endTurnAll=S=>{if(!endTurnA(S))return;for(let i=0;i<S.F.en.length;i++){enemyAct(S,i);if(S.F.over)return}endTurnB(S)};

/* ---------- 報酬 ---------- */
const rarityRoll=(S,elite,boss)=>{const r=RNG(S);if(boss)return r<.55?'sr':'r';if(elite)return r<.12?'sr':r<.5?'r':'n';return r<.04?'sr':r<.32?'r':'n'};
const cardPool=r=>Object.values(CARDS).filter(c=>c.r===r);
const rollCards=(S,n,elite,boss)=>{const out=[];let g=0;while(out.length<n&&g++<60){const c=pick(S,cardPool(rarityRoll(S,elite,boss)));if(!out.some(o=>o.id===c.id))out.push({id:c.id,u:0})}return out};
const relicPool=(S,types)=>Object.values(RELICS).filter(r=>types.includes(r.r)&&!has(S,r.id));
const gainRelic=(S,id)=>{if(has(S,id))return;S.relics.push(id);const r=RELICS[id];if(r.get)r.get(S)};
const goldMul=S=>has(S,'maneki')?1.5:1;
const winFight=S=>{const F=S.F;let heal=0;if(has(S,'suzu'))heal+=6;if(F.elite&&has(S,'hyoutan'))heal+=15;S.hp=Math.min(S.mhp,S.hp+heal);
 const gold=Math.round((F.boss?ri(S,90,110):F.elite?ri(S,35,45):ri(S,12,20)+S.ch*2)*goldMul(S));S.gold+=gold;if(F.elite)S.stats.elites++;
 const n=has(S,'enma')?2:has(S,'shiroke')?4:3;
 S.R={gold,heal,cards:rollCards(S,n,F.elite,F.boss),relic:null,boss:F.boss};
 if(F.elite){const p=relicPool(S,['n','r']);if(p.length){const r=pick(S,p);S.R.relic=r.id;gainRelic(S,r.id)}}
 S.phase='reward'};
const takeReward=(S,k)=>{if(S.phase!=='reward')return;if(k!=null&&S.R.cards[k])S.deck.push(clone(S.R.cards[k]));afterReward(S)};
const afterReward=S=>{const boss=S.R&&S.R.boss;S.R=null;S.F=null;
 if(boss){if(S.ch>=3){S.phase='win';return}const p=shuf(S,relicPool(S,['b'])).slice(0,3);S.bossRelics=p.map(r=>r.id);S.phase='bossrelic';return}
 nextFloor(S)};
const takeBossRelic=(S,k)=>{const id=S.bossRelics&&S.bossRelics[k];if(id)gainRelic(S,id);S.bossRelics=null;S.ch++;S.fl=0;const h=Math.round(S.mhp*(S.asc>=6?.5:.7));S.hp=Math.min(S.mhp,S.hp+h);S.chHeal=h;nextFloor(S)};

/* ---------- 祠 ---------- */
const restHeal=S=>Math.round(S.mhp*(S.asc>=6?.25:.3))+(has(S,'sara')?15:0);
const doRest=(S,how,ci)=>{if(S.phase!=='rest')return false;
 if(how==='heal'){if(has(S,'sakazuki'))return false;S.hp=Math.min(S.mhp,S.hp+restHeal(S))}
 else if(how==='up'){const c=S.deck[ci];if(!c||c.u||CARDS[c.id].t==='cur')return false;c.u=1}
 nextFloor(S);return true};

/* ---------- よろず屋 ---------- */
const PRICE={n:[45,55],r:[70,85],sr:[140,160]};
const makeShop=S=>{const cards=rollCards(S,5,false,false).map(c=>({c,p:Math.round(ri(S,...PRICE[CARDS[c.id].r])*(S.asc>=5?1.1:1)),sold:false}));
 const rel=shuf(S,relicPool(S,['n','r'])).slice(0,2).map(r=>({id:r.id,p:r.r==='r'?ri(S,170,200):ri(S,130,155),sold:false}));
 S.shop={cards,rel,removed:false};S.phase='shop'};
const buyCard=(S,k)=>{const it=S.shop.cards[k];if(!it||it.sold||S.gold<it.p)return false;S.gold-=it.p;it.sold=true;S.deck.push(clone(it.c));return true};
const buyRelic=(S,k)=>{const it=S.shop.rel[k];if(!it||it.sold||S.gold<it.p)return false;S.gold-=it.p;it.sold=true;gainRelic(S,it.id);return true};
const removeCard=(S,ci)=>{if(S.shop.removed||S.gold<S.removeCost||!S.deck[ci])return false;S.gold-=S.removeCost;S.removeCost+=25;S.deck.splice(ci,1);S.shop.removed=true;return true};
const leaveShop=S=>{S.shop=null;nextFloor(S)};

/* ---------- 出来事 ---------- */
const EVENTS={
 hokora:{t:'古い祠',d:'苔むした小さな祠がある。賽銭箱が口を開けている。',o:[{l:'賽銭を入れる（小判-60）',ok:S=>S.gold>=60,f:S=>{S.gold-=60;const p=relicPool(S,['n','r']);if(p.length){const r=pick(S,p);gainRelic(S,r.id);return `「${RELICS[r.id].n}」を授かった。`}return '何も起きなかった。'}},{l:'手を合わせる（HP 8回復）',f:S=>{S.hp=Math.min(S.mhp,S.hp+8);return '少し心が落ち着いた。'}}]},
 tanuki:{t:'狸の賭け',d:'化け狸が丁半博打を持ちかけてきた。「半分の小判を賭けるかい？」',o:[{l:'賭ける（小判の半分）',ok:S=>S.gold>=10,f:S=>{const b=Math.floor(S.gold/2);if(RNG(S)<.5){S.gold+=b;return `勝った！ 小判+${b}`}S.gold-=b;return `負けた…… 小判-${b}`}},{l:'断る',f:S=>'狸はつまらなそうに消えた。'}]},
 mayoi:{t:'迷い狐',d:'怪我をした子狐が茂みで震えている。',o:[{l:'手当てする（HP-7）',ok:S=>S.hp>7,f:S=>{S.hp-=7;const c=pick(S,cardPool('r'));S.deck.push({id:c.id,u:0});return `子狐は礼に札を置いていった。「${c.n}」を手に入れた。`}},{l:'そっと離れる',f:S=>'子狐は森の奥へ消えた。'}]},
 izumi:{t:'澄んだ泉',d:'月を映す泉がある。水は驚くほど冷たい。',o:[{l:'水を飲む（HP 25%回復）',f:S=>{S.hp=Math.min(S.mhp,S.hp+Math.round(S.mhp*.25));return '体に力が戻ってきた。'}},{l:'札を清める（札を1枚取り除く）',pickCard:true,f:(S,ci)=>{const c=S.deck.splice(ci,1)[0];return `「${cardName(c)}」を泉に流した。`}}]},
 kaji:{t:'鬼の鍛冶屋',d:'片目の鬼が鍛冶場で槌を振っている。「札を鍛えてやろうか。代わりに血をもらうがな」',o:[{l:'鍛えてもらう（HP-6、札2枚を強化）',ok:S=>S.hp>6&&S.deck.some(c=>!c.u&&CARDS[c.id].t!=='cur'),f:S=>{S.hp-=6;const can=shuf(S,S.deck.filter(c=>!c.u&&CARDS[c.id].t!=='cur')).slice(0,2);can.forEach(c=>c.u=1);return `${can.map(c=>'「'+CARDS[c.id].n+'」').join('と')}が強化された。`}},{l:'断る',f:S=>'鬼は肩をすくめた。'}]},
 men:{t:'落ちていた面',d:'道に狐の面が落ちている。妙な気配がする。',o:[{l:'被る（最大HP-6、御守「狐の面」）',ok:S=>!has(S,'men')&&S.mhp>20,f:S=>{S.mhp-=6;S.hp=Math.min(S.hp,S.mhp);gainRelic(S,'men');return '面が顔に吸いついた。不思議と力がわく。'}},{l:'そのままにする',f:S=>'見なかったことにした。'}]},
 warabe:{t:'座敷わらし',d:'着物の子どもが手招きしている。「札をとりかえっこしよう」',o:[{l:'とりかえる（札1枚をランダムな札に）',pickCard:true,f:(S,ci)=>{const old=S.deck[ci];const c=pick(S,cardPool(RNG(S)<.3?'r':'n'));S.deck[ci]={id:c.id,u:0};return `「${cardName(old)}」が「${c.n}」になった。`}},{l:'断る',f:S=>'わらしは笑って消えた。'}]},
 hako:{t:'怪しい葛籠',d:'道ばたに大きな葛籠が置いてある。',o:[{l:'開ける',f:S=>{if(RNG(S)<.35){S.hp=Math.max(1,S.hp-12);return '中から鬼の手が！ HP-12'}const g=Math.round(ri(S,50,80)*goldMul(S));S.gold+=g;return `小判が詰まっていた！ 小判+${g}`}},{l:'無視する',f:S=>'触らぬ神にたたりなし。'}]},
};
const makeEvent=S=>{const ks=Object.keys(EVENTS).filter(k=>!(S.seenEv||[]).includes(k));const k=ks.length?pick(S,ks):pick(S,Object.keys(EVENTS));S.seenEv=(S.seenEv||[]).concat(k);S.ev={k,res:null};S.phase='event'};
const doEvent=(S,oi,ci)=>{const E=EVENTS[S.ev.k],o=E.o[oi];if(!o||(o.ok&&!o.ok(S)))return false;if(o.pickCard&&(ci==null||!S.deck[ci]))return false;S.ev.res=o.f(S,ci);return true};
const leaveEvent=S=>{S.ev=null;nextFloor(S)};

if(typeof module!=='undefined')module.exports={newRun,chooseNode,playCard,canPlay,needsTarget,endTurnAll,endTurnA,enemyAct,endTurnB,takeReward,takeBossRelic,doRest,makeShop,buyCard,buyRelic,removeCard,leaveShop,doEvent,leaveEvent,intentOf,cardCost,cardVal,cardDesc,cardName,CARDS,RELICS,EN,EVENTS,dmgCalcP,alive,restHeal};
