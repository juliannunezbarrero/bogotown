// Gente y puestos frente a los centros comerciales revisados. Los mueve vendedores.js, con su tope de personas a la vez.
// En metros del juego.
const modelos=['mujer05','hombre17','oficina06','mujer14','hombre07','mujer07','oficinaf04','hombre20']
const camina=(ruta,i)=>({x:ruta[0],z:ruta[1],a:0,modelo:modelos[i%8],ruta})
// Quieto en (x,z) mirando hacia (X,Z).
const quieto=([x,z,X,Z],i)=>({x,z,a:Math.atan2(X-x,Z-z),modelo:modelos[(i*3+1)%8]})
const caminan=[
 // Plaza Imperial: por la plazoleta de la avenida y a la puerta del sur.
 [-7826,-5060,-7826,-4990],[-7828,-4975,-7829,-4915],[-7830,-4885,-7848,-4901],[-7846,-4850,-7850,-4893],[-7823,-5120,-7824,-5080],
 // Centro Suba: de la escalera del puente a la puerta y por la Carrera 91.
 [-6246,-4288,-6271,-4259],[-6240,-4275,-6262,-4263],[-6252,-4298,-6268,-4262],[-6374,-4286,-6358,-4277],[-6340,-4289,-6310,-4293],
 // Parque La Colina: plaza de la Carrera 58D.
 [-4078,-4772,-4106,-4772],[-4084,-4756,-4104,-4769],[-4089,-4798,-4104,-4777],[-4074,-4762,-4095,-4745],
 // Avenida Chile, Titán, Santafé, Unicentro y Dorado Plaza.
 [545,2271,505,2266],[480,2263,500,2265.5],[-4134,96,-4164,72],[-4128,72,-4154,55],[-4140,88,-4160,66],[-3646,-8541,-3651,-8572],[-3632,-8545,-3648,-8570],[-3656,-8545,-3652,-8568],
 [-55,-3076,-84,-3062],[-240,-2996,-226,-3001],[-6518,3407,-6488,3424],[-6470,3436,-6452,3462]
]
const quietos=[
 [-7826,-4938,-7823,-4935],[-7824.4,-4936.4,-7828,-4940],[-6257,-4279,-6253,-4283],[-6255.5,-4280.8,-6259,-4277],[-6244.5,-4279,-6239,-4277],
 [-4096,-4769,-4092,-4766],[-4094.4,-4767.4,-4098,-4771],[-4086,-4783,-4081,-4779],[520,2269,517,2274],[-4147,77,-4143,81],[-4145.4,78.8,-4149,75],
 [-3644,-8554.8,-3640,-8549],[-3639,-8549.8,-3645,-8553],[-68.6,-3049,-60,-3052],[-62,-3036,-55,-3040],[-80.5,-3090,-72,-3094]
]
export const genteRevisados=[...caminan.map(camina),...quietos.map(quieto)]
/** Tinto, fruta y dulces: vendedores.js los acomoda en el andén más cercano. */
export const puestosRevisados=[
 [-7822,-5030],[-7822,-4900],[-6233,-4283],[-6228,-4262],[-6335,-4291],[-4063,-4790],[-4062,-4768],[508,2270],[-4139,103],[-3641,-8537],[-6503,3388],[-6470,3407]
].map(([x,z])=>({x,z,cat:'comercial'}))
