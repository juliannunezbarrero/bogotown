// Jardín Botánico de Bogotá José Celestino Mutis, Calle 63 con Carrera 68.
// Planta: ortofoto distrital 2025 (IDECA) y OpenStreetMap (ODbL). Colecciones y especies: colección
// viva del Jardín. Formas y materiales: fotos de calle y portafolio 2026 del Jardín. Lo dibuja jardinBotanico.js. La reja sale de source/predios/cerramientos/jardinBotanico.json
// y los árboles de source/arbolado_jardinBotanico.py, que lee de aquí lo que hay que dejar libre.
const {hypot,min,max,floor,ceil,round,cos,sin,atan2,abs,PI}=Math
export const dist=(a,b)=>hypot(a[0]-b[0],a[1]-b[1]),mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t)
export const celdaDe=([x,z])=>floor((x+128)/256)+'_'+floor((z+243)/256)
export const centro=q=>q.reduce(([x,z],[a,b])=>[x+a/q.length,z+b/q.length],[0,0])
export const celdasJardin=['-15_13','-15_14','-16_13','-16_14','-17_13','-17_14','-18_13','-18_14']
export const contorno=[[-4419.7,3124.4],[-4404.9,3111.5],[-4054,3125.1],[-3976.3,3128.8],[-3954.7,3171.2],[-3938,3203.9],[-3978.2,3514],[-4539.3,3445.3],[-4477.3,3261.6],[-4446.7,3171.2],[-4430.8,3130.8]]

// --- Senderos: [ancho, material, puntos] ------------------------------------------------------
const gris=['paving','#c2bfb8'],ladrillo=['pavers','#c9a08e'],losa=['paving','#d2cbbd'],tierra=['paving','#b59c7c']
export const senderos=[
 // De la portería al Tropicario.
 [4,ladrillo,[[-3982,3191],[-3994,3199],[-4006,3207],[-4016,3212]]],
 [2.6,losa,[[-4023.5,3215.5],[-4034,3222],[-4043,3229.5],[-4050,3237],[-4056,3240.6],[-4062.5,3240.8]]],
 [2.6,losa,[[-4093.4,3240.6],[-4105,3243.2],[-4123,3249]]],
 [5,losa,[[-4123,3249],[-4129,3259],[-4136,3267.5],[-4150,3276.5],[-4171,3288],[-4190,3297],[-4216,3309.5],[-4240,3319.5],[-4268,3331.8],[-4290,3342.5],[-4310,3351.5],[-4329,3360]]],
 [3,losa,[[-4139,3270.5],[-4155,3283],[-4167,3296],[-4175,3308],[-4182,3319]]],
 // Anillo del norte y del lago.
 [2.6,ladrillo,[[-4018.5,3209],[-4037,3201.5],[-4045,3191.5],[-4055,3187],[-4063,3186],[-4084,3183],[-4110,3182],[-4138,3180]]],
 [3.4,gris,[[-4138,3180],[-4238,3181],[-4285,3182],[-4311,3161],[-4360,3174],[-4406,3205],[-4422,3222],[-4430,3246],[-4429,3275],[-4430,3297],[-4434,3315],[-4436,3340],[-4440,3370],[-4443,3390],[-4447,3408],[-4452,3420]]],
 [3.4,gris,[[-4138,3180],[-4130.5,3192],[-4126.5,3215],[-4126,3238],[-4123,3249],[-4117,3266],[-4105,3283],[-4087,3287],[-4066,3312],[-4048,3347]]],
 [2.6,ladrillo,[[-4016,3214.5],[-4003,3217.5],[-4001,3243],[-4009,3267],[-4013,3284],[-4015,3300],[-4015,3313],[-4024,3325],[-4048,3347]]],
 // Avenida de palmas, plantas ornamentales y rosaleda.
 [3,gris,[[-4236,3181],[-4234,3196],[-4226,3213],[-4219,3230],[-4212,3245],[-4208,3254.5]]],
 [2.6,losa,[[-4208,3254.5],[-4197,3250.6],[-4185,3246]]],
 [1.5,losa,[[-4155,3181.5],[-4156,3190],[-4158,3200],[-4164,3207],[-4170,3215],[-4173,3224],[-4177,3233],[-4186,3238],[-4185,3246],[-4180,3258],[-4174.5,3270],[-4172,3283],[-4171,3287]]],
 [3.6,ladrillo,[[-4148.5,3182],[-4149,3190],[-4149,3202],[-4157,3212],[-4162.5,3222],[-4165.5,3232],[-4171,3240],[-4180,3244],[-4185,3246]]],
 [2.6,losa,[[-4185.5,3256.5],[-4177,3278]]],[2.6,losa,[[-4222,3272],[-4212.5,3293]]],
 // Bosque andino y huerto.
 [2.2,tierra,[[-4285,3182],[-4269,3222],[-4279,3249],[-4317,3285],[-4311,3309],[-4325,3325],[-4329,3360],[-4333,3387],[-4327,3403],[-4314,3452]]],
 [2.2,tierra,[[-4268,3331.8],[-4288,3307],[-4311,3309]]],
 [3,gris,[[-4263,3334],[-4253,3343.5],[-4244,3356],[-4235,3371],[-4222,3384],[-4204,3390],[-4178,3390],[-4155,3399]]],
 // Páramo, sur y ambiente subxerofítico.
 [2.6,gris,[[-4048,3347],[-4080,3337],[-4098,3332],[-4117,3335],[-4134,3352],[-4146,3377],[-4155,3399],[-4162,3428],[-4174,3451]]],
 [1.6,tierra,[[-4048,3347],[-4070,3362],[-4101,3380],[-4101,3398],[-4107,3408],[-4117,3413],[-4132,3413],[-4157,3408]]],
 [1.4,tierra,[[-4101,3380],[-4092,3390],[-4093,3408],[-4110,3418],[-4135,3425],[-4161,3424]]],
 [2.6,gris,[[-4048,3347],[-4052,3374],[-4055.5,3400],[-4060,3424],[-4080,3434],[-4107,3445],[-4174,3451],[-4247,3464],[-4314,3452],[-4380,3448],[-4417,3444],[-4452,3420]]],
 [2,tierra,[[-4422,3222],[-4432,3190],[-4449,3194],[-4470,3252],[-4501,3346],[-4500,3380],[-4490,3404],[-4452,3420]]],
 // Domo herbal y rotonda del sur.
 [2.4,ladrillo,[[-4430,3297],[-4420,3306],[-4408,3311],[-4405,3296]]],
 [3,losa,[[-4329,3360],[-4341,3367],[-4352,3374],[-4366,3382.5],[-4377,3388]]],
 [1.6,gris,[[-4381,3385],[-4378,3352],[-4390,3330],[-4408,3311]]],
 [2,losa,[[-4283,3339.5],[-4281.5,3348]]],
 [2.4,tierra,[[-4259,3400],[-4241,3407],[-4228,3388]]]
]

