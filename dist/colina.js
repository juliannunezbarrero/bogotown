// Colina Campestre: conjuntos cerrados de torres y bloques de ladrillo entre la Boyacá, el canal, la 134 y la 138,
// con sus porterías, rejas, setos, parqueaderos y árboles. Una tabla de tipos vistos en la calle y una ficha por predio
// (source/colina/fichas.py y datos.py).
// El detalle va sólo en los lados a menos de 40 m de una vía (código 2). Los demás, la media distancia y lo lejano son
// una pieza del material `urbano`, que pinta las ventanas. Láminas, pieles y rejas son las que ya usa el barrio.
// Para el resto del barrio se reutilizan: tipos, torre(), cerca(), porteria() y parqueadero de source/colina/datos.py.
import {torres,casas,cierres,porterias,asfaltos,adoquines,parques,cupos,arboles} from './colinaDatos.js'
import {piezas} from './casasPiezas.js'
import {pieles} from './casasPieles.js'
import {prepararFamilias,materialesFamilia,hayLamina} from './casasPopulares.js'
import {prepararCelda as prepararRejas} from './cerramientos.js'
import {cupo} from './cupos.js'
const {hypot,max,min,round,floor,abs,atan2,ceil}=Math
const PB=3,PISO=2.7,L4=[0,0,0,1,1,1,1,0]
export const celdasColina=[...new Set([torres,casas,cierres,asfaltos,arboles].flatMap(Object.keys))]
let pedido
export function prepararCelda(){return pedido??=Promise.all([prepararFamilias(['','-media']),prepararRejas()]).catch(e=>{pedido=null;console.warn(e)})}
// Sin las láminas, el predio se queda con el generador común.
export const sustituye=(id,celda)=>!!(torres[celda]?.[id]||casas[celda]?.[id]||id===parroquia.id)&&hayLamina('-media')
export const alturaPiso=k=>k?PB+(k-1)*PISO:0
export const parqueaderos=[{id:'predio.colina',cupos:cupos.map(([x,z,a],i)=>cupo(x,z,a,{ocupado:(i*29+round(abs(x+z)))%23<15}))}]
export function arboladoOnce(id,d){
 for(const a of arboles[id]??[])if(!d[3].some(([x,z])=>(x-a[0])**2+(z-a[1])**2<9))d[3].push([...a])
 // El piso de los parqueaderos y los patios de adoquín van como zonas más del mapa: se ve igual de cerca y desde el aire.
 if(!d[2].some(z=>z[3]==='colina'))for(const [l,piso] of [[asfaltos,'asfalto'],[adoquines,'colina']])for(const r of l[id]??[]){const p=[];for(let i=0;i<r.length;i+=2)p.push([r[i],r[i+1]]);d[2].push([5,p,piso,'colina'])}
}
export function murosInstitucionales(id,rect){
 for(const [,x,z,X,Z] of cierres[id]??[])rect((x+X)/2,(z+Z)/2,hypot(X-x,Z-z),.3,atan2(Z-z,X-x),0,false)
 for(const [,x,z,u,v,caseta] of porterias[id]??[])if(caseta)rect(x+u*5-v*2.6,z+v*5+u*2.6,2.6,2.6,atan2(v,u),0,false)
}

