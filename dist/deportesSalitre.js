// Coliseo El Salitre y Unidad Deportiva El Salitre (Avenida 68 con Calle 63): coliseo, velódromo con su
// patinódromo, pista de atletismo, béisbol, softbol, tenis, bicicrós y canchas; y las piezas propias del
// Centro de Alto Rendimiento. Las mallas y rejas
// van en source/predios/cerramientos/deportesSalitre.json. Todo se apoya en el relieve de la celda.
import {tools} from './parquesSalitre.js'
import {cancha,explanada,bahias} from './predioPolicia.js'
import {cupo} from './cupos.js'
const {hypot,min,max,floor,ceil,round,cos,sin,atan2,abs,PI}=Math
const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],dist=(a,b)=>hypot(a[0]-b[0],a[1]-b[1])
const medio=r=>[r.reduce((s,p)=>s+p[0],0)/r.length,r.reduce((s,p)=>s+p[1],0)/r.length]
const contiene=(r,x,z)=>{let d=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)d=!d}return d}
const suave=t=>{t=max(0,min(1,t));return t*t*(3-2*t)}
// Los escenarios están alineados con el norte: e metros al oriente y n al norte de un punto.
const E=.889,N=.4579
export const norte=([x,z])=>(e,n)=>[x+E*e-N*n,z-N*e-E*n]
const aNorte=([a,b],x,z)=>{const u=x-a,v=z-b;return [E*u-N*v,-N*u-E*v]}
const GIRO=atan2(-N,E),RECTO=atan2(-E,-N) // rumbos de las cajas a lo largo de e y de n
const PASTO=.17,PISO=.2,RAYA=.235

// ---------- Velódromo de 333,33 m y patinódromo de 200 m ----------
// Peralte: 1,2 m en las rectas y 4,3 m en el centro de las curvas (36 grados). La raya azul de adentro
// tiene su borde a 333,3 m: rectas de 75,3 m y radio de 29,1 m.
export const velodromo={c:[-3876.9,3478.4],recta:75.3,dentro:27.9,cuerda:29.1,fuera:35.1,bajo:1.2,alto:4.3}
export const patinodromo={c:[-3880.6,3471.5],recta:58.2,blanco:13.2,fuera:19.8,peralte:.5}
const V=velodromo,P=patinodromo,Fv=norte(V.c),Fp=norte(P.c)
const radial=(o,x,z)=>{const [e,n]=aNorte(o.c,x,z),u=abs(n)-o.recta/2;return u<=0?[abs(e),.55*abs(n)/(o.recta/2),e,n]:[hypot(u,e),.55+.45*2/PI*atan2(u,abs(e)),e,n]}
export const bordePeralte=q=>V.bajo+(V.alto-V.bajo)*suave(q)
// Altura de la pista sobre el terreno a un radio r, con q de 0 (centro de la recta) a 1 (centro de la curva).
const enPista=(r,q)=>r<V.cuerda?.22+.1*(r-V.dentro)/(V.cuerda-V.dentro):.32+(bordePeralte(q)-.32)*(r-V.cuerda)/(V.fuera-V.cuerda)
const enPatin=(r,q)=>r<P.blanco?PISO+.08:PISO+.08+P.peralte*suave((q-.45)/.4)*(r-P.blanco)/(P.fuera-P.blanco)
// Punto de una pista de rectas y semicírculos: s de 0 a 1 desde el sur del costado occidental, hacia el norte.
function enLazo(o,r,s){
 const L=o.recta,C=PI*o.cuerda0,T=2*(L+C);let d=((s%1+1)%1)*T
 if(d<L)return [-r,d-L/2]
 if((d-=L)<C){const a=PI-d/C*PI;return [r*cos(a),L/2+r*sin(a)]}
 if((d-=C)<L)return [r,L/2-d]
 const a=-(d-L)/C*PI;return [r*cos(a),-L/2+r*sin(a)]
}
V.cuerda0=V.cuerda;P.cuerda0=P.blanco
// Gradería occidental: 14 filas entre la pista y un muro curvo. El paso a la pista corta la gradería al centro.
const GRADA={filas:14,alto:6.4,puerta:[4,7]}
const fondoGrada=[[-79,-26.5],[-56,-44.5],[-37,-49.5],[-24,-52.3],[0,-53.4],[24,-52.3],[37,-49.5],[56,-44.5],[79,-26.5]]
const occidente=n=>{for(let i=1;i<fondoGrada.length;i++)if(n<=fondoGrada[i][0]){const [a,b]=fondoGrada[i-1],[c,d]=fondoGrada[i];return b+(d-b)*(n-a)/(c-a)}return -26.5}
// Líneas de corte: [n, frente (e,n), fondo (e,n)] de sur a norte.
const cortes=(()=>{
 const frente=l=>{const L=V.recta/2,r=V.fuera+.25;if(abs(l)<=L)return [-r,l];const a=(abs(l)-L)/r;return [-r*cos(a),Math.sign(l)*(L+r*sin(a))]}
 const tope=74.5,ls=[];for(let l=-tope;l<tope-.01;l+=tope/24)ls.push(l);ls.push(tope)
 const cerca=ls.filter(l=>l<GRADA.puerta[0]-1.6||l>GRADA.puerta[1]+1.6).concat(GRADA.puerta).sort((a,b)=>a-b)
 return cerca.map(l=>{const n=l*79/tope;return {l,f:frente(l),b:[occidente(n),n]}})
})()
const esPuerta=i=>cortes[i-1].l===GRADA.puerta[0]
const alturaFrente=c=>{const [,q]=radial(V,...Fv(...c.f));return bordePeralte(q)+.12}
for(const c of cortes)c.h=alturaFrente(c)
function enGrada(x,z,r=0){
 const [e,n]=aNorte(V.c,x,z)
 if(e>-14||e<-55||abs(n)>80)return null
 for(let i=1;i<cortes.length;i++){
  const a=cortes[i-1],b=cortes[i]
  if(!contiene([a.f,b.f,b.b,a.b],e,n))continue
  const s=(p,q)=>abs((q[0]-p[0])*(n-p[1])-(q[1]-p[1])*(e-p[0]))/dist(p,q),d=s(a.f,b.f),D=s(a.b,b.b),w=d/(d+D),h=(a.h+b.h)/2
  if(esPuerta(i))return PISO+(h-PISO)*(1-w)
  return h+(GRADA.alto-h)*floor(w*GRADA.filas)/(GRADA.filas-1)
 }
 return null
}

// ---------- Tribunas rectas ----------
// a, b: línea del frente, con la cancha a la izquierda al ir de a hacia b. Se sube por el frente.
const oriental=norte([-3885.25,3687.07])
export const tribunas=[
 {id:'atletismo',a:oriental(54.6,-34.2),b:oriental(54.6,48.8),fondo:9.6,filas:10,base:.5,alza:.42,color:['#9aa3ad','#7f8993'],techo:9.2,trasera:true},
 {id:'softbolOriente',a:[-3761.9,3717.6],b:[-3712.5,3734.6],fondo:4.6,filas:5,base:.55,alza:.42,color:['#d9793a','#c3672e'],baranda:true},
 {id:'softbolOccidente',a:[-3790.3,3750.4],b:[-3780.9,3722.9],fondo:4.6,filas:5,base:.55,alza:.42,color:['#d9793a','#c3672e'],baranda:true},
 {id:'beisbolOriente',a:[-3669.5,3703.6],b:[-3660.6,3680.4],fondo:5.4,filas:6,base:.5,alza:.4,color:['#d9793a','#c3672e'],baranda:true},
 {id:'beisbolSur',a:[-3706,3710.4],b:[-3691.2,3717.4],fondo:5,filas:6,base:.5,alza:.4,color:['#d9793a','#c3672e'],baranda:true}
]
for(const t of tribunas){const l=dist(t.a,t.b);Object.assign(t,{l,u:[(t.b[0]-t.a[0])/l,(t.b[1]-t.a[1])/l]});t.v=lado(t);t.p=(s,d)=>[t.a[0]+t.u[0]*s+t.v[0]*d,t.a[1]+t.u[1]*s+t.v[1]*d];t.huella=[t.p(0,0),t.p(l,0),t.p(l,t.fondo),t.p(0,t.fondo)];t.giro=atan2(t.u[1],t.u[0])}
// El fondo de cada tribuna queda del lado contrario a su cancha.
function lado(t){
 const foco={atletismo:[-3885.2,3687.1],softbolOriente:[-3755,3750],softbolOccidente:[-3755,3750],beisbolOriente:[-3700,3660],beisbolSur:[-3700,3660]}[t.id],m=mix(t.a,t.b,.5),v=[-t.u[1],t.u[0]]
 return v[0]*(foco[0]-m[0])+v[1]*(foco[1]-m[1])>0?[-v[0],-v[1]]:v
}
function enTribuna(t,x,z){
 const p=x-t.a[0],q=z-t.a[1],s=p*t.u[0]+q*t.u[1],d=p*t.v[0]+q*t.v[1]
 return s<0||s>t.l||d<0||d>=t.fondo?null:t.base+t.alza*min(t.filas-1,floor(d/t.fondo*t.filas))
}

// ---------- Coliseo El Salitre ----------
// Rombo de ladrillo: las esquinas W y E suben a 14,5 m con aletas de concreto; las puntas norte y sur, cortadas,
// bajan a unos 4 m y son las entradas. La cubierta son dos planos que caen desde una cumbrera con lucernario.
export const coliseo={W:[-3618.8,3272.5],N1:[-3617.9,3214.3],N2:[-3604.1,3206.6],E:[-3543.8,3218.4],S1:[-3550.9,3279.4],S2:[-3564.2,3288.7],cumbre:14.5,alero:4.1,
 anexo:[[-3633.7,3277.5],[-3625.1,3237],[-3618.2,3237],[-3618.8,3272.5],[-3607.5,3275.9],[-3607.5,3280.5]],altoAnexo:3.6}
