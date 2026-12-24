// Colina Campestre centro, de la 138 a la 146: conjuntos de torres, bloques e hileras con su cierre, portería, patios,
// parqueaderos y árboles, y el Círculo de Suboficiales. Usa las piezas de colina.js; aquí van los tipos propios, las
// cubiertas a dos aguas y el club. Fichas en source/colinaCentro/fichas.py, que `source/colina/datos.py colinaCentro`
// convierte en colinaCentroDatos.js.
import {torres,cierres,porterias,asfaltos,adoquines,parques,prados,cupos,arboles} from './colinaCentroDatos.js'
import {tipos,estilosCierre,torre,cerca,porteria,juegos,alturaPiso,prepararCelda} from './colina.js'
import {materialesFamilia,hayLamina} from './casasPopulares.js'
import {pieles} from './casasPieles.js'
import {cupo} from './cupos.js'
const {hypot,max,round,abs,atan2,sin,cos,PI}=Math,L4=[0,0,0,1,1,1,1,0]
export {prepararCelda}
export const celdas=[...new Set([torres,cierres,asfaltos,arboles].flatMap(Object.keys))]
export const sustituye=(id,celda)=>!!torres[celda]?.[id]&&hayLamina('-media')
export const parqueaderos=[{id:'predio.colinaCentro',cupos:cupos.map(([x,z,a],i)=>cupo(x,z,a,{ocupado:(i*29+round(abs(x+z)))%23<14}))}]
export function arboladoOnce(id,d){
 for(const a of arboles[id]??[])if(!d[3].some(([x,z])=>(x-a[0])**2+(z-a[1])**2<9))d[3].push([...a])
 if(!d[2].some(z=>z[3]==='colinaCentro'))for(const [t,l,piso] of [[1,prados,'prado'],[5,asfaltos,'asfalto'],[5,adoquines,'colina']])for(const r of l[id]??[]){const p=[];for(let i=0;i<r.length;i+=2)p.push([r[i],r[i+1]]);d[2].push([t,p,piso,'colinaCentro'])}
}
export function murosInstitucionales(id,rect){
 for(const [,x,z,X,Z] of cierres[id]??[])rect((x+X)/2,(z+Z)/2,hypot(X-x,Z-z),.3,atan2(Z-z,X-x),0,false)
 for(const [,x,z,u,v,caseta] of porterias[id]??[])if(caseta)rect(x+u*5-v*2.6,z+v*5+u*2.6,2.6,2.6,atan2(v,u),0,false)
 if(id===carpa.celda)for(const [x,z] of carpa.apoyos)rect(x,z,.5,.5,0,0,false)
}