// --- Agua -------------------------------------------------------------------------------------
const isla=[[-4081,3266],[-4084.5,3265.5],[-4087,3262],[-4088,3257],[-4086,3254],[-4081,3252.5],[-4076,3253.5],[-4076,3258],[-4077.5,3262]]
export const aguas={
 lago:[[-4077,3208],[-4074,3203.5],[-4069,3200.5],[-4062,3199.8],[-4055,3201.5],[-4050,3205],[-4047,3210],[-4046,3217],[-4047.5,3223],[-4051,3228],[-4056,3231],[-4062,3232],[-4065,3234],[-4066.5,3238],[-4068,3243],[-4068,3248],[-4065,3255],[-4060,3259],[-4053,3264],[-4047,3269],[-4045,3271.5],[-4049,3274],[-4054,3274.5],[-4059,3272],[-4063,3268.5],[-4070,3267.5],[-4077,3267.8],[-4083,3269.5],...isla,isla[0],[-4083,3269.5],[-4088,3268],[-4093,3264],[-4098,3259.5],[-4097,3256],[-4100,3253.5],[-4104,3252],[-4104,3250],[-4098,3247.6],[-4090,3246],[-4082,3244.6],[-4079,3243],[-4079.5,3239],[-4079,3234],[-4080,3231],[-4083,3228.5],[-4088,3227.5],[-4092,3229],[-4095.5,3234],[-4098,3237],[-4102,3237.5],[-4105,3236],[-4105,3228],[-4102,3221],[-4098,3215],[-4093,3211.5],[-4086,3211.5],[-4081,3214],[-4078,3212]],
 espejo:[[-4200.4,3310],[-4198.4,3310.5],[-4195.4,3324],[-4182,3325.6],[-4177,3322.6],[-4174.4,3313],[-4172.3,3309.5],[-4170.4,3313.4],[-4164.5,3315.8],[-4161.6,3318.6],[-4161.6,3327],[-4159.4,3331.6],[-4166,3332.9],[-4191.5,3333],[-4198.5,3336.6],[-4206,3339.4],[-4213,3339.6],[-4213,3345.2],[-4217,3351],[-4221,3351],[-4225,3340],[-4222.4,3335.4],[-4218,3338],[-4212.6,3337.6],[-4206.4,3335.8],[-4201.2,3332],[-4199.2,3327],[-4200.4,3321.6]],
 foso:[[-4217.2,3352],[-4220.6,3352],[-4221.4,3360],[-4219,3369],[-4215.2,3372.6],[-4215,3370.8],[-4217.1,3363]],
 subxerofitico:[[-4480,3360.3],[-4478.8,3360.8],[-4477.2,3362.9],[-4476.4,3367],[-4476.2,3370.9],[-4475.6,3373.6],[-4477.1,3376.7],[-4479.6,3378.1],[-4480.2,3380.9],[-4483.2,3382.9],[-4486.6,3382.3],[-4490,3379.7],[-4491.9,3375.4],[-4492.7,3370.5],[-4490,3365.3],[-4488,3362.5],[-4484.7,3360],[-4482.2,3359.5]],
 paramo:[[-4135,3392],[-4131,3391],[-4126,3394],[-4126,3399],[-4130,3404],[-4134,3406],[-4138,3403],[-4137,3397]],
 cascada:[[-4009,3302],[-4002.6,3302],[-4001.6,3306],[-4002.4,3312],[-4005,3314.4],[-4008.6,3312],[-4010,3307]]
}
// Pasos sobre el agua: [nombre, ancho, puntos]. El tablero va a `tablero` y baja en las dos puntas.
export const tablero=.5,rampa=1.6
export const puentes=[
 ['lago',3.4,[[-4062,3240.4],[-4080.6,3234.6]]],
 ['tropicario',2.4,[[-4202,3319.4],[-4197.6,3328.6],[-4173.4,3329.2],[-4166.4,3314.6]]],
 ['salida',2,[[-4214.6,3358.4],[-4225,3357.6]]]
]

