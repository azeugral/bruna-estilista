/* Hero da Bruna: o U é aberto em cima, então a cabeça e os ombros do manequim entram na letra.
   Letras de seda + looks reais, tudo em um shader. As medidas saem da tela em mede(). */
(()=>{
const hero=document.querySelector('.hero'),cv=document.querySelector('#palco'),calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
const LOOKS=[['limao',.93,'Vestido Limão'],['laco',.9,'Vestido Laço Preto'],['gode',.79,'Vestido Godê Azul'],['franja',.83,'Vestido Franja'],['xadrez',.89,'Conjunto Xadrez']];
const IDS=['limao','laco-preto','gode-azul','franja','xadrez'];
let M,k,W,H;
/* desenha as 5 letras com largura exata, abrindo só o vão do U */
function nome(c,x,y,larg,alt,vao,cor){
  const s=alt/1350,g=66,L=LETRAS;
  const larguras=t=>{const[a,b,u]=t<1?[L[50],L[100],t]:[L[100],L[150],t-1];return a.map((l,i)=>{const p=b[i],f=(m,n)=>m+(n-m)*u;return{l,p,u,x0:f(l.a,p.a),x1:f(l.b,p.b)}})};
  const miolo=q=>{const xs=q[2].l.v.filter(v=>v[0]=='L').map((v,i)=>v[1][0]),ys=q[2].p.v.filter(v=>v[0]=='L').map(v=>v[1][0]),z=xs.map((m,i)=>m+(ys[i]-m)*q[2].u).sort((a,b)=>a-b);const w=[...new Set(z.map(Math.round))];return w[2]-w[1]};
  const total=t=>{const q=larguras(t),e=Math.max(0,vao/s-miolo(q));return[q.reduce((a,l)=>a+l.x1-l.x0,0)+4*g+e,q,e]};
  let a=0,b=2;for(let i=0;i<22;i++){const m=(a+b)/2;total(m)[0]*s>larg?b=m:a=m}
  let[tt,q,e]=total(a),px=x+(larg-tt*s)/2;c.fillStyle=cor;c.beginPath();
  q.forEach((l,i)=>{const m=(l.x0+l.x1)/2,ex=i==2?e:0,F=(n,j,v2)=>{const z=n+(v2-n)*l.u;return j%2?y+(1350-z)*s:px+(z-l.x0+(z>m+.5?ex:z>m-.5?ex/2:0))*s};
    l.l.v.forEach(([o,p],vi)=>{const r=l.p.v[vi][1],n=p.map((z,j)=>F(z,j,r[j]));
      if(o=='M')c.moveTo(n[0],n[1]);else if(o=='L')c.lineTo(n[0],n[1]);else if(o=='Z')c.closePath();
      else for(let j=0;j<n.length-2;j+=2){const f=j==n.length-4;c.quadraticCurveTo(n[j],n[j+1],f?n[j+2]:(n[j]+n[j+2])/2,f?n[j+3]:(n[j+1]+n[j+3])/2)}});
    px+=(l.x1-l.x0+ex+g)*s});c.fill();return a}
function mede(){
  W=hero.clientWidth;H=hero.clientHeight;const pe=W/H<.85,baixo=H<520&&!pe;
  const base=hero.querySelector('.acoes').getBoundingClientRect(),topo=hero.getBoundingClientRect().top,m=Math.max(14,W*.028);
  let alt,cab,pes;
  if(pe){pes=base.top-topo-14;alt=Math.min(pes-62,W*1.56);cab=pes-alt;const sobra=pes-62-alt;pes-=sobra*.45;cab=pes-alt}
  else{pes=H-(baixo?8:22);cab=baixo?10:Math.max(18,H*.026);alt=pes-cab}
  const larg=Math.min(W-2*m,alt*(pe?9:2.1)),vao=alt*(pe?.2:.262),la=pe?Math.min(alt*.25,W*.36):alt*.37,ny=baixo?48:cab+alt*(pe?.082:.075);
  M={W,H,pe,alt,cab,pes,larg,vao,la,ny,x:(W-larg)/2};
  hero.style.setProperty('--nome-pe',ny+la+'px');hero.style.setProperty('--col',Math.max(0,(larg-alt*.5)/2)+'px');hero.style.setProperty('--nl',larg+'px')}
function mascara(d){const c=document.createElement('canvas');c.width=Math.round(W*d);c.height=Math.round(H*d);const x=c.getContext('2d');x.scale(d,d);
  let la=M.la;for(let i=0;i<14;i++){ // se nem a letra mais estreita couber, baixa a altura
    const s=la/1350,min=(LETRAS[50].reduce((a,l)=>a+l.b-l.a,0)+264)*s;const mi=[...new Set(LETRAS[50][2].v.filter(v=>v[0]=='L').map(v=>v[1][0]))].sort((a,b)=>a-b),h=(mi[2]-mi[1])*s;if(min-Math.min(h,M.vao)+M.vao<=M.larg)break;la*=.94}
  const esq=M.pe?M.la/la:1;x.translate(0,M.ny);x.scale(1,Math.min(esq,1.45));nome(x,M.x,0,M.larg,la,M.vao,'#fff');M.lr=la*Math.min(esq,1.45);return c}
const VS=`#version 300 es
in vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`,FS=`#version 300 es
precision highp float;out vec4 o;uniform vec2 R;uniform float t,ent,k,ag,D,ha,hb;uniform vec4 fig,nom;uniform sampler2D mk,A,B;
float hs(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
float seda(vec2 p){float w=ns(p*1.5+vec2(t*.10,-t*.05)),v=ns(p*vec2(3.1,1.1)+vec2(-t*.13,t*.07)+7.);
 return sin(p.x*7.5+p.y*2.6+w*7.2+t*.35)*.62+sin(p.x*15.-p.y*3.4+v*6.5-t*.28)*.27+sin(p.x*31.+w*11.+v*5.)*.07;}
vec4 look(sampler2D s,vec2 u,float hem,float l){float v=u.y,a=smoothstep(.40,hem,v)*(1.-smoothstep(hem,hem+.05,v));
 u.x+=a*(.0075+.02*ag)*(sin(v*8.-t*1.7+u.x*4.)+.45*sin(v*15.-t*2.6-u.x*9.));u.y+=a*.0035*sin(u.x*17.-t*2.1);
 if(u.x<.002||u.x>.998||u.y<.002||u.y>.998)return vec4(0);return l<0.?texture(s,u):textureLod(s,u,l)*smoothstep(0.,.045,u.y);}
vec4 figura(vec2 px,float l){vec2 u=(px-fig.xy)/fig.zw;if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)return vec4(0);
 vec4 a=look(A,u,ha,l);if(k>0.){float e=u.y+.022*sin(u.x*11.+t*3.)+.012*sin(u.x*27.-t*4.);a=mix(a,look(B,u,hb,l),smoothstep(e-.05,e+.05,k*1.24-.1));}
 return a*smoothstep(0.,1.,clamp((ent-.45)*2.6-u.y*.7,0.,1.));}
float letra(vec2 px,float l){float d=abs(px.x-R.x*.5)/R.x,g=clamp((ent-d*.42)*1.75,0.,1.);g=1.-pow(1.-g,3.)*cos(g*5.);
 float y=(px.y-nom.y)/nom.w;if(g<.01)return 0.;px.y=nom.y+y/g*nom.w;
 px+=vec2(sin(y*5.+t*1.1+px.x/R.x*9.),sin(px.x/R.x*16.-t*1.25)*.8)*nom.w*.0085*clamp(y+.25,0.,1.2);
 return textureLod(mk,px/R,l).r;}
void main(){vec2 px=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);float S=R.y;vec2 q=(px-R*.5)/S;
 float chao=fig.y+fig.w*.905;
 vec3 par=mix(vec3(.985,.735,.835),vec3(.955,.605,.745),smoothstep(.0,1.05,length(q*vec2(.72,1.)+vec2(0.,.12))));
 par+=(.028*(ns(q*1.7+t*.05)-.5));
 vec3 pis=mix(vec3(.93,.565,.71),vec3(.99,.72,.82),smoothstep(chao,R.y+S*.02,px.y));
 vec3 c=mix(par,pis,smoothstep(chao-S*.10,chao+S*.05,px.y));
 float sl=(letra(px-vec2(S*.012,S*.02),4.)+letra(px-vec2(S*.018,S*.03),5.5))*.5;c=mix(c,vec3(.72,.24,.42),sl*.38);
 float m=letra(px,0.);
 if(m>.002){vec2 p=(px-nom.xy)/S*1.25;float e=.012,h=seda(p),hx=seda(p+vec2(e,0.))-h,hy=seda(p+vec2(0.,e))-h;vec3 n=normalize(vec3(-hx*5.2,-hy*5.2,1.));vec3 L=normalize(vec3(-.45,-.6,.72));
  float df=dot(n,L),sp=pow(max(dot(n,normalize(L+vec3(0,0,1))),0.),22.);vec3 v=mix(vec3(.52,.0,.085),vec3(.875,.045,.165),smoothstep(.05,.78,df));v=mix(v,vec3(.99,.30,.34),smoothstep(.72,1.,df)*.42);v+=vec3(1.,.55,.6)*sp*.26;v*=.93+.07*h;
  c=mix(c,v,m);}
 float sf=(figura(px-vec2(fig.z*.022,fig.w*.012),4.).a+figura(px-vec2(fig.z*.045,fig.w*.022),5.5).a)*.5;c=mix(c,c*vec3(.60,.30,.42),sf*.55*smoothstep(chao+S*.03,chao-S*.12,px.y));
 vec2 z=(px-vec2(fig.x+fig.z*.5,fig.y+fig.w*.968))/fig.w;float cs=exp(-dot(z*vec2(6.2,34.),z*vec2(6.2,34.)))*.62+exp(-dot(z*vec2(3.1,15.),z*vec2(3.1,15.)))*.26;c=mix(c,vec3(.50,.12,.27),cs*smoothstep(.55,1.1,ent));
 vec4 f=figura(px,-1.);c=c*(1.-f.a)+f.rgb;
 c+=(hs(px+fract(t)*61.)-.5)*.028;o=vec4(c,1.);}`;
let gl,U,T={},pr,vivo=true,na_tela=true,t0=0,n=0,prox=0,tr=-1,raf=0;
const info=document.querySelector('#look-info');
const tex=(u,src,mip=true)=>{const x=gl.createTexture();gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,x);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);gl.generateMipmap(gl.TEXTURE_2D);
  for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);return x};
