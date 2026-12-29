// Shobogenzo - Luz de los cuencos. Este archivo lo comparten todas las fichas.
// Logo ZenDos animado. Uso: zendos(elemento, {alTerminar}) devuelve {repetir, en(t)}
const zendos=(()=>{let n=0;
const TR='M96 300 C92 250 98 214 88 170 C84 138 85.3 95.8 87 86 C89.8 70.2 91.2 56.3 94.0 40.5 C95.2 22.5 101.2 11.3 100.9 1.1';
// ramas: trazo, inicio, grosor relativo, union al tronco
const RA=[['M94.3 238 C116 233.1 128.6 225.3 141.5 210',.75,1],['M90 200 C70 190 52 186 30 170',1.05,1],['M88 140 C110 128 126 120 146 100',1.4,1],['M86 86 C66 74 54 62 42 44',1.7,.9]];
const AVE='M0 0c2-6 9-7 11-3c2 3-1 7-4 8l-1 6-2-1 1-5c-3-1-5-3-5-5z',ALA='M7-3C3-15-8-24-21-24C-15-15-8-5 5 1Z',ALB='M5-3C9-15 20-24 33-24C27-15 20-5 7 1Z';
// pajaritos: recorrido (4 puntos), inicio, fin, rama, union, sentido
const PA=[{p:[[-120,30],[-40,-30],[30,95],[40,162]],a:2.5,b:4.75,r:1,u:[90,200],s:-1},{p:[[380,-40],[290,-60],[165,35],[126,108]],a:2.75,b:5.05,r:2,u:[88,140],s:1}];
const B0=[94.3,238,111,239.5,128,239,142,235],B1=[94.3,238,116,233.1,128.6,225.3,141.5,210],JU=[[94.3,238],[90,200],[88,140],[86,86]],LADO=[1,-1,1,-1];
const SOL=[2.5,5.3],FIN=7.1,c01=x=>x<0?0:x>1?1:x,io=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,sua=x=>x*x*(3-2*x),sal=x=>1-Math.pow(1-x,3);
return(el,o={})=>{const k='zd'+(++n),g=o.grosor||1,T=3.2*g,R=1.6*g,
capa=c=>`<g fill="none" stroke="${c}" stroke-linecap="round" stroke-linejoin="round"><path data-t d="${TR}" pathLength="1" stroke-width="${T}"/>${RA.map((r,i)=>`<path data-r="${i}" d="${r[0]}" pathLength="1" stroke-width="${R*r[2]}"/>`).join('')}</g>${PA.map((_,i)=>`<g data-g="${i}"><g data-p="${i}" fill="${c}"><path data-w d="${ALA}"/><path data-w d="${ALB}"/><path d="${AVE}"/></g></g>`).join('')}`;
el.innerHTML=`<svg viewBox="0 -10 280 320" role="img" aria-label="Logo de Shobogenzo: un sol dorado, una rama y dos pájaros" style="overflow:visible;display:block;width:100%;height:auto"><defs><clipPath id="${k}c"><circle data-s cx="136.6" cy="146.5" r="116.9"/></clipPath><linearGradient id="${k}l" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="264" y2="316"><stop stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="${k}m" maskUnits="userSpaceOnUse" x="-200" y="-200" width="700" height="520"><rect x="-200" y="-200" width="700" height="520" fill="url(#${k}l)"/></mask></defs>${capa('#f6f1ff')}<g mask="url(#${k}m)"><circle data-s cx="136.6" cy="146.5" r="116.9" fill="#e6bd68"/><g clip-path="url(#${k}c)">${capa('#1c1540')}</g></g></svg>`;
const q=s=>[...el.querySelectorAll(s)],tr=q('[data-t]'),ra=RA.map((_,i)=>q(`[data-r="${i}"]`)),gr=PA.map((_,i)=>q(`[data-g="${i}"]`)),pa=PA.map((_,i)=>q(`[data-p="${i}"]`)),so=q('[data-s]');
const traza=(ps,p)=>{for(const x of ps){x.style.visibility=p>0?'':'hidden';if(p>=1){x.removeAttribute('stroke-dasharray');x.removeAttribute('stroke-dashoffset')}else{x.setAttribute('stroke-dasharray','1 2');x.setAttribute('stroke-dashoffset',1-p)}}};
// vaiven que nace con cada pajarito y se apaga solo
const onda=(d,a,v,f)=>d<=0?0:a*Math.exp(-v*d)*Math.sin(f*d)*c01((1.95-d)/.6);
const mece=(t,i)=>PA.reduce((x,p)=>x+LADO[i]*(p.r===i?onda(t-p.b,7,2.3,8.5):onda(t-p.b-.09*Math.abs(p.r-i),2.4,2.2,7.5)),0);
const tallo=t=>`rotate(${PA.reduce((x,p)=>x+p.s*onda(t-p.b,.7,2,6.5),0)} 96 300)`;
const en=t=>{traza(tr,sua(c01(t/2)));
 const z0=t-4.7,ri=z0<=0?0:z0>=1.9?1:1-Math.exp(-3.1*z0)*Math.cos(4.2*z0)*c01((1.9-z0)/.5),b=B0.map((v,i)=>v+(B1[i]-v)*ri),bd=`M${b[0]} ${b[1]} C${b[2]} ${b[3]} ${b[4]} ${b[5]} ${b[6]} ${b[7]}`;
 for(const x of ra[0])x.setAttribute('d',bd);
 for(const x of tr)x.setAttribute('transform',tallo(t));
 ra.forEach((q,i)=>q.forEach(x=>x.setAttribute('transform',tallo(t)+` rotate(${mece(t,i)} ${JU[i][0]} ${JU[i][1]})`)));
 RA.forEach((r,i)=>traza(ra[i],sal(c01((t-r[1])/.95))));
 const h=c01((t-SOL[0])/(SOL[1]-SOL[0])),s=146.5+290*(1-(sua(h)*.65+(1-(1-h)*(1-h))*.35));for(const x of so)x.setAttribute('cy',t>=SOL[1]?146.5:s);
 PA.forEach((v,i)=>{const w=c01((t-v.a)/(v.b-v.a)),e=sua(w)*.45+(1-Math.pow(1-w,2))*.55,m=1-e,[A,B,C,D]=v.p,x=m*m*m*A[0]+3*m*m*e*B[0]+3*m*e*e*C[0]+e*e*e*D[0],y=m*m*m*A[1]+3*m*m*e*B[1]+3*m*e*e*C[1]+e*e*e*D[1];
  const plan=c01((w-.55)/.35),al=Math.sin(t*(21-7*w)+i*2)*(1-plan*.35)+plan*.25,cierra=1-sua(c01((w-.86)/.14)),esc=1+.55*(1-e),giro=v.s*(1-e)*-12;
  const d=t-v.b,rot=(d>0?tallo(t)+' ':'')+`rotate(${mece(t,v.r)} ${v.u[0]} ${v.u[1]})`;
  for(const z of gr[i]){z.setAttribute('transform',d>0?rot:'');z.style.opacity=c01(w*6)}
  for(const z of pa[i]){z.setAttribute('transform',`translate(${x} ${y}) rotate(${giro} 6 0) translate(6 0) scale(${esc}) translate(-6 0)`);z.querySelectorAll('[data-w]').forEach(h=>{h.style.visibility=cierra>0?'':'hidden';h.setAttribute('transform',`translate(6 -1) scale(${cierra} ${(.15+.85*al)*cierra}) translate(-6 1)`)})}});
 o.alAvanzar&&o.alAvanzar(t)};
let id=0;const repetir=()=>{cancelAnimationFrame(id);if(matchMedia('(prefers-reduced-motion:reduce)').matches){en(FIN);return}let t0;const paso=m=>{t0??=m;const t=(m-t0)/1000*(o.vel||1);en(Math.min(t,FIN));if(t<FIN)id=requestAnimationFrame(paso);else o.alTerminar&&o.alTerminar()};en(0);id=requestAnimationFrame(paso)};
en(FIN);return{repetir,en,parar:()=>{cancelAnimationFrame(id);en(FIN)}}}})();