// --- Tropicario: seis invernaderos -------------------------------------------------------------
// Altura entre 7 y 20 m (Voz de América, 2024); la de cada uno se midió en foto y es aproximada.
// zocalo: concreto inclinado; muro: hasta dónde sube el vidrio vertical; mete: retranqueo del faldón.
const domo=(nombre,h,zocalo,muro,mete,puertas,planta,senda)=>({nombre,h,zocalo,muro,mete,puertas,planta,senda,c:centro(planta)})
export const domos=[
 domo('Biodiversario',9.2,1.9,5.6,.13,[[-4207.5,3317.15]],[[-4215,3315.3],[-4219,3318],[-4220.5,3323],[-4221.3,3329],[-4220.3,3334],[-4217.5,3336.5],[-4213,3336.5],[-4207,3334.5],[-4202,3331],[-4200.3,3327],[-4201.5,3322.5],[-4205,3318.5],[-4210,3315.8]],null),
 domo('Bosque seco',8.4,1.9,5.2,.12,[[-4166.2,3313.77],[-4153.5,3315.1]],[[-4157.5,3294.5],[-4161.5,3297],[-4166.5,3303],[-4169.2,3309],[-4168.8,3312.5],[-4164.5,3314.6],[-4158,3315.4],[-4152,3315],[-4149.3,3312],[-4148.8,3306],[-4150.3,3300],[-4153.5,3295.8]],[[-4166.2,3313.8],[-4161,3307],[-4155,3308.5],[-4153.5,3315.1]]),
 domo('Superpáramo',7.2,1.7,4.6,.12,[[-4153.6,3316.52],[-4154.4,3333.29]],[[-4160.5,3322],[-4160.8,3326.5],[-4158,3331],[-4152.5,3334.5],[-4146.5,3335.7],[-4143,3333],[-4141,3327.5],[-4140.2,3321],[-4141.5,3316.3],[-4145.5,3314.8],[-4151.5,3315.6],[-4157,3318]],[[-4153.6,3316.5],[-4149.5,3325],[-4154.4,3333.3]]),
 domo('Colecciones especiales',12.6,2.2,9.6,.12,[[-4154.8,3335.37],[-4170.6,3346.2]],[[-4169.5,3336.5],[-4165.5,3334],[-4158,3334],[-4151,3337],[-4145.5,3341.5],[-4143.2,3346],[-4145.5,3350.5],[-4152,3356.5],[-4159.5,3360.5],[-4165,3361.2],[-4168.3,3357],[-4170.6,3349],[-4170.6,3341.5]],[[-4154.8,3335.4],[-4156,3345],[-4161,3348],[-4170.6,3346.2]]),
 domo('Selva húmeda',19.6,.35,13.4,.42,[[-4172.15,3346.2],[-4194.7,3352.4]],[[-4196.8,3345.5],[-4194.5,3341.5],[-4188,3336.7],[-4181,3335.2],[-4176,3335.6],[-4172.8,3338.5],[-4172,3345],[-4173,3353],[-4175.5,3359.5],[-4179,3361],[-4185,3360],[-4192,3356],[-4196.5,3350]],[[-4172.2,3346.2],[-4183,3343],[-4190,3347.5],[-4194.7,3352.4]]),
 domo('Plantas útiles',20,.35,13.8,.42,[[-4196.9,3351.92],[-4216,3358.4]],[[-4211.5,3347],[-4207,3346],[-4201,3348.5],[-4195,3353.5],[-4191,3360],[-4191.8,3363.5],[-4196.5,3367.5],[-4204,3371.7],[-4211,3373],[-4214,3370.5],[-4216,3363],[-4216,3355],[-4214.5,3349.5]],[[-4196.9,3351.9],[-4203,3355],[-4206,3361.5],[-4216,3358.4]])
]
export const vano=2.6,altoVano=2.7
// Planta con los dos cantos de cada puerta como vértices. Devuelve [punto, puerta?] por lado.
export function lados({planta,puertas}){
 const r=[]
 planta.forEach((a,i)=>{
  const b=planta[(i+1)%planta.length],l=dist(a,b),u=[(b[0]-a[0])/l,(b[1]-a[1])/l]
  r.push([a,false])
  const aqui=puertas.map(p=>[(p[0]-a[0])*u[0]+(p[1]-a[1])*u[1],abs((p[1]-a[1])*u[0]-(p[0]-a[0])*u[1])]).filter(([s,t])=>t<.5&&s>0&&s<l).sort((a,b)=>a[0]-b[0])
  for(const [s] of aqui){
   const m=min(max(s,vano/2+.05),l-vano/2-.05)
   r.push([mix(a,b,(m-vano/2)/l),true],[mix(a,b,(m+vano/2)/l),false])
  }
 })
 return r
}
// Pasillos cubiertos entre invernaderos vecinos.
export const pasillos=[[domos[1].puertas[1],domos[2].puertas[0]],[domos[2].puertas[1],domos[3].puertas[0]],[domos[3].puertas[1],domos[4].puertas[0]],[domos[4].puertas[1],domos[5].puertas[0]]]

