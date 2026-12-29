// Shobogenzo - Luz de los cuencos. Este archivo lo comparten todas las fichas.
{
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