{
// Cabecera e icono de la marca, iguales en todas las fichas
{const m=document.querySelector('.marca');m.innerHTML=`<a href="/" aria-label="Shobogenzo, ir al inicio"><span class="logo"></span><span class="nom">Shobogenzo<small>Sonido · Vibración · Armonía</small></span></a>`;zendos(m.querySelector('.logo'),{grosor:1.9});
const i=document.createElement('link');i.rel='icon';i.type='image/svg+xml';i.href=`data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 300 300%22%3E%3Ccircle cx=%22150%22 cy=%22150%22 r=%22138%22 fill=%22%23e6bd68%22/%3E%3Cg transform=%22translate(150 150) scale(1.18) translate(-136.6 -146.5)%22 fill=%22none%22 stroke=%22%231c1540%22 stroke-linecap=%22round%22 stroke-width=%2211%22%3E%3Cpath d=%22M95 262C93 235 97 210 88 170C84 138 85.3 95.8 87 86C89.8 70.2 91.2 56.3 94 48%22/%3E%3Cg stroke-width=%228%22%3E%3Cpath d=%22M90 200C70 190 52 186 30 170M88 140C110 128 126 120 146 100M94.3 238C116 233.1 128.6 225.3 141.5 210%22/%3E%3C/g%3E%3Cg fill=%22%231c1540%22 stroke=%22none%22%3E%3Ccircle cx=%2247%22 cy=%22162%22 r=%2210%22/%3E%3Ccircle cx=%22133%22 cy=%22106%22 r=%2210%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E`;document.head.append(i)}
const LUZ={lineas:60,movimiento:70,brillo:85,color:[[.46,.40,.80],[.42,.20,.52],[.86,.78,1]]};
const $=i=>document.getElementById(i),audio=$('audio'),play=$('play'),estado=$('estado');
const quieto=matchMedia('(prefers-reduced-motion:reduce)'),HZ=parseFloat(document.body.dataset.hz)||0,FRASE=estado.textContent;
// ----- Sonido -----
let ac,an,buf,frec,pico=.05,tono=(HZ||300)/350,suena=false;
const prepara=()=>{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();an=ac.createAnalyser();an.fftSize=4096;an.smoothingTimeConstant=.6;buf=new Float32Array(an.fftSize);frec=new Uint8Array(an.frequencyBinCount);
 const g=ac.createGain();g.channelCount=1;g.channelCountMode='explicit'; // mono: se oye igual en ambos oidos
 ac.createMediaElementSource(audio).connect(g);g.connect(an);an.connect(ac.destination)}return ac.resume()};
