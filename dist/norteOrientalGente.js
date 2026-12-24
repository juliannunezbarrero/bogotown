// Puestos, motos y gente del norte oriental. Sólo datos: la gente la mueve vendedores.js, con su tope de personas a la vez.
// Un muro: s metros desde a y o metros hacia la calle; u,v va a lo largo y el lado -1 le da la vuelta a la salida.
const muro=(a,b,lado=1)=>{
 const l=Math.hypot(b[0]-a[0],b[1]-a[1]),u=(b[0]-a[0])/l,v=(b[1]-a[1])/l,nx=v*lado,nz=-u*lado
 return {en:(s,o)=>[a[0]+u*s+nx*o,a[1]+v*s+nz*o],u,v,lado,fuera:Math.atan2(nx,nz),moto:Math.atan2(-nx,nz)}
}
export const SA=muro([-3784.7,-9974.2],[-3836,-9957.6])           // San Andresito Norte sobre la Calle 195, de oriente a occidente
export const PNO=muro([-3708.4,-9976.9],[-3775,-9955.4],-1)       // Puerto Norte
export const SAF=muro([-3836,-9957.6],[-3846.8,-9990.9])          // frente de la Autopista, hacia el norte
const VENDEN=['hombre17','mujer07','hombre20','mujer14','hombre05','mujer11'],COMPRAN=['oficina06','mujer05','hombre03','mujer09','oficinaf04']
const r1=p=>p.map(q=>Math.round(q*100)/100)
// [x,z,u,v,lado,semilla,puesto]
const puesto=(m,s,o,tipo,semilla)=>[...r1(m.en(s,o)),m.u,m.v,m.lado,semilla,tipo]
export const puestos=[
 puesto(SA,20.5,.25,'zapatos',11),puesto(SA,22.4,.25,'maniquies',17),puesto(SA,38.6,.25,'colgados',23),puesto(SA,44.5,.3,'ropa',31),
 puesto(SAF,3.4,.4,'tinto',37),
 puesto(PNO,17.6,.35,'llantas',41),puesto(PNO,38.6,.35,'cajas',43),puesto(PNO,47.4,.35,'llantas',47),puesto(PNO,64.4,.35,'colgados',53),
 puesto(PNO,69.2,3.2,'empanada',59)
]
// [x,z,rumbo] · la rueda de adelante contra el muro
const fila=(m,s0,n,o=1.6)=>Array.from({length:n},(_,i)=>[...r1(m.en(s0+i*1.02,o)),m.moto+((i*37)%5-2)*.05])
export const motos=[...fila(SA,27.2,5),...fila(SAF,18.4,1,2)]
const quieto=(m,s,o,gira,i,gesto)=>{const [x,z]=r1(m.en(s,o));return {x,z,a:m.fuera+gira,modelo:(gesto==='atiende'?VENDEN:COMPRAN)[i%(gesto==='atiende'?6:5)],gesto}}
const anda=(a,b,i,zorra)=>({x:a[0],z:a[1],a:0,modelo:zorra?['obrero01','hombre17'][i%2]:COMPRAN[i%5],ruta:[...a,...b],zorra})
export const genteNorteOriental=[
 quieto(SA,24,.7,0,0,'atiende'),quieto(SA,37.4,.8,.3,1,'atiende'),quieto(SA,38.8,2.1,Math.PI,2,'escoge'),quieto(SA,45.8,.8,-.2,3,'atiende'),
 quieto(SAF,4.8,.6,0,2,'atiende'),quieto(SAF,3.2,2.1,Math.PI,4,'lleva'),
 quieto(PNO,13.2,.9,0,4,'atiende'),quieto(PNO,24.9,.9,.4,0,'atiende'),quieto(PNO,34.8,1.1,-.3,5,'atiende'),quieto(PNO,48.8,1.2,.2,2,'atiende'),quieto(PNO,64.2,1.6,Math.PI,1,'escoge'),
 quieto(PNO,69,4.6,Math.PI,0,'lleva'),quieto(PNO,67.8,3.5,.2,1,'atiende'),
 anda(r1(SA.en(4,3.6)),r1(SA.en(48,3.6)),1),anda(r1(PNO.en(3,7.6)),r1(PNO.en(62,7.6)),2,true),anda(r1(PNO.en(60,8.2)),r1(PNO.en(8,8.2)),3)
]
// Codabas y la Terminal Satélite: quien atiende al lado de su mercancía, quien compra y quien pasa.
export const genteServicios=[
 {x:-1547.85,z:-9167.23,a:0.58,modelo:'mujer07',gesto:'atiende'},
 {x:-1546.40,z:-9167.58,a:3.72,modelo:'oficinaf04',gesto:'escoge'},
 {x:-1521.29,z:-9184.72,a:0.88,modelo:'hombre17',gesto:'atiende'},
 {x:-1495.81,z:-9178.96,a:-2.58,modelo:'hombre20',gesto:'atiende'},
 {x:-1517.59,z:-9165.50,a:-2.88,modelo:'mujer14',gesto:'atiende'},
 {x:-1506.94,z:-9130.58,a:0.71,modelo:'hombre05',gesto:'atiende'},
 {x:-1562.97,z:-9157.10,a:0,modelo:'obrero01',ruta:[-1562.97,-9157.10,-1524.47,-9182.28],zorra:true},
 {x:-1540.89,z:-9151.08,a:0,modelo:'hombre03',ruta:[-1540.89,-9151.08,-1501.86,-9175.42]},
 {x:-3720,z:-9699,a:0,modelo:'oficina06',ruta:[-3720,-9699,-3711.5,-9701.5]},
 {x:-3712,z:-9672,a:0,modelo:'mujer05',ruta:[-3712,-9672,-3694,-9640]},
 {x:-3716,z:-9662,a:0,modelo:'hombre03',ruta:[-3716,-9662,-3718.5,-9690]},
 {x:-3706.8,z:-9694,a:-1.9,modelo:'mujer09',gesto:'lleva'}
]