// --- Tipos de torre ---
// Columna: w ancho; v ventana [pieza, ancho, alto desde el piso, alto]; p color de la franja; o cuánto sale; caja color del
// antepecho macizo; ante color del antepecho a ras; arco remate en medio punto; b balcón {o vuelo, c color de la losa, r reja o antepecho macizo}. largo y corto: ritmo de los lados. cubierta: color del techo. aguas: pendiente del tejado que otro módulo pone encima.
const rojo='#a45f47',naranja='#a96a50',salmon='#b57f66',rosado='#a8705c',amarillo='#c9a66c',ocre='#c2a76c',crema='#d9cba8',gris='#8f9599',azul='#64727f',vino='#7c3a36',concreto='#b9b8b0'
const v=(w,pieza,ancho,y=.85,alto=1.45,o={})=>({w,v:[pieza,ancho,y,alto],...o}),muro=(w,o={})=>({w,...o})
const bal=(w,pieza,ancho,b,o={})=>({w,v:[pieza,ancho,.06,2.2],b,...o})
export const tipos={
 prados:{muro:rojo,punta:ocre,largo:[v(2.4,'me_s0',1.5),v(2.4,'me_s0',1.5),bal(3.4,'me_u3',2.8,{o:1,c:concreto}),v(1.8,'me_s0',.9),bal(3.4,'me_u3',2.8,{o:1,c:concreto}),v(2.4,'me_s0',1.5),v(2.4,'me_s0',1.5)],corto:[v(3,'me_s0',1.3)],pretil:.9},
 prados2:{muro:rosado,punta:crema,largo:[v(2.6,'me_u0',2),v(2.6,'me_s0',1.4),bal(3.6,'me_u3',3,{o:.9,c:concreto}),bal(3.6,'me_u3',3,{o:.9,c:concreto}),v(2.6,'me_s0',1.4),v(2.6,'me_u0',2)],corto:[v(3.2,'me_u0',1.9)],pretil:.8,buitron:rojo},
 machones:{muro:naranja,largo:[v(3.2,'me_u3',2.5,.8,1.5),v(2.2,'me_s1',1.2),v(2.8,'me_u3',2.1,.8,1.5,{o:.7}),v(2.2,'me_s1',1.2)],corto:[v(3,'me_s1',1.3)],pretil:1.1,sube:1},
 guadalquivir:{muro:'#9c5543',largo:[v(2.6,'me_s0',1.6),v(2,'me_s0',1.45,.8,1.5,{p:'#8a7247',o:.25,pico:1}),v(2.6,'me_s0',1.6)],corto:[v(2.4,'me_s0',1.4)],pretil:.25,faldon:'me_tejaRoja'},
 pinar:{muro:naranja,largo:[bal(3.4,'me_u3',2.8,{o:1.1,c:'#3a4250'}),v(2.4,'me_u4',2.3,.05,2.5,{p:azul}),v(1.6,'me_s2',.7,1.4,.7),v(1.6,'me_s2',.7,1.4,.7),v(2.4,'me_u4',2.3,.05,2.5,{p:azul}),bal(3.4,'me_u3',2.8,{o:1.1,c:'#3a4250'})],corto:[v(2.6,'me_s2',.7,1.4,.7),v(2.6,'me_s0',1.2)],pretil:.5,cornisa:[.9,.3,'#4a4b4a']},
 monterrey:{muro:salmon,largo:[v(3.2,'me_u3',2.5),v(3.2,'me_u3',2.5),bal(3.2,'me_u3',2.6,{o:1,c:'#d8d6cc'}),muro(1)],corto:[v(3.4,'me_s1',1.3)],pretil:.7},
 segovia:{muro:naranja,dos:[azul,7],largo:[v(2.8,'me_s0',1.7,.9,1.35,{p:azul}),bal(3,'me_u3',2.3,{o:1,c:naranja,m:1}),v(2.6,'me_s0',1.5),v(2.8,'me_s0',1.7,.9,1.35,{p:azul})],corto:[v(3,'me_s0',1.4)],pretil:.9},
 porton:{muro:'#d8cfb4',dos:[vino,6],largo:[v(2.4,'me_s0',1.5,.8,1.4,{p:vino}),v(2.6,'me_s0',1.4),v(2.4,'me_s0',1.5,.8,1.4,{p:vino})],corto:[v(2.8,'me_s0',1.3)],pretil:.9},
 largo:{muro:rojo,dos:['#7b3f36',9],largo:[v(2.3,'me_s1',1.35,.95,1.3),v(2.3,'me_s1',1.35,.95,1.3),v(2.6,'me_u3',2.35,.55,1.85,{p:'#7b3636',o:.12}),v(2.6,'me_u3',2.35,.55,1.85,{p:'#7b3636',o:.12})],corto:[v(4.2,'me_s1',1.2)],pretil:.5},
 corridas:{muro:'#a8654a',largo:[v(3.7,'me_u0',3.3,.85,1.45),v(3.7,'me_u3',3.3,.85,1.45),v(3.7,'me_u0',3.3,.85,1.45,{o:.6})],corto:[v(3.4,'me_u0',2.2)],pretil:.8},
 teja12:{muro:naranja,largo:[v(2.7,'me_s0',1.5),bal(3.3,'me_u3',2.6,{o:.9,c:naranja,m:1}),v(2.7,'me_s0',1.5),v(1.9,'me_s2',.7,1.3,.7)],corto:[v(2.8,'me_s0',1.4)],pretil:.2,faldon:'me_tejaRoja',cornisa:[.3,.3,'#8d5a42']},
 accanto:{muro:'#b07a5c',dos:[crema,11],largo:[bal(4,'me_u0',3.3,{o:1.2,c:'#a9aba6'}),v(2.6,'me_s0',1.5),v(2.6,'me_s0',1.5),v(2.6,'me_s0',1.3,.85,1.45,{p:crema})],corto:[v(2.9,'me_s0',1.4)],pretil:1,cornisa:[.5,.22,'#77746c'],base:'calada'},
 iberia:{muro:amarillo,dos:['#a98350',12],largo:[v(2.1,'me_s0',1.3,.95,1.35,{caja:'#7a3f33'}),v(3.3,'me_u0',2.7,.95,1.35,{caja:'#7a3f33'}),v(2.1,'me_s0',1.3,.95,1.35,{caja:'#7a3f33'})],corto:[v(4,'me_s0',1.2,.95,1.35,{caja:'#7a3f33'})],pretil:.7,buitron:'#7a3f33'},
 poblar:{muro:'#9a9d9b',largo:[v(3.2,'me_u0',2.6,.95,1.4,{o:.6,caja:'#a5573c'}),v(2.4,'me_s0',1.3)],corto:[v(3.2,'me_s0',1.3)],pretil:.8},
 aticos:{muro:salmon,largo:[v(3.6,'me_u0',3,.85,1.4),v(2.2,'me_s0',1.4),v(3,'me_u0',2.5,.85,1.4,{o:.5}),v(2.2,'me_s0',1.4)],corto:[v(3.4,'me_u0',2.2)],pretil:.8},
 miradores:{muro:'#a35e46',largo:[v(3.4,'me_u0',2.7,.75,1.55,{o:.9}),v(1.4,'me_s2',.7,.9,1.4),v(3.4,'me_u3',2.7,.75,1.55,{o:.9}),bal(3,'me_u3',2.3,{o:.9,c:'#9d5b45',m:1})],corto:[v(3,'me_s0',1.5)],pretil:.9},
 bandas:{muro:'#ae765a',dos:[crema,9],largo:[v(4,'me_u3',3.7,.6,1.6),v(4,'me_u3',3.7,.6,1.6),v(2.6,'me_s1',1.2,1.5,.6,{p:'#cfc3a4'})],corto:[v(3.4,'me_s1',1.3)],pretil:.8,base:'locales'},
 cajas:{muro:rojo,largo:[v(3,'me_u3',2.2,.8,1.5),v(2.4,'me_s0',1.5,.8,1.5,{o:.5})],corto:[v(3,'me_s0',1.3)],pretil:.3,atico:'#7f8487'},
 arboleda:{muro:'#a76c52',largo:[bal(3.4,'me_u0',2,{o:.35,c:'#3a3c3d'}),bal(3.4,'me_u0',2,{o:.35,c:'#3a3c3d'}),v(2.6,'me_s1',1.4,.7,1.5,{p:'#c9b27c'})],corto:[v(3.2,'me_s0',1.4)],pretil:.5,cornisa:[.35,.35,'#7c8076']},
 beamonte:{muro:'#b0785b',largo:[v(4.2,'me_u0',3.8,.75,1.55),bal(4,'me_u0',3.3,{o:1.1,c:'#b4b3aa'}),v(2.8,'me_s0',1.7),bal(2.6,'me_s0',1.8,{o:1.1,c:'#b4b3aa'})],corto:[v(3,'me_s0',1.5)],pretil:.9},
 curvos:{muro:'#c4935c',largo:[v(2.7,'me_s0',1.6,.85,1.4),v(2.7,'me_s0',1.6,.85,1.4),bal(4.2,'me_u0',3.1,{o:1.3,c:'#aaa89f',curvo:1}),v(1.6,'me_s2',.35,.9,1.3)],corto:[v(2.9,'me_s0',1.5)],pretil:.9},
 altos:{muro:'#ad7d62',dos:['#a6a59d',10],largo:[v(2.6,'me_s0',1.6),v(2.6,'me_s0',1.6),bal(3.4,'me_u3',2.6,{o:.5,c:'#a6a59d'},{p:'#a6a59d'})],corto:[v(2.6,'me_s0',1.5)],pretil:.6,atico:'#33424e'},
 condado:{muro:'#70808c',dos:[naranja,8],largo:[bal(3.2,'me_u0',2.2,{o:.4,c:'#4a525a'}),bal(3.6,'me_u3',2.9,{o:1.3,c:'#4d5054'},{p:naranja}),bal(3,'me_u0',2.2,{o:.4,c:naranja},{p:naranja}),v(1.8,'me_s2',.7,1.2,.8)],corto:[v(2.8,'me_s0',1.2)],pretil:1,base:'plataforma'},
 plaza:{muro:'#cf9a56',largo:[v(3.6,'me_u1',2.7,.7,1.6),v(1.5,'me_s2',.5,1.2,.5,{p:'#9c5543'}),v(3.6,'me_u1',2.7,.7,1.6)],corto:[v(3.4,'me_u1',2.2)],pretil:.2,faldon:'teja',base:'locales'},
 salon:{muro:'#a96a50',largo:[v(3.6,'me_u3',3,.5,1.9)],corto:[v(3.4,'me_s0',1.4)],pretil:.5},
 caseta:{muro:'#a96a50',largo:[v(3,'me_u3',2.4,.9,1.4)],corto:[v(2.4,'me_s1',1.3)],pretil:.35}
}
const lados=r=>{const o=[];for(let i=0;i<r.length;i+=2){const x=r[i],z=r[i+1],X=r[(i+2)%r.length],Z=r[(i+3)%r.length],L=hypot(X-x,Z-z)||1;o.push({x,z,u:(X-x)/L,v:(Z-z)/L,L,i:i/2})}return o}
function dentro(r,x,z){let s=false;for(let i=0,j=r.length-2;i<r.length;j=i,i+=2){const a=r[i],c=r[i+1],e=r[j],g=r[j+1];if((c>z)!==(g>z)&&x<(e-a)*(z-c)/(g-c)+a)s=!s}return s}
const uvDe=(m,p)=>{const [k,E]=pieles[m];return p.map((v,i)=>i%2?v/E:k*128+64+v/E)}
const hoja=m=>'pielPopular'+(pieles[m][2]??'')
const uvPieza=k=>{const [a,g,e,l]=piezas[k];return [e,1-g,e,1-l,a,1-l,a,1-g]}
// El pigmento rojizo es ladrillo; lo demás, pañete o concreto (así lo decide también el sombreador de fachadas).
const esLadrillo=c=>c.r>2.6*c.b
// Reparto de columnas en un lado: el ritmo se repite completo y queda centrado.
// El frente es el lado paralelo al eje mayor de la torre; los otros son culatas.
export function repartir(st,L,frente=L>6.5){
 const s=frente?st.largo:st.corto,prom=s.reduce((a,c)=>a+c.w,0)/s.length,N=max(1,round((L-.4)/prom)),P=s.length,off=(P-N%P)%P>>1,l=[];let S=0
 for(let j=0;j<N;j++){const c=s[(j+off)%P];l.push({...c,s:S});S+=c.w}
 const k=(L-.4)/S;for(const c of l){c.s=.2+c.s*k;c.w*=k;c.k=min(1.15,k)}
 // Las dos puntas de los lados largos, en su propio color.
 if(st.punta&&frente&&L>14)for(const c of [l[0],l.at(-1)])c.p=st.punta
 return l
}