const C=coliseo,rombo=[C.W,C.N1,C.N2,C.E,C.S1,C.S2]
const aCumbre=p=>abs((C.E[0]-C.W[0])*(p[1]-C.W[1])-(C.E[1]-C.W[1])*(p[0]-C.W[0]))/dist(C.W,C.E)
const caidaN=(aCumbre(C.N1)+aCumbre(C.N2))/2,caidaS=(aCumbre(C.S1)+aCumbre(C.S2))/2
const alNorte=p=>(C.E[0]-C.W[0])*(p[1]-C.W[1])-(C.E[1]-C.W[1])*(p[0]-C.W[0])<0
export const techoColiseo=p=>C.cumbre-(C.cumbre-C.alero)*aCumbre(p)/(alNorte(p)?caidaN:caidaS)
// Tarima de ladrillo del coliseo: tres escalones de 15 cm alrededor.
export const tarima=[[-3628.9,3209],[-3625.9,3198.8],[-3610.6,3192.6],[-3599.7,3194],[-3541.6,3205.4],[-3535.9,3209.6],[-3530.4,3221],[-3532.2,3233],[-3541.5,3279],[-3543,3290],[-3558.4,3300.8],[-3572.4,3299.5]]
const escalones=3,contrahuella=.15,huella=.55,ALTO_TARIMA=PISO+escalones*contrahuella
// La plaza se abre donde pasa la vía de servicio que entra de la 68 al costado sur del coliseo.
const plazas=[[[-3639.6,3206],[-3635.6,3181.7],[-3600,3185.6],[-3566,3190.8],[-3548,3197.2],[-3525,3203.4],[-3518.4,3209.6],[-3516.2,3218],[-3533.1,3304.4],[-3534.3,3312.6],[-3564.4,3308.1],[-3569.5,3301.5],[-3558.4,3300.8],[-3543,3290],[-3541.5,3279],[-3532.2,3233],[-3530.4,3221],[-3535.9,3209.6],[-3541.6,3205.4],[-3599.7,3194],[-3610.6,3192.6],[-3625.9,3198.8],[-3628,3205.8]],
 [[-3536.6,3323.6],[-3565.6,3319.3],[-3579,3393],[-3553.5,3389.5],[-3541.2,3341.5]]]
// La tarima llega por el occidente al muro del coliseo.
const pisoTarima=[...tarima,C.S2,C.S1,C.E,C.N2,C.N1]
const aLinea=(l,x,z)=>{let m=Infinity;for(let i=1;i<l.length;i++){const [a,b]=l[i-1],u=l[i][0]-a,v=l[i][1]-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v)));m=min(m,hypot(x-a-u*t,z-b-v*t))}return m}
// Coliseos menores: en demolición desde el 20 de noviembre de 2026.
export const obra=[[-3598.2,3339],[-3603.5,3367],[-3662.6,3355.6],[-3708.4,3289.4],[-3693.1,3210.4],[-3665.3,3215.4],[-3667.2,3225.4],[-3649.9,3229.1],[-3659.1,3279.2],[-3635.7,3314.1],[-3604.7,3319.6],[-3607.8,3337.3]]

// ---------- Pista de atletismo, diamantes, tenis y bicicrós ----------
export const atletismo={c:[-3885.25,3687.07],recta:84.39,radio:36.5,carril:1.22,carriles:8}
const A=atletismo,Fa=norte(A.c)
export const beisbol={home:[-3682.5,3700.5],hacia:[-3697.75,3667.8],base:27.43,arco:28.96,lomo:18.44,
 campo:[[-3684.1,3715.7],[-3676,3714.8],[-3669.1,3710.3],[-3664.7,3702.5],[-3641.4,3621.9],[-3646.5,3612.9],[-3654,3604.4],[-3666.2,3596],[-3680.1,3589.4],[-3695.8,3586],[-3711.4,3584.8],[-3724.8,3587.8],[-3738.5,3593.5],[-3751.6,3602],[-3761.8,3612.8],[-3770.6,3625],[-3775.3,3638.8],[-3777.3,3654],[-3776.3,3669.4],[-3772.6,3681],[-3766.8,3691.5],[-3719.1,3707.6],[-3708.5,3706.9],[-3688,3714.9]]}
export const softbol={home:[-3772.1,3718.6],hacia:[-3753,3755.3],base:18.29,arco:24.4,lomo:14.02,
 campo:[[-3772.5,3715.8],[-3766.8,3716.1],[-3688,3742.6],[-3694.7,3759.7],[-3700.3,3769.1],[-3708.6,3779.3],[-3716.9,3786.9],[-3728.2,3794.8],[-3739.6,3800.3],[-3749.5,3803.6],[-3760.8,3805.8],[-3771.1,3806.5],[-3784.6,3805.6],[-3801.2,3802.2],[-3777.4,3721.3],[-3775.7,3718]]}
const Fo=norte([-3850,3540]),pxTenis=(x0,y0,x1,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]].map(([u,v])=>Fo((u-800)*.2125,(800-v)*.2125))
export const tenis=[[1120,501,1203,670],[1206,501,1289,670],[1291,501,1378,670],[1206,679,1289,850],[1291,679,1378,850],[1120,858,1203,1026],[1206,858,1289,1026],[1291,858,1378,1026],[1120,1036,1291,1119]].map(q=>pxTenis(...q))
// Eje de la pista de bicicrós, desde el partidor, y sus lomos.
export const bicicros=[[-3948,3528.3],[-3973.7,3601.3],[-3976.5,3611.5],[-3970.3,3617.2],[-3962.4,3615.3],[-3949.2,3607.3],[-3903.8,3584],[-3893.1,3576.5],[-3890.6,3568.5],[-3897.6,3565],[-3912.8,3571.1],[-3955.5,3594.8],[-3962,3595.5],[-3961,3589],[-3942.8,3547]]
const PARTIDOR=2.6
const largoBici=bicicros.map((p,i)=>i?dist(p,bicicros[i-1]):0).reduce((r,l)=>[...r,(r.at(-1)??0)+l],[])
function enBici(x,z){
 let m={d:Infinity}
 for(let i=1;i<bicicros.length;i++){const [a,b]=bicicros[i-1],u=bicicros[i][0]-a,v=bicicros[i][1]-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v))),d=hypot(x-a-u*t,z-b-v*t);if(d<m.d)m={d,s:largoBici[i-1]+t*dist(bicicros[i-1],bicicros[i]),l:((z-b)*u-(x-a)*v)/hypot(u,v)}}
 return m
}
const anchoBici=s=>s<50?8:5.4
// Bajada del partidor, y luego lomos cada 8,5 m en las rectas; las curvas van lisas y peraltadas hacia afuera.
function altoBici(s,l=0){
 const T=largoBici,recta=(a,b)=>s>T[a]+4&&s<T[b]-4
 if(s<20)return PISO+PARTIDOR*(1-suave((s-3)/15))
 if(recta(0,1)||recta(5,6)||recta(10,11)||recta(13,14))return PISO+.75*max(0,sin(s*2*PI/8.5))**2
 return PISO+(l<0?1:0)*.22*abs(l)
}
const arena=[[-3751.6,3258.6],[-3709.5,3266.1],[-3715.9,3290.8],[-3755.8,3285.5]]
const asfaltos=[[[-3821.2,3168.5],[-3752.5,3180.6],[-3761.8,3230.1],[-3770.4,3298.6],[-3823.2,3294.3],[-3831.5,3303],[-3843.6,3298.6]],
 [[-3888.6,3172],[-3851.8,3180.6],[-3866,3264],[-3873.6,3297.5],[-3906.5,3292]]]
// Las dos calzadas de la entrada por la Calle 63 y el retorno del fondo.
const accesos=[[[-3843.2,3158.5],[-3846.5,3172],[-3850.4,3185],[-3854.3,3206],[-3860,3240],[-3867.5,3277],[-3870.5,3293]],[[-3841.5,3158.5],[-3832.5,3172],[-3831.4,3183],[-3835,3205],[-3842,3243],[-3848.4,3277],[-3853,3292],[-3863,3294]]]
const cajones=[[[-3885,3178.8],[-3853,3185.7]],[[-3888.5,3196.8],[-3857.5,3203.9]],[[-3891,3215.2],[-3860.5,3221.7]],[[-3895.5,3232],[-3863.6,3239]],[[-3899,3249.4],[-3867,3256.2]],[[-3903,3266.8],[-3870.5,3273.6]]].map(([a,b])=>[mix(a,b,.06),mix(a,b,.94)])
export const rect=(c,l,w,f)=>{const u=cos(f),v=sin(f),p=(s,d)=>[c[0]+u*s-v*d,c[1]+v*s+u*d];return [p(-l/2,-w/2),p(l/2,-w/2),p(l/2,w/2),p(-l/2,w/2)]}
// Baloncesto y microfútbol de OpenStreetMap; dos canchas llevan las zonas pintadas de azul.
const RUMBO=1.38
export const canchasAsfalto=[[-3774,3202],[-3781,3235,1],[-3811,3195],[-3832,3267],[-3814,3212],[-3771,3184],[-3777,3219,1],[-3808,3178]].map(([x,z,azul])=>[azul?'azul':'asfalto',rect([x,z],28,15.2,RUMBO+PI/2)])
export const sintetica=['sintetica',[[-3732.6,3171.5],[-3704.8,3175.6],[-3717.7,3210.2],[-3743.1,3210.5]]]
// Torres de luz: velódromo, atletismo, béisbol, softbol. [punto, alto]
const torres=[...[50,17,-17,-50].map(n=>[Fv(n>40||n<-40?33:38,n),24]),...[[-51,62],[-51,0],[-51,-62],[52.5,66],[52.5,-60]].map(([e,n])=>[Fa(e,n),24]),
 [[-3742.5,3594.5],26],[[-3781,3652],26],[[-3650,3604],26],[[-3638.5,3634],26],[[-3653.5,3683],26],[[-3722.4,3702],26],[[-3710,3785],22],[[-3752,3808],22],[[-3793,3764],22],[[-3700.5,3741.5],22]]

// Bolera El Salitre: nave de ladrillo con un cuerpo bajo al oriente y paneles ocre.
export const bolera=[[-3926.2,3348.2],[-3875.5,3356],[-3868.1,3305.6],[-3917.6,3298.2]]
// Edificio de terrazas de la Unidad Deportiva (OSM 1087601480): cuerpo bajo, volumen gris y pico rojo.
export const picoRojo={base:[[-3841.7,3587.6],[-3827.6,3552.4],[-3781.6,3571],[-3793.6,3602.8]],
 gris:[[-3815.5,3581.5],[-3808.5,3558.6],[-3797.1,3575.8],[-3798.5,3563.5],[-3784.6,3571.6],[-3787,3582],[-3804,3584]],
 patio:[[-3838.8,3584.2],[-3832.2,3566.9],[-3824.2,3574.7],[-3830.5,3590.5]]}
