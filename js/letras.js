/* Marca viva: letras altas cortadas na linha da cintura e costuradas. A mesma linha corta o look. */
(()=>{
const K=-.035,NS='http://www.w3.org/2000/svg',q=s=>document.querySelector(s),hero=q('.hero'),look=q('#look'),lados=[...document.querySelectorAll('.lado')],pt=q('#pontos'),calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
const g=(c,x,w,h,t)=>{const a=t/2,r=w*.24,X=x+w;return{
C:`M${X-a} ${h*.33}V${a+r}Q${X-a} ${a} ${X-a-r} ${a}H${x+a+r}Q${x+a} ${a} ${x+a} ${a+r}V${h-a-r}Q${x+a} ${h-a} ${x+a+r} ${h-a}H${X-a-r}Q${X-a} ${h-a} ${X-a} ${h-a-r}V${h*.67}`,
E:`M${X} ${a}H${x+a}V${h-a}H${X}M${x+a} ${h*.54}H${X-w*.1}`,
R:`M${x+a} ${h}V${a}H${X-a-r}Q${X-a} ${a} ${X-a} ${a+r}V${h*.56-r}Q${X-a} ${h*.56} ${X-a-r} ${h*.56}H${x+a}M${X-a-r} ${h*.56}Q${X-a} ${h*.56} ${X-a} ${h*.56+r}V${h}`,
Z:`M${x} ${a}H${X-a}V${h*.1+a}L${x+a} ${h*.9-a}V${h-a}H${X}`,
I:`M${x} ${a}H${X}M${x} ${h-a}H${X}M${x+w/2} ${a}V${h-a}`}[c]};
let costuras=[],cimas=[];
function monta(){
 const H=hero.getBoundingClientRect(),W=H.width,mid=W/2,linhas=[];
 const caixa=e=>{let x=0,y=0,n=e;while(n!==hero){x+=n.offsetLeft;y+=n.offsetTop;n=n.offsetParent}return{x,y,w:e.offsetWidth,h:e.offsetHeight}};
 cimas=[];
 lados.forEach((el,i)=>{const b=caixa(el),n=3,gap=b.w*.052,w=(b.w-gap*2)/n,t=w*.345,y0=b.y+b.h*.4,f=x=>y0+(b.x+x-mid)*K-b.y,d=[...el.dataset.t].map((c,j)=>g(c,j*(w+gap),w,b.h,t)).join(''),z=40;
  el.innerHTML=`<svg viewBox="0 0 ${b.w} ${b.h}" preserveAspectRatio="none"><clipPath id="t${i}"><path d="M${-z} ${-z}H${b.w+z}V${f(b.w+z)}L${-z} ${f(-z)}z"/></clipPath><clipPath id="b${i}"><path d="M${-z} ${f(-z)}L${b.w+z} ${f(b.w+z)}V${b.h+z}H${-z}z"/></clipPath><path clip-path="url(#b${i})" stroke-width="${t}" d="${d}"/><g class="cima"><g transform="translate(${w*.07} ${w*.07*K})"><path clip-path="url(#t${i})" stroke-width="${t}" d="${d}"/></g></g></svg>`;cimas.push(el.querySelector('.cima'));linhas.push(y0)});
 const b=caixa(look),y0=b.y+b.h*.4,a=y0+(b.x-mid)*K-b.y,z=y0+(b.x+b.w-mid)*K-b.y;
 look.querySelector('.cima').style.clipPath=`polygon(0 0,100% 0,100% ${z}px,0 ${a}px)`;look.querySelector('.baixo').style.clipPath=`polygon(0 ${a-.5}px,100% ${z-.5}px,100% 100%,0 100%)`;cimas.push(look.querySelector('.cima'));linhas.push(y0);
 pt.setAttribute('viewBox',`0 0 ${W} ${H.height}`);
 costuras=[...new Set(linhas.map(Math.round))].map(y=>{const nome=Math.abs(y-y0)>2,passo=W<700?(nome?15:17):23,m=W<700?(nome?.5:.72):1,n=Math.ceil(W/passo)+1,x0=mid-(n-1)/2*passo;let s=`<path class="rasgo" d="M0 ${y-mid*K}L${W} ${y+mid*K}"/>`;for(let i=0;i<n;i++){const x=x0+i*passo,Y=y+(x-mid)*K;s+=`<g class="p" data-x="${x}" data-l="${x>b.x-4&&x<b.x+b.w+4&&Math.abs(y-y0)<2?1:0}"><path class="smb" style="stroke-width:${5.5*m}" d="M${x-5*m+1.5} ${Y-15*m+3}L${x+5*m+1.5} ${Y+15*m+3}"/><path class="fio" style="stroke-width:${5.5*m}" d="M${x-5*m} ${Y-15*m}L${x+5*m} ${Y+15*m}"/></g>`}return{y,s:`<g>${s}<g class="ag"><path d="M-46-2.6 0-4 12 0 0 4-46 2.6-50 0z" fill="#fff" stroke="#3a0b1f" stroke-width="1.4"/></g></g>`}});
 pt.innerHTML=costuras.map(c=>c.s).join('');return{W,mid}}
let M=monta();
/* abertura: tudo rasgado, a agulha passa e fecha */
let fim=calmo||scrollY>200||!!location.hash;
if(!fim){const ps=()=>[...pt.querySelectorAll('.p')],D=1700;ps().forEach(p=>p.classList.add('off'));const abre=k=>cimas.forEach((c,i)=>{const s=1-k;c.style.transform=`translate(${-34*s}px,${-20*s}px)`});abre(0);let t0;
 const passo=t=>{if(fim)return;t0??=t;let k=Math.min(1,(t-t0)/D);const e=k<.5?2*k*k:1-(2-2*k)**2/2,x=e*(M.W+60)-10;abre(1-(1-e)**1.6);ps().forEach(p=>p.classList.toggle('off',+p.dataset.x>x));pt.querySelectorAll('.ag').forEach((a,i)=>{a.style.opacity=k<1?1:0;a.setAttribute('transform',`translate(${x+34} ${costuras[i].y+(x+34-M.mid)*K}) rotate(-2)`)});if(k<1)requestAnimationFrame(passo);else{fim=true;cimas.forEach(c=>c.style.transform='')}};
 const im=[...look.querySelectorAll('img')];Promise.race([Promise.all(im.map(i=>i.decode().catch(()=>0))),new Promise(r=>setTimeout(r,900))]).then(()=>{if(!fim)requestAnimationFrame(passo)})}
let la=innerWidth,al=innerHeight;addEventListener('resize',()=>{if(innerWidth===la&&Math.abs(innerHeight-al)<90)return;la=innerWidth;al=innerHeight;fim=true;M=monta();cimas.forEach(c=>c.style.transform='')});
/* a parte de baixo troca, depois a de cima: o look mistura e volta a combinar */
let n=0,topo=false;const e='cubic-bezier(.16,.84,.32,1)';
function troca(meio,id,dir){const v=meio.lastElementChild,i=new Image;i.sizes=v.sizes;i.srcset=`img/look${id}-p.webp 560w, img/look${id}.webp 840w`;i.src=`img/look${id}-p.webp`;i.alt='';
 return i.decode().then(()=>{const l=[...pt.querySelectorAll('.p[data-l="1"]')];l.forEach(p=>p.classList.add('off'));meio.append(i);v.animate([{transform:'none'},{transform:`translateX(${-dir*100}%)`}],{duration:700,easing:e,fill:'forwards'});i.animate([{transform:`translateX(${dir*100}%)`},{transform:'none'}],{duration:700,easing:e}).finished.then(()=>v.remove());l.forEach((p,j)=>setTimeout(()=>p.classList.remove('off'),420+j*28))}).catch(()=>{})}
if(!calmo)setInterval(()=>{if(!fim||document.hidden||scrollY>innerHeight*.8)return;if(!topo){n=(n+1)%8;troca(look.querySelector('.baixo'),n,-1)}else troca(look.querySelector('.cima'),n,1);topo=!topo},2300);
})();
