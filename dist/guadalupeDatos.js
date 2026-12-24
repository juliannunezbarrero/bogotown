// Cerro de Guadalupe: marco de la capilla, terrazas, escaleras, vía y mobiliario. Metros del juego.
// Trazos medidos en la ortofoto 2017 de Catastro y en fotos de calle (2013 a 2025); cotas, del MDT 2025 de IDECA.
// Aquí no se importa nada: lo leen el juego y los guiones de source/guadalupe.
export const ID_GUADALUPE=661594011
// Marco propio: s corre por la fachada, de norte a sur; d entra a la capilla; y se cuenta desde el piso de la plaza.
export const PISO=722.3
const O=[4157.8,8476.4],F=[.995,.0998]
export const aMundo=(s,d)=>[O[0]-F[1]*s+F[0]*d,O[1]+F[0]*s+F[1]*d]
export const aLocal=(x,z)=>[-(x-O[0])*F[1]+(z-O[1])*F[0],(x-O[0])*F[0]+(z-O[1])*F[1]]
export const haciaMundo=(s,y,d)=>[-F[1]*s+F[0]*d,y,F[0]*s+F[1]*d]
const lerp=(a,b,t)=>a+(b-a)*Math.max(0,Math.min(1,t))
// Terrazas: donde dos se montan manda la primera. y: cota fija o [x0,z0,y0,x1,z1,y1], rampa entre dos puntos.
export const terrazas=[
 // Tarima del costado sur, con su escalinata.
 {n:'tarima',tipo:'ladrillo',y:723.2,p:[[4159.6,8509.1],[4163.6,8507.1],[4167.3,8517.6],[4161,8518.2]]},
 {n:'plaza',tipo:'ladrillo',y:PISO,p:[[4149.7,8473],[4153,8470.4],[4157,8469.5],[4160.5,8465.5],[4167.2,8466.5],[4167.4,8478],[4158.6,8476.4],[4158.6,8486],[4169.6,8488],[4169.4,8494.2],[4177.2,8493.8],[4178,8496.2],[4171.5,8500.4],[4149.4,8500.4],[4149,8494.3],[4150.2,8488.3],[4148.7,8480]]},
 {n:'plaza sur',tipo:'ladrillo',y:[4155,8500.4,PISO,4157,8519,721.3],p:[[4149.4,8500.4],[4171.5,8500.4],[4166,8506.6],[4167.3,8517.6],[4168.6,8518.9],[4163.1,8524.4],[4158.1,8523.9],[4155.2,8521.4],[4152.4,8512.1]]},
 // Andador de asfalto junto a la baranda occidental: baja hacia el norte.
 {n:'andador',tipo:'asfalto',y:[4149,8491,721.95,4149,8466,720.3],p:[[4149.4,8500.4],[4148.5,8500.4],[4148.1,8493.4],[4147.5,8485.6],[4145.8,8475.7],[4145.9,8468.2],[4148,8463.6],[4153.4,8463.6],[4157,8469.5],[4153,8470.4],[4149.7,8473],[4148.7,8480],[4150.2,8488.3],[4149,8494.3]]},
 // Atrio de la capilla vieja, un poco más abajo que la plaza.
 {n:'atrio norte',tipo:'ladrillo',y:[4166,8466.5,PISO,4166,8461,720.75],p:[[4160.5,8465.5],[4157.6,8458.6],[4163,8453.4],[4170.2,8453.4],[4170,8461.4],[4169,8466.8],[4167.2,8466.5]]},
 // Paso entre la plaza y el patio de los carros, por detrás de la sacristía.
 {n:'paso oriental',tipo:'concreto',y:[4178,8494,PISO,4190,8487.4,719.9],p:[[4177.2,8493.8],[4181.2,8489.4],[4184.6,8486.8],[4190.2,8485.8],[4192.6,8489],[4179.6,8496.8],[4178,8496.2]]},
 // Plazoleta de ventas y comidas.
 {n:'ventas',tipo:'rojo',y:713.9,p:[[4135.4,8453.6],[4141.2,8444],[4154.5,8432.4],[4160,8430],[4166.4,8433],[4167.6,8445.4],[4139.6,8463],[4137,8460]]}
]
export const cotaTerraza=(t,x,z)=>{
 if(typeof t.y==='number')return t.y
 if(t.y==='via')return cotaVia(x,z)
 const [a,b,h,c,d,k]=t.y,u=c-a,v=d-b
 return lerp(h,k,((x-a)*u+(z-b)*v)/(u*u+v*v))
}
// Escaleras: [x,z,y] en cada quiebre.
export const escaleras=[
 {n:'a las ventas',ancho:2.6,p:[[4149.8,8466,720.3],[4150.3,8464,720.3],[4151.6,8459.4,718.2],[4152,8458.2,718.2],[4154.1,8450.6,713.9],[4154.7,8448.4,713.9]]},
 {n:'al atrio norte',ancho:2.2,p:[[4178.8,8446.6,715.2],[4176.4,8447.3,715.4],[4171,8449.2,717.7],[4167.6,8451,719.1],[4166.2,8454.6,720.75],[4166,8456,720.75]]},
 {n:'tarima',ancho:3,p:[[4160.4,8504,722.08],[4160.9,8505.6,722.08],[4161.7,8508,723.2],[4162.5,8510.4,723.2]]}
]
// Vía: eje y punto de la rasante en que empieza. El relieve lleva su banca y el carro rueda sobre él.
export const vias=[
 // La que llega del cruce con la vía a Choachí. Hacia el oriente se sale del mapa.
 {n:'acceso',ancho:5.2,p:[[4313,8488],[4303,8480.6],[4297.5,8468.2],[4289.6,8448.8],[4279.4,8430.1],[4264.5,8418.8],[4254.3,8413.5],[4245.2,8409.9],[4239.6,8408.6],[4234.6,8412.4],[4236,8418.6]],desde:0},
 {n:'subida',ancho:6.6,p:[[4236,8418.6],[4246.5,8429.1],[4257.4,8438.4],[4263.5,8447.6],[4266.4,8459.2],[4266.6,8470],[4262.6,8475.4],[4257.6,8467],[4252,8459],[4246.8,8454.6],[4238.2,8448.3],[4227.4,8443.1],[4215.8,8437.6],[4202,8430.5],[4191.8,8427],[4180.9,8427.2],[4173.4,8429.6],[4168.6,8433.4],[4167.9,8438],[4170.8,8441.4],[4176.9,8441.8],[4184.7,8443.2],[4191.4,8446.6],[4196.6,8451.2],[4200.2,8457.1],[4201.3,8463.2],[4199.6,8470],[4196,8476.4]],desde:125.03}
]
// Rasante de las dos vías seguidas, cada 8 m desde el oriente: la curva que menos se aparta de IDECA sin que la pendiente
// cambie más de 1,5° en 5 m. Descansa en la curva de las ventas y termina a nivel en el patio alto.
const RASANTE=[669.19,669.51,669.84,670.22,670.66,671.2,671.88,672.69,673.63,674.69,675.83,677.02,678.24,679.48,680.73,681.99,683.24,684.49,685.73,686.96,688.19,689.41,690.63,691.86,693.1,694.37,695.68,697.04,698.47,699.97,701.54,703.16,704.84,706.55,708.23,709.84,711.27,712.41,713.23,713.89,714.62,715.43,716.31,717.24,718.19,719.12,720.01,720.9]
export function rasante(s){
 const u=Math.max(0,Math.min(RASANTE.length-1.001,s/8.017)),i=Math.floor(u),t=u-i,q=k=>RASANTE[Math.max(0,Math.min(RASANTE.length-1,k))],a=q(i-1),b=q(i),c=q(i+1),d=q(i+2)
 return b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a)))
}
// Eje suavizado de una vía con su rasante: [x,z,y].
export function trazo(v){
 let q=v.p,s=v.desde
 for(let n=0;n<2;n++)q=[q[0],...q.slice(1).flatMap((b,i)=>{const a=q[i],m=t=>a.map((c,j)=>c+(b[j]-c)*t);return [m(.25),m(.75)]}),q.at(-1)]
 return q.map((p,i)=>{if(i)s+=Math.hypot(p[0]-q[i-1][0],p[1]-q[i-1][1]);return [...p,rasante(s)]})
}
// Cota de la vía en un punto de los patios por donde pasa, promediada entre la entrada y la salida.
let ejes=null
export function cotaVia(x,z){
 ejes??=vias.flatMap(trazo);let s=0,p=0;for(const [a,b,y] of ejes){const d=(x-a)**2+(z-b)**2;if(d>400)continue;const g=1/(d*d+2);s+=y*g;p+=g}return p?s/p:0
}
// Superficies de asfalto que ensanchan la vía: redondel, bahía del parqueadero y patio alto.
export const patios=[
 {n:'redondel',y:'via',p:[[4255.6,8470],[4260,8461],[4267.6,8459],[4271.4,8468],[4271.6,8480],[4266,8485.4],[4259.6,8481.4]]},
 {n:'bahía norte',y:'via',p:[[4228.6,8404],[4236,8402.4],[4242.4,8406.6],[4241.4,8413.4],[4233.4,8417.6],[4229.4,8413]]},
 {n:'patio alto',y:719.75,p:[[4189.6,8467],[4197,8467],[4205,8466],[4207.8,8466.4],[4208.4,8470],[4200.6,8476.2],[4191.6,8488.4],[4189.4,8485.4],[4188.4,8472]]}
]
// Mirador redondo del patio alto, con la cruz en el piso.
export const mirador={x:4211.6,z:8464.8,r:4.6,y:719.9}
// Cajones: x, z, rumbo.
export const cajones=[[4229.8,8408.4,1.2],[4231.6,8405.6,1.2],[4234.6,8404.2,2.8],[4238.4,8405,2.8],[4269.6,8464.4,.1],[4269.9,8470,.1],[4269.6,8476.2,-.1],[4193.4,8478.6,2.4],[4191,8481.6,2.4],[4204.4,8464.6,-1.2]]
export const casetas=[[4173.9,8434.4,.26],[4179.8,8432.6,.1],[4185.8,8432.4,-.12],[4191.8,8433.4,-.3],[4197.6,8435.6,-.44],[4203,8438.4,-.5]]
// Cipreses del costado oriental de la plaza, altos y oscuros: contra ellos se recorta el blanco. x, z, alto.
export const cipreses=[[4176.4,8501.6,17],[4180.8,8498.4,16],[4185.6,8495.6,15],[4172,8506.4,17],[4177.6,8507,18],[4183.6,8503,17],[4189.4,8499.4,15],[4171.4,8512.4,16],[4175,8514.6,15],[4181.8,8510.4,16],[4188.6,8506.4,15],[4194.4,8493.6,14],[4173.4,8520.2,14],[4180,8518,15],[4195.6,8501.6,14],[4181.4,8449.8,11],[4186.8,8517,14]]
// Antenas: x, z, alto, ancho de la base, tirantes.
export const antenas=[[4142.4,8543.4,31,4.4,false],[4138.6,8533,54,.9,true]]
export const casetaAntenas=[[4148.2,8534.3],[4157,8538.6],[4153.4,8546.6],[4144.2,8541]]
export const faroles=[[4150.9,8489.4],[4149.8,8473.4],[4157.2,8469.6],[4146.2,8468.2],[4160.7,8465.2],[4159.4,8508.6],[4167.4,8518],[4155.3,8521.3],[4205.8,8461.4],[4207.6,8469.2],[4216.4,8465]]
export const postes=[[4147.4,8464.6],[4171.6,8449.6],[4203.6,8455.4],[4222.6,8437.2],[4242.6,8446.8],[4148.8,8519],[4199.4,8483.4]]