// Rampa de los deportistas bajo la curva sur. El relieve no se abre: se ve el foso y la puerta, cerrados.
const foso=[[3,-46],[3,-63],[-1.6,-63],[-1.6,-46]].map(p=>Fv(...p)),portal=[Fv(-1.6,-73.1),Fv(1.6,-73.1)]
// ---------- Centro de Alto Rendimiento ----------
// Nave de los coliseos y piscinas (OSM 24559346), cuerpo bajo del suroccidente, tribuna de la pista y tiro con arco.
export const car={nave:[[-2434.3,3396.2],[-2379.9,3294.4],[-2326.6,3322.4],[-2381,3424.2]],bajo:[[-2425.6,3434.8],[-2411.5,3408.2],[-2386.2,3421.6],[-2400.3,3448.2]],
 tribuna:{a:[-2505.8,3344.7],b:[-2491.9,3371.9],fondo:8.5},blancos:[[30,-16],[30,-10],[50,-2],[50,4],[70,11],[70,17]],linea:[[-2261.5,3485],[-2229.5,3504]],
 cajas:[[[-2495.1,3354.4],30.5,8.5,1.0983,'-10_14']]}

const celdaDe=([x,z])=>floor((x+128)/256)+'_'+floor((z+243)/256)
const reemplazos={
 '-14_13':[2213148161,2213148164,2213148162],
 '-15_13':[2212685320],
 '-15_14':[2212689409,2212689410,2212689411,2212689413,2212689414,2212689415,2212689416],
 '-15_15':[2212693504,2212693505],
 '-14_15':[2213156352,2213156353],
 '-9_14':[2215192064],'-10_14':[2214807041]
}
export const prediosPropios=new Set(Object.values(reemplazos).flat())
export function sustituye(id,sector){return reemplazos[sector]?.includes(id)??false}
// Choque: el coliseo por su huella real; la obra por la valla; graderías por sus muros (murosInstitucionales).
export function huellasNacional(predio){
 if(!prediosPropios.has(predio))return undefined
 return predio===2213148161?[rombo,C.anexo]:predio===2213148162?[obra]:predio===2212685320?[bolera]:predio===2215192064?[car.nave,car.bajo]:[]
}
export async function prepararCelda(id){
 const {cargarPagina}=await import('./relieve.js'),[i,j]=id.split('_').map(Number)
 if(i>=-16&&i<=-14&&j>=13&&j<=15)await Promise.all([[-3700,3240],[-3876,3478],[-3700,3700],[-3990,3500]].map(q=>cargarPagina(...q)))
}
const lazoAtletismo=r=>{const p=[];for(const g of [1,-1]){for(let i=0;i<14;i++){const a=PI*i/14;p.push([g*r*cos(a),g*(A.recta/2+r*sin(a))])}for(let i=0;i<11;i++)p.push([-g*r,g*(A.recta/2-A.recta*i/11)])}return p}
const contornoVelo=[...cortes.map(c=>c.b),...Array.from({length:17},(_,i)=>enLazo(V,V.fuera+1.5,.36+i*.0394))].map(p=>Fv(...p))
const claros=[contornoVelo,lazoAtletismo(48).map(p=>Fa(...p)),bolera,picoRojo.base,tarima.concat([C.W]),C.anexo,obra,beisbol.campo,softbol.campo,arena,...accesos.map(l=>[...l.map(([x,z])=>[x-3.4,z]),...l.map(([x,z])=>[x+3.4,z]).reverse()]),...asfaltos,sintetica[1],...tenis,...tribunas.map(t=>t.huella)]
const recinto=[[-3990,3200],[-3520,3160],[-3520,3340],[-3640,3830],[-3990,3780]]
const zonaUDS=(x,z)=>x>-3990&&x<-3520&&z>3160&&z<3815
export function arboladoOnce(id,d){
 const [i,j]=id.split('_').map(Number)
 if(i<-16||i>-14||j<13||j>15)return
 d[3]=d[3].filter(([x,z])=>!claros.some(q=>contiene(q,x,z))&&enBici(x,z).d>6)
 // Las canchas genéricas del predio se dibujan aquí con su forma y sus trazos.
 d[2]=d[2].filter(([t,r])=>{const [x,z]=medio(r);if(t===6&&contiene(asfaltos[0],x,z))return false;if(t!==4)return true;return !(zonaUDS(x,z)&&contiene(recinto,x,z))})
}
export const parqueaderos=[{id:'unidad.salitre',suelo:PISO,cupos:[]}]
for(const [a,b] of cajones){
 const l=dist(a,b),u=[(b[0]-a[0])/l,(b[1]-a[1])/l],v=[-u[1],u[0]]
 for(const f of [-1,1])for(let i=0;(i+1)*2.6<=l;i++){const s=(i+.5)*2.6,x=a[0]+u[0]*s+v[0]*2.4*f,z=a[1]+u[1]*s+v[1]*2.4*f;parqueaderos[0].cupos.push(cupo(x,z,atan2(-v[0]*f,v[1]*f),{ocupado:(i*31+round(abs(x+z))*13)%23<9}))}
}

// Suelo que pisa el jugador, en metros sobre el terreno; null donde manda el de siempre.
export function pisoMuelle(x,z,r=0){
 if(x<-3990||x>-3520||z<3180||z>3815)return null
 if(z<3310&&x>-3640){
  if(!contiene(pisoTarima,x,z))return null
  return PISO+contrahuella*min(escalones,1+floor(aLinea(tarima,x,z)/huella))
 }
 const [rv,q,e,n]=radial(V,x,z)
 if(rv<=V.fuera&&abs(n)<80){
  if(rv>=V.dentro)return enPista(rv,q)
  const [rp,qp]=radial(P,x,z)
  return rp<=P.fuera?enPatin(rp,qp):null
 }
 const g=enGrada(x,z,r);if(g!==null)return g
 for(const t of tribunas){const h=enTribuna(t,x,z);if(h!==null)return h}
 if(x<-3885&&z>3520&&z<3625){const b=enBici(x,z);if(b.d<=anchoBici(b.s)/2)return altoBici(b.s,b.l)}
 return null
}
// ---------- Choque ----------
function muro(poner,a,b,w=.3){const l=dist(a,b);poner((a[0]+b[0])/2,(a[1]+b[1])/2,l+.05,w,atan2(b[1]-a[1],b[0]-a[0]))}
export function murosInstitucionales(id,poner){
 const aqui=p=>celdaDe(p)===id,m=(a,b,w)=>{if(aqui(mix(a,b,.5)))muro(poner,a,b,w)}
 // Borde alto de la pista, abierto sólo en el paso de la gradería.
 for(let i=0;i<64;i++){
  const a=enLazo(V,V.fuera+.2,i/64),b=enLazo(V,V.fuera+.2,(i+1)/64)
  const corta=a[0]<0&&b[0]<0&&a[1]<GRADA.puerta[1]&&b[1]>GRADA.puerta[0]
  if(!corta){m(Fv(...a),Fv(...b));continue}
  if(a[1]<GRADA.puerta[0])m(Fv(...a),Fv(a[0],GRADA.puerta[0]))
  if(b[1]>GRADA.puerta[1])m(Fv(b[0],GRADA.puerta[1]),Fv(...b))
 }
 for(let i=1;i<cortes.length;i++)if(!esPuerta(i))m(Fv(...cortes[i-1].b),Fv(...cortes[i].b))
 for(const c of [cortes[0],cortes.at(-1)])m(Fv(...c.f),Fv(...c.b))
 // Costados del paso: libres junto a la pista, donde empieza la primera fila.
 for(const c of cortes)if(GRADA.puerta.includes(c.l))m(Fv(...mix(c.f,c.b,.16)),Fv(...c.b),.2)
 for(const t of tribunas){m(t.p(0,t.fondo),t.p(t.l,t.fondo));m(t.p(0,.9),t.p(0,t.fondo));m(t.p(t.l,.9),t.p(t.l,t.fondo))}
 for(const [p] of torres)if(aqui(p))poner(...p,.5,.5,0)
 // Costados altos del partidor.
 if(id==='-15_14'){const [a,b]=bicicros,u=[(b[0]-a[0])/dist(a,b),(b[1]-a[1])/dist(a,b)],v=[-u[1],u[0]],q=(s,l)=>[a[0]+u[0]*s+v[0]*l,a[1]+u[1]*s+v[1]*l];m(q(0,-4),q(0,4));m(q(0,-4),q(12,-4));m(q(0,4),q(12,4));poner(-3925.5,3555.5,16.5,8,-2.03)}
 {const b=picoRojo.base;for(let i=0;i<4;i++)m(b[i],b[(i+1)%4],.4);for(let i=0;i<4;i++)m(foso[i],foso[(i+1)%4],.2)}
 for(const [c,l,w,f,cel] of car.cajas)if(cel===id)poner(...c,l,w,f)
}

// ---------- Dibujo ----------
const ladrillo='#d9a184',concreto='#a9a69b',claro='#c9c5ba',hierro='#39423f',amarillo='#d5a62c',vidrio='#3e4a4d'
const cara=(k,c,q,m='solid')=>k.b.face(m,q.map(([p,h])=>k.pos(p,h)),c)
// Muro vertical de a hacia b, visto desde la derecha; alturas sobre una cota fija y0. El ladrillo va a escala.
export function pared(k,a,b,y0,bajo,ha,hb,c,m='solid'){
 const l=dist(a,b)*.5
 k.b.face(m,[k.absolute(b,y0+bajo),k.absolute(a,y0+bajo),k.absolute(a,y0+ha),k.absolute(b,y0+hb)],c,[0,bajo*.5,l,bajo*.5,l,ha*.5,0,hb*.5])
}
const doble=(k,c,q,m)=>{cara(k,c,q,m);cara(k,c,[...q].reverse(),m)}
const triangulos=(k,q)=>k.T.ShapeUtils.triangulateShape(q.map(p=>new k.T.Vector2(...p)),[]).map(t=>t.map(i=>q[i]))
export function tapa(k,q,alto,c,m='solid'){
 for(const t of triangulos(k,q)){
  const [a,b,d]=t;if((b[0]-a[0])*(d[1]-a[1])-(b[1]-a[1])*(d[0]-a[0])>0)t.reverse()
  k.b.face(m,t.map(p=>k.absolute(p,typeof alto==='function'?alto(p):alto)),c,t.flatMap(([x,z])=>[x*.5,z*.5]))
 }
}
function torre(k,[p,alto],hacia){
 const y=k.altura(...p),f=atan2(hacia[1]-p[1],hacia[0]-p[0])+PI/2
 k.segment(p,y-.3,p,y+alto,k.n===2?.2:.3,'#b9bdb9')
 if(!k.n)return
 k.box(p,y+alto-.4,5.2,.12,.12,'#8f9694',f);k.box(p,y+alto+1.5,5.2,.12,.12,'#8f9694',f)
 for(const h of k.n===2?[-.1,.8,1.7]:[.6])for(const s of k.n===2?[-2.2,-1.1,0,1.1,2.2]:[0]){const q=[p[0]+cos(f)*s,p[1]+sin(f)*s];k.box(q,y+alto+h,k.n===2?.62:5,k.n===2?.5:1.8,.34,'#d6d9d3',f)}
}
const focos=p=>p[1]<3560?V.c:p[0]<-3800?A.c:p[1]>3735?[-3752,3765]:[-3708,3645]