export function torre(b,n,id,[clave,op,cuerpos],altura,T,mats){
 const st=tipos[clave],rgb=c=>new T.Color(c),cM=rgb(st.muro),serie=abs(+id)%2?3:7,q=lados(cuerpos[0][2]),lejos=n<2
 let piso=0,hondo=1e9;for(const l of q){const h=altura(l.x,l.z);piso+=h/q.length;hondo=min(hondo,h)}piso+=.12
 const suelo=hondo-piso-.4,pon=(m,p,c,uv,no)=>b.face(m,p.map(([x,y,z])=>[x,y-altura(x,z),z]),c,uv,no)
 const sombra=c=>rgb(c).multiplyScalar(.45)
 const LAD=c=>esLadrillo(c)?'ladrilloFoto':'concretoFoto'
 function tapa(ring,y,c){
  const p=[];for(let i=0;i<ring.length;i+=2)p.push(new T.Vector2(ring[i],ring[i+1]))
  for(const t of T.ShapeUtils.triangulateShape(p,[])){const g=t.map(i=>p[i]);if((g[1].x-g[0].x)*(g[2].y-g[0].y)-(g[1].y-g[0].y)*(g[2].x-g[0].x)>0)g.reverse();pon('urbano',g.map(v=>[v.x,piso+y,v.y]),c,[0,-2,0,-2,0,-2])}
 }
 cuerpos.forEach(([k0,k1,ring,cod,grueso,codG],nivel)=>{
  if(lejos){ring=grueso;cod=codG}
  // De lejos no se dibuja el retiro de los pisos altos: el cuerpo de abajo sube entero.
  const retiro=nivel&&clave==='miradores';if(lejos&&retiro)return
  if(lejos&&clave==='miradores')k1=cuerpos.at(-1)[1]
  const y0=k0?alturaPiso(k0)-.05:suelo,y1=alturaPiso(k1),pretil=op.plataforma&&!nivel?1:st.pretil,bajo=k1<3&&nivel===0&&cuerpos.length>1
  const ls=lados(ring);let mayor=0,eje=ls[0];for(const l of ls){const s=ls.reduce((a,q)=>a+(abs(q.u*l.u+q.v*l.v)>.94?q.L:0),0);if(s>mayor+.5){mayor=s;eje=l}}
  for(const l of ls){
   const {L,x,z,u,v,i}=l,F=cod[i];if(L<.06)continue
   const P=(s,y,o=0)=>[x+u*s+v*o,piso+y,z+v*s-u*o],frente=st.punta?abs(u*eje.u+v*eje.v)>.8&&L>1.8:L>5
   const alza=st.sube&&n===2&&L>3&&i%2?1.1:0,h=y1+pretil+alza
   // Una pieza: las ventanas las pinta el sombreador de fachadas. Con dos colores, franjas alternas.
   if(lejos||F<2||L<1.6||bajo){
    const abierta=F>0&&L>2.4,k=st.dos&&abierta&&n&&L>st.dos[1]?2*round(L/st.dos[1]/2)+1:1
    for(let t=0;t<k;t++){
     const a=L*t/k,e=L*(t+1)/k,c=k>1&&t%2?rgb(st.dos[0]):st.punta&&!frente?rgb(st.punta):cM,tipo=esLadrillo(c)?4:7
     // V admite quince plantas: una torre de más va en dos tramos.
     for(let p=k0;p<k1||p===k0;p+=15){
      const q=min(15,k1-p),B=max(1,round((e-a)/3.1)),U=serie*1024+(abierta?256:512)+128+t*3,V=(q+16)*512+tipo*16+.25,lo=p===k0?y0:alturaPiso(p),hi=p+15<k1?alturaPiso(p+15):h
      pon('urbano',[P(a,lo),P(a,hi),P(e,hi),P(e,lo)],c,[U,V,U,V+q,U+B,V+q,U+B,V])
     }
    }
    continue
   }
   fachada(P,L,k0,k1,y0,h,frente)
  }
  const cubierta=rgb(op.plataforma&&!nivel?'#b7a58c':st.cubierta??'#a8a49a')
  if(st.faldon&&k1>2||op.teja)faldon(grueso,y1+pretil,op.teja?1.4:1.9);else tapa(ring,lejos?y1+pretil:y1+.05,cubierta)
  if(lejos||k1<3||retiro||st.aguas)return
  // Cuartos de máquinas, buitrones y ático: el perfil del barrio.
  let X=0,Z=0;const N=ring.length/2;for(let i=0;i<ring.length;i+=2){X+=ring[i]/N;Z+=ring[i+1]/N}
  const f=ls.reduce((a,l)=>l.L>a.L?l:a),g=atan2(f.v,f.u),caja=(c,x,z,y,w,h,d)=>b.box(LAD(c),c,x,piso+y+h/2-altura(x,z),z,w,h,d,g)
  const alto=st.atico?2.6:2.2,cA=rgb(st.atico??'#a59d92')
  for(const t of f.L>34?[-.27,.27]:[0]){const x=X+f.u*f.L*t,z=Z+f.v*f.L*t;if([-3,3].every(s=>dentro(ring,x+f.u*s,z+f.v*s)))caja(cA,x,z,y1,st.atico?min(14,f.L*.4):5.2,alto,st.atico?6:3.4)}
  if(st.buitron)for(const l of ls)if(l.L>9){const s=l.L*.5,x=l.x+l.u*s-l.v*.7,z=l.z+l.v*s+l.u*.7;if(dentro(ring,x,z))b.box('ladrilloFoto',rgb(st.buitron),x,piso+y1+1-altura(x,z),z,1.3,2.4,.8,atan2(l.v,l.u))}
 })
 // Faldón de teja alrededor de la cubierta: la huella por fuera, y la misma encogida un poco más arriba.
 function faldon(ring,y,w){
  const ls=lados(ring).filter(l=>l.L>.5),N=ls.length,m=ls.map((l,i)=>{const a=ls[(i+N-1)%N],nx=-(a.v+l.v),nz=a.u+l.u,k=2*w/max(.7,nx*nx+nz*nz);return [l.x+nx*k,l.z+nz*k]}),teja=rgb(st.cubierta??(lejos?'#a85a3c':'#ffd0b4')),e=.45
  for(let i=0;i<N;i++){
   const l=ls[i],j=(i+1)%N,q=ls[j],[a,c]=m[i],[d,g]=m[j],largo=(d-a)*l.u+(g-c)*l.v;if(largo<.2&&l.L<2.5)continue
   const A=[l.x+l.v*e,piso+y-.25,l.z-l.u*e],B=[q.x+l.v*e,piso+y-.25,q.z-l.u*e],p=[A,[a,piso+y+w*.55,c],[d,piso+y+w*.55,g],B]
   if(lejos)pon('urbano',p,teja,[0,-8,0,-8,l.L*2,-8,l.L*2,-8]);else pon(hoja(st.faldon??'me_tejaRoja'),p,teja,uvDe(st.faldon??'me_tejaRoja',[0,0,w,w*1.2,max(w,l.L-w),w*1.2,l.L,0]))
   if(!lejos)pon('solid',[A,[A[0],A[1]-.2,A[2]],[B[0],B[1]-.2,B[2]],B].reverse(),rgb('#6d5444'),L4)
  }
  tapa(m.flat(),y+w*.5,rgb(st.cubierta??'#a8a49a'))
 }
 // Lado a la calle: muro entero, franjas, cuerpos salidos, ventanas de lámina, cajas y balcones.
 function fachada(P,L,k0,k1,y0,h,frente){
  const cL=st.punta&&!frente?rgb(st.punta):cM
  const cara=(m,c,a,e,l,H,o=0)=>pon(m,[P(a,l,o),P(a,H,o),P(e,H,o),P(e,l,o)],c,[-a/3,l/3,-a/3,H/3,-e/3,H/3,-e/3,l/3])
  const canto=(m,c,s,o0,o1,l,H)=>pon(m,[P(s,l,o0),P(s,H,o0),P(s,H,o1),P(s,l,o1)],c,[-o0/3,l/3,-o0/3,H/3,-o1/3,H/3,-o1/3,l/3])
  const plano=(m,c,a,e,y,o0,o1,arriba)=>pon(m,arriba?[P(a,y,o1),P(a,y,o0),P(e,y,o0),P(e,y,o1)]:[P(a,y,o0),P(a,y,o1),P(e,y,o1),P(e,y,o0)],c,L4)
  const pieza=(k,a,e,l,H,o,c='#ffffff')=>pon('carpinteria-media',[P(a,l,o),P(a,H,o),P(e,H,o),P(e,l,o)],rgb(c),uvPieza(k))
  cara(LAD(cL),cL,0,L,y0,h)
  if(st.cornisa){const [o,g,c]=st.cornisa,k=rgb(c);cara('solid',k,-o*.7,L+o*.7,h-.02,h+g,o);plano('solid',sombra(c),-o*.7,L+o*.7,h-.02,0,o);plano('solid',k,-o*.7,L+o*.7,h+g,-.3,o,1)}
  const base=!k0&&st.base&&L>5,cols=repartir(st,L,frente),p0=base?1:k0
  for(const [j,c] of cols.entries()){
   const o=c.o??0,cP=c.p?rgb(c.p):cM,a=c.s,e=c.s+c.w,m=(a+e)/2,ini=k0?y0:alturaPiso(p0)-(p0?.05:0)
   if(o>.3){// cuerpo salido de arriba a abajo, con sus dos costados
    const A=a+.12,E=e-.12,y=k0?y0:alturaPiso(1)-.3,t=c.pico?h+.2:h-.35;cara(LAD(cP),cP,A,E,y,t,o);canto(LAD(cP),cP,A,0,o,y,t);canto(LAD(cP),cP,E,o,0,y,t);plano('solid',sombra(c.p??st.muro),A,E,y,0,o);plano('solid',cP,A,E,t,0,o,1)
   }else if(c.p||o)cara(LAD(cP),cP,a+(o?.05:0),e-(o?.05:0),ini,c.pico?h+.35:h-.05,o||.015)
   if(c.pico){const y=h+.35;pon(LAD(cP),[P(a+.05,y,o),P(m,y+.8,o),P(e-.05,y,o)],cP,[0,0,.3,.3,.6,0])}
   if(c.arco){// remate en medio punto, con su vidrio
    const y=h-.05,R=(e-a)/2-.05,q=o||.015;for(let i=0;i<4;i++){const g=Math.PI*(1-i/4),G=Math.PI*(1-(i+1)/4),f=(m1,k,z,d)=>pon(m1,[P(m+R*k*Math.cos(g),y,z),P(m+R*k*Math.cos(g),y+R*k*Math.sin(g),z),P(m+R*k*Math.cos(G),y+R*k*Math.sin(G),z),P(m+R*k*Math.cos(G),y,z)],d,m1==='glass'?[0,-1024,0,-1023,1,-1023,1,-1024]:L4);f('concretoFoto',1,q,cP);f('glass',.78,q+.03,rgb('#4c5a5e'))}
   }
   if(!c.v)continue
   const [k,ancho,y,alto]=c.v,w=min(ancho*c.k,c.w-.3)/2,H=o+.035
   // Con la opción `fino`: de ese piso para arriba, la columna es una sola pieza del material que pinta las ventanas, y el balcón no lleva costados.
   const D=op.fino??1e3,arriba=!c.b&&k1>max(D,p0)+1
   if(arriba){const d=max(D,p0),q=min(15,k1-d),U=serie*1024+384+j%5*3,V=(q+16)*512+(esLadrillo(cP)?4:7)*16+.25,O=o+.025;pon('urbano',[P(a,alturaPiso(d),O),P(a,alturaPiso(k1),O),P(e,alturaPiso(k1),O),P(e,alturaPiso(d),O)],cP,[U,V,U,V+q,U+1,V+q,U+1,V])}
   for(let f=p0;f<(arriba?max(D,p0):k1);f++){
    const Y=alturaPiso(f),primero=f===0;let l=Y+y,t=Y+y+alto
    if(primero){if(o>.3){pieza(k,m-w,m+w,Y+.9,Y+2.3,.035);continue}if(c.b)l=Y+.85}
    pieza(k,m-w,m+w,l,t,H+(c.p&&!o?.012:0))
    if(c.ante&&f)cara(LAD(rgb(c.ante)),rgb(c.ante),m-w-.08,m+w+.08,Y,Y+y-.04,(o||.015)+.015)
    if(c.caja&&f){const A=m-w-.18,E=m+w+.18,O=o+.42,cc=rgb(c.caja),q=Y+y;cara('ladrilloFoto',cc,A,E,q-.62,q,O);plano('solid',sombra(c.caja),A,E,q-.62,o,O);canto('ladrilloFoto',cc,A,o,O,q-.62,q);canto('ladrilloFoto',cc,E,O,o,q-.62,q);if(Y<3.5)plano('solid',cc,A,E,q,o,O,1)}
    if(c.b&&!primero){
     const {o:vuelo,c:col,m:macizo,curvo}=c.b,A=a+.1,E=e-.1,cc=rgb(col)
     const p=curvo?[[A,0],[A+(E-A)*.22,vuelo*.8],[E-(E-A)*.22,vuelo*.8],[E,0]]:[[A,vuelo],[E,vuelo]]
     const ff=macizo?'ladrilloFoto':'solid',y=Y-.22,T0=macizo?Y+.95:Y+.05
     const tramo=([s,o0],[S,o1])=>pon(ff,[P(s,y,o0),P(s,T0,o0),P(S,T0,o1),P(S,y,o1)],cc,[-s/3,y/3,-s/3,T0/3,-S/3,T0/3,-S/3,y/3])
     for(let i=1;i<p.length;i++){tramo(p[i-1],p[i]);if(!macizo)pon('carpinteria-media',[P(p[i-1][0],Y+.05,p[i-1][1]-.03),P(p[i-1][0],Y+1.02,p[i-1][1]-.03),P(p[i][0],Y+1.02,p[i][1]-.03),P(p[i][0],Y+.05,p[i][1]-.03)],rgb('#ffffff'),uvPieza('bme_b0'))}
     if(curvo)pon('solid',p.map(([s,o])=>P(s,y,o)),sombra(col),L4);else{plano('solid',sombra(col),A,E,y,0,vuelo);if(vuelo>.6&&(macizo||f<6)&&f<D){canto(ff,cc,A,0,vuelo,y,T0);canto(ff,cc,E,vuelo,0,y,T0)}}
    }
   }
  }
  if(!base)return
  // Primer piso: zócalo calado (ranuras), locales con vitrina, o plataforma maciza.
  if(st.base==='calada')for(let s=1,j=0;s<L-1&&j<34;s+=1.15,j++){const y=.75+(j%3)*.32;cara('solid',rgb('#26221f'),s,s+.16,y,y+1.1,.02)}
  else if(st.base==='locales'){const N=max(1,round(L/4.4));for(let j=0;j<N;j++)pieza('me_u3',L*j/N+.15,L*(j+1)/N-.15,.12,2.45,.04);cara('solid',rgb('#2f3233'),0,L,2.5,2.95,.12)}
  else{cara('ladrilloFoto',rgb(naranja),0,L,y0,PB-.1,.35);plano('solid',rgb('#b98a76'),0,L,PB-.1,0,.35,1);for(let s=2.5;s<L-2;s+=6)pieza('me_s1',s,s+1.3,.9,2.2,.38)}
 }
}

