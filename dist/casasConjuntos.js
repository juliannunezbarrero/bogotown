// Recetas de conjuntos cerrados y de los barrios que los rodean. Ver source/casas/README.md.
// En un conjunto todo se repite: el vestido sale de una clave del conjunto (sitio y ficha de Catastro) y no
// de la semilla de cada casa. La huella de un conjunto suele ser una fila entera de casas o un bloque: aquí
// se parte en unidades o en crujías iguales, con punto fijo, cubierta a dos aguas y cerramiento con seto.
import {popular,porvenir} from './casasBase.js'
import {piezas} from './casasPiezas.js'
const {abs,min,max,floor,round,hypot,sign}=Math
const ANDEN=.16,PISO1=2.72,PISO=2.5,ANTEPECHO=.32,TAPA=.085 // la cubierta arranca encima del remate del muro
const revuelve=(...v)=>{let h=2166136261;for(const e of v)h=Math.imul(h^floor(e),16777619);h^=h>>>15;h=Math.imul(h,2246822519);return((h^h>>>13)>>>0)/4294967296}
const elegir=(v,l)=>{let s=0;for(const e of l)s+=e[1];s*=v;for(const [e,p] of l)if((s-=p)<0)return e;return l[0][0]}
const de=(v,l)=>l[min(l.length-1,floor(v*l.length))]
// --- Bloques de apartamentos: muro, banda de placa, franja y calado del punto fijo ---
const bloques={
 salmon:{muro:['co_salmon','#ffffff'],placa:'gris',escalera:'co_e0',porteria:'co_p0',reja:'bco_r1',aguas:.3,ventanas:0},
 arena:{muro:['co_arena','#ffffff'],placa:'gris',escalera:'co_e1',porteria:'co_p0',reja:'bco_r1',aguas:.3,ventanas:0,balcon:1},
 tolete:{muro:['tolete','#f6ece4'],placa:'gris',escalera:'co_e0',porteria:'co_p0',reja:'bco_r0',aguas:.3,ventanas:1},
 franjas:{muro:['co_salmon','#fff4ea'],placa:'blanca',franja:'#cfc8b6',escalera:'co_e1',porteria:'co_p0',reja:'bco_r1',aguas:0,ventanas:1,balcon:1},
 claro:{muro:['panete','#cfc6b0'],placa:'color',banda:'#9c6a50',franja:'#a87258',escalera:'co_e0',porteria:'co_p0',reja:'bco_r1',aguas:.3,ventanas:0},
 vino:{muro:['pintado','#8c5850'],placa:'blanca',escalera:'co_e0',porteria:'co_p0',reja:'bco_r2',aguas:0,ventanas:1},
 // Ciudadela Colsubsidio: salmón sin bandas, franja verde en el punto fijo, hastiales y vidrio en la punta.
 ciudadela:{muro:['co_salmon','#ffffff'],placa:'ninguna',franja:'#66745c',escalera:null,porteria:'co_p3',reja:'bco_r0',aguas:.42,ventanas:2,hastial:1,lona:'#7f9c86'}}
// --- Casas en serie: la misma casa repetida, suelta o en fila ---
const series={
 // Villa del Prado: pañete crema, tejadillo de barro sobre el garaje y portón de hierro negro.
 prado:{muros:[['panete','#efd6a0'],['panete','#ebd8b4'],['panete','#efdaaa'],['panete','#e7dcc8']],placa:'muro',sinBanda:1,techo:'teja',aguas:.4,tejadillo:'teja',garaje:'co_g1',puerta:'co_p2',arriba:['co_va','co_v5'],reja:'bco_r1'},
 // Ladrillo con bandas de concreto y portón blanco de tableros.
 ladrillo:{muros:[['co_salmon','#ffffff'],['tolete','#f6ece4'],['co_arena','#ffffff']],placa:'gris',techo:'eternit',aguas:.32,garaje:'co_g0',puerta:'co_p1',arriba:['co_v1','co_v0'],hastial:.5,reja:'bco_r1'},
 // Tibabuyes: muro beige liso y un paño café de piso a techo por casa, con antepecho de piedra.
 cafe:{muros:[['panete','#cbbd9c'],['panete','#d2c6aa'],['panete','#c2b498']],placa:'muro',sinBanda:1,techo:'eternit',aguas:0,puerta:'co_p1',bajo:'co_v5',arriba:['co_c0'],banda:'#7d4a40',reja:'bco_r2'},
 // Capellanía y Modelia: blanco, reja en rombos y portón claro.
 blanca:{muros:[['panete','#e4e1d8'],['panete','#dedacd'],['panete','#d3cfc4']],placa:'muro',sinBanda:1,techo:'teja',aguas:.36,tejadillo:'teja',garaje:'co_g0',puerta:'co_p5',arriba:['co_v5','co_va'],reja:'bco_r1'},
 // El Cortijo: volumen de ladrillo con hastial y paño gris metido, cubierta verde.
 cortijo:{muros:[['co_salmon','#ffffff']],placa:'color',banda:'#94685a',techo:'eternit',lona:'#7f9c86',aguas:.42,puerta:'co_p4',bajo:'co_v0',arriba:['co_v3','co_v3'],hastial:1,alterna:'#8f938c',reja:'bco_r0'}}