function* velodromoDibujo(k){
 const n=k.n===2?112:k.n?56:32,puntos=Array.from({length:n+1},(_,i)=>i/n)
 const L=(o,F,r,s)=>{const p=F(...enLazo(o,r,s));return p}
 const q=s=>radial(V,...L(V,Fv,V.fuera,s))[1]
 // Prado interior, losa de concreto y franja azul.
 const prado=puntos.filter((_,i)=>i%2===0).slice(0,-1).map(s=>L(V,Fv,V.dentro+.1,s))
 yield* explanada(k,prado,PASTO,'#8bc682','grass')
 yield* explanada(k,[[-27.4,-17],[-16,-17],[-16,17],[-27.4,17]].map(p=>Fv(...p)),PASTO+.05,'#b9b5aa','paving')
 yield* explanada(k,[[-4,-46],[5,-46],[5,-34],[-4,-34]].map(p=>Fv(...p)),PASTO+.05,'#b9b5aa','paving')
 for(let i=0;i<n;i++){
  const s=puntos[i],t=puntos[i+1],a=q(s),b=q(t),banda=(r0,r1,c,sube=0)=>cara(k,c,[[L(V,Fv,r0,s),enPista(r0,a)+sube],[L(V,Fv,r0,t),enPista(r0,b)+sube],[L(V,Fv,r1,t),enPista(r1,b)+sube],[L(V,Fv,r1,s),enPista(r1,a)+sube]])
  banda(V.dentro,V.cuerda,'#4f7fc0')
  banda(V.cuerda,V.fuera,i%4<2?'#c99a4c':'#c49548')
  if(k.n){
   // Líneas de medición, de velocistas y de stayers.
   banda(V.cuerda+.2,V.cuerda+.27,'#2b2d33',.012);banda(V.cuerda+.9,V.cuerda+.97,'#a8352f',.012);banda(V.cuerda+2.45,V.cuerda+2.52,'#35549a',.012)
  }
  // Murete blanco y baranda en el borde de arriba; por fuera, el talud de concreto.
  const o=L(V,Fv,V.fuera,s),u=L(V,Fv,V.fuera,t),O=L(V,Fv,V.fuera+.22,s),U=L(V,Fv,V.fuera+.22,t),ha=enPista(V.fuera,a),hb=enPista(V.fuera,b)
  const [e,m]=enLazo(V,V.fuera,(s+t)/2),paso=e<0&&m>GRADA.puerta[0]&&m<GRADA.puerta[1]
  if(!paso){
   cara(k,'#e3e2da',[[o,ha],[u,hb],[u,hb+.75],[o,ha+.75]]);cara(k,'#d5d3ca',[[o,ha+.75],[u,hb+.75],[U,hb+.75],[O,ha+.75]])
   cara(k,'#b3afa4',[[U,-.6],[O,-.6],[O,ha+.75],[U,hb+.75]])
   if(k.n===2){k.segment(o,ha+1.15,u,hb+1.15,.035,amarillo,true);if(i%2===0)k.segment(o,ha+.75,o,ha+1.15,.03,amarillo,true)}
  }
  if(i%6===5)yield
 }
 // Raya de llegada, frente a la gradería cubierta.
 for(let j=0;j<4;j++){const r=j=>V.dentro+(V.fuera-V.dentro)*j/4,h=j=>enPista(r(j),radial(V,...Fv(-r(j),-12))[1])+.02;cara(k,'#ecebe3',[[Fv(-r(j),-12.5),h(j)],[Fv(-r(j),-11.9),h(j)],[Fv(-r(j+1),-11.9),h(j+1)],[Fv(-r(j+1),-12.5),h(j+1)]].reverse())}
 yield
 yield* patinodromoDibujo(k);yield* graderiaVelodromo(k)
}
function* patinodromoDibujo(k){
 const n=k.n===2?72:k.n?40:24,L=(r,s)=>Fp(...enLazo(P,r,s)),q=s=>radial(P,...L(P.fuera,s))[1]
 yield* explanada(k,Array.from({length:n},(_,i)=>L(P.blanco+.05,i/n)),PISO+.08,'#e9e8e2','solid')
 for(let i=0;i<n;i++){
  const s=i/n,t=(i+1)/n,a=q(s),b=q(t),H=(r,g)=>enPatin(r,g)+k.cota(L(r,g===a?s:t))
  cara(k,'#a63c33',[[L(P.blanco,s),H(P.blanco,a)],[L(P.blanco,t),H(P.blanco,b)],[L(P.fuera,t),H(P.fuera,b)],[L(P.fuera,s),H(P.fuera,a)]])
  cara(k,'#c8c5bb',[[L(P.fuera,t),-.3],[L(P.fuera,s),-.3],[L(P.fuera,s),H(P.fuera,a)],[L(P.fuera,t),H(P.fuera,b)]])
  if(k.n===2)cara(k,'#ecebe3',[[L(P.blanco+.18,s),H(P.blanco,a)+.03],[L(P.blanco+.18,t),H(P.blanco,b)+.03],[L(P.blanco+.26,t),H(P.blanco,b)+.03],[L(P.blanco+.26,s),H(P.blanco,a)+.03]])
  if(i%8===7)yield
 }
}
function* graderiaVelodromo(k){
 const filas=k.n===2?GRADA.filas:k.n?7:2,F=c=>Fv(...c.f),B=c=>Fv(...c.b),en=(c,w)=>mix(F(c),B(c),w),alto=(c,r)=>c.h+(GRADA.alto-c.h)*r/(filas-1)
 for(let i=1;i<cortes.length;i++){
  const a=cortes[i-1],b=cortes[i]
  if(esPuerta(i)){
   cara(k,'#bdb9ad',[[F(a),a.h],[F(b),b.h],[B(b),PISO],[B(a),PISO]].reverse())
   yield;continue
  }
  // Las caras miran hacia la pista: de b hacia a.
  cara(k,concreto,[[F(a),-.3],[F(b),-.3],[F(b),b.h],[F(a),a.h]].reverse())
  for(let r=0;r<filas;r++){
   const w=r/filas,v=(r+1)/filas,ha=alto(a,r),hb=alto(b,r)
   cara(k,r%2?'#8d9296':'#979ca0',[[en(a,w),ha],[en(b,w),hb],[en(b,v),hb],[en(a,v),ha]].reverse())
   if(r<filas-1)cara(k,'#6d7276',[[en(a,v),ha],[en(b,v),hb],[en(b,v),alto(b,r+1)],[en(a,v),alto(a,r+1)]].reverse())
  }
  // Escaleras amarillas cada cuatro secciones y pasamanos de adelante.
  if(k.n===2&&i%4===2)for(let r=0;r<filas;r++){const w=r/filas+.004,v=(r+1)/filas,h=alto(a,r)+.02,p=t=>en(a,t),z=t=>mix(en(a,t),en(b,t),1.1/max(2,dist(en(a,t),en(b,t))));cara(k,amarillo,[[p(w),h],[z(w),h],[z(v),h],[p(v),h]].reverse())}
  cara(k,'#aaa79c',[[B(a),-.6],[B(b),-.6],[B(b),GRADA.alto+1.05],[B(a),GRADA.alto+1.05]])
  cara(k,'#bab7ac',[[B(a),GRADA.alto],[B(b),GRADA.alto],[B(b),GRADA.alto+1.05],[B(a),GRADA.alto+1.05]].reverse())
  if(k.n&&i%2)k.segment(mix(B(a),B(b),.5),-.4,mix(B(a),B(b),.5),GRADA.alto+.9,.28,'#8f8c83',true)
  yield
 }
 // Costados del paso y tapas de las puntas.
 for(const c of cortes){
  const punta=c===cortes[0]||c===cortes.at(-1)
  if(!punta&&!GRADA.puerta.includes(c.l))continue
  doble(k,'#b5b1a6',[[F(c),-.4],[B(c),-.4],[B(c),GRADA.alto],[F(c),c.h]])
 }
 yield
 // Cubierta metálica del tramo central, en voladizo hacia la pista.
 const techo=(n,e,h)=>[Fv(e,n),h],n0=-31,n1=29,t=k.n===2?8:4
 for(let i=0;i<t;i++){
  const a=n0+(n1-n0)*i/t,b=n0+(n1-n0)*(i+1)/t
  cara(k,i%2?'#c3cbd2':'#b7c0c8',[techo(a,-54.5,8.6),techo(b,-54.5,8.6),techo(b,-36,10.4),techo(a,-36,10.4)])
  cara(k,'#6f787c',[techo(a,-54.5,8.35),techo(b,-54.5,8.35),techo(b,-36,10.1),techo(a,-36,10.1)].reverse())
  cara(k,'#8d979d',[techo(a,-36,10.1),techo(b,-36,10.1),techo(b,-36,10.4),techo(a,-36,10.4)].reverse())
  if(k.n){
   const p=Fv(-51.2,a),y=Fv(-36.6,a),z=Fv(-54.2,a)
   k.segment(p,5.6,p,8.6,.17,'#7e898e',true);k.segment(p,6.2,Fv(-43,a),9.6,.1,'#7e898e',true);k.segment(z,8.4,y,10.1,.11,'#7e898e',true)
   if(k.n===2)k.box(Fv(-35.8,(a+b)/2),k.altura(...Fv(-35.8,(a+b)/2))+10.5,.5,.35,.35,'#d9dbd5',RECTO)
  }
  yield
 }
}