const marca=on=>{suena=on;play.innerHTML='<span>'+(on?'Detener':'Reproducir')+'</span>';estado.textContent=on?'Sonando.':FRASE};
const fallo=()=>{marca(false);estado.textContent='No se pudo cargar el audio de este cuenco.'};
play.addEventListener('click',async()=>{if(suena){audio.pause();audio.currentTime=0;return}
 try{const p=prepara();const q=audio.play();await p;await q;pico=.02}catch(e){if(e.name!=='AbortError')fallo()}});
audio.addEventListener('playing',()=>marca(true));for(const e of['pause','ended'])audio.addEventListener(e,()=>marca(false));
const escucha=()=>{an.getFloatTimeDomainData(buf);let s=0;for(const v of buf)s+=v*v;const r=Math.sqrt(s/buf.length);pico=Math.max(pico,r);
 if(!HZ){an.getByteFrequencyData(frec);let m=0,k=0;for(let i=6;i<140;i++)if(frec[i]>m){m=frec[i];k=i}if(m>110)tono=Math.min(2,Math.max(.3,k*ac.sampleRate/an.fftSize/350))}
 return Math.pow(r/pico,.6)};
// ----- La portada se compacta al bajar -----
let MINI=290,H0=600,Z=0,CY=.38,KY=1;
const acomoda=()=>{H0=$('escena').offsetHeight;MINI=Math.round(Math.min(360,Math.max(230,innerHeight*.38)));const h=Math.max(MINI,H0-scrollY);Z=Math.min(1,Math.max(0,scrollY/(H0-MINI)));
 $('fijo').style.height=h+'px';$('luz').style.height=H0+'px';$('fijo').classList.toggle('mini',Z===1);
 const o=Math.max(0,1-Z*2.2);for(const q of[$('textos'),document.querySelector('.marca')]){q.style.opacity=o;q.style.visibility=o?'':'hidden'}
 $('pie').style.transform=`translateY(${44*Z}px)`;
 const an=innerWidth/H0,x=Math.min(1,Math.max(0,(an-.6)/.6)),est=1-x*x*(3-2*x),ini=.38-.12*est,alto=.245*(1-.45*est)*H0;
 CY=ini+((MINI-62)*.5/H0-ini)*Z;KY=1+(Math.min(1,(MINI-62)*.41/alto)-1)*Z};
