
const keys=Object.keys(UN);
const randDeck=r=>{const k=keys.slice();for(let i=k.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[k[i],k[j]]=[k[j],k[i]]}return k.slice(0,8)};
const N=+process.argv[2]||200;const lvA=+(process.argv[3]||1),lvB=+(process.argv[4]||1);
let res={0:0,1:0,'-1':0},why={},dur=0,cardW={},cardN={},plays=0;const r=mkRnd(7);const t0=Date.now();
for(let g=0;g<N;g++){const dA=randDeck(r),dB=randDeck(r);const M=newMatch([dA,dB],{seed:g+1,manaMul:[CPUL[lvA].mul,CPUL[lvB].mul]});const A=mkCpu(0,lvA),B=mkCpu(1,lvB);
 let n=0;while(!M.over&&n<3000){cpuTick(M,A);cpuTick(M,B);step(M);n++;plays+=M.fx.filter(f=>f.e==='drop'||f.e==='cast').length;M.fx=[]}
 res[M.over?M.over.w:-1]++;why[M.over?M.over.why:'none']=(why[M.over?M.over.why:'none']||0)+1;dur+=M.t;
 if(M.over&&M.over.w>=0){for(const k of [dA,dB][M.over.w])cardW[k]=(cardW[k]||0)+1;for(const k of dA.concat(dB))cardN[k]=(cardN[k]||0)+1}}
console.log('games',N,'lv',lvA,'vs',lvB,'result',res,'why',why,'avg sec',(dur/N).toFixed(0),'plays/game',(plays/N).toFixed(1),'ms',Date.now()-t0);
if(lvA===lvB)console.log(keys.map(k=>k+':'+((cardW[k]||0)/(cardN[k]||1)*100*2).toFixed(0)).join(' '));