function* tribunaDibujo(k,t){
 const n=k.n===2?t.filas:k.n?ceil(t.filas/2):2,tr=ceil(t.l/(k.n===2?6:12)),H=t.base+t.alza*(t.filas-1),h=r=>t.base+(H-t.base)*r/(n-1),d=r=>t.fondo*r/n
 // Orden de los puntos para que las caras miren a la cancha.
 const gira=t.u[0]*t.v[1]-t.u[1]*t.v[0]>0,pon=(c,q)=>cara(k,c,gira?q:[...q].reverse())
 for(let i=0;i<tr;i++){
  const a=t.l*i/tr,b=t.l*(i+1)/tr
  for(let r=0;r<n;r++){
   const w=r?h(r-1):-.3
   pon('#5f6568',[[t.p(b,d(r)),w],[t.p(a,d(r)),w],[t.p(a,d(r)),h(r)],[t.p(b,d(r)),h(r)]].reverse())
   pon(t.color[r%2],[[t.p(a,d(r)),h(r)],[t.p(b,d(r)),h(r)],[t.p(b,d(r+1)),h(r)],[t.p(a,d(r+1)),h(r)]])
  }
  if(!t.trasera)pon('#4d5a50',[[t.p(b,t.fondo),-.3],[t.p(a,t.fondo),-.3],[t.p(a,t.fondo),H],[t.p(b,t.fondo),H]])
  if(t.baranda&&k.n===2){k.segment(t.p(a,t.fondo),H+1,t.p(b,t.fondo),H+1,.035,amarillo,true);k.segment(t.p(a,t.fondo),H,t.p(a,t.fondo),H+1,.035,amarillo,true)}
  yield
 }
 for(const s of [0,t.l])for(let r=0;r<n;r++)doble(k,'#59635c',[[t.p(s,d(r)),-.3],[t.p(s,d(r+1)),-.3],[t.p(s,d(r+1)),h(r)],[t.p(s,d(r)),h(r)]])
 if(t.trasera)yield* fachadaAtletismo(k,t,pon)
}
// Respaldo de la tribuna de atletismo: pilares de concreto, ladrillo, ventanas y galería abierta bajo la losa.
function* fachadaAtletismo(k,t,pon){
 const vanos=round(t.l/5.6),y=k.altura(...t.p(t.l/2,t.fondo)),f=t.giro,gira=t.u[0]*t.v[1]-t.u[1]*t.v[0]>0
 const panel=(s,e,dd,bajo,alto,c,m)=>{const A=t.p(s,dd),B=t.p(e,dd);gira?pared(k,B,A,y,bajo,alto,alto,c,m):pared(k,A,B,y,bajo,alto,alto,c,m)}
 for(let i=0;i<vanos;i++){
  const a=t.l*i/vanos,b=t.l*(i+1)/vanos
  panel(a,b,t.fondo,-.5,1.35,ladrillo,'clay');panel(a,b,t.fondo,1.35,3.7,vidrio,'glass');panel(a,b,t.fondo,3.7,5.5,ladrillo,'clay')
  if(k.n===2)for(let j=1;j<5;j++)k.segment(t.p(a+(b-a)*j/5,t.fondo+.08),y+1.35,t.p(a+(b-a)*j/5,t.fondo+.08),y+3.7,.09,claro)
  if(k.n)k.box(t.p(a,t.fondo+.1),y-.4,.42,9.4,.6,concreto,f)
  if(k.n===2)k.segment(t.p(a,t.fondo),y+6.3,t.p(b,t.fondo),y+6.3,.035,hierro)
  // Losa blanca, más alta hacia la pista.
  const T=(s,d,h)=>[t.p(s,d),h]
  pon('#eceeea',[T(a,-.6,t.techo+1),T(b,-.6,t.techo+1),T(b,t.fondo+1.6,t.techo),T(a,t.fondo+1.6,t.techo)])
  pon('#b9bcb6',[T(a,-.6,t.techo+.72),T(b,-.6,t.techo+.72),T(b,t.fondo+1.6,t.techo-.28),T(a,t.fondo+1.6,t.techo-.28)].reverse())
  pon('#dcdfda',[T(b,-.6,t.techo+.72),T(a,-.6,t.techo+.72),T(a,-.6,t.techo+1),T(b,-.6,t.techo+1)].reverse())
  pon('#dcdfda',[T(b,t.fondo+1.6,t.techo-.28),T(a,t.fondo+1.6,t.techo-.28),T(a,t.fondo+1.6,t.techo),T(b,t.fondo+1.6,t.techo)])
  yield
 }
 k.box(t.p(t.l,t.fondo+.1),y-.4,.42,9.4,.6,concreto,f)
}

function* coliseoDibujo(k){
 const c=medio([C.W,C.E]),y=k.altura(...c)+ALTO_TARIMA,h=techoColiseo
 // Muros de ladrillo entre las aletas de las esquinas altas y las puntas acristaladas.
 for(const [alta,baja,dentroIzq] of [[C.E,C.N2,1],[C.W,C.N1,0],[C.E,C.S1,0],[C.W,C.S2,1]]){
  const l=dist(alta,baja),fin=mix(alta,baja,3.8/l),orden=(a,b)=>dentroIzq?[b,a]:[a,b]
  // El sentido de cada cara sale de qué lado queda el centro.
  const poner=(a,b,bajo,mm,col)=>{const s=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])>0,[p,q]=s?[a,b]:[b,a];pared(k,p,q,y,bajo,h(p),h(q),col,mm)}
  poner(fin,baja,-1.6,'clay',ladrillo);poner(alta,fin,-1.6,'solid','#45484a')
  const dir=[(baja[0]-alta[0])/l,(baja[1]-alta[1])/l],s=dir[0]*(c[1]-alta[1])-dir[1]*(c[0]-alta[0])>0?1:-1,fuera=[dir[1]*s,-dir[0]*s],f=atan2(dir[1],dir[0])
  const en=(d,o)=>[alta[0]+dir[0]*d+fuera[0]*o,alta[1]+dir[1]*d+fuera[1]*o]
  if(k.n)for(let i=0;i<(k.n===2?8:4);i++){const d=.15+i*(k.n===2?.5:1),p=en(d,.22);k.box(p,y-1.2,.2,h(en(d,0))+1.05,.6,'#bfbbae',f)}
  // Remate de lámina en el borde de la cubierta.
  k.segment(en(0,.12),y+h(alta)+.05,en(l,.12),y+h(baja)+.05,.16,'#6f8fa5')
  // Taquilla: vano bajo con dintel de concreto en las caras de la plaza.
  if(alta===C.E&&k.n){
   const m=l*.3,q=en(m,.05);k.box(q,y+.35,7,1.5,.12,'#2c2f30',f);k.box(en(m,.12),y+1.85,7.6,.28,.4,claro,f);k.box(en(m,.12),y+.1,.5,1.75,.3,'#8f8c83',f);k.box(en(m-1.75,.13),y+.3,3.1,.55,.2,'#b57d63',f,'clay')
  }
  yield
 }
 // Entradas norte y sur: seis vanos de vidrio oscuro, barra amarilla y dintel de concreto.
 for(const [a,b] of [[C.N1,C.N2],[C.S1,C.S2]]){
  const s=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])>0,[p,q]=s?[a,b]:[b,a],l=dist(p,q),f=atan2(q[1]-p[1],q[0]-p[0]),fu=[(q[1]-p[1])/l,-(q[0]-p[0])/l],en=(d,o)=>[p[0]+(q[0]-p[0])*d/l+fu[0]*o,p[1]+(q[1]-p[1])*d/l+fu[1]*o]
  pared(k,p,q,y,-1.6,2.8,2.8,vidrio,'glass');pared(k,p,q,y,2.8,h(p),h(q),claro)
  k.box(en(l/2,.2),y+2.75,l+.5,.3,.5,claro,f)
  if(k.n)for(let i=0;i<=12;i++){const e=i%2===0;k.box(en(l*i/12,.12),y,e?.38:.09,2.8,e?.42:.12,e?'#8f8c83':hierro,f)}
  if(k.n===2){k.box(en(l/2,.2),y+1,l-.6,.09,.09,amarillo,f)}
  yield
 }
 // Cubierta: láminas en azules desteñidos, de la cumbrera al alero.
 const u=[(C.E[0]-C.W[0])/dist(C.W,C.E),(C.E[1]-C.W[1])/dist(C.W,C.E)],L=dist(C.W,C.E),s=p=>(p[0]-C.W[0])*u[0]+(p[1]-C.W[1])*u[1]
 const tonosN=['#7fa3ba','#8aadc2','#769bb4','#94b4c6'],tonosS=['#93adbd','#a3b9c5','#8aa6b7','#aec0c9']
 for(const [plano,tonos] of [[[C.W,C.N1,C.N2,C.E],tonosN],[[C.E,C.S1,C.S2,C.W],tonosS]]){
  const tiras=k.n===2?24:k.n?12:1
  for(let i=0;i<tiras;i++){
   let q=plano;for(const [lim,g] of [[L*i/tiras,1],[L*(i+1)/tiras,-1]])if(tiras>1)q=recorta(q,p=>g*(s(p)-lim))
   if(q.length>2)tapa(k,q,p=>y+h(p)+.06,tonos[(i*7+(i>>1))%4])
   if(i%8===7)yield
  }
  yield
 }
 // Lucernario de la cumbrera: celosía de acero a lado y lado de una franja oscura.
 const v=[-u[1],u[0]],en=(d,o,z)=>[[C.W[0]+u[0]*d+v[0]*o,C.W[1]+u[1]*d+v[1]*o],y+z],ini=2.5,fin=L-2.5,g=k.n===2?26:10
 for(const o of [-.75,.75]){
  const z=C.cumbre-.05,a=en(ini,o,z),b=en(fin,o,z);k.segment(a[0],y+z+1.35,b[0],y+z+1.35,.11,'#8c9698')
  k.b.face('solid',(o<0?[b,a]:[a,b]).map(([p])=>k.absolute(p,y+z-.2)).concat((o<0?[a,b]:[b,a]).map(([p])=>k.absolute(p,y+z+.55))),'#3b4447')
  if(k.n)for(let i=0;i<g;i++){const d=ini+(fin-ini)*i/g,e=ini+(fin-ini)*(i+1)/g,P0=en(d,o,0)[0],P1=en(e,o,0)[0],M=mix(P0,P1,.5);k.segment(P0,y+z+.1,M,y+z+1.35,.05,'#9aa4a6');k.segment(M,y+z+1.35,P1,y+z+.1,.05,'#9aa4a6');if(i%9===8)yield}
 }
 tapa(k,[en(ini,-.75,0)[0],en(fin,-.75,0)[0],en(fin,.75,0)[0],en(ini,.75,0)[0]],y+C.cumbre+1.4,'#5d686c')
 yield
 // Anexo bajo del occidente, con marquesina blanca.
 for(let i=0;i<C.anexo.length;i++){const a=C.anexo[i],b=C.anexo[(i+1)%C.anexo.length],m=medio(C.anexo),z=(b[0]-a[0])*(m[1]-a[1])-(b[1]-a[1])*(m[0]-a[0])>0;if(i===2||i===3)continue;const [p,q]=z?[a,b]:[b,a];pared(k,p,q,y,-1.6,C.altoAnexo-.5,C.altoAnexo-.5,ladrillo,'clay');pared(k,p,q,y,C.altoAnexo-.5,C.altoAnexo,C.altoAnexo,'#dcdad1')}
 tapa(k,C.anexo,y+C.altoAnexo,'#c6c6bf')
 yield
}
function recorta(p,f){const r=[];for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length],v=f(a),w=f(b);if(v>=0)r.push(a);if(v*w<0)r.push(mix(a,b,v/(v-w)))}return r}
function* plazaDibujo(k){
 const teja='#d99a80'
 for(const q of plazas)yield* explanada(k,q,PISO,teja,'pavers')
 // Escalones: cada uno, su huella gris y su contrahuella; arriba, el ladrillo.
 const c=medio(rombo),dentro=d=>tarima.map((p,i)=>{const a=tarima[max(0,i-1)],b=tarima[min(tarima.length-1,i+1)],l=dist(a,b),m=[-(b[1]-a[1])/l,(b[0]-a[0])/l],s=m[0]*(c[0]-p[0])+m[1]*(c[1]-p[1])>0?1:-1;return [p[0]+m[0]*s*d,p[1]+m[1]*s*d]})
 for(let e=0;e<escalones;e++){
  const a=dentro(e*huella),b=dentro((e+1)*huella),h=PISO+contrahuella*(e+1)
  for(let i=1;i<a.length;i++)for(let j=0,t=ceil(dist(a[i-1],a[i])/7);j<t;j++){
   const p=mix(a[i-1],a[i],j/t),q=mix(a[i-1],a[i],(j+1)/t),P0=mix(b[i-1],b[i],j/t),Q0=mix(b[i-1],b[i],(j+1)/t),z=(p,h)=>[p,h+k.cota(p)]
   cara(k,'#8d9a92',[z(q,h-contrahuella-.05),z(p,h-contrahuella-.05),z(p,h),z(q,h)]);k.ground([p,q,Q0,P0],h,'#9fa9a1','solid',true)
  }
  yield
 }
 yield* explanada(k,[...dentro(escalones*huella),C.S2,C.S1,C.E,C.N2,C.N1],ALTO_TARIMA,teja,'pavers')
 if(!k.n)return
 // Franjas grises del piso, de la tarima al borde de la plaza.
 for(const [a,b] of [[[-3625,3197],[-3634,3184]],[[-3600,3193],[-3601,3186.4]],[[-3570,3199],[-3567,3191.6]],[[-3531,3222],[-3519,3224]],[[-3536,3250],[-3525,3252]],[[-3541,3278],[-3531,3279]],[[-3550,3296],[-3537,3310]],[[-3566,3327],[-3539.5,3330]],[[-3570,3350],[-3546,3352]],[[-3575,3374],[-3551,3375]]]){for(let j=0,t=ceil(dist(a,b)/6);j<t;j++)k.strip(mix(a,b,j/t),mix(a,b,(j+1)/t),.45,PISO+.02,'#93a099','solid',true)}
 yield
 // Pasamanos en arco al borde de la tarima y caseta de la portería vehicular.
 if(k.n===2)for(let i=3;i<tarima.length-3;i++){
  const a=dentro(2.2)[i-1],b=dentro(2.2)[i],t=round(dist(a,b)/3.6)
  for(let j=0;j<t;j++){if(j%6===5)continue;const p=mix(a,b,(j+.12)/t),q=mix(a,b,(j+.88)/t),h=ALTO_TARIMA;k.segment(p,h,p,h+.75,.035,hierro,true);k.segment(q,h,q,h+.75,.035,hierro,true);k.segment(p,h+.75,q,h+.75,.035,hierro,true)}
  yield
 }
}
export const caseta=[-3568.6,3327.5]
function* casetaDibujo(k){
 const p=caseta,y=k.altura(...p),f=-1.35
 k.box(p,y-.2,2.8,1.35,2.8,'#c98f73',f,'clay');k.box(p,y+1.15,2.6,1.25,2.6,vidrio,f,'glass');k.box(p,y+2.4,3.6,.2,3.6,'#5f7f96',f)
 const q=rect(p,3.6,3.6,f);for(let i=0;i<4;i++)k.b.face('solid',[k.absolute(q[(i+1)%4],y+2.6),k.absolute(q[i],y+2.6),k.absolute(p,y+3.6)],i%2?'#6f8fa5':'#7b9ab0')
 yield
}
function* obraDibujo(k){
 const y=k.altura(...medio(obra)),n=obra.length
 yield* explanada(k,obra,PISO-.01,'#b8a88e','solid')
 // Muros de ladrillo a medio tumbar: cada paño con su altura y el borde roto.
 const alto=i=>[6.2,4.1,7.4,6.6,2.1,.9,3.2,5.4,6.9,3.6,1.4,5][i%12]
 let pieza=0
 for(let i=0;i<n;i++){
  const a=obra[i],b=obra[(i+1)%n],t=max(1,round(dist(a,b)/(k.n===2?5:12)))
  for(let j=0;j<t;j++){
   const p=mix(a,b,j/t),q=mix(a,b,(j+1)/t),h=alto(pieza++*5+i),g=alto(pieza*5+i)
   if(h<1&&k.n)continue
   pared(k,p,q,y,-.6,h,g*.5+h*.5,ladrillo,'clay');pared(k,q,p,y,-.6,g*.5+h*.5,h,'#a8806c')
   if(k.n===2)k.box(p,y-.4,.4,h+.9,.4,concreto,atan2(q[1]-p[1],q[0]-p[0]))
  }
  yield
 }
 if(!k.n)return
 // Pórticos de concreto en pie y montones de escombro.
 for(let i=0;i<9;i++)for(let j=0;j<4;j++){
  const p=[-3682+j*7.5+i*2.6,3228+i*13.4+j*1.6]
  if(!contiene(obra,...p)||(i*5+j*3)%7===0)continue
  const h=5.4;k.box(p,y-.3,.45,h,.45,'#b3afa4',.19)
  const q=[p[0]+7.5,p[1]+1.6];if(contiene(obra,...q)&&(i+j)%3)k.box(mix(p,q,.5),y+h-.6,7.6,.5,.35,'#a9a59a',.21)
  if((i+j)%3===0){const s=1.6+(i*j)%3*.5,c=[p[0]+3,p[1]+4],r=rect(c,s*3,s*2.4,i);for(let e=0;e<4;e++)k.b.face('solid',[k.absolute(r[(e+1)%4],y),k.absolute(r[e],y),k.absolute(c,y+s)],e%2?'#a99683':'#b7a593')}
  if(j===3)yield
 }
}