// --- Pisos y colecciones ------------------------------------------------------------------------
export const rueda=([x,z],r,n=16,a0=0)=>Array.from({length:n},(_,i)=>[x+cos(a0+i*2*PI/n)*r,z+sin(a0+i*2*PI/n)*r])
export const porteria=[-3954.7,3171.2]
export const octagono=[-4020,3213.5],herbal=[-4404,3289.5],rotonda=[-4384,3392]
export const plazaPorteria=[[-3985,3166],[-3980,3166],[-3976,3171],[-3968,3173],[-3961,3169],[-3956,3167.5],[-3952.4,3174.6],[-3958,3181],[-3961,3190],[-3965,3197],[-3980,3199],[-3989,3190],[-3984,3179],[-3984,3171]]
export const acceso=[[-3966.4,3131],[-3930,3132.6],[-3900,3134],[-3890,3134.8],[-3890,3137.6],[-3912,3142],[-3930,3152],[-3946,3160],[-3951.6,3166],[-3956.6,3167.4],[-3958.6,3155]]
// Prado y arboleda de afuera, entre la reja, la ciclorruta y la Unidad Deportiva (OSM 1127345559).
const antesala=[[-3976.3,3128.8],[-3954.7,3171.2],[-3938,3203.9],[-3887.4,3166.6],[-3875.4,3157.7],[-3860,3146.3],[-3898.7,3132.5],[-3949.6,3130]]
export const plazaPiedra=[[-4196,3313.5],[-4180,3307.5],[-4176.4,3313.4],[-4179,3321.4],[-4183,3324.2],[-4192.5,3322.8],[-4194.4,3318]]
export const graderia=[[-4201,3306.5],[-4180,3297],[-4180,3307.5],[-4196.4,3313.6]]
export const llegadaTropicario=[[-4215,3312.4],[-4203,3307],[-4200.8,3309.4],[-4200.8,3320.4],[-4203,3319.4],[-4206,3317.4],[-4212,3314.6]]
export const estacionamiento=[[-3964,3216.4],[-3947.5,3221],[-3949,3246],[-3967,3243]]
export const huertas=[[[-4263,3390],[-4234,3374],[-4229,3388],[-4259,3400]],[[-4314,3383],[-4297,3384],[-4283,3388],[-4262,3385],[-4259,3399],[-4268,3418],[-4282,3412],[-4297,3407],[-4312,3398]]]
const bosques=[
 [[-4416,3130],[-4290,3130],[-4110,3134],[-4110,3177],[-4240,3177],[-4285,3178],[-4311,3157],[-4360,3170],[-4428,3168]],
 [[-4358,3179],[-4312,3166],[-4288,3186],[-4273,3222],[-4283,3249],[-4320,3285],[-4314,3306],[-4326,3322],[-4335,3350],[-4371,3372],[-4371,3350],[-4383,3325],[-4380,3300],[-4378,3275],[-4400,3266],[-4422,3264],[-4418,3225],[-4402,3208]],
 [[-4281,3186],[-4241,3186],[-4230,3222],[-4218,3252],[-4228,3264],[-4218,3298],[-4262,3324],[-4285,3303],[-4307,3304],[-4311,3286],[-4275,3250],[-4265,3222]],
 [[-3997,3243],[-3950,3246],[-3957,3300],[-3966,3392],[-4040,3400],[-4044,3350],[-4021,3326],[-4000,3318],[-4000,3300],[-4008,3282],[-4005,3267]],
 [[-4096,3337],[-4052,3350],[-4064,3420],[-4084,3428],[-4086,3400],[-4086,3380],[-4070,3358]],
 [[-4164,3452],[-4180,3455],[-4247,3468],[-4247,3476],[-4000,3506],[-4000,3466],[-4040,3470],[-4090,3496],[-4090,3462],[-4110,3462]]
]
export const cascada=[-4005.8,3301.6],rellano=rueda([-4006,3320],4.7,12)