// --- Tipos propios: mismas columnas que en colina.js ---
const lad='#a3654c',claro='#b08467',rojo='#985241',crema='#d6cab0',ocre='#bfa580',gris='#9a9c9b',losa='#c6c4bb'
const v=(w,pieza,ancho,y=.85,alto=1.45,o={})=>({w,v:[pieza,ancho,y,alto],...o}),muro=(w,o={})=>({w,...o}),bal=(w,pieza,ancho,b,o={})=>({w,v:[pieza,ancho,.06,2.2],b,...o})
const propios={
 ccMirador:{muro:'#ad7c60',largo:[v(2.4,'me_u0',1.9,.85,1.45,{ante:'#dedbd3'}),bal(3.6,'me_u3',2.9,{o:1,c:'#d3d0c6'},{p:'#d3d0c6',o:.28}),muro(1.1,{p:'#6d4b3e'}),v(2.4,'me_u0',1.9,.85,1.45,{ante:'#dedbd3'})],corto:[v(4.4,'me_s2',.7,1.1,1)],pretil:.9},
 ccCatalina:{muro:'#a4644b',largo:[bal(2.6,'me_u3',2,{o:1,c:'#93938c'}),v(2.8,'me_u0',1.9),bal(4,'me_u3',3.3,{o:1.1,c:'#93938c'}),bal(4,'me_u3',3.3,{o:1.1,c:'#93938c'}),v(2.8,'me_u0',1.9)],corto:[v(3.4,'me_s0',1.3)],pretil:1.1,atico:'#8f8c84'},
 ccArcos:{muro:lad,largo:[v(3,'me_s1',1.1,1,1.2),v(3.4,'me_u0',2.4,.85,1.45,{p:ocre,o:.45,arco:1}),v(3,'me_s2',.7,1.2,.8)],corto:[v(3.6,'me_s1',1.2)],pretil:.5,cubierta:'#77736d'},
 ccLorenzo:{muro:'#9e5d49',largo:[v(2.6,'me_s1',1.3),v(2.6,'me_u0',1.8,.85,1.45,{p:'#d9d7cf'}),v(3,'me_s1',1.5),muro(1)],corto:[v(3.8,'me_s1',1.3)],pretil:.5,cubierta:'#bdbbb5'},
 ccArena:{muro:'#b9aa8a',largo:[v(2.8,'me_u0',2.1,.85,1.45,{ante:'#dcd8cc'}),v(2.4,'me_s0',1.3),v(2.8,'me_u0',2.1,.85,1.45,{ante:'#dcd8cc',o:.4,p:'#c4b698',pico:1}),muro(1.3)],corto:[v(3.6,'me_s0',1.3)],pretil:.1,aguas:.4,cubierta:'#6f8f88',lamina:'zinc',teja:'#5f8780'},
 ccAlameda:{muro:lad,largo:[v(2.8,'me_u1',1.9,.8,1.35,{p:ocre}),v(3.2,'me_s0',1.6),v(3.4,'me_u0',2.2,.85,1.45,{p:ocre,o:.45,pico:1}),v(2.6,'me_s0',1.5)],corto:[v(3.6,'me_s1',1.4)],pretil:.1,aguas:.4,cubierta:'#4f7d77',lamina:'zinc',teja:'#437a73'},
 ccQuintas:{muro:'#a86a52',largo:[v(2.7,'me_s1',1.7),bal(3,'me_u3',2.1,{o:.6,c:crema},{o:.35,pico:1}),v(2.7,'me_s1',1.7)],corto:[v(3.6,'me_s1',1.3)],pretil:.15,aguas:.42},
 ccImoval:{muro:'#a4654d',largo:[v(3.6,'me_u0',3,.95,1.3),v(2,'me_s2',.7,1.2,.8)],corto:[v(3,'me_u0',1.8)],pretil:.7},
 ccAtenas:{muro:'#a5694f',largo:[v(3,'me_s1',1.5,.85,1.45),v(2,'me_s1',1,.95,1.2,{p:ocre}),bal(3.3,'me_u3',2.7,{o:.12,c:crema},{p:crema})],corto:[v(3,'me_s1',1.2),v(3,'me_s1',1.6)],pretil:.6},
 ccEucaliptos:{muro:'#a5694f',largo:[v(2.4,'me_s0',1.4),v(2.2,'me_s0',1.3,.85,1.45,{p:gris}),v(2.4,'me_s0',1.4),v(2.2,'me_s0',.9,1,1.2,{p:gris})],corto:[v(3,'me_s0',1.4)],pretil:.6,cubierta:'#8f5a4c'},
 ccUrapanes:{muro:claro,largo:[v(3,'me_s1',1.6),v(3.4,'me_u0',2.1,.85,1.4,{p:crema,o:.5,pico:1}),v(3,'me_s1',1.4)],corto:[v(3.4,'me_s1',1.5)],pretil:.15,aguas:.4},
 ccAthenas:{muro:'#a05f49',largo:[v(3.2,'me_u0',2.4),v(1.9,'me_s0',.8,1,1.1,{p:crema}),v(2.8,'me_s0',1.6)],corto:[v(3.2,'me_s0',1.4)],pretil:.8},
 ccAcropolis:{muro:'#9c5641',largo:[v(2.4,'me_s0',1.1),v(1.8,'me_s0',.8,.7,1.6,{p:crema}),v(2.4,'me_s0',1.1),v(3,'me_u3',2.3)],corto:[v(2.8,'me_s0',1.2)],pretil:1,cubierta:'#8d4b40'},
 ccApolo:{muro:rojo,largo:[v(3.4,'me_u0',2.6,.8,1.4,{o:.45}),v(2.2,'me_s0',1.2,.85,1.4,{ante:crema}),bal(3,'me_u3',2.3,{o:1,c:'#cabd9f',curvo:1})],corto:[v(3.2,'me_u0',2.4,.8,1.4,{o:.45}),bal(2.8,'me_u3',2.1,{o:1,c:'#cabd9f'})],pretil:.7,buitron:rojo,sube:1},
 ccLocal:{muro:'#cfc9ba',largo:[v(4,'me_u3',3.5,.6,1.7)],corto:[v(4,'me_u3',3.3,.6,1.7)],pretil:.6,base:'locales',cubierta:'#5b8078'},
 ccSevilla:{muro:claro,largo:[v(3,'me_s1',1.6),v(3.4,'me_u1',2,.8,1.4,{o:.5,pico:1}),v(2.6,'me_s1',1.2)],corto:[v(3.4,'me_s1',1.4)],pretil:.15,aguas:.45},
 ccBosques:{muro:'#ab775c',largo:[v(2.6,'me_s1',1.3),v(3.4,'me_u3',2.6,.8,1.4),bal(2.6,'me_s1',1.6,{o:.7,c:'#ab775c',m:1}),v(3.4,'me_u3',2.6,.8,1.4)],corto:[v(3.2,'me_s1',1),v(2.6,'me_s1',1.2)],pretil:.6,sube:1,cubierta:'#8d4b40'},
 ccSurala:{muro:'#a05b45',largo:[v(3.6,'me_u3',2.9,.8,1.45),v(2.6,'me_s1',1.8,.8,1.45),v(2.4,'me_u1',1.6,.9,1.1)],corto:[v(3.2,'me_s1',1.5)],pretil:.6,sube:1,cubierta:'#c4c1ba'},
 ccSegovia:{muro:'#ae7c60',largo:[v(2.6,'me_s1',1.4),v(2.6,'me_u1',1.9,.7,1.6,{o:.45}),v(1.6,'me_s2',.7,1,1),bal(2.6,'me_s1',1.7,{o:.12,c:'#8b6a58'}),v(2.4,'me_s1',1.2)],corto:[v(3,'me_s1',1.4)],pretil:.7,sube:1},
 ccCasigua:{muro:'#8d5c4a',largo:[v(3.6,'me_u3',3.2,.6,1.75,{p:'#dddbd3'}),v(3.6,'me_u3',3.2,.6,1.75,{p:'#dddbd3'}),muro(1.5,{o:.4})],corto:[v(3.2,'me_s1',1.5)],pretil:.6,buitron:'#a9a8a3'},
 ccNogales:{muro:'#a15b45',largo:[v(1.9,'me_s0',.8,1,1),v(2.4,'me_s0',1.5),v(3.2,'me_u0',2.6),v(1.7,'me_s0',.8,1,1),muro(1.3,{p:'#54585b'})],corto:[v(3,'me_s0',1.3)],pretil:.8},
 ccHierro:{muro:'#ab7457',largo:[v(3.2,'me_u1',2.4,.85,1.4),v(2,'me_s1',1,.85,1.4),v(2.6,'me_s1',1.7,.85,1.4,{o:.45})],corto:[v(3.2,'me_s1',1.4)],pretil:.9,sube:1},
 ccCasiguaAlto:{muro:'#a36c55',largo:[v(3,'me_s1',1.9),v(2.6,'me_u0',1.8,.9,1.3,{p:'#dedcd5'}),v(2.6,'me_u0',1.8,.9,1.3,{p:'#dedcd5'}),v(3,'me_s1',1.9)],corto:[v(3,'me_s1',1.6)],pretil:.8,cubierta:'#6f8a68'},
 ccTeresa:{muro:'#a2614a',largo:[v(3.4,'me_u3',2.8,.8,1.4),muro(.9,{p:'#3d5191',o:.32}),v(3.2,'me_u1',2.5,.8,1.5),muro(1.2,{p:'#989a9a',o:.5})],corto:[v(3.6,'me_s1',1)],pretil:.15,aguas:.36},
 ccPaula:{muro:'#a5664e',dos:[gris,9],largo:[v(2.8,'me_s0',1.8),bal(3,'me_u3',2.3,{o:.9,c:'#8c9093'}),v(2.6,'me_s0',1.3,.85,1.45,{p:'#a9abab'}),v(2,'me_s0',.8,1,1.1,{p:'#a9abab'})],corto:[v(3.2,'me_s0',1.3)],pretil:.8},
 ccLibertadores:{muro:'#cdbd98',largo:[v(3.4,'me_u3',2.7,.9,1.35,{ante:'#985c47',o:.35}),v(2.3,'me_s1',1.5,.9,1.35,{ante:'#985c47'}),v(2.3,'me_s1',1.5,.9,1.35,{ante:'#985c47'})],corto:[v(6,'me_s2',.7,.95,1.2,{ante:'#985c47'})],pretil:.45,cubierta:'#c9c7c1'},
 ccTrigales:{muro:'#9c5b46',largo:[v(3,'me_s1',1.7),v(2.6,'me_s1',1.3),muro(.7,{p:'#c39a55',o:.55})],corto:[v(4,'me_s1',1.5),muro(1.2)],pretil:.15,aguas:.42,doble:1},
 ccAmsterdam:{muro:'#a8705a',largo:[v(3,'me_s1',1.7),v(3,'me_u1',2,.8,1.4,{o:.4,pico:1})],corto:[v(3.6,'me_s1',1.3)],pretil:.15,aguas:.45,lamina:'me_tejaRoja',teja:'#ffd9c8'},
 ccMalbec:{muro:'#a86c52',largo:[bal(3,'me_u3',2.2,{o:.95,c:'#c9ba94'},{p:'#cbbd9b'}),bal(3,'me_u3',2.2,{o:.95,c:'#c9ba94'},{p:'#cbbd9b'}),v(2.6,'me_s0',1.4),bal(2.4,'me_s0',1.6,{o:.8,c:'#c9ba94'})],corto:[v(3,'me_s0',1.2)],pretil:.9},
 ccBarcelona:{muro:'#a7694f',punta:'#9aa0a5',largo:[v(3,'me_u3',2.4,.85,1.4),v(2.4,'me_s1',1.4,.85,1.4,{ante:'#8a3b3b'}),v(2.8,'me_u1',2,.85,1.4)],corto:[v(3.2,'me_s2',.8,1.3,.6)],pretil:.9},
 ccMoreto:{muro:'#a97355',largo:[v(3,'me_s1',1.7),bal(2.8,'me_s0',1.8,{o:.5,c:'#b58c50'},{p:'#bd9c68'}),v(2.4,'me_s1',1.1)],corto:[v(3.6,'me_s1',1.4)],pretil:.7},
 ccBaviera:{muro:'#cdc1a3',punta:'#5f3d3e',largo:[v(2.8,'me_u0',2.2,.7,1.6,{o:.45,p:'#dfdacd'}),v(2.2,'me_s0',1.3,.9,1.3,{ante:'#5f3d3e'}),v(1.7,'me_s0',.9,.9,1.3,{p:'#5f3d3e'}),v(2.2,'me_s0',1.3,.9,1.3,{ante:'#5f3d3e'})],corto:[v(4,'me_s0',1.2)],pretil:.15,aguas:.4},
 ccHelena:{muro:'#ad6f59',largo:[v(2.8,'me_s0',1.7),v(2.4,'me_s0',1.3),v(1.8,'me_s0',.9,.85,1.4,{p:'#cfc1a0',o:.35,arco:1}),v(2.4,'me_s0',1.3)],corto:[v(3.6,'me_s0',1.3)],pretil:.15,aguas:.4},
 ccHotel:{muro:'#dcdbd5',largo:[v(3.4,'me_u3',3.38,.95,1.3)],corto:[v(3.4,'me_u3',3.38,.95,1.3)],pretil:1,cubierta:'#cfcec8'},
 ccNave:{muro:'#d9d8d2',largo:[muro(5.4),muro(.5,{p:'#8d9194',o:.2})],corto:[muro(5.4),muro(.5,{p:'#8d9194',o:.2})],pretil:.7,cubierta:'#e4e3de'},
 ccSalon:{muro:'#a56a51',largo:[v(3.8,'me_u3',3,.6,1.7)],corto:[v(3.6,'me_s1',1.5)],pretil:.45}
}
Object.assign(tipos,propios)
const negro='#1d1f21',mur='#a3664d'
Object.assign(estilosCierre,{
 ccMachones:{h:.75,m:mur,r:negro,R:1.95,pil:4.2},ccSetoMuro:{h:.45,m:mur,s:1.75,pil:6},ccSetoNegra:{h:.5,m:mur,r:negro,R:2.2,s:1.95},ccSetoReja:{h:.1,m:'#a7a59c',r:negro,R:2.1,s:2.35},
 ccMalva:{h:.35,m:mur,r:'#5a2f2b',R:2.2},ccGris:{h:.8,m:mur,r:'#9ea2a4',R:2.2,pil:8},ccMalla:{h:.18,m:'#a7a59c',r:'#8d9194',R:2.3},ccLanzas:{h:.1,m:'#a7a59c',r:negro,R:2.4},
 ccGrisMuro:{h:1.2,m:mur,r:'#8d9194',R:2.3},ccTapia:{h:2.1,m:'#c3a583'}})