function* atletismoDibujo(k){
 const bandas=k.n?A.carriles:1,paso=A.carriles*A.carril/bandas,lazo=r=>lazoAtletismo(r).map(p=>Fa(...p))
 // Fondo azul de las dos medialunas y del costado de saltos, y el prado de 104 por 68 m.
 const azul='#3f5a96',otro='#48649f'
 for(const g of [1,-1])yield* explanada(k,[...Array.from({length:13},(_,i)=>{const a=PI*i/12;return [A.radio*cos(a),g*(A.recta/2+A.radio*sin(a))]}),[-A.radio,g*52],[A.radio,g*52]].filter(p=>abs(p[1])>=51.9).map(p=>Fa(...p)),PISO,azul,'solid')
 yield* explanada(k,[[-34,-52],[28,-52],[28,52],[-34,52]].map(p=>Fa(...p)),PASTO+.01,'#8bc682','grass')
 yield* explanada(k,[[28,-52],[36.6,-52],[36.6,52],[28,52]].map(p=>Fa(...p)),PISO,azul,'solid')
 yield* explanada(k,[[-36.6,-52],[-34,-52],[-34,52],[-36.6,52]].map(p=>Fa(...p)),PISO,azul,'solid')
 for(let c=0;c<bandas;c++){
  const a=lazo(A.radio+c*paso),b=lazo(A.radio+(c+1)*paso)
  for(let i=0;i<a.length;i++){const j=(i+1)%a.length;k.ground([a[i],a[j],b[j],b[i]],PISO+.01,c%2?otro:azul,'solid',true);if(i%8===7)yield}
  yield
 }
 // Prolongaciones de los 100 m planos y de los 110 con vallas en la recta oriental.
 for(const g of [1,-1])yield* explanada(k,[[A.radio+.05,g*42],[46.2,g*42],[46.2,g*64],[A.radio+4.2,g*64]].map(p=>Fa(...p)),PISO-.005,azul,'solid')
 if(!k.n)return
 for(let c=0;c<=A.carriles;c++){
  const l=lazo(A.radio+c*A.carril);if(k.n<2&&c%4)continue
  for(let i=0;i<l.length;i++){k.strip(l[i],l[(i+1)%l.length],.06,RAYA,'#e6e8ea','solid',true);if(i%12===11)yield}
  yield
 }
 // Meta, cajón de arena y jaula de lanzamientos.
 k.strip(Fa(A.radio,-42),Fa(A.radio+9.76,-42),.12,RAYA+.005,'#e6e8ea','solid',true)
 k.ground([[30.5,-49],[33.5,-49],[33.5,-40],[30.5,-40]].map(p=>Fa(...p)),PISO+.02,'#d8c398','solid',true)
 const j=Fa(-24,59),r=5,m=i=>{const a=-.35+i*(2*PI-1.5)/8;return [j[0]+r*cos(a),j[1]+r*sin(a)]}
 k.ground(Array.from({length:12},(_,i)=>[j[0]+1.25*cos(i*PI/6),j[1]+1.25*sin(i*PI/6)]),PISO+.03,'#c9c6bc','solid',true)
 for(let i=0;i<=8;i++){k.segment(m(i),0,m(i),5,.05,'#4d7d74',true);if(i){k.segment(m(i-1),5,m(i),5,.04,'#4d7d74',true);if(k.n===2)for(const h of [1.2,2.4,3.7])k.segment(m(i-1),h,m(i),h,.015,'#4d7d74',true)}}
 yield
 // Arcos de fútbol del prado.
 for(const g of [1,-1]){const q=e=>Fa(-3+e,g*49);for(const e of [-3.66,3.66])k.segment(q(e),0,q(e),2.44,.06,'#e6e5dc',true);k.segment(q(-3.66),2.44,q(3.66),2.44,.06,'#e6e5dc',true)}
 yield
}