// Edificios de una planta: [nombre, centro, giro, frente, fondo, alto, muro, cubierta, tipo]
export const edificios=[
 ['auditorio',[-4001.5,3146.5],.2,19,12,5.2,'brick','#5d6470','plana'],
 ['administración norte',[-4008.5,3157.5],.2,25,9,4.4,'brick','#e2e6df','franjas'],
 ['administración occidente',[-4018.5,3173.5],.2,9.4,23,3.8,'brick','#4d7a68','plana'],
 ['administración oriente',[-4001,3174.5],.2,9,17,4,'brick','#b8bab5','plana'],
 ['patio cubierto',[-4009.4,3171.6],.2,8,12,3.7,'brick','#4d7a68','piramide'],
 ['oficinas norte',[-3977,3214.5],.17,21,8,3.6,'brick','#d5d6d0','plana'],
 ['oficinas sur',[-3980.6,3234],.17,23,8,3.6,'brick','#d5d6d0','plana'],
 ['oficinas occidente',[-3987.3,3223.2],.17,6,11,3.5,'brick','#d5d6d0','plana'],
 ['oficinas oriente',[-3970.6,3225.4],.17,7.6,11,3.5,'brick','#d5d6d0','plana'],
 ['taller norte',[-4090.5,3135.5],.24,16,11,4.2,'claro','#eceeea','plana'],
 ['taller 1',[-4099.8,3144],.24,7.6,8,3.4,'claro','#a8a69c','plana'],
 ['taller 2',[-4090,3146],.24,8,8,3.4,'claro','#b0aa9e','plana'],
 ['taller 3',[-4078.6,3141],.2,7,8.4,3.4,'claro','#c2beb2','plana'],
 ['casa 1',[-4095.5,3168.5],.3,7,8,3,'claro','#dfe0da','agua'],
 ['casa 2',[-4086,3169.4],.2,7.6,5.6,3,'claro','#dfe0da','agua'],
 ['casa del agua',[-4370,3121],.09,22,11,4.6,'claro','#eceeea','plana'],
 ['herbario',[-4066,3456.5],-.72,24,21,4.4,'claro','#d9dad4','piramide'],
 ['investigación',[-4085.6,3457.6],-.62,12,9,3.6,'claro','#d9dad4','plana'],
 ['laboratorio',[-4097.4,3456],.9,11,6,3.4,'claro','#cfcac2','plana'],
 ['vivero grande',[-4007,3434],1.467,50,16.4,5.4,'vidrio','#a9b5b3','agua'],
 ['sombrío',[-3976.5,3422],1.735,37,8.6,3.6,'vidrio','#5f6564','agua'],
 ['bromelias',[-4068,3476.5],.177,23,7.6,3.8,'vidrio','#aab4b6','agua'],
 ['orquídeas 1',[-4076.4,3488.4],.2,15.6,9,3.8,'vidrio','#c3cbcc','agua'],
 ['orquídeas 2',[-4056,3492.4],.02,21,9.6,3.8,'vidrio','#8f9a9c','agua'],
 ['vivero de la huerta',[-4236,3438],1.45,38,16,5,'vidrio','#c6cbca','agua'],
 ['semillero',[-4273,3420],.55,10,6,3,'vidrio','#c9d0cf','agua'],
 ['taquilla',[-3971.4,3201.6],.09,7,3.2,2.9,'claro','#3f7a4d','plana']
]
export const casaDe=([,c,f,l,d],m=0)=>{const P=marco(c,f);return [P(-l/2-m,-d/2-m),P(l/2+m,-d/2-m),P(l/2+m,d/2+m),P(-l/2-m,d/2+m)]}
export const marco=([x,z],f)=>{const u=cos(f),v=sin(f);return (s,t)=>[x+u*s-v*t,z+v*s+u*t]}
export const aula=[-4087,3237],maloka=[-4034.5,3418.5],choza=[-4265,3406],carpa=[-4139.4,3188.6]
// Centro de atención al visitante: cuatro pétalos. [planta, cerrado en el primer piso]
export const petalos=[
 [[[-4286.5,3347],[-4283,3342.5],[-4279,3342],[-4274,3344],[-4271.5,3347],[-4273,3348.6],[-4277,3349.6],[-4282,3349.5]],0],
 [[[-4290,3359.5],[-4286,3354.5],[-4281,3352],[-4276,3352.5],[-4274.5,3355],[-4277,3358.5],[-4280.5,3361],[-4286,3361.5]],1],
 [[[-4272.5,3352],[-4269,3350.8],[-4265,3353],[-4262,3357],[-4261.5,3362.5],[-4266,3361.5],[-4270,3358.5],[-4272.5,3355]],1],
 [[[-4274.5,3361],[-4270.5,3363.5],[-4267.5,3368],[-4268,3374],[-4271,3379.5],[-4274,3382.5],[-4277.5,3379],[-4280,3373],[-4279.5,3367.5],[-4277,3363.5]],2]
]
// Predios de catastro que dibuja este módulo.
export const propios=new Set([2212210191,2212210192,2212210193,2212210194,2212210195,2212210196,2212210197,2212214274,2212214275,2212214276,2212214277,2212214278,2212214279,2212214280,2212214281,2211726852,2211726853,2211730945])