// --- Cubiertas a dos aguas de las hileras y remates ---
// Cada techo es [x, z, eje x, eje z, medio largo, medio fondo]. `doble`: dos aguas a cada lado de una canal, como en Trigales.
function tejados(b,n,id,[clave,op,cuerpos],altura,T){
 const st=tipos[clave],r=cuerpos[0][2];let piso=0;for(let i=0;i<r.length;i+=2)piso+=altura(r[i],r[i+1])*2/r.length
 const y=piso+.12+alturaPiso(cuerpos[0][1])+st.pretil,rgb=c=>new T.Color(c),lejos=n<2,cM=rgb(st.muro),teja=rgb(lejos?st.cubierta??'#a55c44':st.teja??'#f0cdb8'),e=lejos?.1:.4,[k,E]=pieles[st.lamina??'teja'],hoja='pielPopular'+pieles[st.lamina??'teja'][2]
 const pon=(m,p,c,uv)=>b.face(m,p.map(([x,q,z])=>[x,q-altura(x,z),z]),c,uv)
 for(const [x,z,u,w,A,B] of op.techos){
  const giro=B>A,[a,c,U,V]=giro?[B,A,-w,u]:[A,B,u,w],franjas=st.doble&&c>5?[[-c/2,c/2],[c/2,c/2]]:[[0,c]]
  for(const [d,m] of franjas){
   const h=m*st.aguas,Q=(s,t,q)=>[x+U*s-V*(t+d),y+q,z+V*s+U*(t+d)],X=a+(lejos?0:.25),g=hypot(m+e,h+e*st.aguas)
   for(const s of [-1,1]){
    const p=[Q(-X*s,-(m+e)*s,-e*st.aguas),Q(-X*s,0,h),Q(X*s,0,h),Q(X*s,-(m+e)*s,-e*st.aguas)]
    if(lejos)pon('urbano',p,teja,[0,-9,0,-8,a*3,-8,a*3,-9]);else pon(hoja,p,teja,[0,0,0,g,2*X,g,2*X,0].map((q,i)=>i%2?q/E:k*128+64+q/E))
    pon(lejos?'urbano':'ladrilloFoto',[Q(a*s,-m*s,-.03),Q(a*s,0,h-.03),Q(a*s,m*s,-.03)],cM,lejos?[0,-2,0,-2,0,-2]:[0,0,m/3,h/3,2*m/3,0])
   }
  }
  // Torreones de concreto sobre la cumbrera, uno por casa: el perfil de Santa Teresa.
  if(n===2&&clave==='ccTeresa')for(let N=max(1,round(2*a/9)),i=0;i<N;i++){const s=-a+(i+.5)*2*a/N,t=(i%2?.35:-.35)*c,px=x+U*s-V*t,pz=z+V*s+U*t;b.box('concretoFoto',rgb('#9b9c9a'),px,y+c*st.aguas*.65+.9-altura(px,pz),pz,1.1,2.6,.8,atan2(V,U))}
 }
}
// Escalinatas con antepecho de ladrillo y materas de los edificios de la 138 (Apolo, Diana y Venus) [x, z, rumbo].
const escaleras={'-15_-17':[[-3936,-4415.6,-.14],[-3911.5,-4422,-.14],[-3884,-4425.4,-.14]]}
function escalinata(b,n,[x,z,a],altura,T){
 if(n<2)return
 const u=cos(a),w=sin(a),c=new T.Color('#a3664d'),h=new T.Color('#b9b3a6') // u a lo largo de la fachada; se baja hacia (-w,u)
 const caja=(m,q,s,y,o,W,H,D)=>b.box(m,q,x+u*s-w*o,y,z+w*s+u*o,W,H,D,a)
 for(let i=0;i<6;i++)caja('solid',h,0,.1+.08*(6-i),.2+i*.34,2.6,.16*(6-i)+.2,.34)
 for(const s of [-1.6,1.6]){caja('ladrilloFoto',c,s,.65,1,.45,1.5,2.6);caja('solid',new T.Color('#4d6a3c'),s*1.45,.7,1,.8,.75,2.4)}
}

