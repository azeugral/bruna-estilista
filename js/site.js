// WhatsApp da loja, só números com DDI (ex.: 5519999999999). Vazio = o cliente escolhe o contato.
const WHATS='',FRETE=600;
const P=[
['quatro-tons','Calça Quatro Tons',489,'calcas','Pantalona montada em quatro faixas de jeans, do claro ao cru, com as emendas desfiadas.','Quatro calças de lavagens diferentes'],
['flor-aplicada','Jaqueta Flor Aplicada',689,'jaquetas','Jaqueta com flores de jeans cortadas pétala por pétala e presas do ombro ao bolso.','Uma jaqueta e retalhos de três tons'],
['coracao','Calça Coração',559,'calcas','Pernas amplas com corações vazados, contornados em jeans claro.','Duas calças, uma escura e uma clara'],
['rosa','Saia Rosa',389,'saias','Saia clara com duas rosas enroladas à mão e barra toda em franja.','Uma calça clara desmontada'],
['borla','Jaqueta Borla',529,'jaquetas','Jaqueta curta com galão bordado e pingentes coloridos na barra.','Uma jaqueta encurtada'],
['retalho','Calça Retalho',549,'calcas','Quadrados de jeans e tecido dourado, costurados um a um com a borda solta.','Sobras de corte de vários tons'],
['franja-strass','Conjunto Franja de Strass',790,'saias','Blazer curto e saia com franjas de strass no contorno da barra. Bolsa vendida à parte.','Uma jaqueta e uma calça'],
['jardim','Calça Jardim',519,'calcas','Calça flare com flores coloridas subindo pela perna, da barra ao bolso.','Uma calça flare inteira'],
['croche','Colete Crochê',349,'jaquetas','Quadros de jeans unidos por crochê cru, com botões antigos no peito.','Retalhos de calça e botões guardados'],
['ilhos','Calça Ilhós',459,'calcas','Pantalona de cintura alta com ilhoses de metal e amarração nas laterais.','Duas calças do mesmo tom'],
['flor-vazada','Calça Flor Vazada',569,'calcas','Flores de jeans aplicadas sobre recortes abertos na lateral da perna.','Uma calça e sobras do mesmo tecido'],
['perolas','Calça Barra de Pérolas',479,'calcas','Barra coberta de flores de tecido, pérolas e cristais presos à mão.','Uma calça clara ajustada']
].map(([id,n,v,c,d,o],i)=>({id,n,v,c,d,o,fora:[['44'],[],['36'],[],['36','38'],['42'],[],['44'],[],['36'],[],['38','44']][i]}));
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)],R=v=>'R$ '+v.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2}),calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
const zap=t=>open(`https://wa.me/${WHATS}?text=${encodeURIComponent(t)}`,'_blank','noopener');
$$('[data-zap]').forEach(a=>a.href=`https://wa.me/${WHATS}?text=${encodeURIComponent('Olá! Vim pelo site da Cerzir.')}`);
$$('.chips[data-o]').forEach(c=>c.innerHTML=c.dataset.o.split('|').map((o,i)=>`<label><input type="radio" name="${c.dataset.n}" value="${o}"${i?'':' checked'}><span>${o}</span></label>`).join(''));
$('.amostras').innerHTML=[['flores','Flores'],['coracoes','Corações'],['franjas','Franjas'],['perolas','Pérolas'],['retalhos','Retalhos'],['ilhos','Ilhoses'],['croche','Crochê'],['pintura','Pintura']].map(([f,n],i)=>`<label><input type="radio" name="acab" value="${n}"${i?'':' checked'}><i><img src="img/d-${f}.webp" alt="" width="520" height="520"></i>${n}</label>`).join('');
/* catálogo */
const F=[['','Todas'],['calcas','Calças'],['jaquetas','Jaquetas e coletes'],['saias','Saias e conjuntos']],grade=$('#grade');
grade.innerHTML=P.map(p=>`<li class="sobe" data-c="${p.c}"><a href="#peca-${p.id}"><span class="mold"><img src="img/f-${p.id}-p.webp" srcset="img/f-${p.id}-p.webp 540w, img/f-${p.id}.webp 1080w" sizes="(max-width:760px) 46vw, 24vw" alt="${p.d}" width="540" height="720"></span><h3>${p.n}</h3><p>${R(p.v)}</p></a></li>`).join('');
$('.filtros').innerHTML=F.map(([k,n])=>`<button type="button" data-k="${k}" aria-pressed="${!k}">${n}</button>`).join('');
$('.filtros').onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('.filtros button').forEach(x=>x.setAttribute('aria-pressed',x===b));$$('li',grade).forEach(l=>{l.hidden=b.dataset.k&&l.dataset.c!==b.dataset.k;l.classList.add('vis')})};
/* janelas */
const dl=id=>$('#'+id);
$$('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d||e.target.closest('.fecha')||(d.id==='menu'&&e.target.closest('a')))d.close()}));
$$('[data-abre]').forEach(b=>b.onclick=()=>dl(b.dataset.abre).showModal());
function verPeca(){const m=location.hash.match(/^#peca-(.+)/),p=m&&P.find(x=>x.id===m[1]),d=dl('peca');if(!p){if(d.open)d.close();return}
 $('.caixa',d).innerHTML=`<span class="mold"><img src="img/f-${p.id}.webp" alt="${p.d}" width="1080" height="1440"></span><form class="pc" novalidate><button class="fecha" type="button">Fechar</button><h2>${p.n}</h2><p class="preco">${R(p.v)}<small>ou 3x de ${R(p.v/3)} sem juros</small></p><p>${p.d}</p><fieldset><legend>Tamanho</legend><div class="chips">${['36','38','40','42','44'].map(t=>`<label><input type="radio" name="t" value="${t}"${p.fora.includes(t)?' disabled':''}><span>${t}</span></label>`).join('')}</div><span class="erro" hidden>Escolha um tamanho.</span></fieldset><button class="bt" type="submit">Colocar na sacola</button><dl><div><dt>De onde veio: </dt><dd>${p.o}.</dd></div><div><dt>Cuidados: </dt><dd>lavar à mão, do avesso, com água fria.</dd></div></dl></form>`;
 const f=$('form',d);f.onchange=()=>$('.erro',f).hidden=true;f.onsubmit=e=>{e.preventDefault();const t=f.t.value;if(!t){$('.erro',f).hidden=false;return}soma(p.id,t,1);d.close();dl('sacola').showModal()};
 if(!d.open)d.showModal();d.scrollTop=0}
dl('peca').addEventListener('close',()=>{if(/^#peca-/.test(location.hash))history.replaceState(null,'',location.pathname+location.search)});
grade.addEventListener('click',e=>{const a=e.target.closest('a');if(!a||e.ctrlKey||e.metaKey)return;e.preventDefault();history.replaceState(null,'',a.hash);verPeca()});
addEventListener('hashchange',verPeca);
/* sacola */
let S=[];try{S=JSON.parse(localStorage.cerzir||'[]').filter(i=>P.some(p=>p.id===i.id)&&i.q>0)}catch{}
const total=()=>S.reduce((a,i)=>a+i.q*P.find(p=>p.id===i.id).v,0);
function soma(id,t,q){const i=S.find(x=>x.id===id&&x.t===t);if(i)i.q=Math.min(9,i.q+q);else S.push({id,t,q});S=S.filter(x=>x.q>0);try{localStorage.cerzir=JSON.stringify(S)}catch{}sacola()}
function sacola(){const T=total(),d=dl('sacola');$('.qt').textContent=S.reduce((a,i)=>a+i.q,0);
 $('.sc-itens').innerHTML=S.length?S.map(i=>{const p=P.find(x=>x.id===i.id);return`<li><img src="img/f-${p.id}-p.webp" alt=""><div><h3>${p.n}</h3><p>Tamanho ${i.t}</p><p>${R(p.v*i.q)}</p></div><div class="qtd" data-id="${i.id}" data-t="${i.t}"><button type="button" data-q="-1" aria-label="Tirar uma ${p.n}">−</button><b>${i.q}</b><button type="button" data-q="1" aria-label="Pôr mais uma ${p.n}">+</button></div></li>`}).join(''):'<li class="vazio">Sua sacola está vazia.</li>';
 $('.sc-fim').hidden=$('.sc-frete').hidden=!S.length;$('.sc-total b').textContent=R(T);$('.sc-frete p').textContent=T>=FRETE?'Frete grátis neste pedido.':`Faltam ${R(FRETE-T)} para o frete grátis.`;$('.sc-frete i b').style.transform=`scaleX(${Math.min(1,T/FRETE)})`}
$('.sc-itens').onclick=e=>{const b=e.target.closest('[data-q]');if(b){const q=b.parentNode.dataset;soma(q.id,q.t,+b.dataset.q)}};
const erro=(c,r)=>{c.parentNode.querySelector('.erro').hidden=!r;c.setAttribute('aria-invalid',r);if(r)c.focus();return r};
const fim=$('.sc-fim');fim.cep.oninput=()=>{const n=fim.cep.value.replace(/\D/g,'').slice(0,8);fim.cep.value=n.length>5?n.slice(0,5)+'-'+n.slice(5):n};
fim.onsubmit=e=>{e.preventDefault();const b=erro(fim.cep,!/^\d{5}-\d{3}$/.test(fim.cep.value)),a=erro(fim.nome,!fim.nome.value.trim());if(a||b)return;
 zap(`Olá! Sou *${fim.nome.value.trim()}* e quero fechar este pedido:\n\n${S.map(i=>{const p=P.find(x=>x.id===i.id);return`${i.q}x ${p.n}, tam. ${i.t}: ${R(p.v*i.q)}`}).join('\n')}\n\n*Total das peças:* ${R(total())}\n*Frete:* ${total()>=FRETE?'grátis':'a calcular'}\n*CEP:* ${fim.cep.value}\n*Pagamento:* ${fim.pag.value}`)};
sacola();
document.addEventListener('input',e=>{const x=e.target.closest('label')?.querySelector('.erro');if(x){x.hidden=true;e.target.removeAttribute('aria-invalid')}});
const fo=$('#form');fo.onsubmit=e=>{e.preventDefault();if(erro(fo.nome,!fo.nome.value.trim()))return;zap(`Olá! Sou *${fo.nome.value.trim()}* e quero reformar um jeans.\n\n*Peça:* ${fo.peca.value}\n*Estado:* ${fo.estado.value}\n*Acabamento:* ${fo.acab.value}\n*Tamanho:* ${fo.tam.value}${fo.ideia.value.trim()?`\n*Ideia:* ${fo.ideia.value.trim()}`:''}\n\nPosso mandar as fotos da peça?`)};
/* topo e entradas */
const topo=$('#topo'),rol=()=>topo.classList.toggle('rolou',scrollY>innerHeight*.55);addEventListener('scroll',rol,{passive:true});rol();
$$('.cab,.txt,.ajuda>*').forEach(e=>e.classList.add('sobe'));
const io=new IntersectionObserver(x=>x.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vis');io.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});$$('.sobe').forEach(e=>io.observe(e));
/* a agulha costura o nome */
const col=$('#colcha'),nome=$('#nome'),svg=$('#linha'),lt=$$('.lt'),mp=$('.mp'),ag=$('.agulha');let C=0;
function traca(){const a=nome.getBoundingClientRect(),b=col.getBoundingClientRect(),l=lt.map(e=>e.getBoundingClientRect()),g=parseFloat(getComputedStyle(nome).columnGap)/2,x=Math.min(...l.map(r=>r.left))-b.left-g+1,X=Math.max(...l.map(r=>r.right))-b.left+g-1,y=a.top-b.top-g,Y=a.bottom-b.top+g,d=`M${x} ${y}H${X}V${Y}H${x}Z`;
 $$('path[mask],.mp',svg).forEach(p=>p.setAttribute('d',d));C=mp.getTotalLength();return l.map(r=>r.left-b.left+r.width/2)}
traca();addEventListener('resize',()=>{traca();mp.style.strokeDasharray='none'});
if(!calmo&&scrollY<200&&!location.hash){
 col.classList.add('anima');lt.forEach((e,i)=>e.style.setProperty('--r',(i%2?-1:1)*(4+i%3)+'deg'));mp.style.strokeDasharray=`0 ${C+9}`;let t0;
 const D=2100,passo=t=>{t0??=t;let k=Math.min(1,(t-t0)/D);k=k<.5?2*k*k:1-(2-2*k)**2/2;const s=k*C,p=mp.getPointAtLength(s),q=mp.getPointAtLength(Math.max(0,s-3));
  mp.style.strokeDasharray=`${s} ${C+9}`;ag.style.opacity=k>0&&k<1?1:0;ag.setAttribute('transform',`translate(${p.x} ${p.y}) rotate(${s<3?0:Math.atan2(p.y-q.y,p.x-q.x)*57.3})`);
  lt.forEach((e,i)=>{if(k>=(i+.6)/6.6*.82)e.classList.add('ok')});if(k<1)requestAnimationFrame(passo);else{mp.style.strokeDasharray='none';lt.forEach(e=>e.classList.add('ok'))}};
 Promise.race([Promise.all($$('img',nome).map(i=>i.decode().catch(()=>0))),new Promise(r=>setTimeout(r,900))]).then(()=>{traca();requestAnimationFrame(passo)})}
/* fotos da colcha se revezam */
const fila=['jardim','croche','franja-strass','ilhos','flor-vazada','perolas'],fts=$$('.colcha .foto');let v=0;
if(!calmo)setInterval(()=>{if(document.hidden||scrollY>innerHeight)return;const vis=fts.filter(f=>f.offsetWidth),f=vis[(v*2+(v/vis.length|0))%vis.length];v++;const o=$$('img',f).pop(),id=fila.shift(),n=new Image;n.src=`img/f-${id}-p.webp`;n.alt=P.find(p=>p.id===id).n;n.style.opacity=0;n.decode().then(()=>{f.append(n);n.offsetWidth;n.style.opacity=1;fila.push(o.src.match(/f-(.+)-p/)[1]);setTimeout(()=>o.remove(),900)}).catch(()=>fila.push(id))},3200);
verPeca();