// Rosaleda: retícula girada con la fuente al centro. Camas [s,t,largo,fondo] en su marco.
export const fuente=[-4199.5,3276.5]
export const giroRosas=-.42,R=marco(fuente,giroRosas)
export const camas=[[-13.4,-11.4,7.4,2.6],[-5.2,-11.4,3.6,7],[2.2,-10.8,4,6.8],[10.6,-12.6,8,3],[9.8,-6,3.2,3.2],[13.6,-6,3.2,3.2],[9.8,-2.2,3.2,3.2],[13.6,-2.2,3.2,3.2],[4.8,0,2.6,7],[13,5,4,4],[8.6,6.4,3,4.4],[4,9,4,5],[-3.6,8.6,4,5],[-10,5.6,4,3.4],[-13.8,5.6,3,3.4],[-10,10.4,7.6,3],[-14.6,-4.6,3.4,3.2],[-10.2,-4.6,3.2,3.2],[-14.6,0,3.4,3.2],[-6,.4,2.6,6],[13.4,12.6,9,3.2],[-7,14.6,12,3.4]]
// Plantas ornamentales: [centro, radio s, radio t, giro, color, redonda?]
export const macizos=[[[-4191.5,3213.5],7,10,.2,'#7c4f6a',1],[[-4181.5,3216],4.4,8.6,.35,'#6f8d46',1],[[-4184,3227.5],8,2.6,-.25,'#d9a640',1],[[-4167.5,3202],4.4,4.6,0,'#a8485a',1],[[-4175.5,3209],2.6,5.4,-.5,'#5f7f3f',0],[[-4175,3218.5],2.4,2.8,0,'#e6e2ea',1],[[-4203.5,3219],3.6,7.6,-.4,'#6b7f42',0],[[-4209,3201.5],4.8,5,0,'#7f9a4a',1],[[-4217.5,3206.5],3.4,7.4,-.42,'#8a4a4d',0],[[-4210,3191],7.4,2.8,0,'#8d6a90',0],[[-4192,3199],6,2.8,0,'#d8d3e2',0],[[-4180.5,3196],3,5.2,0,'#6d8b46',0],[[-4202,3237.5],6.2,6.2,0,'#5d7440',1]]
// Mobiliario: bancas [x,z,rumbo] y señales [x,z,rumbo].
export const bancas=[[-4041,3233.4,.74],[-4055.5,3237.6,.26],[-4049.4,3251,.4],[-4081,3277,.1],[-4047.5,3279,.3],[-4160,3194,1.45],[-4176,3226,1.2],[-4224,3205,1.15],[-4215.4,3232.4,1.15],[-4286,3326,1.57],[-4300,3344,.42],[-4250,3311.4,.42],[-4146,3271.4,.55],[-4134,3222,1.6],[-4132.6,3202,1.5],[-4426,3262,1.57],[-4432,3352,1.5],[-4412,3313.6,.3],[-4110,3410.6,.2],[-4043.4,3330.6,.8],[-4183,3386.6,0],[-4470,3372.4,1.57],[-3975,3173.6,.2],[-3982.4,3183,1.4]]
export const senales=[[-3990,3193.6,2.1],[-4025.6,3208.8,2.2],[-4058,3237,1.4],[-4119,3245.4,1.3],[-4142,3266.4,1.2],[-4212,3305.4,.4],[-4214,3248.6,-.6],[-4158,3188,.6],[-4263,3326.6,.5],[-4331.6,3356,1.4],[-4425.6,3300,1.8],[-4448,3404,1.4],[-4051.8,3349.6,.6],[-4157.6,3396,.5],[-4018.6,3312,1.2],[-4287.6,3178,.2]]