// --- Círculo de Suboficiales ---
const carpa={celda:'-13_-17',x:-3224.5,z:-4592,a:-.17,largo:36,fondo:56,apoyos:[]}
{const {x,z,a,largo:L,fondo:D}=carpa;for(const s of [-1,1])for(const t of [-1,0,1])carpa.apoyos.push([x+cos(a)*s*L/2-sin(a)*t*D/2,z+sin(a)*s*L/2+cos(a)*t*D/2])}
// Dos bóvedas de lona blanca sobre postes, abiertas a los lados; se ven también por dentro.
function dibujarCarpa(b,n,altura,T){
 const {x,z,a,largo:L,fondo:D}=carpa,u=cos(a),w=sin(a),blanco=new T.Color('#e9e8e4'),M=n===2?8:4,Y=altura(x,z)
 const P=(s,y,t)=>{const q=x+u*s-w*t,r=z+w*s+u*t;return [q,Y+y-altura(q,r),r]}
 for(const t of [-1,1])for(let i=0;i<M;i++){
  const g=PI*i/M,G=PI*(i+1)/M,A=[t*D/4-cos(g)*D/4,3.6+sin(g)*5],B=[t*D/4-cos(G)*D/4,3.6+sin(G)*5],p=[P(-L/2,A[1],A[0]),P(-L/2,B[1],B[0]),P(L/2,B[1],B[0]),P(L/2,A[1],A[0])]
  b.face('solid',[...p].reverse(),blanco,L4);if(n===2)b.face('solid',p,new T.Color('#c9c8c3'),L4)
 }
 if(n===2)for(const [q,r] of carpa.apoyos)b.rod('solid',new T.Color('#8d9194'),[q,0,r],[q,Y+3.8-altura(q,r),r],.16,.16,6)
}
// Núcleo azul del hotel, por encima de las alas blancas; sin el escudo, que no se alcanza a leer en la foto.
const nucleo={celda:'-13_-17',x:-3437,z:-4503,a:.35}
function dibujarNucleo(b,n,altura,T){b.box('concretoFoto',new T.Color('#2f4d74'),nucleo.x,9,nucleo.z,9,18.6,11,nucleo.a)}