// Lo que no cambia de un cuadro a otro: eje de la cubierta, medio ancho y grosor. Una vez por predio.
const medidas=new WeakMap()
function medir(p,deCalle){
 let M=medidas.get(p);if(M)return M
 const g=p[3],N=g.length,lados=[];let area=0,perimetro=0
 for(let i=0;i<N;i++){const [x,z]=g[i],[X,Z]=g[(i+1)%N],L=hypot(X-x,Z-z);area+=(x*Z-X*z)/2;perimetro+=L;if(L>.6)lados.push([L,(X-x)/L,(Z-z)/L,i])}
 area=abs(area)
 const caja=(u,v)=>{let a=1e9,b=-1e9,c=1e9,d=-1e9;for(const [x,z] of g){const s=x*u+z*v,w=z*u-x*v;a=min(a,s);b=max(b,s);c=min(c,w);d=max(d,w)}const s=(a+b)/2,w=(c+d)/2;return {ux:u,uz:v,cx:s*u-w*v,cz:s*v+w*u,largo:(b-a)/2,medio:(d-c)/2}}
 const frente=lados.filter(e=>p[4].includes(e[3])).sort((a,b)=>b[0]-a[0])[0]
 let m=null
 for(const [,u,v] of lados){const c=caja(u,v);if(!m||c.largo*c.medio<m.largo*m.medio-.01)m=c}
 m??=caja(1,0)
 if(m.medio>m.largo)m=caja(-m.uz,m.ux)
 const llena=area/(4*m.largo*m.medio||1),grosor=2*area/perimetro
 // La casa suelta lleva la cumbrera paralela a la calle; la fila y el bloque, a lo largo.
 const casa=frente?caja(frente[1],frente[2]):caja(-m.uz,m.ux)
 let lado=0;for(const [L,u,v,i] of lados)if(p[4].includes(i))lado+=L*(v*-m.uz-u*m.ux)
 M={eje:m,casa,area,grosor,llena,lado:abs(lado)>1?sign(lado):0,calle:new Set(p[4])};medidas.set(p,M);return M
}
function vestir(q,{r,pisos,ficha,lote,predio}){
 const C=this.conjunto,M=medir(predio),{eje}=M,[fachada,cubierta,,decada,comercio]=ficha,id=predio[0]
 const clave=k=>revuelve(eje.cx/170,eje.cz/170,fachada+cubierta*8,decada,k),fila=M.grosor<13
 let modo=null
 if(pisos>=4&&(lote>200||!predio[4].length&&lote>110)&&!(comercio&&lote<420))modo='bloque'
 else if(pisos===3&&(lote>420||lote>190&&!predio[4].length)||pisos===2&&lote>240&&fila)modo='fila'
 else if(C.casona&&lote>45&&lote<1500)modo='casona'
 else if(lote>420)modo=comercio&&!C.casona&&pisos<3&&lote>700&&fachada<3?null:'salon'
 else if(!comercio&&clave(1)<(C.casas[min(4,pisos)]??0))modo='casa'
 // En lotes en esquina o muy delgados el cobertizo de la terraza se saldría del predio.
 if(!modo){if(M.grosor<5||M.llena<.8)q.cobertizo=false;return}
 const suelta=modo==='casa'||modo==='casona',e=suelta||modo==='fila'?series[elegir(clave(2),C.series[pisos>2?1:0])]:bloques[elegir(clave(2),C.bloques)]
 let muro=e.muro??de(clave(3),e.muros)
 // Cada dueño de casa suelta ya repintó o enchapó la suya; el resto de la casa sigue igual a la del lado.
 const propio=revuelve(id,3)
 if(modo==='casa'&&propio<C.retoque)muro=de(revuelve(id,4),e.muros)
 let aguas=e.aguas,G=suelta?M.casa:eje
 if(modo==='casona'){muro=elegir(clave(4)*.4+propio*.6,C.casona);aguas=.42}
 if(G.medio>(modo==='casona'?17:10)||M.llena<.56&&!suelta||pisos>3&&modo==='casa')aguas=0
 if(aguas)aguas=min(aguas,2.7/G.medio)
 const lona=e.lona??'#ffffff',liso=modo==='casona'
 Object.assign(q,{tipo:'bloque',bajo:muro,alto:muro,muro,placa:liso?'muro':e.placa,abajo:muro[1],fuerte:e.banda??muro[1],vuelo:0,zocalo:liso&&propio<.4?'laja':null,techo:liso?'teja':e.techo??'eternit',lona,
  alerito:false,cobertizo:false,comercio:0,recerco:null,uso:.94+.05*clave(5),sucio:.86,
  co:{modo,e,M,G,aguas,id,clave:[1,2,3,4,5,6].map(k=>clave(10+k)),lado:M.lado||(revuelve(id,9)<.5?1:-1),calle:M.calle}})
 if(liso)q.sucio=.8
}
// Altura de la cubierta a dos aguas sobre su arranque, en un punto del mundo.
const caida=(k,x,z)=>k.aguas?max(0,k.aguas*(k.G.medio-abs((z-k.G.cz)*k.G.ux-(x-k.G.cx)*k.G.uz))):0
const nivel=j=>j?ANDEN+PISO1+(j-1)*PISO:ANDEN
const ventanas=[{A:['co_v1','co_v7','co_v1'],B:['co_v0','co_v6','co_v9']},{A:['co_v4','co_v1','co_v7'],B:['co_v0','co_v9','co_v6']},{A:['co_v4','co_v4','co_v1'],B:['co_v3','co_v3','co_v3']}]
const patrones=[['A','B','E','B','A'],['B','A','E','A','B'],['A','C','E','B','A','B'],['B','A','E','C','A']]
function frente(c){
 const k=c.q.co;if(!k)return
 const {G,lado}=k,{u,v,L,x,z}=c,w=v*-G.uz-u*G.ux // hacia dónde mira, medido a través del eje
 const f={...c,k,larga:abs(w)>.7,puertas:abs(w)>.7&&(sign(w)===lado||k.modo==='casa'&&k.calle.has(c.i)),hondo:!k.aguas?0:max(0,G.medio-abs((z+v*L/2-G.cz)*G.ux-(x+u*L/2-G.cx)*G.uz)),
  s0:(x-G.cx)*G.ux+(z-G.cz)*G.uz,ds:u*G.ux+v*G.uz}
 if(k.modo==='casona')f.puertas=k.calle.size?c.principal:f.puertas&&L>4
 ;(k.modo==='bloque'||k.modo==='salon'?bloque:k.modo==='casona'?casona:serie)(f)
 return true
}
// Franja lejana: una sola pieza por piso, con el muro a la vista entre ventanas.
function deLejos({L,pisos,poner,lejos}){const m=max(1,round(L/12));if(L>4)for(let j=0;j<pisos;j++)for(let i=0;i<m;i++)poner('bco_l0',(i+.5)*L/m,nivel(j)+.85,lejos,L/m,1.3)}
// Remate en punta sobre el muro: triángulo al frente y dos aguas que mueren en la cubierta.
function hastial({P,q,k,col,plano,cara,poner,techo,n,L},a,e,h,vidrio){
 // No sube más que la cumbrera ni se devuelve más allá del eje.
 const fondo=min(k.G.medio*.95,k.M.area/L);if(k.aguas)h=min(h,k.aguas*fondo);if(h<.55)return
 const [m,c]=q.alto,s=(a+e)/2,y=techo+ANTEPECHO+TAPA,o=.03,W=e-a,t=k.aguas?h/k.aguas:min(3,fondo),Y=k.aguas?y+h:y,C=col(q.lona),d=q.techo
 plano(m,[P(a,y,o),P(s,y+h,o),P(e,y,o)],col(c),[W,0,W/2,h,0,0])
 plano(d,[P(a,y,o+.12),P(a,y,0),P(s,Y,-t),P(s,y+h,o+.12)],C,[0,0,0,.2,t,W/2,0,W/2]);plano(d,[P(e,y,0),P(e,y,o+.12),P(s,y+h,o+.12),P(s,Y,-t)],C,[0,.2,0,0,0,W/2,t,W/2])
 if(vidrio&&n)poner('bco_t0',s,y-.42,o+.02,min(1.5,W*.4),min(1.15,h*.8))
}
function bloque(f){
 const {n,L,q,k,poner,losa,cara,lejos:o,col,andenEn,pisos,techo,principal}=f,{e,clave}=k
 if(!n||n===1&&!f.puertas)return deLejos(f)
 const V=ventanas[e.ventanas],m=max(1,round(L/3.1)),g=L/m,pat=de(clave[0],patrones),i0=floor(clave[1]*pat.length)
 const azar=(j,h)=>revuelve(k.id,f.i*37+h,j,7)
 if(!f.larga){// culata: una fila de ventanas al centro y el número del bloque arriba
  const h=L>4.6?m>3?2:1:0
  if(h)for(let j=0;j<pisos;j++)for(let i=0;i<h;i++)poner(j?de(azar(j,i),V.B):'co_v5',L*(i+.5)/h,nivel(j)+.85,o,null,null)
  else if(L>2.2)for(let j=0;j<pisos;j++)poner('co_v2',L/2,nivel(j)+1.3,o)
  if(L>5&&k.aguas&&e.hastial)poner('bco_t0',L/2,techo+ANTEPECHO+.1,o)
  else if(L>5&&n===2)poner(de(azar(1,3),['co_n0','co_n1','co_n2','co_n3']),L/2+(h===1?1.7:0),nivel(pisos-1)+.95,o)
  return
 }
 let hastiales=0
 for(let i=0;i<m;i++){
  const s=(i+.5)*g,t=round((f.s0+f.ds*s)/3.1),P=pat.length,T0=pat[((t+i0)%P+P)%P],fijo=T0==='E'&&f.puertas&&k.modo==='bloque'
  if(fijo){
   if(e.franja)cara('panete',col(e.franja),s-min(.85,g/2),s+min(.85,g/2),0,techo+ANTEPECHO,.014)
   poner(e.porteria,s,ANDEN+andenEn(s),o+.014)
   if(n===2)losa(s-1.05,s+1.05,2.62,.14,.85,col('#d8d4ca'),'cemento')
   for(let j=1;j<pisos;j++)e.escalera?poner(e.escalera,s,nivel(j)-.02,o+.014,1.25,j===pisos-1?2.1:null):poner('co_v2',s,nivel(j)+.1,o+.014,.8,1.1)
   continue
  }
  const T=T0==='E'?'C':g<2.2&&T0==='A'?'B':T0
  for(let j=0;j<pisos;j++){
   const a=azar(j,i),y=nivel(j)
   if(T==='C'){if(n===2)poner('co_v2',s,y+1.36,o)}
   else if(!j&&T==='B')poner(e.ventanas===2?'co_v3':'co_v5',s,y+(e.ventanas===2?.62:.85),o)
   else{poner(de(a,V[T]),s,y+(T==='B'&&e.ventanas===2?.62:.85),o);if(n===2&&j&&T==='A'&&e.balcon)poner('bco_b0',s,y+.12,o+.09)}
  }
  if(n===2&&!i&&f.puertas&&L>9)poner('co_m0',g*.02+.8,ANDEN+andenEn(.8)+.3,o)
  // En la ciudadela el salón remata en punta, una crujía sí y otra no.
  if(e.hastial&&T0==='A'&&L>3&&hastiales<9&&f.hondo<1.2){hastiales++;const a=min(1.9,g*.5+.35,L/2);hastial(f,max(.02,s-a),min(L-.02,s+a),1.55,true)}
 }
}
function serie(f){
 const {n,L,q,k,poner,losa,cara,lejos:o,col,plano,P,andenEn,pisos,techo}=f,{e,clave}=k
 if(!n||n===1&&!f.puertas&&L>8)return deLejos(f)
 const m=L<8.4?1:max(1,round(L/(k.modo==='casa'?7.4:5.4))),g=L/m,mano=clave[2]<.5?1:-1
 const alzado=j=>nivel(j)+(j?.82:.85)
 if(!f.larga){
  if(L>3.4&&k.modo==='fila')for(let j=1;j<pisos;j++)poner('co_v2',L/2,nivel(j)+1.3,o)
  else if(L>3.4)for(let j=1;j<pisos;j++)poner(e.arriba.at(-1),L/2,alzado(j),o,min(1.6,L-1),1.32)
  return
 }
 for(let i=0;i<m;i++){
  const s=(i+.5)*g,a=s-g/2,uni=round((f.s0+f.ds*s)/5.4),gris=e.alterna&&m>1&&uni%2
  // Paño gris metido entre el ladrillo: toda la unidad, o la franja de las ventanas.
  if(gris)cara('panete',col(e.alterna),a,a+g,0,techo+ANTEPECHO,.012);else if(e.alterna&&g>3)cara('panete',col(e.alterna),s-g*.27,s+g*.27,0,techo+ANTEPECHO,.012)
  const Y=ANDEN+andenEn(s)
  if(f.puertas){// el garaje a una mano y la puerta a la otra, igual en todas
   const W=g>4.2&&e.garaje?2.6:0,libre=g-.5
   if(W){const c=mano*(libre-W)/2;poner(e.garaje,s+c,Y,o+.012,W,2.2);if(g>W+1.55)poner(e.puerta,s-mano*(libre-.95)/2,Y,o+.012);if(g>5.9)poner('co_v2',s-mano*(libre/2-1.75),Y+1.3,o+.012)}
   else if(g>2.7){poner(e.puerta,s-mano*min(1.7,(libre-.95)/2),Y,o+.012);poner(e.bajo??'co_v5',s+mano*min(1.1,(libre-1.6)/2),Y+.85,o+.012,min(1.6,g-1.5))}
   else poner(e.puerta,s,Y,o+.012)
   if(e.tejadillo){// tejadillo de barro corrido sobre el primer piso
    const y=nivel(1)-.2,F=.85,z0=a+(i?0:.03),z1=a+g-(i===m-1?.03:0),c=col('#f2e6dc')
    plano(e.tejadillo,[P(z0,y-.12,F),P(z0,y+.34,.02),P(z1,y+.34,.02),P(z1,y-.12,F)],c,[z0,0,z0,.97,z1,.97,z1,0])
    if(n===2)plano('panete',[P(z0,y-.16,F),P(z1,y-.16,F),P(z1,y-.02,.02),P(z0,y-.02,.02)],col(q.alto[1]).multiplyScalar(.7),[0,0,g,0,g,.9,0,.9])
   }
  }else if(g>2.4)poner(e.bajo??'co_v0',s,Y+.85,o+.012,min(1.6,g-.8))
  for(let j=1;j<pisos;j++){
   if(e.arriba[0]==='co_c0'){if(g>4.7)for(const h of [-.965,.965])poner('co_c0',s+h,nivel(j)+.05,o+.012);else poner('co_c0',s,nivel(j)+.05,o+.012,min(1.95,g-.5));continue}
   if(g>4.2)for(const h of [-1,1]){const p=e.arriba[(h*mano>0?0:1)%e.arriba.length];poner(p,s+h*g*.245,alzado(j)-(p==='co_v3'?.2:0),o+.012,min(p==='co_v1'?2.1:1.6,g*.42))}
   else poner(e.arriba[0],s,alzado(j)-(e.arriba[0]==='co_v3'?.2:0),o+.012,min(2,g-.6))
  }
  if(e.hastial&&!gris&&(k.modo==='fila'||L>k.G.largo*1.2)&&(e.hastial===1||clave[3]<e.hastial)&&g>2.6&&f.hondo<1.2)hastial(f,a+.04,a+g-.04,min(1.9,g*.34),e.hastial===1)
  // Muro medianero que marca cada casa de la fila.
  if(n===2&&m>1&&i&&!e.sinBanda)cara('cemento',col('#d6d0c4'),a-.09,a+.09,0,techo+ANTEPECHO,.03)
 }
}
// Casa grande de jardín: vanos anchos de madera, puerta de madera y garaje de tableros.
function casona(f){
 const {n,L,k,poner,losa,lejos:o,col,andenEn,pisos}=f,m=max(1,round(L/3.5)),g=L/m,entra=f.puertas?floor(m/2):-1
 if(!n){if(L>4)for(let j=0;j<pisos;j++)poner('bco_l0',L/2,nivel(j)+.8,o,L,1.3);return}
 for(let i=0;i<m;i++)for(let j=0;j<pisos;j++){
  const s=(i+.5)*g,a=revuelve(k.id,f.i,i,j),y=j?nivel(j):ANDEN+andenEn(s)
  if(!j&&i===entra){poner('co_p2',s,y,o,1.15,2.2);if(n===2)losa(s-1.1,s+1.1,y+2.3,.12,.9,col('#e8e2d4'),'cemento');continue}
  if(!j&&entra>=0&&i===m-1&&m>2&&g>2.9){poner('co_g2',s,y,o);continue}
  if(g<1.7)poner('co_v2',s,y+1.3,o);else if(g<2.5||a<.3)poner('co_v3',s,y+.5,o,1.1,1.75);else poner('co_v8',s,y+.72,o)
 }
}
// Cerramiento: murete, reja y seto en una sola línea frente a todo el bloque, aunque la fachada haga dientes.
function cercar({b,n:nivel,q,T,ring,altura,piso,H,plano,col,vecino,id}){
 const k=q.co,{M,G}=k;if(k.modo==='casa'||k.modo==='casona'||!M.lado||M.llena<.6||G.largo<5)return
 const g=M.lado,O=1.24,[mm,cm]=k.modo==='fila'&&q.alto[0]==='panete'?['panete','#8d5a50']:q.alto,cM=col(cm),tapa=col('#d2ccbf'),blanco=col('#ffffff'),[a0,g0,e0,k0,,,fam]=piezas[k.e.reja]
 let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(const [x,z] of ring){x0=min(x0,x);x1=max(x1,x);z0=min(z0,z);z1=max(z1,z)}
 const F=(s,o)=>[G.cx+G.ux*s-G.uz*g*(G.medio+o),G.cz+G.uz*s+G.ux*g*(G.medio+o)],D=(s,y,o)=>{const [x,z]=F(s,o);return [x,H(y),z]}
 const n=max(1,round(G.largo*2/7.5)),W=G.largo*2/n,giro=Math.atan2(G.uz,G.ux)
 for(let i=0;i<n;i++){
  const t=-G.largo+i*W,e=t+W,A=F(t,O),E=F(e,O);if([A,E].some(([x,z])=>x<x0-1.32||x>x1+1.32||z<z0-1.32||z>z1+1.32)||vecino(...F(t+W/2,O),id)||[t,t+W/2,e].some(s=>q.enVia(...F(s,O))))continue
  const cota=min(altura(...A),altura(...E))-piso,y=min(1.2,max(-1.2,cota))
  // Donde la ladera sube o baja más de lo que se corrige, el cerco queda enterrado o en el aire: ahí no choca.
  if(Math.abs(cota-y)<1)q.solidos.push([...F(t+W/2,O/2),W,O+.04,giro])
  if(nivel<2)continue
  const Y=y+.58,h=y+1.1+.16*k.clave[4],pared=(m,c,l,a,o)=>plano(m,g>0?[D(t,l,o),D(t,a,o),D(e,a,o),D(e,l,o)]:[D(e,l,o),D(e,a,o),D(t,a,o),D(t,l,o)],c,g>0?[-t,l,-t,a,-e,a,-e,l]:[e,l,e,a,t,a,t,l]),sobre=(m,c,y,a,o)=>plano(m,[D(t,y,a),D(t,y,o),D(e,y,o),D(e,y,a)],c,[t,0,t,o-a,e,o-a,e,0])
  pared(mm,cM,y-.35,Y,O);sobre('cemento',tapa,Y,O-.14,O+.02);pared('co_seto',blanco,y,h,O-.25);sobre('co_seto',blanco,h,O-.95,O-.25)
for(let j=0;j<3;j++){const p=t+(g>0?j:j+1)*W/3,r=t+(g>0?j+1:j)*W/3;b.face('carpinteria'+fam,[D(p,Y,O-.06),D(p,Y+1.7,O-.06),D(r,Y+1.7,O-.06),D(r,Y,O-.06)],blanco,[e0,1-g0,e0,1-k0,a0,1-k0,a0,1-g0])}
 }
}
// Cubierta a dos aguas sobre cualquier huella: se parte por la cumbrera y cada muro sube hasta su faldón.
function techar(c){
 const {b,n,T,q,ring,col,plano,H,techo,vecino,id,pisos}=c,k=q.co;if(!k)return
 cercar(c)
 if(!k.aguas||!n)return
 const {G}=k,y0=techo+ANTEPECHO+TAPA,N=ring.length,w=(x,z)=>(z-G.cz)*G.ux-(x-G.cx)*G.uz,s=(x,z)=>(x-G.cx)*G.ux+(z-G.cz)*G.uz,m=q.techo,C=col(m==='teja'?'#f2e6dc':q.lona)
 for(const g of [1,-1]){
  const p=[]
  for(let i=0;i<N;i++){
   const [x,z]=ring[i],[X,Z]=ring[(i+1)%N],a=g*w(x,z),e=g*w(X,Z)
   if(a>=0)p.push([x,z]);if(a>0&&e<0||a<0&&e>0){const t=a/(a-e);p.push([x+(X-x)*t,z+(Z-z)*t])}
  }
  if(p.length<3)continue
  for(const t of T.ShapeUtils.triangulateShape(p.map(([x,z])=>new T.Vector2(x,z)),[])){
   const e=t.map(i=>[p[i][0],H(y0+caida(k,...p[i])),p[i][1]]),a=(e[1][0]-e[0][0])*(e[2][2]-e[0][2])-(e[1][2]-e[0][2])*(e[2][0]-e[0][0])
   if(abs(a)<.02)continue
   if(a>0)e.reverse();plano(m,e,C,e.flatMap(([x,,z])=>[s(x,z),abs(w(x,z))]))
  }
 }
 const [M,cm]=q.alto,cM=col(cm)
 for(let i=0;i<N;i++){
  const [x,z]=ring[i],[X,Z]=ring[(i+1)%N],L=hypot(X-x,Z-z);if(L<.05)continue
  const u=(X-x)/L,v=(Z-z)/L,P=(t,y,o=0)=>[x+u*t+v*o,H(y),z+v*t-u*o],a=w(x,z),e=w(X,Z),hA=caida(k,x,z),hE=caida(k,X,Z),mira=v*-G.uz-u*G.ux,junto=vecino((x+X)/2+v*.35,(z+Z)/2-u*.35,id)
  if(junto&&round(junto[1])>pisos)continue
  const tramo=(t0,h0,t1,h1)=>{if(max(h0,h1)<.04)return;const p=[P(t0,y0-TAPA),P(t0,y0+h0),P(t1,y0+h1),P(t1,y0-TAPA)],c=[L-t0,0,L-t0,h0,L-t1,h1,L-t1,0];if(h0<.04){p.splice(1,1);c.splice(2,2)}else if(h1<.04){p.splice(2,1);c.splice(4,2)}plano(M,p,cM,c)}
  if(a*e<0){const t=L*a/(a-e),h=k.aguas*G.medio;tramo(0,hA,t,h);tramo(t,h,L,hE)}else tramo(0,hA,L,hE)
  if(!n||junto||abs(mira)<.7||L<.5)continue
  // Alero: el faldón sigue 42 cm por fuera del muro, con su canal.
  const f=.42,y=y0+hA,Y=y0+hE,d=k.aguas*f;plano(m,[P(0,y-d,f),P(0,y,0),P(L,Y,0),P(L,Y-d,f)],C,[0,0,0,f,L,f,L,0])
  if(n===2)b.face('solid',[P(0,y-d-.13,f),P(0,y-d,f),P(L,Y-d,f),P(L,Y-d-.13,f)],col(m==='teja'?'#7a4a38':'#c9c6bc'),[0,0,0,1,1,1,1,0])
 }
 if(k.modo==='casona'&&n&&k.id%3===0&&k.M.area>90){// chimenea de ladrillo junto a la cumbrera
  const c=(a,y,d)=>[G.cx+G.ux*a-G.uz*d,H(y),G.cz+G.uz*a+G.ux*d],W=.45,D=.35,a0=G.largo*.35,y=y0+.2,Y=y0+k.aguas*G.medio+.95
  for(const [a,d,e,g,l] of [[-W,D,W,D,.9],[W,-D,-W,-D,.9],[W,D,W,-D,.7],[-W,-D,-W,D,.7]])plano('tolete',[c(a0+a,y,1+d),c(a0+a,Y,1+d),c(a0+e,Y,1+g),c(a0+e,y,1+g)],col('#ffffff'),[0,0,0,Y-y,l,Y-y,l,0])
  plano('cemento',[c(a0-W-.1,Y,1-D-.1),c(a0-W-.1,Y,1+D+.1),c(a0+W+.1,Y,1+D+.1),c(a0+W+.1,Y,1-D-.1)],col('#c8c2b6'),[0,0,0,1,1,1,1,0])
 }
 return true
}
// Dentro de un conjunto el andén lo hizo el urbanizador: tramos largos iguales, no uno por vecino.
const comun={vestir,frente,casa:techar,franjas:null,tramoAnden:62}
// Casas de barrio de clase media junto a los conjuntos (Gilmar, Britalia, La Pradera): tres o cuatro pisos,
// pañete ocre o gris y ladrillo, ventanales oscuros y portones de hierro.
const vecinas={...popular,parteViva:.24,viejas:'panete',ventanales:['u2','u0','u1','u2','u3','u1'],ventanas:['s2','s0','s1'],
 acabados:{1:[['panete',6],['obra',2],['tolete',2]],2:[['panete',30],['graniplast',16],['tolete',22],['pintado',7],['laja',6],['mosaico',3],['tableta',3],['juntaBlanca',3],['quemado',3]],3:popular.acabados[3]},
 claros:['#d2c6a6','#d8cfb8','#c8b48a','#cfc6b2','#b8b4aa','#dcd8cc','#c9a874','#c4beb0'],vivos:['#c79a54','#8fa3ac','#8a9a7c','#a86f5a','#5f7488','#b98a6a'],
 garajes:['g1','g3','g4','g6','g7','g0','g5'],puertas:['p3','p4','p5','p6','p0','p2'],
 volado:{parte:.8,min:.4,max:.65},cobertizo:.12,alero:.5,fijas:{},recercos:{parte:.2,colores:['#8a6a44','#6a5a52','#5f7488','#e6e0d2']},toldos:popular.toldos.slice(1)}