const aSegmento=([x,z],[a,b],[c,d])=>{const u=c-a,v=d-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)));return hypot(x-a-u*t,z-b-v*t)}
export const aLinea=(p,l)=>{let m=Infinity;for(let i=1;i<l.length;i++)m=min(m,aSegmento(p,l[i-1],l[i]));return m}
export const dentro=([x,z],r)=>{let d=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)d=!d}return d}
// Recorte de un polígono al cuadro de la celda, y a otra caja si se da (Sutherland y Hodgman).
export function recortar(r,id,[a0,b0,a1,b1]=[-1e5,-1e5,1e5,1e5]){
 const [i,j]=id.split('_').map(Number),x0=i*256-128,z0=j*256-243
 for(const [k,v,s] of [[0,max(a0,x0),1],[0,min(a1,x0+256),-1],[1,max(b0,z0),1],[1,min(b1,z0+256),-1]]){
  const q=[]
  r.forEach((a,n)=>{
   const b=r[(n+1)%r.length],da=(a[k]-v)*s,db=(b[k]-v)*s
   if(da>=0)q.push(a)
   if(da>=0!==db>=0)q.push(mix(a,b,da/(da-db)))
  })
  r=q
  if(r.length<3)return null
 }
 return r
}

// Lo que los árboles deben dejar libre: [ancho o holgura, puntos, cerrado]. Lo lee el guion del arbolado.
export const reservas=()=>[
 ...senderos.map(([w,,l])=>[w/2+.6,l,0]),...puentes.map(([,w,l])=>[w/2+.8,l,0]),
 ...Object.values(aguas).map(r=>[.6,r,1]),
 ...domos.map(d=>[1.2,d.planta,1]),...edificios.map(e=>[1,casaDe(e),1]),...petalos.map(([r])=>[1,r,1]),
 ...[plazaPorteria,acceso,plazaPiedra,graderia,llegadaTropicario,estacionamiento,...huertas].map(r=>[.6,r,1]),
 [1,rueda(aula,6.8),1],[1,rueda(maloka,9),1],[1,rueda(choza,4.6),1],[1,rueda(carpa,4.6),1],[1,rueda(octagono,5),1],[1,rueda(herbal,19.5),1],[1,rueda(rotonda,8),1],
 [.6,rellano,1],[1.4,[[-4010,3301],[-4001,3301]],0],
 [.8,[[-20,-17],[20,-17],[20,17],[-20,17]].map(([s,t])=>R(s,t)),1],
 ...macizos.map(([c,a,b,f])=>[.5,[[-a,-b],[a,-b],[a,b],[-a,b]].map(p=>marco(c,f)(...p)),1]),
 ...bancas.map(([x,z])=>[1.2,[[x-.6,z],[x+.6,z]],0]),...senales.map(([x,z])=>[.7,[[x-.1,z],[x+.1,z]],0]),
 [1.6,[[-3968,3135],[-3961,3135]],0]
]