// --- Casas ---
// Villa blanca de teja con culata de madera y vidrio al frente, o hilera de ladrillo de cubierta empinada con buhardillas.
export function casa(b,n,id,[fila,pisos,ring,cod,frente,techos],altura,T,mats){
 const rgb=c=>new T.Color(c),azar=abs(+id*7919)%97/97,cM=rgb(fila?naranja:['#ece8dc','#e6dcc4','#efece4','#e9e4d6'][floor(azar*4)]),madera=rgb('#4f2f20'),ls=lados(ring),q=ls[frente]
 let hondo=1e9;for(const l of ls)hondo=min(hondo,altura(l.x,l.z))
 const piso=altura(q.x+q.u*q.L/2,q.z+q.v*q.L/2)+.15,suelo=hondo-piso-.4,y1=PB-.2+(pisos-1)*2.55,pend=fila?.85:.5,piel=fila?'ladrilloFoto':'concretoFoto'
 const pon=(m,p,c,uv,no)=>b.face(m,p.map(([x,y,z])=>[x,y-altura(x,z),z]),c,uv,no)
 for(const l of ls){
  const {L,x,z,u,v,i}=l,F=cod[i];if(L<.06)continue
  const P=(s,y,o=0)=>[x+u*s+v*o,piso+y,z+v*s-u*o],cara=(m,c,a,e,g,h,o=0)=>pon(m,[P(a,g,o),P(a,h,o),P(e,h,o),P(e,g,o)],c,[-a/3,g/3,-a/3,h/3,-e/3,h/3,-e/3,g/3]),pieza=(k,s,w,g,h,o=.03)=>pon('carpinteria-media',[P(s-w/2,g,o),P(s-w/2,h,o),P(s+w/2,h,o),P(s+w/2,g,o)],rgb('#ffffff'),uvPieza(k))
  if(n<2||F<2||L<2){const U=2048+(F&&L>2?256:512)+128,B=max(1,round(L/3.2)),V=(pisos+16)*512+(fila?4:7)*16+.25;pon('urbano',[P(0,suelo),P(0,y1),P(L,y1),P(L,suelo)],cM,[U,V,U,V+pisos,U+B,V+pisos,U+B,V]);continue}
  cara(piel,cM,0,L,suelo,y1)
  if(fila){const N=max(1,round(L/6.4)),g=L/N;for(let j=0;j<N;j++){const s=(j+.5)*g;pieza('me_p2',s-g*.3,1.1,.05,2.15);pieza('me_u1',s+g*.12,min(2.6,g*.5),.7,2.1);pieza('me_u1',s-g*.22,min(2.3,g*.4),PB+.4,PB+1.75);pieza('me_u1',s+g*.24,min(2.3,g*.4),PB+.4,PB+1.75)}continue}
  if(i!==frente||L<4.2){const N=max(1,round(L/4));for(let k=0;k<pisos;k++)for(let j=0;j<N;j++)pieza('me_s1',(j+.5)*L/N,min(1.4,L/N-.5),k*2.6+.8,k*2.6+2.1);continue}
  // Cuerpo salido con la culata; al lado, puerta, garaje de reja y ventana del segundo piso.
  const w=min(4.4,L*.52),mano=azar<.5,a=mano?.1:L-w-.1,e=a+w,m=(a+e)/2,o=.5,r=mano?(e+L)/2:a/2,libre=L-w-.2,alto=w*.5*.72
  cara(piel,cM,a,e,suelo,y1,o);for(const [s,g,h] of [[a,0,o],[e,o,0]])pon(piel,[P(s,suelo,g),P(s,y1,g),P(s,y1,h),P(s,suelo,h)],cM,[0,0,0,1,.2,1,.2,0])
  pieza('me_u1',m,min(2.8,w-.9),.7,2.1,o+.03);if(pisos>1)pieza('me_u1',m,min(3,w-.8),PB+.15,PB+1.75,o+.03)
  pon('glass',[P(a+.35,y1+.02,o+.02),P(m,y1+alto-.2,o+.02),P(e-.35,y1+.02,o+.02)],rgb('#4c5a5e'),[0,-1024,.5,-1023,1,-1024])
  for(const s of [-1,1]){const E=m+s*(w/2+.35),p=[P(E,y1-.28,o+.35),P(E,y1-.02,o+.35),P(m,y1+alto+.22,o+.35),P(m,y1+alto-.06,o+.35)];pon('solid',s<0?p:p.reverse(),madera,L4)
   const t=[P(E,y1-.03,o+.35),P(E,y1-.03,-1.6),P(m,y1+alto+.2,-1.6),P(m,y1+alto+.2,o+.35)];pon(hoja('teja'),s>0?t.reverse():t,rgb('#e8b89c'),uvDe('teja',[0,0,2.4,0,2.4,w*.6,0,w*.6]))}
  for(const [s,g] of [[m,.07],[m-w*.2,.05],[m+w*.2,.05]])cara('solid',madera,s-g,s+g,y1,y1+alto*(s===m?1:.55),o+.05)
  cara('solid',madera,a,e,y1-.16,y1+.04,o+.06)
  if(libre>2.4){pieza('me_p0',mano?e+.75:a-.75,1.1,.05,2.15);if(libre>4.2)pieza('bme_q0',r+(mano?.7:-.7),2.6,.05,2.2);if(pisos>1)pieza('me_s1',r,1.5,PB+.3,PB+1.6)}
 }
 // Tejados a dos aguas sobre los rectángulos de la huella; en la hilera, con una buhardilla por casa.
 const teja=fila?'me_tejaRoja':'teja',C=rgb(fila?'#ffe2d0':['#f0cdb8','#ffffff','#e2bda6'][floor(azar*3)]),lejos=n<2
 const p=[];for(let i=0;i<ring.length;i+=2)p.push(new T.Vector2(ring[i],ring[i+1]))
 for(const t of T.ShapeUtils.triangulateShape(p,[])){const g=t.map(i=>p[i]);if((g[1].x-g[0].x)*(g[2].y-g[0].y)-(g[1].y-g[0].y)*(g[2].x-g[0].x)>0)g.reverse();pon('urbano',g.map(v=>[v.x,piso+y1+.02,v.y]),rgb('#a58a78'),[0,-2,0,-2,0,-2])}
 for(const [j,[x,z,u,v,A,B]] of techos.entries()){
  const giro=!fila&&B>A,[a,c,U,W]=giro?[B,A,-v,u]:[A,B,u,v],e=lejos?.15:.4,h=min(c*pend,fila?3.4:2.6),k=h/c,Q=(s,t,y)=>[x+U*s-W*t,piso+y1+.04+y,z+W*s+U*t],l=hypot(c+e,h+e*k),X=a+.2
  for(const s of [-1,1]){
   const g=[Q(-X*s,-(c+e)*s,-e*k),Q(-X*s,0,h),Q(X*s,0,h),Q(X*s,-(c+e)*s,-e*k)];if(lejos)pon('urbano',g,rgb('#a8604a'),[0,-9,0,-8,a*3,-8,a*3,-9]);else pon(hoja(teja),g,C,uvDe(teja,[0,0,0,l,2*X,l,2*X,0]))
   pon(lejos?'urbano':piel,[Q(a*s,-c*s,-.03),Q(a*s,0,h-.03),Q(a*s,c*s,-.03)],cM,lejos?[0,-2,0,-2,0,-2]:[0,0,c/3,h/3,2*c/3,0])
   if(fila&&!lejos)for(let N=max(1,round(2*a/6.4)),i=0;i<N;i++){
    const m=(-a+(i+.5)*2*a/N)*s,t=-(c*.62)*s,yy=h*.38,D=(d,T0,y)=>Q(m+d*s,T0,y),f=t+c*.42*s
    pon('carpinteria-media',[D(-1,t,yy),D(-1,t,yy+1.25),D(1,t,yy+1.25),D(1,t,yy)],rgb('#ffffff'),uvPieza('me_u1'));pon(hoja(teja),[D(-1.25,t-.25*s,yy+1.22),D(-1.25,f,yy+1.5),D(1.25,f,yy+1.5),D(1.25,t-.25*s,yy+1.22)],C,uvDe(teja,[0,0,0,1.6,2.5,1.6,2.5,0]))
    for(const d of [-1,1])pon('solid',d<0?[D(-1,t,yy),D(-1,f,yy+1.4),D(-1,t,yy+1.25)]:[D(1,t,yy),D(1,t,yy+1.25),D(1,f,yy+1.4)],cM,[0,0,1,0,1,1])
   }
  }
  if(!j&&!fila&&n===2&&azar>.3){const [cx,cy,cz]=Q(a*.55,c*.4,h+.4);b.box('ladrilloFoto',rgb(naranja),cx,cy-altura(cx,cz),cz,.75,1.9,.6,atan2(W,U))}
 }
}