const carrega=i=>LOOKS[i].im||(LOOKS[i].im=new Promise((s,e)=>{const m=new Image;m.onload=()=>s(m);m.onerror=e;m.src=`img/h-${LOOKS[i][0]}${M.alt*Math.min(devicePixelRatio,2)>900?'':'-p'}.webp`}));
function tamanho(){mede();const d=Math.min(devicePixelRatio||1,2,Math.sqrt(2.6e6/(W*H)));k=d;cv.width=Math.round(W*d);cv.height=Math.round(H*d);
  const w=M.alt*1000/1330,h=M.alt*1400/1330;M.f=[W/2-w/2,M.cab-30/1400*h,w,h];
  if(!gl)return;if(T.m)gl.deleteTexture(T.m);T.m=tex(0,mascara(d));gl.viewport(0,0,cv.width,cv.height);gl.uniform2f(U.R,cv.width,cv.height);gl.uniform4f(U.fig,...M.f.map(z=>z*d));gl.uniform4f(U.nom,M.x*d,M.ny*d,M.larg*d,M.lr*d)}
function plano(im){const x=cv.getContext('2d');x.scale(k,k);x.fillStyle='#f7a8c8';x.fillRect(0,0,W,H);const m=mascara(k),c=m.getContext('2d');c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-in';c.fillStyle='#db0f2c';c.fillRect(0,0,m.width,m.height);x.drawImage(m,0,0,W,H);x.drawImage(im,...M.f)}
function mostra(i){if(info){info.querySelector('b').textContent=LOOKS[i][2];info.href='#peca-'+IDS[i];info.querySelector('span').textContent=window.preco?preco(IDS[i]):''}}
function quadro(ts){raf=0;if(!vivo||!na_tela)return;if(!t0)t0=ts;const t=(ts-t0)/1000;let kk=0,ag=0;
  if(!prox)prox=t+4.6;
  if(tr<0&&t>prox&&T.b){tr=t;mostra((n+1)%LOOKS.length)}
  if(tr>=0){let x=(t-tr)/1.15;if(x>=1){n=(n+1)%LOOKS.length;const a=T.a;T.a=T.b;T.b=null;gl.deleteTexture(a);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,T.a);tr=-1;prox=t+4.2;const j=(n+1)%LOOKS.length;carrega(j).then(m=>{T.b=tex(2,m)});ag=1}else{kk=x*x*(3-2*x);ag=Math.sin(x*Math.PI*.5)}}
  else if(n||prox-t<4.2)ag=Math.max(0,1-(4.2-(prox-t))/1.4);if(t<2.2)ag=Math.max(ag,1-t/2.2);
  desenha(t,Math.min(1,t/1.25),kk,ag*ag);raf=requestAnimationFrame(quadro)}