export const recetas={
 conjuntos:{...vecinas,...comun,familia:'-conjuntos',grafiti:.08,fijas:{'Calle 166 Bis':'losas','Calle 161':'losas'},
  conjunto:{casas:[0,.75,.72,.42,0],retoque:.3,
   series:[[['prado',4],['ladrillo',3],['blanca',4]],[['cafe',5],['ladrillo',5],['blanca',1]]],
   bloques:[['salmon',5],['arena',4],['tolete',4],['franjas',3],['claro',2],['vino',1]]},
  calzadas:{local:[[null,6],['asfaltoViejo',.6],['losas',4]],principal:[[null,1]]},
  andenes:[['anden',5],['co_loseta',4],['co_senda',1.5],['co_listas',.6]]},
 // Ciudadela Colsubsidio y El Cortijo: un solo ladrillo salmón, verde en rejas, franjas y cubiertas.
 conjuntosColsubsidio:{...vecinas,...comun,familia:'-conjuntos',grafiti:.08,parteViva:.1,
  acabados:{1:[['tolete',1]],2:[['tolete',6],['panete',3],['juntaBlanca',1]],3:[['tolete',1]]},
  conjunto:{casas:[0,.95,.95,.8,0],retoque:0,series:[[['cortijo',1]],[['cortijo',1]]],bloques:[['ciudadela',1]]},
  calzadas:null,andenes:[['co_senda',7],['anden',2]]},
 // San José de Bavaria, Guaymaral y Casablanca: casas blancas de teja en lotes de jardín.
 conjuntosBavaria:{...vecinas,...comun,familia:'-conjuntos',grafiti:.08,parteViva:0,
  conjunto:{casas:[0,1,1,1,0],retoque:0,casona:[[['panete','#e6e3da'],6],[['panete','#ddd2b8'],2],[['co_salmon','#ffffff'],1.4],[['co_arena','#ffffff'],1]],
   series:[[['blanca',4],['ladrillo',1],['prado',1]],[['blanca',3],['ladrillo',2]]],bloques:[['salmon',2],['arena',3],['claro',1]]},
  calzadas:null,andenes:[['co_berma',1]]},
 // Verbenal, Toberín, Tibabuyes, El Vergel y Villas de Alcalá: barrio popular ya consolidado, con más
 // ladrillo que Bosa, y conjuntos sueltos en medio.
 conjuntosPopular:{...porvenir,...comun,familia:'-conjuntos',grafiti:.08,parteViva:.3,viejas:'panete',
  acabados:{1:porvenir.acabados[1],2:[['tolete',30],['panete',22],['graniplast',12],['juntaBlanca',7],['pintado',8],['quemado',4],['laja',4],['mosaico',3],['tableta',4],['obra',9]],3:popular.acabados[3]},
  puertas:['p0','p1','p4','p5','p6','p2'],garajes:['g0','g1','g5','g6','g7','g3'],rejas:['v0','v1','v3','v1'],ventanales:['u0','u1','u2','u3','u1','u0','u2','u4'],ventanas:['s0','s1','s2','s1'],
  conjunto:{casas:[0,.1,.16,.08,0],retoque:.3,series:[[['ladrillo',3],['cafe',2]],[['cafe',4],['ladrillo',5]]],bloques:[['salmon',5],['tolete',5],['arena',3],['vino',2],['claro',1]]},
  calzadas:{local:[['losas',6],['asfaltoViejo',4],[null,2]],principal:[['losas',3],[null,3]]},
  andenes:[['anden',6],['cemento',3],['co_loseta',2],['tablon',1.5]],
  franjas:{...popular.franjas,parte:.08}}
}