addEventListener('scroll',acomoda,{passive:true});addEventListener('resize',acomoda);acomoda();
// ----- Onda de luz -----
const cv=$('luz'),gl=cv.getContext('webgl',{antialias:false});
if(gl){const FS=`precision highp float;uniform vec2 R;uniform float Y,K;uniform float P,N,L,B,F,Q;uniform vec3 A,E,W;
void main(){vec2 p=(gl_FragCoord.xy-R*.5)/R.y;float an=R.x/R.y,est=1.-smoothstep(.6,1.2,an);float y=(p.y-.5+Y)/K;
float c=max(.62,an*.52);float fase=6.28318*(p.x/c+P);
float uno=p.x/(an*mix(.25,.30,est));float env=mix(.5+.5*cos(fase),exp(-uno*uno),F);
float banda=smoothstep(.42,.98,env),borde=smoothstep(.12,.5,env)*(1.-smoothstep(.45,.85,env));
float cae=.55+.45*exp(-y*y*5.);
vec3 col=vec3(.071,.059,.180);
col+=(A*banda*.62+E*borde*.36)*cae*(.45+.55*L)*B;
float alto=mix(1.,.55,est)*(.035+.21*L)*(.10+.90*env*env);
float h=exp(-pow(abs(y)/alto,2.2));
float raya=.5+.5*cos(6.28318*(mix(p.x,sqrt(p.x*p.x+.0004),F)*N-Q*F));
float ancho=mix(5.,1.3,h);raya=pow(raya,ancho);
float luz=h*raya*(.05+.95*env*env)*(.25+.95*L)*B;
float halo=exp(-pow(abs(y)/(alto*1.7),2.))*env*env*L*B;
col+=E*halo*.42;col=mix(col,W,clamp(luz*1.5,0.,1.))+vec3(1.,.95,.85)*max(luz-.75,0.)*.5;
col+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.23)))*43758.5)-.5)/255.;
gl_FragColor=vec4(col,1.);}`;
const pr=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'],[gl.FRAGMENT_SHADER,FS]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(h));gl.attachShader(pr,h)}
gl.linkProgram(pr);gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const la=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(la);gl.vertexAttribPointer(la,2,gl.FLOAT,false,0,0);
const U={};for(const k of'RPNLBAEWFQYK')U[k]=gl.getUniformLocation(pr,k);
gl.uniform1f(U.P,0);gl.uniform1f(U.F,1);gl.uniform1f(U.B,.35+LUZ.brillo/100*1.05);gl.uniform3fv(U.A,LUZ.color[0]);gl.uniform3fv(U.E,LUZ.color[1]);gl.uniform3fv(U.W,LUZ.color[2]);
const base=5+Math.pow(LUZ.lineas/100,1.4)*70;let Q=0,T=0,N=base*tono,L=.45,ant=0;
const cuadro=ms=>{requestAnimationFrame(cuadro);const dt=Math.min(.05,(ms-ant)/1000||0);ant=ms;const v=quieto.matches?0:LUZ.movimiento/40;
 T+=dt*v;Q=(Q+dt*v*(.5+.7*L))%1;
 const obj=suena&&an?.12+.88*escucha():.42+.10*Math.sin(T*.7);
 L+=(obj-L)*(1-Math.exp(-dt*(obj>L?7:2.2)));N+=(base*tono-N)*(1-Math.exp(-dt*1.4));
 const d=Math.min(devicePixelRatio||1,1.75),w=Math.round(cv.clientWidth*d),h=Math.round(cv.clientHeight*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
 gl.viewport(0,0,w,h);gl.uniform2f(U.R,w,h);gl.uniform1f(U.N,N);gl.uniform1f(U.L,L);gl.uniform1f(U.Q,Q);gl.uniform1f(U.Y,CY);gl.uniform1f(U.K,KY);gl.drawArrays(gl.TRIANGLES,0,3)};
requestAnimationFrame(cuadro)}else cv.remove();
// ----- El cuenco de la ficha responde: aros de luz desde el borde, en su color y su nota -----
{const foto=document.querySelector('.dos figure'),im=foto&&foto.querySelector('img'),cod=im&&(im.src.match(/cuenco-(\d{4})/)||[])[1];
if(cod){const css=document.createElement('style');css.textContent=`.dos figure{position:relative;transition:box-shadow .5s}.dos figure>*{transition:transform 1.1s cubic-bezier(.2,.7,.2,1)}.dos figure .aros{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;mix-blend-mode:multiply}
.dos figure.vive{box-shadow:0 0 0 1px var(--linea),0 16px 44px #8d6fe055}.dos figure.vive>*{transform:scale(1.045)}#play span{transition:transform .35s}#play.toca span{transform:translateY(-5px)}
@media(prefers-reduced-motion:reduce){.dos figure,.dos figure>*,#play span{transition:none}.dos figure.vive>*{transform:none}}`;document.head.append(css);play.innerHTML='<span>'+play.textContent+'</span>';
const TINTE=[['blanco','#a98be0'],['lila','#9a4fd0'],['verde','#1fa550'],['naranja','#f0820f'],['índigo','#1686ac']],BOCA={'08':[232,503,25],'10':[300,420,38],'12':[360,344,34]};
const color=(TINTE.find(t=>im.alt.includes(t[0]))||TINTE[0])[1],[w,y,e]=BOCA[cod.slice(0,2)]||BOCA[10],X=656,k=(904-y-e)*.52;
foto.insertAdjacentHTML('beforeend',`<svg class="aros" viewBox="0 0 1312 1199" aria-hidden="true"><defs><radialGradient id="tinte"><stop offset=".45" stop-color="${color}" stop-opacity=".55"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient><mask id="silueta" maskUnits="userSpaceOnUse" x="0" y="0" width="1312" height="1199"><rect width="1312" height="1199" fill="#fff"/><path d="M${X-w} ${y}A${w} ${e} 0 0 1 ${X+w} ${y}V${904-k}C${X+w} ${904-k*.32} ${X+w*.72} ${904-k*.08} ${X+w*.44} 905V921H${X-w*.44}V905C${X-w*.72} ${904-k*.08} ${X-w} ${904-k*.32} ${X-w} ${904-k}Z"/></mask></defs><g mask="url(#silueta)"><ellipse class="halo" cx="${X}" cy="${y+90}" rx="${w*1.75}" ry="${w*1.25}" fill="url(#tinte)" opacity="0"/>${`<ellipse class="aro" cx="${X}" cy="${y}" fill="none" stroke="${color}" opacity="0"/>`.repeat(5)}</g></svg>`);
const halo=foto.querySelector('.halo'),aros=[...foto.querySelectorAll('.aro')],n=(HZ||300)/300;let enFoto=0,enBoton=0,f=0,t=0,ida=0,antes=0;
const despierta=()=>{if(!ida){antes=performance.now();ida=requestAnimationFrame(paso)}};
const paso=ms=>{const dt=Math.min(.05,(ms-antes)/1000);antes=ms;const on=suena||enFoto||enBoton,obj=suena&&an?.35+.65*escucha():on?.75:0;foto.classList.toggle('vive',!!on);play.classList.toggle('toca',!!(suena||enBoton));
 f+=(obj-f)*(1-Math.exp(-dt*(obj>f?5:2.4)));if(!on&&f<.004)f=0;if(!quieto.matches)t+=dt;halo.setAttribute('opacity',(f*.55).toFixed(3));
 aros.forEach((q,i)=>{const s=(t*(.20+.12*n)+i/aros.length)%1,d=6+s*330;q.setAttribute('rx',(w+d).toFixed(1));q.setAttribute('ry',(e+d*.78).toFixed(1));q.setAttribute('stroke-width',(9-6*s).toFixed(1));q.setAttribute('opacity',(f*Math.min(1,s*9)*Math.pow(1-s,1.5)*.8).toFixed(3))});
 ida=on||f?requestAnimationFrame(paso):0};
foto.addEventListener('pointerenter',v=>{if(v.pointerType!=='touch'){enFoto=1;despierta()}});foto.addEventListener('pointerleave',()=>{enFoto=0;despierta()});
play.addEventListener('pointerenter',v=>{if(v.pointerType!=='touch'){enBoton=1;despierta()}});play.addEventListener('pointerleave',()=>{enBoton=0;despierta()});audio.addEventListener('playing',despierta)}}
// Proteccion disuasoria de las fotografias
for(const t of['contextmenu','dragstart'])document.addEventListener(t,e=>{if(e.target.closest('img[data-photo-protected]'))e.preventDefault()});
}