function desenha(t,ent,kk,ag){gl.uniform1f(U.t,t+3);gl.uniform1f(U.ent,ent);gl.uniform1f(U.k,kk);gl.uniform1f(U.ag,ag);gl.uniform1f(U.ha,LOOKS[n][1]);gl.uniform1f(U.hb,LOOKS[(n+1)%LOOKS.length][1]);gl.drawArrays(gl.TRIANGLES,0,3)}
const anda=()=>{if(!raf&&gl&&!calmo)raf=requestAnimationFrame(quadro)};
async function abre(){tamanho();const im=await carrega(0);
  gl=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance'});
  if(gl){const s=(y,c)=>{const z=gl.createShader(y);gl.shaderSource(z,c);gl.compileShader(z);if(!gl.getShaderParameter(z,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(z));return z};
    pr=gl.createProgram();gl.attachShader(pr,s(gl.VERTEX_SHADER,VS));gl.attachShader(pr,s(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);
    if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){gl=null;return}
    gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const p=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(p);gl.vertexAttribPointer(p,2,gl.FLOAT,false,0,0);
    U=new Proxy({},{get:(o,q)=>o[q]??=gl.getUniformLocation(pr,q)});gl.uniform1i(U.mk,0);gl.uniform1i(U.A,1);gl.uniform1i(U.B,2);
    T.a=tex(1,im);T.b=null;tamanho();if(calmo)desenha(0,1,0,0);else{carrega(1).then(m=>{T.b=tex(2,m)});anda()}}
  else plano(im);hero.classList.add('pronto')}
let w0=innerWidth,h0=innerHeight,rz;addEventListener('resize',()=>{if(innerWidth===w0&&Math.abs(innerHeight-h0)<120&&innerWidth<1000)return;clearTimeout(rz);rz=setTimeout(async()=>{w0=innerWidth;h0=innerHeight;tamanho();if(!gl)plano(await carrega(0));else if(calmo)desenha(0,1,0,0)},120)});
new IntersectionObserver(e=>{na_tela=e[0].isIntersecting;na_tela&&anda()}).observe(hero);
document.addEventListener('visibilitychange',()=>{vivo=!document.hidden;vivo&&anda()});
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();vivo=false});cv.addEventListener('webglcontextrestored',()=>{gl=null;T={};t0=0;prox=0;tr=-1;n=0;vivo=true;abre()});
mostra(0);(document.fonts?.ready||Promise.resolve()).then(abre);
})();