// Diamante: franja de seguridad de recebo, prado, cuadro de tierra, bases, lomo y rayas de foul.
function* diamante(k,o,tierra,interiorPasto){
 const f=atan2(o.hacia[1]-o.home[1],o.hacia[0]-o.home[0]),at=(u,v)=>[o.home[0]+u*cos(f)-v*sin(f),o.home[1]+u*sin(f)+v*cos(f)],D=o.base/Math.SQRT2,c=medio(o.campo)
 const prado=o.campo.map(p=>{const l=dist(p,c);return mix(p,c,min(.5,4.6/l))}),N=o.campo.length
 yield* explanada(k,prado,PASTO+.012,'#8bc682','grass')
 for(let i=0;i<N;i++){const j=(i+1)%N;yield* explanada(k,[o.campo[i],o.campo[j],prado[j],prado[i]],PASTO+.02,'#c29a6c','solid')}
 // Arco de tierra alrededor del lomo, cerrado contra las rayas de foul.
 const arco=[];for(let i=0;i<=16;i++){const a=-PI*.62+PI*1.24*i/16,u=o.lomo+o.arco*cos(a),v=o.arco*sin(a);arco.push(at(max(u,abs(v)-3.2),v))}
 yield* explanada(k,[at(-4,0),at(-2.6,-3.4),...arco,at(-2.6,3.4)],PASTO+.06,tierra,'solid')
 const rombo=[at(3.4,0),at(D,D-3.2),at(2*D-3.4,0),at(D,3.2-D)]
 if(interiorPasto){yield* explanada(k,rombo,PASTO+.1,'#8bc682','grass');k.ground(Array.from({length:14},(_,i)=>at(o.lomo+2.74*cos(i*PI/7),2.74*sin(i*PI/7))),PASTO+.13,tierra,'solid',true);k.strip(at(3,0),at(o.lomo,0),1.2,PASTO+.13,tierra,'solid',true)}
 yield
 if(!k.n)return
 for(const [u,v] of [[D,D],[2*D,0],[D,-D]])k.box(at(u,v),k.altura(...at(u,v))+PASTO+.08,.4,.08,.4,'#f0efe8',f)
 k.ground([at(-.2,0),at(.05,.22),at(.35,.22),at(.35,-.22),at(.05,-.22)],PASTO+.13,'#f0efe8','solid',true)
 for(const g of [-1,1]){const l=o===beisbol?96:60;for(let i=0;i<l/8;i++){const a=(1+i*8)/Math.SQRT2,b=min(l,9+i*8)/Math.SQRT2,p=at(a,g*a),q=at(b,g*b);if(contiene(o.campo,...q))k.strip(p,q,.1,PASTO+.13,'#e9e8e0','solid',true)}}
 yield
 // Malla alta detrás del plato: parales en arco y cables.
 const R=o===beisbol?13:8,H=8.5,m=i=>{const a=PI-1.15+2.3*i/8;return at(R*cos(a)*.95,R*sin(a))}
 for(let i=0;i<=8;i++){k.segment(m(i),0,m(i),H,.09,hierro,true);if(i)for(const h of k.n===2?[.4,2,3.6,5.2,6.8,H]:[H])k.segment(m(i-1),h,m(i),h,h===H?.06:.025,hierro,true)}
 yield
}
function* tenisDibujo(k,q){
 yield* cancha(k,['arcilla',q])
 if(k.n<2)return
 // Postes de luz de concreto con dos crucetas, en las esquinas de cada cancha.
 for(const p of [q[0],q[2]]){const y=k.altura(...p);k.segment(p,y-.2,p,y+9.5,.13,'#a5a197');for(const h of [8.2,9.2]){k.box(p,y+h,2.2,.1,.1,hierro,GIRO);for(const s of [-.95,.95])k.box([p[0]+cos(GIRO)*s,p[1]+sin(GIRO)*s],y+h-.05,.45,.22,.35,'#4a504e',GIRO)}}
 yield
}
function* bicicrosDibujo(k){
 yield* explanada(k,[[-3944,3526],[-3955.5,3530],[-3976,3598],[-3981,3611],[-3972,3620.5],[-3958,3617],[-3888,3581],[-3884,3565],[-3914,3546]],PASTO,'#b3ad72','grass')
 const T=largoBici.at(-1),n=ceil(T/(k.n===2?1.1:k.n?2.1:8)),pasos=[]
 for(let j=0;j<=n;j++){
  const s=T*j/n;let i=1;while(i<bicicros.length-1&&largoBici[i]<s)i++
  const p=mix(bicicros[i-1],bicicros[i],(s-largoBici[i-1])/(largoBici[i]-largoBici[i-1]))
  pasos.push({s,p})
 }
 pasos.forEach((q,j)=>{const a=pasos[max(0,j-(k.n?3:1))].p,b=pasos[min(n,j+(k.n?3:1))].p,l=dist(a,b);q.v=[-(b[1]-a[1])/l,(b[0]-a[0])/l]})
 const w=q=>anchoBici(q.s)/2,at=(q,l)=>[q.p[0]+q.v[0]*l,q.p[1]+q.v[1]*l],h=(q,l)=>altoBici(q.s,l)+.02
 for(let j=1;j<=n;j++){
  const a=pasos[j-1],b=pasos[j],A0=w(a),B0=w(b),col=a.s<14?['#c4423a','#d9b13a','#c4423a'][floor(a.s/4.8)]:j%2?'#7b756c':'#766f66'
  for(const [x,y] of [[-1,0],[0,1]])cara(k,col,[[at(a,x*A0),h(a,x*A0)],[at(b,x*B0),h(b,x*B0)],[at(b,y*B0),h(b,y*B0)],[at(a,y*A0),h(a,y*A0)]].reverse())
  for(const g of [-1,1])doble(k,'#a08a68',[[at(a,g*A0),-.1],[at(b,g*B0),-.1],[at(b,g*B0),h(b,g*B0)],[at(a,g*A0),h(a,g*A0)]])
  if(j%20===19)yield
 }
 const q=rect([-3925.5,3555.5],16.5,8,-2.03),y=k.altura(-3925.5,3555.5);for(let i=0;i<4;i++)pared(k,q[(i+1)%4],q[i],y,-.4,2.7,2.7,'#c9ccc8');tapa(k,q,y+2.72,'#eceeea')
 const a=pasos[0];doble(k,'#8b8a85',[[at(a,-4),-.2],[at(a,4),-.2],[at(a,4),h(a,4)],[at(a,-4),h(a,-4)]])
 if(k.n){for(const g of [-4,4]){k.segment(at(a,g),0,at(a,g),5.2,.09,hierro,true);k.segment(at(a,g),h(a,g)+1,at(pasos[min(n,ceil(n*10/T))],g),altoBici(10)+1,.04,amarillo,true)}k.segment(at(a,-4),5.2,at(a,4),5.2,.09,hierro,true)}
 yield
}
function* canchasDibujo(k){
 yield* explanada(k,asfaltos[0],PISO-.02,'#6f7072','solid');yield* explanada(k,asfaltos[1],PISO,'#bcbcbf','road')
 for(const l of accesos)for(let i=1;i<l.length;i++)for(let j=0,t=ceil(dist(l[i-1],l[i])/7);j<t;j++)k.strip(mix(l[i-1],l[i],j/t),mix(l[i-1],l[i],(j+1.04)/t),5.4,PISO+.01,'#bcbcbf','road',true)
 yield
 for(const c of canchasAsfalto)yield* cancha(k,c)
 yield* cancha(k,sintetica)
 for(const c of cajones)yield* bahias(k,c)
 // Dos canchas de voleibol playa.
 yield* explanada(k,arena,PISO,'#dccba6','solid')
 if(k.n)for(const t of [.27,.73]){const a=mix(mix(arena[0],arena[1],t),mix(arena[3],arena[2],t),.12),b=mix(mix(arena[0],arena[1],t),mix(arena[3],arena[2],t),.62);for(const p of [a,b])k.segment(p,0,p,2.55,.06,hierro,true);for(const h of k.n===2?[1.5,1.75,2,2.25,2.43]:[1.5,2.43])k.segment(a,h,b,h,h===2.43?.03:.012,'#e8e6dc',true)}
 yield
}

// ---------- Centro de Alto Rendimiento ----------
function* naveCAR(k){
 for(const [q,alto,grande] of [[car.nave,9.6,true],[car.bajo,6.4,false]]){
  const c=medio(q),y=k.altura(...c),L=dist(q[0],q[1]),W=dist(q[1],q[2]),u=[(q[1][0]-q[0][0])/L,(q[1][1]-q[0][1])/L],v=[(q[2][0]-q[1][0])/W,(q[2][1]-q[1][1])/W],P=(a,b)=>[q[0][0]+u[0]*a+v[0]*b,q[0][1]+u[1]*a+v[1]*b],f=atan2(u[1],u[0])
  for(let i=0;i<4;i++){
   const a=q[i],b=q[(i+1)%4],s=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])>0,[p,e]=s?[a,b]:[b,a],l=dist(p,e),g=atan2(e[1]-p[1],e[0]-p[0]),t=round(l/8)
   pared(k,p,e,y,-1,4.6,4.6,ladrillo,'clay');pared(k,p,e,y,4.6,alto,alto,'#8fa3a6','glass')
   if(k.n)for(let j=0;j<=t;j++)k.box(mix(p,e,j/t),y-.4,.6,alto+.4,.6,'#b7b3a8',g)
   if(k.n===2)for(let j=0;j<t*3;j++)k.segment(mix(p,e,(j+.5)/t/3),y+4.6,mix(p,e,(j+.5)/t/3),y+alto,.05,'#c9cdca')
   yield
  }
  // Cubierta blanca a dos aguas muy tendidas, con lucernarios oscuros atravesados.
  const alero=1.2,cumbre=alto+(grande?1.7:.5),h=b=>y+cumbre-(cumbre-alto)*abs(b-W/2)/(W/2),pl=(a0,a1,b0,b1,z,col)=>k.b.face('solid',[[a0,b0],[a1,b0],[a1,b1],[a0,b1]].map(([a,b])=>k.absolute(P(a,b),h(b)+z)).reverse(),col)
  const tr=k.n?8:1;for(let i=0;i<tr;i++)for(const [b0,b1] of [[-alero,W/2],[W/2,W+alero]])pl(-alero+(L+2*alero)*i/tr,-alero+(L+2*alero)*(i+1)/tr,b0,b1,.05,'#e9ebe8')
  if(grande)for(let i=0;i<15;i++){const a=5+i*(L-10)/14;pl(a-.55,a+.55,3,W/2-2,.14,'#6d7b80');pl(a-.55,a+.55,W/2+2,W-3,.14,'#6d7b80')}
  else for(let i=0;i<3;i++)pl(6+i*7,7.6+i*7,5,W-5,.14,'#6d7b80')
  for(const b of [-alero,W+alero])k.segment(P(-alero,b),h(b),P(L+alero,b),h(b),.22,'#d3d6d2')
  yield
 }
}
function* tribunaCAR(k){
 const {a,b,fondo}=car.tribuna,l=dist(a,b),u=[(b[0]-a[0])/l,(b[1]-a[1])/l],v=[-u[1],u[0]],s=v[0]*(-2543-a[0])+v[1]*(3376-a[1])>0?-1:1,p=(d,o)=>[a[0]+u[0]*d+v[0]*o*s,a[1]+u[1]*d+v[1]*o*s],y=k.altura(...p(l/2,4)),f=atan2(u[1],u[0]),n=k.n?7:2
 for(let r=0;r<n;r++)k.box(p(l/2,fondo*(r+.5)/n),y-.4,l,.9+3*r/(n-1),fondo/n,r%2?'#a9a69b':'#b5b1a6',f)
 k.box(p(l*.5,fondo*.55),y+6.6,l*.84,.22,fondo*.95,'#6fb0a8',f)
 for(const d of [.1,.37,.63,.9])k.segment(p(l*d,fondo*.9),y,p(l*d,fondo*.9),y+6.6,.14,'#d5d8d3')
 yield
}
function* tiroConArco(k){
 const [a,b]=car.linea,l=dist(a,b),m=mix(a,b,.5),u=[(b[0]-a[0])/l,(b[1]-a[1])/l],w=[u[1],-u[0]],P=(d,e)=>[m[0]+u[0]*e+w[0]*d,m[1]+u[1]*e+w[1]*d],f=atan2(u[1],u[0])
 k.strip(a,b,.12,.34,'#e9e8e0','solid',true)
 if(k.n)for(const [d,e] of car.blancos){
  const p=P(d,e),y=k.altura(...p);for(const g of [-.55,.55])k.segment(P(d+.15,e+g),y,P(d,e+g*.6),y+1.9,.05,'#8b6b45')
  k.box(p,y+.65,1.3,1.3,.18,'#c9a566',f)
  ;[['#eeeeea',.61],['#23262a',.49],['#3c7fc0',.37],['#c23b34',.25],['#e6c63a',.13]].forEach(([c,r],i)=>k.b.face('solid',Array.from({length:4},(_,j)=>{const t=PI/4+j*PI/2,q=P(d-.1-i*.008,e+r*cos(t)*1.2);return k.absolute(q,y+1.3+r*sin(t)*1.2)}),c))
 }
 yield
}