// --- Datos de la celda -------------------------------------------------------------------------
export function arboladoOnce(id,d){
 if(!celdasJardin.includes(id)||d[2].some(z=>z[3]==='jardin'))return
 // Los senderos de OSM y el agua se vuelven a trazar con la ortofoto de 2025.
 d[2]=d[2].filter(([t,r])=>!((t===6||t===3)&&r.every(p=>dentro(p,contorno)||aLinea(p,[...contorno,contorno[0]])<1.5)))
 // El contorno peatonal de afuera llega como línea; aquí es prado con su plaza de ladrillo.
 d[2]=d[2].filter(([t,r])=>!(t===8&&r.length&&r.every(p=>aLinea(p,[...antesala,antesala[0]])<.5)))
 const poner=(t,r,piso)=>{const q=recortar(r,id);if(q)d[2].push([t,q,piso,'jardin'])}
 // 'prado': la losa base también va en pasto, para que no asome por las ondulaciones del terreno.
 for(const z of d[2])if(z[0]===1&&!z[2]&&z[1].every(p=>dentro(p,contorno)||aLinea(p,[...contorno,contorno[0]])<1.5)){
  z[2]='prado'
  // Las puntas sobre el borde de la celda pasan 40 cm: ciudad.js sólo cambia la losa de los bloques que caben enteros.
  z[1]=z[1].map(p=>p.map((v,k)=>{const o=k?243:128,b=round((v+o)/256)*256-o;return abs(v-b)<.06?v+(b>+id.split('_')[k]*256-o?.4:-.4):v}))
 }
 poner(1,antesala,'prado')
 for(const r of bosques)poner(2,r,'ladera')
 for(const r of huertas)poner(5,r,'recebo')
 for(const r of [plazaPorteria,acceso,estacionamiento,rellano])poner(5,r)
 // 'simonBolivar' marca el agua que ya dibuja su módulo: sirve al mapa y a la colisión.
 for(const r of Object.values(aguas))poner(3,r,'simonBolivar')
 if(!d[2].some(z=>z[3]==='jardin'))d[2].push([8,[],'mapa','jardin'])
 d[1]=d[1].filter(([pid])=>!propios.has(pid))
}
// Tableros sobre el agua, para el peatón. Cota sobre el terreno.
export function pisoMuelle(x,z,r=0){
 if(x< -4230||x> -4055||z<3225||z>3365)return null
 let mejor=null
 for(const [,w,l] of puentes){
  let s0=0;const L=l.reduce((s,p,i)=>i?s+dist(p,l[i-1]):0,0)
  for(let i=1;i<l.length;i++){
   const [a,b]=[l[i-1],l[i]],m=dist(a,b),u=(b[0]-a[0])/m,v=(b[1]-a[1])/m
   const s=(x-a[0])*u+(z-a[1])*v,t=abs((z-a[1])*u-(x-a[0])*v)
   if(t<=w/2-r&&s>=(i>1?-w/2:-.4)&&s<=m+(i<l.length-1?w/2:.4)){
    const e=max(0,min(L,s0+s)),y=.19+(tablero-.19)*max(0,min(1,e/rampa,(L-e)/rampa))
    mejor=max(mejor??0,y)
   }
   s0+=m
  }
 }
 return mejor
}
export function murosInstitucionales(id,rect){
 const muro=(a,b,g=.3)=>{const m=mix(a,b,.5);if(celdaDe(m)===id&&dist(a,b)>.05)rect(...m,dist(a,b),g,atan2(b[1]-a[1],b[0]-a[0]),0,false)}
 for(const d of domos){const l=lados(d);l.forEach(([a,puerta],i)=>{if(!puerta)muro(a,l[(i+1)%l.length][0])})}
 for(const [a,b] of pasillos)for(const [p,q] of costados(a,b,vano/2))muro(p,q,.15)
 for(const [,c,f,l,w] of edificios)if(celdaDe(c)===id)rect(...c,l,w,f,0,false)
 for(const [r,tipo] of petalos){
  if(tipo===1)r.forEach((a,i)=>muro(a,r[(i+1)%r.length]))
  if(tipo===2)for(const p of [r[1],r[3],r[5],r[7],r[9]])muro(mix(p,centro(r),.12),mix(p,centro(r),.16),.4)
 }
 for(const [n,,l] of puentes)if(n!=='salida')for(const s of [-1,1])for(const [p,q] of barandas(l,s))muro(p,q,.08)
 for(let k=0;k<8;k++)if(k!==0&&k!==4){const p=rueda(aula,4.7,8)[k];muro(p,[p[0]+.4,p[1]],.4)}
 for(let k=0;k<16;k++)if(k!==4){const r=rueda(herbal,5,16,-PI/16);muro(r[k],r[(k+1)%16])}
 const M=rueda(maloka,7.4,12);for(let k=0;k<12;k++)if(k!==3&&k!==9)muro(M[k],M[(k+1)%12])
 for(const [x,z,f] of bancas)if(celdaDe([x,z])===id)rect(x,z,1.7,.5,f)
 if(id==='-16_13'){rect(-4005.8,3300.6,7,1.2,0,0,false);rect(-3964.2,3134.6,5.4,.3,letreroGiro);for(const [p,q] of pretil())muro(p,q,.5)}
}
export const costados=(a,b,w)=>{const l=dist(a,b)||1,n=[-(b[1]-a[1])/l*w,(b[0]-a[0])/l*w];return [1,-1].map(s=>[[a[0]+n[0]*s,a[1]+n[1]*s],[b[0]+n[0]*s,b[1]+n[1]*s]])}
// Remuestrea la línea y une los bordes a inglete. Devuelve [punto, normal].
export function guia(linea,paso){
 const p=[linea[0]]
 for(let i=1;i<linea.length;i++)for(let n=ceil(dist(linea[i-1],linea[i])/paso),j=1;j<=n;j++)p.push(mix(linea[i-1],linea[i],j/n))
 return p.map((q,i)=>{
  const a=p[max(0,i-1)],b=p[min(p.length-1,i+1)],l=dist(a,b)||1,n=[-(b[1]-a[1])/l,(b[0]-a[0])/l]
  const e=i?dist(p[i-1],q):0,k=i&&i<p.length-1?1/max(.6,(-(q[1]-p[i-1][1])/e)*n[0]+((q[0]-p[i-1][0])/e)*n[1]):1
  return [q,[n[0]*k,n[1]*k]]
 })
}
export const letreroGiro=-.1
// Línea de baranda a cada lado de un puente quebrado.
function barandas(l,s){
 const w=puentes.find(p=>p[2]===l)[1]/2-.06
 const q=guia(l,99).map(([p,n])=>[p[0]+n[0]*w*s,p[1]+n[1]*w*s])
 return q.slice(1).map((b,i)=>[q[i],b])
}
// Muro bajo de pizarra entre la plaza de piedra y el espejo de agua.
export const pretil=()=>{const l=[[-4198,3310.6],[-4195,3323.4],[-4182,3325],[-4177.6,3322.2],[-4174.9,3313]];return l.slice(1).map((b,i)=>[l[i],b])}
