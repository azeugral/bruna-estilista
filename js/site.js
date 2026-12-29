// WhatsApp da loja, só números com DDI (ex.: 5519999999999). Vazio = o cliente escolhe o contato.
const WHATS='',FRETE=900;
const P=[
['fuxico','Vestido Fuxico',620,'vestidos','Rodinhas de retalho franzidas à mão e unidas uma a uma, sem repetir estampa.','Retalhos de algodão estampado'],
['tweed-vermelho','Conjunto Tweed Vermelho',890,'conjuntos','Blazer com gola e punhos pretos e saia longa do mesmo tecido.','Corte de tweed de mostruário'],
['coracao','Calça Coração',559,'jeans','Pernas amplas com corações vazados, contornados em jeans claro.','Duas calças, uma escura e uma clara'],
['limao','Vestido Limão',980,'festa','Saia em godê com barra mais curta na frente e renda aparecendo por baixo.','Cetim de vestido de madrinha'],
['laco-preto','Vestido Laço Preto',920,'festa','Um ombro só, laço grande e saia justa até o tornozelo.','Cetim de sobra de ateliê'],
['bolsa-bordada','Bolsa Bordada',240,'casa','Bolsa de ombro com flores bordadas, borda desfiada e forro estampado.','Uma calça jeans'],
['gode-azul','Vestido Godê Azul',640,'vestidos','Mangas bufantes, saia rodada e cinto preto com flor vermelha.','Lençol de algodão antigo'],
['flor-aplicada','Jaqueta Flor Aplicada',689,'jeans','Flores de jeans cortadas pétala por pétala, do ombro ao bolso.','Uma jaqueta e retalhos de três tons'],
['sereia-vermelho','Vestido Sereia Vermelho',760,'festa','Vestido longo e justo que abre abaixo do joelho.','Malha de vestido de festa'],
['poltrona','Poltrona Retalhos',1890,'casa','Encosto alto em losangos de cores diferentes, com botões e pés de madeira.','Poltrona usada e retalhos de estofaria'],
['xadrez','Conjunto Xadrez',940,'conjuntos','Blazer acinturado e saia longa com a barra desfiada.','Manta de lã xadrez'],
['ilhos','Calça Ilhós',459,'jeans','Pantalona de cintura alta com ilhoses de metal e amarração nas laterais.','Duas calças do mesmo tom'],
['renda-vinho','Vestido Renda Vinho',580,'vestidos','Decote recortado e mangas que abrem no punho.','Renda de vestido de formatura'],
['colete-fuxico','Colete Fuxico',320,'conjuntos','Quadrados de retalho unidos por fuxicos coloridos.','Retalhos de camisaria'],
['malha-limao','Conjunto Malha Limão',690,'conjuntos','Blusa de gola alta e saia ampla em linho.','Linho de cortina e malha de estoque parado'],
['quatro-tons','Calça Quatro Tons',489,'jeans','Pantalona em quatro faixas, com as emendas desfiadas.','Quatro calças de lavagens diferentes'],
['lustre','Lustre de Corda',780,'casa','Braços revestidos de corda, cúpulas de tecido e pingente de palha.','Lustre de metal usado'],
['renda-verde','Vestido Renda Verde',540,'vestidos','Renda solta no corpo com barra em pontas de poá.','Renda de mesa e viscose'],
['corselet','Vestido Corselet',690,'festa','Corselet de paetê com saia curta de tule.','Fantasia de carnaval'],
['borla','Jaqueta Borla',529,'jeans','Jaqueta curta com galão bordado e pingentes coloridos.','Uma jaqueta encurtada'],
['mosaico','Vestido Mosaico',460,'vestidos','Estampas diferentes montadas em blocos, com babado na barra.','Três vestidos fora de uso'],
['oliva','Vestido Oliva',1150,'festa','Corpo de blazer e saia drapeada em camadas, presa por um broche.','Tafetá de cortina'],
['retalho','Calça Retalho',549,'jeans','Quadrados de jeans e tecido dourado com a borda solta.','Sobras de corte'],
['franja','Vestido Franja',830,'vestidos','Fileiras de franja em branco e dourado que balançam ao andar.','Xale de franjas'],
['telefone','Telefone de Disco',290,'casa','Aparelho vermelho de disco, limpo e revisado para decorar.','Garimpo'],
['cauda-azul','Vestido Cauda Azul',1240,'festa','Corpete de renda, laço no quadril e cauda lateral.','Vestido de noiva tingido'],
['floral-longo','Vestido Floral Longo',870,'festa','Chiffon estampado com faixa de cetim e fenda em babado.','Dois vestidos florais'],
['croche','Colete Crochê',349,'conjuntos','Quadros de jeans unidos por crochê cru, com botões antigos no peito.','Retalhos de calça e botões guardados']
].map(([id,n,v,c,d,o],i)=>({id,n,v,c,d,o,un:c==='casa',fora:c==='casa'?[]:[[],['44'],[],['36'],['42','44'],[],['38']][i%7]}));
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)],R=v=>'R$ '+v.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2}),calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
const zap=t=>open(`https://wa.me/${WHATS}?text=${encodeURIComponent(t)}`,'_blank','noopener');
$$('[data-zap]').forEach(a=>a.href=`https://wa.me/${WHATS}?text=${encodeURIComponent('Olá, Bruna! Vim pelo seu site.')}`);
$$('.chips[data-o]').forEach(c=>c.innerHTML=c.dataset.o.split('|').map((o,i)=>`<label><input type="radio" name="${c.dataset.n}" value="${o}"${i?'':' checked'}><span>${o}</span></label>`).join(''));
/* catálogo */
const F=[['','Todas'],['festa','Festa'],['vestidos','Vestidos'],['conjuntos','Alfaiataria'],['jeans','Jeans'],['casa','Casa']],grade=$('#grade');
grade.innerHTML=P.map(p=>`<li class="sobe" data-c="${p.c}"><a href="#peca-${p.id}"><span class="mold"><img src="img/f-${p.id}-p.webp" srcset="img/f-${p.id}-p.webp 520w, img/f-${p.id}.webp 960w" sizes="(max-width:760px) 46vw, 24vw" alt="${p.d}" width="520" height="780"></span><h3>${p.n}</h3><p>${R(p.v)}</p></a></li>`).join('');
$('.filtros').innerHTML=F.map(([k,n])=>`<button type="button" data-k="${k}" aria-pressed="${!k}">${n}</button>`).join('');
let K='',tudo=false;const mais=$('#mais');
function lista(){let n=0;$$('li',grade).forEach(l=>{const ok=!K||l.dataset.c===K;l.hidden=!ok||(!K&&!tudo&&++n>12)});mais.hidden=!!K||tudo}
$('.filtros').onclick=e=>{const b=e.target.closest('button');if(!b)return;filtra(b.dataset.k)};
function filtra(k){K=k;$$('.filtros button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.k===k));lista();$$('li',grade).forEach(l=>l.classList.add('vis'))}
$$('[data-linha]').forEach(a=>a.addEventListener('click',()=>filtra(a.dataset.linha)));
window.preco=id=>R(P.find(p=>p.id===id).v);
mais.textContent=`Ver as ${P.length} peças`;mais.onclick=()=>{tudo=true;lista()};lista();
/* janelas */
const dl=id=>$('#'+id);
$$('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d||e.target.closest('.fecha')||(d.id==='menu'&&e.target.closest('a')))d.close()}));
$$('[data-abre]').forEach(b=>b.onclick=()=>dl(b.dataset.abre).showModal());
function verPeca(){const m=location.hash.match(/^#peca-(.+)/),p=m&&P.find(x=>x.id===m[1]),d=dl('peca');if(!p){if(d.open)d.close();return}
 $('.caixa',d).innerHTML=`<span class="mold"><img src="img/f-${p.id}.webp" alt="${p.d}" width="960" height="1440"></span><form class="pc" novalidate><button class="fecha" type="button">Fechar</button><h2>${p.n}</h2><p class="preco">${R(p.v)}<small>ou 3x de ${R(p.v/3)} sem juros</small></p><p>${p.d}</p><fieldset><legend>Tamanho</legend><div class="chips${p.un?' unico':''}">${(p.un?['Único']:['36','38','40','42','44']).map(t=>`<label><input type="radio" name="t" value="${t}"${p.un?' checked':p.fora.includes(t)?' disabled':''}><span>${t}</span></label>`).join('')}</div><span class="erro" hidden>Escolha um tamanho.</span></fieldset><button class="bt" type="submit">Colocar na sacola</button><dl><div><dt>De onde veio: </dt><dd>${p.o}.</dd></div><div><dt>Entrega: </dt><dd>sai do ateliê em até 3 dias úteis.</dd></div></dl></form>`;
 const f=$('form',d);f.onchange=()=>$('.erro',f).hidden=true;f.onsubmit=e=>{e.preventDefault();const t=f.t.value;if(!t){$('.erro',f).hidden=false;return}soma(p.id,t,1);d.close();dl('sacola').showModal()};
 if(!d.open)d.showModal();d.scrollTop=0}
dl('peca').addEventListener('close',()=>{if(/^#peca-/.test(location.hash))history.replaceState(null,'',location.pathname+location.search)});
grade.addEventListener('click',e=>{const a=e.target.closest('a');if(!a||e.ctrlKey||e.metaKey)return;e.preventDefault();history.replaceState(null,'',a.hash);verPeca()});
addEventListener('hashchange',verPeca);
/* sacola */
let S=[];try{S=JSON.parse(localStorage.bruna||'[]').filter(i=>P.some(p=>p.id===i.id)&&i.q>0)}catch{}
const total=()=>S.reduce((a,i)=>a+i.q*P.find(p=>p.id===i.id).v,0);
function soma(id,t,q){const i=S.find(x=>x.id===id&&x.t===t);if(i)i.q=Math.min(9,i.q+q);else S.push({id,t,q});S=S.filter(x=>x.q>0);try{localStorage.bruna=JSON.stringify(S)}catch{}sacola()}
function sacola(){const T=total(),d=dl('sacola');$('.qt').textContent=S.reduce((a,i)=>a+i.q,0);
 $('.sc-itens').innerHTML=S.length?S.map(i=>{const p=P.find(x=>x.id===i.id);return`<li><img src="img/f-${p.id}-p.webp" alt=""><div><h3>${p.n}</h3><p>Tamanho ${i.t}</p><p>${R(p.v*i.q)}</p></div><div class="qtd" data-id="${i.id}" data-t="${i.t}"><button type="button" data-q="-1" aria-label="Tirar uma ${p.n}">−</button><b>${i.q}</b><button type="button" data-q="1" aria-label="Pôr mais uma ${p.n}">+</button></div></li>`}).join(''):'<li class="vazio">Sua sacola está vazia.</li>';
 $('.sc-fim').hidden=$('.sc-frete').hidden=!S.length;$('.sc-total b').textContent=R(T);$('.sc-frete p').textContent=T>=FRETE?'Frete grátis neste pedido.':`Faltam ${R(FRETE-T)} para o frete grátis.`;$('.sc-frete i b').style.transform=`scaleX(${Math.min(1,T/FRETE)})`}
$('.sc-itens').onclick=e=>{const b=e.target.closest('[data-q]');if(b){const q=b.parentNode.dataset;soma(q.id,q.t,+b.dataset.q)}};
const erro=(c,r)=>{c.parentNode.querySelector('.erro').hidden=!r;c.setAttribute('aria-invalid',r);if(r)c.focus();return r};
const fim=$('.sc-fim');fim.cep.oninput=()=>{const n=fim.cep.value.replace(/\D/g,'').slice(0,8);fim.cep.value=n.length>5?n.slice(0,5)+'-'+n.slice(5):n};
fim.onsubmit=e=>{e.preventDefault();const b=erro(fim.cep,!/^\d{5}-\d{3}$/.test(fim.cep.value)),a=erro(fim.nome,!fim.nome.value.trim());if(a||b)return;
 zap(`Olá, Bruna! Sou *${fim.nome.value.trim()}* e quero fechar este pedido:\n\n${S.map(i=>{const p=P.find(x=>x.id===i.id);return`${i.q}x ${p.n}, tam. ${i.t}: ${R(p.v*i.q)}`}).join('\n')}\n\n*Total das peças:* ${R(total())}\n*Frete:* ${total()>=FRETE?'grátis':'a calcular'}\n*CEP:* ${fim.cep.value}\n*Pagamento:* ${fim.pag.value}`)};
sacola();
document.addEventListener('input',e=>{const x=e.target.closest('label')?.querySelector('.erro');if(x){x.hidden=true;e.target.removeAttribute('aria-invalid')}});
const fo=$('#form');fo.onsubmit=e=>{e.preventDefault();if(erro(fo.nome,!fo.nome.value.trim()))return;zap(`Olá, Bruna! Sou *${fo.nome.value.trim()}* e quero encomendar uma peça.\n\n*Serviço:* ${fo.tipo.value}\n*Peça:* ${fo.peca.value}\n*Para quando:* ${fo.prazo.value}\n*Tamanho:* ${fo.tam.value}${fo.ideia.value.trim()?`\n*Ideia:* ${fo.ideia.value.trim()}`:''}\n\nPosso mandar fotos?`)};
/* a etiqueta acompanha o pedido */
const etq=()=>{$('#et-nome').textContent=fo.nome.value.trim()||'você';$('#et-peca').textContent=fo.peca.value;$('#et-tam').textContent=fo.tam.value;$('#et-tipo').textContent=fo.tipo.value};fo.addEventListener('input',etq);fo.addEventListener('change',etq);etq();
/* topo e entradas */
const topo=$('#topo'),rol=()=>topo.classList.toggle('rolou',scrollY>innerHeight*.55);addEventListener('scroll',rol,{passive:true});rol();
$$('.cab,.txt,.ajuda>*,.sobre .mold,.maos li').forEach(e=>e.classList.add('sobe'));
const io=new IntersectionObserver(x=>x.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vis');io.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});$$('.sobe').forEach(e=>io.observe(e));
verPeca();
/* vídeos só tocam na tela */
const vo=new IntersectionObserver(x=>x.forEach(({target:v,isIntersecting:i})=>i&&!calmo?v.play().catch(()=>{}):v.pause()),{rootMargin:'120px'});$$('video').forEach(v=>vo.observe(v));