function* boleraDibujo(k){
 const [so,se,ne,no]=bolera,c=medio(bolera),y=k.altura(...c),corte=[mix(no,ne,.9),mix(so,se,.9)],alto=[so,corte[1],corte[0],no],bajo=[corte[1],se,ne,corte[0]]
 const muros=(q,a,b)=>{for(let i=0;i<q.length;i++){const p=q[i],e=q[(i+1)%q.length],m=medio(q),d=(e[0]-p[0])*(m[1]-p[1])-(e[1]-p[1])*(m[0]-p[0])>0;pared(k,...(d?[p,e]:[e,p]),y,a,b,b,ladrillo,'clay')}}
 muros(alto,-1.4,8.6);yield;muros(bajo,-1.4,4.3)
 tapa(k,alto,y+8.6,'#96958f');tapa(k,bajo,y+4.3,'#b9856f')
 if(!k.n)return
 // Lucernarios y láminas claras de la cubierta; paneles ocre inclinados y entrada del costado oriental.
 const T=(s,t)=>mix(mix(no,so,t),mix(corte[0],corte[1],t),s)
 for(let i=0;i<9;i++)tapa(k,[T(.08+i*.095,.22),T(.12+i*.095,.22),T(.12+i*.095,.95),T(.08+i*.095,.95)],y+8.66,i%3?'#a8a7a1':'#c3c4bf')
 const [p,e]=corte,u=[(e[0]-p[0])/dist(p,e),(e[1]-p[1])/dist(p,e)],o=[u[1],-u[0]],L=dist(p,e),s=(e[0]-p[0])*(c[1]-p[1])-(e[1]-p[1])*(c[0]-p[0])>0?1:-1,Q=(d,h)=>[[p[0]+u[0]*d+o[0]*s*.12,p[1]+u[1]*d+o[1]*s*.12],h]
 for(const [a,b,ha,hb] of [[L*.08,L*.4,8.3,6.2],[L*.55,L*.86,8.3,6.2]]){const A=Q(a)[0],B=Q(b)[0];s>0?pared(k,A,B,y,4.35,ha,hb,'#c19a3f'):pared(k,B,A,y,4.35,hb,ha,'#c19a3f')}
 const f=atan2(u[1],u[0]),z=mix(se,ne,.06),w=mix(se,ne,.94);k.box(z,y-.2,3,4.7,3,'#c19a3f',f);k.box(w,y-.2,3.4,3.9,3,'#c19a3f',f);k.box([w[0]+o[0]*s*1.55,w[1]+o[1]*s*1.55],y,2.2,2.5,.1,vidrio,f,'glass')
 yield
}
function* picoDibujo(k){
 const {base,gris,patio}=picoRojo,y=k.altura(...medio(base)),c=medio(base),teja='#c98a6b'
 const contorno=(q,a,b,col,mat)=>{const m=medio(q);for(let i=0;i<q.length;i++){const p=q[i],e=q[(i+1)%q.length],d=(e[0]-p[0])*(m[1]-p[1])-(e[1]-p[1])*(m[0]-p[0])>0;pared(k,...(d?[p,e]:[e,p]),y,a,b,b,col,mat)}}
 contorno(base,-1.2,4.4,ladrillo,'clay');tapa(k,base,y+4.05,teja);contorno([...base].reverse(),4.05,4.4,teja)
 yield
 if(k.n)for(const [i,a,b] of [[1,.1,.9],[2,.1,.9],[3,.12,.6]]){const p=base[i],e=base[(i+1)%4],m=mix(mix(p,e,(a+b)/2),c,-.004);k.box(m,y+.9,dist(p,e)*(b-a),2.2,.12,vidrio,atan2(e[1]-p[1],e[0]-p[0]),'glass')}
 tapa(k,patio,y+4.1,'#6f8f5c');tapa(k,rect([-3800.1,3593.3],7,7,.4),y+4.1,'#d9d6cb')
 if(k.n===2)for(let i=0;i<8;i++)for(let j=0;j<8;j++)if((i+j)%2){const g=.4,q=[-3800.1+cos(g)*(i-3.5)*.85-sin(g)*(j-3.5)*.85,3593.3+sin(g)*(i-3.5)*.85+cos(g)*(j-3.5)*.85];tapa(k,rect(q,.85,.85,g),y+4.13,'#3b4045')}
 yield
 // Volumen gris facetado y hoja alta del costado noroccidental.
 for(let i=0;i<gris.length;i++){const a=gris[i],b=gris[(i+1)%gris.length],m=medio(gris),d=(b[0]-a[0])*(m[1]-a[1])-(b[1]-a[1])*(m[0]-a[0])>0;pared(k,...(d?[a,b]:[b,a]),y,4,6.8,6.8,'#8d9397')}
 tapa(k,gris,y+6.8,'#a3a9ad')
 const [q0,q1]=[base[0],base[1]],f=atan2(q1[1]-q0[1],q1[0]-q0[0]);k.box(mix(mix(q0,q1,.5),c,.02),y-.4,dist(q0,q1)+.6,8,.5,'#d8d6cd',f)
 for(const p of [q0,q1])k.box(p,y-.4,.7,8.4,.7,'#cf4a35',f)
 // Pico rojo: dos hojas que se cierran en una punta de 13 m.
 const punta=[-3813.4,3548.4],pie=[-3797.1,3575.8],rojo='#c23a30',P=(p,h)=>k.absolute(p,y+h)
 for(const [a,col] of [[[-3808.5,3558.6],rojo],[[-3799,3556.4],'#a92f28']]){const v=[P(pie,6.8),P(a,4),P(punta,13)],w=[P(pie,6.8),P(punta,13),P(a,4)];k.b.face('solid',v,col);k.b.face('solid',w,col)}
 const v=[P([-3808.5,3558.6],4),P([-3799,3556.4],4),P(punta,13)];k.b.face('solid',v,rojo);k.b.face('solid',[v[0],v[2],v[1]],rojo)
 k.segment([-3808.5,3558.6],y-.5,[-3808.5,3558.6],y+4.2,.3,'#8d9397');k.segment([-3799,3556.4],y-.5,[-3799,3556.4],y+4.2,.3,'#8d9397')
 yield
}
function* tunelDibujo(k){
 for(let i=0;i<4;i++){const a=foso[i],b=foso[(i+1)%4];if(i===3)continue;doble(k,'#b9b5aa',[[a,-.2],[b,-.2],[b,i===1?1.1:.75],[a,i===1?1.1:.75]])}
 for(let j=0;j<6;j++){const q=t=>[mix(foso[3],foso[2],t),mix(foso[0],foso[1],t)],[a,b]=q(j/6),[c,d]=q((j+1)/6);k.ground([a,b,d,c],PASTO+.07,['#9b988f','#817f77','#66655f','#4c4b48','#343434','#222323'][j],'solid',true)}
 if(k.n)for(const [a,b] of [[foso[0],foso[1]],[foso[2],foso[3]]]){k.segment(a,1.15,b,1.15,.035,amarillo,true);for(let j=0;j<=5;j++)k.segment(mix(a,b,j/5),.7,mix(a,b,j/5),1.15,.03,amarillo,true)}
 // Puerta de afuera, bajo lo más alto de la curva.
 const [a,b]=portal,y=k.altura(...a),f=atan2(b[1]-a[1],b[0]-a[0]),m=mix(a,b,.5);k.box(m,y-.2,3.2,2.6,.3,'#33363a',f);k.box(m,y+2.4,4,.35,.6,claro,f);for(const p of portal)k.box(p,y-.2,.4,2.7,.6,claro,f)
 yield
}

const piezas=[
 [[-3890,3330],boleraDibujo],[[-3810,3578],picoDibujo],[V.c,tunelDibujo],
 [[-2390,3360],naveCAR],[[-2495,3355],tribunaCAR],[[-2252,3480],tiroConArco],
 [C.E,coliseoDibujo],[C.E,plazaDibujo],[C.E,casetaDibujo],[[-3650,3290],obraDibujo],[[-3800,3230],canchasDibujo],
 [V.c,velodromoDibujo],[A.c,atletismoDibujo],[[-3900,3560],bicicrosDibujo],
 [[-3700,3650],k=>diamante(k,beisbol,'#b9795a',true)],[[-3750,3750],k=>diamante(k,softbol,'#c08a6a',false)],
 ...tenis.map(q=>[medio(q),k=>tenisDibujo(k,q)]),...tribunas.map(t=>[mix(t.a,t.b,.5),k=>tribunaDibujo(k,t)]),
 ...torres.map(t=>[t[0],function*(k){torre(k,t,focos(t[0]));yield}])
].map(([p,f])=>[celdaDe(p),f])
export const celdasDeportes=[...new Set([...piezas.map(([id])=>id),'-16_13','-16_14','-16_15'])]
export function* dibujar(b,t,n,_d,altura,T){
 let k
 for(const [id,f] of piezas)if(id===t.id)yield* f(k??=tools(b,altura,T,n))
}