// --- Cerramientos de conjunto ---
// h murete, m color; r color de la reja y R su remate; s alto del seto y so cuánto se mete detrás de la reja; pil machones cada tantos metros.
export const estilosCierre={
 seto:{h:0,s:1.8},setoalto:{h:0,s:1.95},verde:{h:.45,m:'#8a4a38',r:'#2c5c44',R:2.3,s:1.9},verdegris:{h:.12,m:'#a7a59c',r:'#3f4d47',R:2.5},
 negra:{h:.55,m:naranja,r:'#1d1f21',R:2.2},setonegra:{h:.12,m:'#a7a59c',r:'#1d1f21',R:2.3,s:1.7},blanca:{h:.55,m:'#9c5543',r:'#e6e4dc',R:2.1,pil:9},
 gris:{h:.5,m:'#c4935c',r:'#8d9194',R:1.9},rustico:{h:2.1,m:'#c9bc9c',r:'#1d1f21',R:3.1},villa:{h:.5,m:naranja,r:'#1d1f21',R:1.8,pil:4.5},alto:{h:1.3,m:rojo,r:'#2a2422',R:2.7},azul:{h:.4,m:rojo,r:'#2747a0',R:2.1,s:1.3}}
export function cerca(b,n,[estilo,x,z,X,Z],T,mats){
 if(!n)return
 const e=estilosCierre[estilo],L=hypot(X-x,Z-z);if(n<2&&L<5)return
 const u=(X-x)/L,v=(Z-z)/L,N=ceil(L/(n===2?10:40)),rgb=c=>new T.Color(c),Q=(s,y,o)=>[x+u*s+v*o,y,z+v*s-u*o]
 const cm=e.m&&rgb(e.m),mat=e.m&&(esLadrillo(cm)?'ladrilloFoto':'concretoFoto'),blanco=rgb('#ffffff'),hojas=rgb('#8f9a86')
 for(let k=0;k<N;k++){
  const a=L*k/N,g=L*(k+1)/N
  if(e.h>.2&&(n===2||!e.r||e.h>1)){
   b.face(mat,[Q(a,-.3,.12),Q(a,e.h,.12),Q(g,e.h,.12),Q(g,-.3,.12)],cm,[-a/3,0,-a/3,(e.h+.3)/3,-g/3,(e.h+.3)/3,-g/3,0])
   if(n===2){b.face(mat,[Q(g,-.3,-.12),Q(g,e.h,-.12),Q(a,e.h,-.12),Q(a,-.3,-.12)],cm,[g/3,0,g/3,(e.h+.3)/3,a/3,(e.h+.3)/3,a/3,0]);b.face('solid',[Q(a,e.h,.14),Q(a,e.h,-.14),Q(g,e.h,-.14),Q(g,e.h,.14)],cm,L4)}
  }
  if(e.s){// seto podado: cara, copete y, de cerca, la espalda
   // Copete irregular: cada punta del tramo sube o baja hasta un palmo, y la siguiente empieza donde ésta termina.
   const f=e.r?-.12:.3,F=f-.9,copete=t=>{const [q,,w]=Q(t,0,0);return e.s+.2*Math.sin(q*1.7+w*2.3)+.1*Math.sin(q*.6-w*1.1)},A=copete(a),G=copete(g),l=min(e.h,.3)-.3,uv=p=>uvDe('me_seto',p)
   b.face(hoja('me_seto'),[Q(a,l,f),Q(a,A,f),Q(g,G,f),Q(g,l,f)],[hojas,blanco,blanco,hojas],uv([-a,l,-a,A,-g,G,-g,l]))
   b.face(hoja('me_seto'),[Q(a,A,f),Q(a,A-.12,F),Q(g,G-.12,F),Q(g,G,f)],blanco,uv([a,0,a,.9,g,.9,g,0]))
   if(n===2)b.face(hoja('me_seto'),[Q(g,l,F),Q(g,G-.12,F),Q(a,A-.12,F),Q(a,l,F)],[hojas,blanco,blanco,hojas],uv([g,l,g,G,a,A,a,l]))
  }
  if(!e.r)continue
  const c=rgb(e.r),H=e.R-e.h
  if(mats.cerca){// barrotes calculados en el sombreador de cerramientos.js, con su travesaño
   const p=[Q(a,e.h,0),Q(g,e.h,0),Q(g,e.R,0),Q(a,e.R,0)];b.face('cerca',p,c,[a+32,0,g+32,0,g+32,H,a+32,H])
   if(n===2)b.face('cerca',[Q(a,e.R-.35,-.01),Q(g,e.R-.35,-.01),Q(g,e.R-.1,-.01),Q(a,e.R-.1,-.01)],c,[a+32,32,g+32,32,g+32,32.25,a+32,32.25])
  }else{const M=max(1,round((g-a)/2.6)),w=(g-a)/M,k=e.r>'#c'?'bme_r1':'bme_r0';for(let i=0;i<M;i++){const s=a+i*w;b.face('carpinteria-media',[Q(s,e.h,0),Q(s,e.R,0),Q(s+w,e.R,0),Q(s+w,e.h,0)],blanco,uvPieza(k))}}
 }
 if(e.pil&&n===2)for(let s=.3,M=max(1,round(L/e.pil)),i=0;i<=M;i++){const [px,,pz]=Q(min(L-.3,s+i*(L-.6)/M),0,0);b.box(mat,cm,px,e.R/2-.1,pz,.5,e.R+.2,.5,atan2(v,u))}
}
// Portería: machones, portón corrido a un lado, talanquera levantada y, si el conjunto la tiene, caseta con vidrio y losa.
export function porteria(b,n,[estilo,x,z,u,v,caseta],T,mats){
 if(n<2&&!caseta||!n)return
 const e=estilosCierre[estilo],rgb=c=>new T.Color(c),g=atan2(v,u),c=rgb(e.m??naranja),mat=esLadrillo(c)?'ladrilloFoto':'concretoFoto',Q=(s,y,o)=>[x+u*s-v*o,y,z+v*s+u*o] // o hacia adentro
 if(n===2)for(const s of [-3.05,3.05]){const [px,,pz]=Q(s,0,0);b.box(mat,c,px,1.15,pz,.45,2.7,.45,g)}
 const p=[Q(-6,.05,.28),Q(-6,2.2,.28),Q(-3,2.2,.28),Q(-3,.05,.28)];b.face('carpinteria-media',p,rgb('#ffffff'),uvPieza(e.r>'#c'?'bme_q1':'bme_q0'))
 b.face('pavers',[Q(-2.8,.3,-.3),Q(2.8,.3,-.3),Q(2.8,.3,4),Q(-2.8,.3,4)].reverse(),rgb('#e8d6c8'),[0,0,0,2.1,2.1,2.1,2.1,0])
 if(!caseta)return
 const q=1.25,C=(a,y,o)=>Q(5+a,y,2.6+o),lad=[[q,-q,-q,-q],[-q,-q,-q,q],[-q,q,q,q],[q,q,q,-q]],vidrio=rgb('#50636a'),muro=esLadrillo(c)?c:rgb(naranja)
 for(const [a,o,A,O] of lad){
  b.face('ladrilloFoto',[C(a,-.4,o),C(a,1,o),C(A,1,O),C(A,-.4,O)],muro,[0,0,0,.45,.8,.45,.8,0]);b.face('glass',[C(a,1,o),C(a,2.3,o),C(A,2.3,O),C(A,1,O)],vidrio,[2,-1024,2,-1023,0,-1023,0,-1024])
 }
 const [cx,,cz]=C(0,0,0);b.box('solid',rgb('#5b5f61'),cx,2.42,cz,3.3,.26,3.3,g)
 if(n<2)return
 const [tx,,tz]=Q(2.5,0,1.4);b.box('solid',rgb('#e2b322'),tx,.75,tz,.3,1,.3,g);for(let k=0;k<4;k++)b.box('solid',rgb(k%2?'#f2f0ea':'#d8452a'),tx,1.6+k*.8,tz,.09,.8,.06,g)
}
// Parroquia Santa María del Camino, Cl. 138 # 58D-19 (ene 2025): alas de ladrillo con vanos blancos, frente blanco
// con puerta dorada, escalinata y alero oscuro, y cubierta ochavada de teja con linterna.
const parroquia={id:2212120065,celda:'-16_-17',a:[-4062.3,-4360.6],b:[-4018.7,-4366.7],fondo:26.4}
function dibujarParroquia(b,n,altura,T){
 const {a:[x,z],b:[X,Z],fondo:D}=parroquia,L=hypot(X-x,Z-z),u=(X-x)/L,v=(Z-z)/L,Y=altura((x+X)/2,(z+Z)/2)+.15,rgb=c=>new T.Color(c)
 // s de occidente a oriente, o hacia la 138: el frente se mira hacia el sur.
 const P=(s,y,o)=>{const q=x+u*s+v*o,w=z+v*s-u*o;return [q,Y+y-altura(q,w),w]},cara=(m,c,p,uv=L4)=>b.face(m,p.map(q=>P(...q)),rgb(c),uv)
 const pared=(m,c,s0,o0,s1,o1,l,h)=>{const w=hypot(s1-s0,o1-o0)/3;cara(m,c,[[s0,l,o0],[s0,h,o0],[s1,h,o1],[s1,l,o1]],[0,l/3,0,h/3,-w,h/3,-w,l/3])}
 const lad='#a96a50',bl='#e6e4dd',A=14,E=L-14,h=9
 pared('ladrilloFoto',lad,0,0,A,0,-1,h);pared('ladrilloFoto',lad,E,0,L,0,-1,h);pared('concretoFoto',bl,A,-1.8,E,-1.8,-1,h+2);pared('ladrilloFoto',lad,A,0,A,-1.8,-1,h);pared('ladrilloFoto',lad,E,-1.8,E,0,-1,h)
 pared('ladrilloFoto',lad,L,0,L,-D,-1,h);pared('ladrilloFoto',lad,L,-D,0,-D,-1,h);pared('ladrilloFoto',lad,0,-D,0,0,-1,h)
 cara('urbano','#a35a42',[[0,h,0],[0,h,-D],[L,h,-D],[L,h,0]],[0,-2,0,-2,0,-2,0,-2])
 // Ochavo: tambor blanco, ocho faldones de teja y linterna.
 const N=8,cx=L/2,cz=-D/2,p=(i,r,y)=>{const t=(i+.5)*Math.PI/4;return [cx+r*Math.cos(t),y,cz+r*Math.sin(t)]}
 for(let i=0;i<N;i++){const j=i+1;cara('concretoFoto',bl,[p(j,11.5,h),p(j,11.5,h+1.8),p(i,11.5,h+1.8),p(i,11.5,h)].reverse(),L4);cara(n===2?hoja('teja'):'urbano',n===2?'#ffffff':'#a8604a',[p(j,12.3,h+1.6),p(j,2,h+6),p(i,2,h+6),p(i,12.3,h+1.6)].reverse(),n===2?uvDe('teja',[0,0,3.5,10,5.5,10,9,0]):[0,-9,0,-8,9,-8,9,-9]);cara('concretoFoto',bl,[p(j,2,h+5.9),p(j,2,h+7.2),p(i,2,h+7.2),p(i,2,h+5.9)].reverse(),L4);cara('solid','#4a4644',[p(j,2.3,h+7.2),[cx,h+8.4,cz],p(i,2.3,h+7.2)].reverse(),[0,0,.5,1,1,0])}
 if(!n)return
 cara('solid','#33363a',[[A-.6,h+2.3,.6],[A-.6,h+2.7,-4],[E+.6,h+2.7,-4],[E+.6,h+2.3,.6]]);cara('solid','#26282b',[[A-.6,h+2,.6],[A-.6,h+2.3,.6],[E+.6,h+2.3,.6],[E+.6,h+2,.6]]);cara('solid','#5b5d5e',[[A-.6,h+2,-1.9],[A-.6,h+2,.6],[E+.6,h+2,.6],[E+.6,h+2,-1.9]])
 pared('solid','#1f2124',cx-2.6,-1.72,cx+2.6,-1.72,.9,6.2);pared('solid','#b08a3a',cx-1.9,-1.66,cx+1.9,-1.66,.9,5.6)
 for(let i=0;i<5;i++){const y=.9-i*.18,o=-1.2+i*.36;cara('solid','#8d8c88',[[cx-4,y,o],[cx-4,y,o-.36],[cx+4,y,o-.36],[cx+4,y,o]]);cara('solid','#77766f',[[cx-4,y-.18,o],[cx-4,y,o],[cx+4,y,o],[cx+4,y-.18,o]])}
 cara('solid','#8d8c88',[[cx-4,.9,-1.5],[cx-4,.9,-1.8],[cx+4,.9,-1.8],[cx+4,.9,-1.5]])
 if(n===2){for(const [q,w] of [[cx,.09]]){pared('solid','#2a2c2e',q-w,-1.7,q+w,-1.7,6.9,9.4);pared('solid','#2a2c2e',q-.7,-1.7,q+.7,-1.7,8.4,8.58)}
  for(const s of [2.6,7,11.4,E+2.6,E+7,E+11.4])for(const y of [1.1,5.2]){pared('solid','#e9e7e0',s-1.15,.02,s+1.15,.02,y-.2,y+2.6);b.face('carpinteria-media',[P(s-.9,y,.05),P(s-.9,y+2.4,.05),P(s+.9,y+2.4,.05),P(s+.9,y,.05)],rgb('#ffffff'),uvPieza('me_u3'))}}
}
// Juegos infantiles y bancas de los parques: [x, z, rumbo].
export function juegos(b,x,z,a,T){
 const c=q=>new T.Color(q),u=Math.cos(a),v=Math.sin(a),caja=(q,s,y,o,w,h,d,g=0)=>b.box('solid',c(q),x+u*s-v*o,y,z+v*s+u*o,w,h,d,a+g),palo=(q,p,r,g=.045)=>b.rod('solid',c(q),[x+u*p[0]-v*p[2],p[1],z+v*p[0]+u*p[2]],[x+u*r[0]-v*r[2],r[1],z+v*r[0]+u*r[2]],g,g,5)
 const suelo=[[-5,-3.4],[5,-3.4],[5,3.4],[-5,3.4]].map(([s,o])=>[x+u*s-v*o,.24,z+v*s+u*o]);b.face('solid',suelo.reverse(),c('#4f86a8'),L4)
 // Torre con tobogán.
 for(const s of [-3.6,-2.2])for(const o of [-.7,.7])palo('#c9462f',[s,0,o],[s,2.7,o],.06)
 caja('#e2b23a',-2.9,1.35,0,1.5,.1,1.5);caja('#2f8a55',-2.9,2.75,0,1.8,.12,1.8)
 const q=[[-2.1,1.4,-.4],[-2.1,1.4,.4],[.4,.35,.4],[.4,.35,-.4]].map(([s,y,o])=>[x+u*s-v*o,y,z+v*s+u*o]);b.face('solid',q,c('#e2622f'),L4);palo('#e2622f',[-2.1,1.5,-.4],[.4,.45,-.4]);palo('#e2622f',[-2.1,1.5,.4],[.4,.45,.4])
 // Columpio.
 for(const s of [1.6,4.4])for(const o of [-.9,.9])palo('#2f6fa8',[s,0,o],[s,2.3,0],.05);palo('#2f6fa8',[1.6,2.3,0],[4.4,2.3,0],.05)
 for(const s of [2.4,3.6]){caja('#2b2d2f',s,.55,0,.5,.05,.25);for(const d of [-.22,.22])palo('#8d9194',[s+d,.55,0],[s+d,2.3,0],.012)}
 for(const s of [-3,2.6]){caja('#80604a',s,.46,4.3,1.8,.07,.42);caja('#80604a',s,.78,4.52,1.8,.34,.06);for(const d of [-.75,.75])caja('#45484a',s+d,.22,4.3,.08,.44,.4)}
}
export function* dibujar(b,t,n,d,altura,T,mats){
 if(!hayLamina('-media'))return
 materialesFamilia(T,mats)
 for(const [id,f] of Object.entries(torres[t.id]??{})){torre(b,n,id,f,altura,T,mats);yield}
 for(const [id,f] of Object.entries(casas[t.id]??{})){casa(b,n,id,f,altura,T,mats);yield}
 if(t.id===parroquia.celda)dibujarParroquia(b,n,altura,T)
 if(n===2)for(const j of parques[t.id]??[])juegos(b,...j,T)
 let k=0;for(const l of cierres[t.id]??[]){cerca(b,n,l,T,mats);if(++k%12===0)yield}
 for(const p of porterias[t.id]??[])porteria(b,n,p,T,mats)
}