// Portería del club: cubierta blanca sobre el paso de carros, dos casetas y la bandera de la entrada; las rayas de los cupos.
function entradaClub(b,n,altura,T){
 const c=q=>new T.Color(q),caja=(m,q,x,y,z,w,h,d,a=-.16)=>b.box(m,c(q),x,y,z,w,h,d,a)
 caja('solid','#e4e3de',-3294.5,4.3,-4503,15,.5,9);if(n<2)return
 for(const x of [-3301,-3288])for(const z of [-4499.5,-4506.5])b.rod('solid',c('#4a4d50'),[x,0,z],[x,4.1,z],.14,.14,6)
 for(const x of [-3294.5]){caja('ladrilloFoto','#a3654c',x,.5,-4503,2.4,1.2,5);caja('solid','#50636a',x,1.7,-4503,2.3,1.2,4.9)}
 const x=-3322,z=-4487.5,f=(q,y,h)=>caja('solid',q,x+1.15,y,z,2.2,h,.03,-.5)
 b.rod('solid',c('#d8d9d8'),[x,0,z],[x,11,z],.06,.05,5);f('#f2c62f',10.1,.8);f('#26499a',9.5,.4);f('#c3312f',9.1,.4)
 const blanco=c('#d9d9d4')
 for(const [x,z,a] of cupos)if(x>-3400&&x<-3185&&z>-4556&&z<-4486){const u=sin(a),w=-cos(a);b.face('solid',[[-2.4,1.3],[2.4,1.3],[2.4,1.42],[-2.4,1.42]].map(([s,o])=>[x+u*s-w*o,.2,z+w*s+u*o]).reverse(),blanco,L4)}
}
export function* dibujar(b,t,n,d,altura,T,mats){
 if(!hayLamina('-media'))return
 materialesFamilia(T,mats)
 for(const [id,f] of Object.entries(torres[t.id]??{})){torre(b,n,id,f,altura,T,mats);if(f[1].techos)tejados(b,n,id,f,altura,T);yield}
 let k=0;for(const l of cierres[t.id]??[]){cerca(b,n,l,T,mats);if(++k%12===0)yield}
 for(const p of porterias[t.id]??[])porteria(b,n,p,T,mats)
 if(n===2)for(const j of parques[t.id]??[])juegos(b,...j,T)
 for(const e of escaleras[t.id]??[])escalinata(b,n,e,altura,T)
 if(t.id==='-13_-17')entradaClub(b,n,altura,T)
 if(t.id===carpa.celda)dibujarCarpa(b,n,altura,T)
 if(t.id===nucleo.celda)dibujarNucleo(b,n,altura,T)
}
