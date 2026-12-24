// Accesos de la T1 · modelos que llegan y poses de su gente.
// w, media carrocería; z0 y z1, frente y cola; h, alto; b, media batalla; r, rueda.
// p: contorno (z,y) de la puerta derecha que abre; q: el del baúl y su bisagra [z,y].
// Medidos sobre la vista lateral de cada malla de dist/autos. corre: puerta corrediza.
const f=(w,z0,z1,h,b,r,p,q,bis,ex)=>({w,z0,z1,h,b,r,p,q,bis,...ex})
export const FICHAS={
 picanto3:f(.86,-1.88,1.72,1.5,1.2,.294,[[.2,.28],[.2,1],[.25,1.42],[.85,1.42],[1.13,1.12],[.9,.62],[.62,.28]],[[1.34,1.47],[1.95,1.47],[1.95,.62],[1.45,.62]],[1.35,1.43]),
 grandi10:f(.88,-1.96,1.85,1.52,1.245,.3,[[.2,.3],[.21,1],[.25,1.44],[.9,1.44],[1.1,1.22],[.92,.62],[.78,.3]],[[1.34,1.5],[2.05,1.5],[2.05,.66],[1.5,.66]],[1.36,1.42]),
 logan2:f(.9,-2.14,2.2,1.52,1.332,.329,[[.1,.32],[.12,.8],[.22,1.46],[.85,1.45],[1.13,1.2],[1.02,.8],[.72,.32]],[[1.62,1.3],[2.4,1.3],[2.4,.75],[1.96,.75],[1.62,1.04]],[1.64,1.17]),
 duster1:f(.92,-2.16,2.15,1.68,1.335,.338,[[.13,.42],[.15,1],[.24,1.56],[.93,1.56],[.97,1.1],[.92,.75],[.72,.42]],[[1.66,1.62],[2.35,1.62],[2.35,.72],[1.8,.72]],[1.68,1.56]),
 sportage4:f(.94,-2.24,2.2,1.6,1.344,.34,[[.23,.42],[.2,1.1],[.3,1.54],[1,1.51],[1.27,1.2],[1,.78],[.8,.42]],[[1.64,1.57],[2.4,1.57],[2.4,.78],[1.76,.78]],[1.66,1.51]),
 mazda3:f(.9,-2.28,2.3,1.48,1.35,.35,[[.22,.32],[.28,1],[.4,1.41],[.9,1.38],[1.3,1.2],[1.25,1],[.95,.5],[.78,.32]],[[1.82,1.25],[2.45,1.25],[2.45,.72],[2.1,.72],[1.82,1.02]],[1.84,1.14]),
 corollacross:f(.93,-2.27,2.19,1.63,1.314,.348,[[.23,.45],[.23,1.1],[.38,1.51],[.95,1.51],[1.2,1.2],[1.18,1],[.9,.65],[.85,.45]],[[1.62,1.56],[2.4,1.56],[2.4,.75],[1.8,.75]],[1.64,1.5]),
 prado150:f(.96,-2.32,2.44,1.84,1.412,.398,[[.25,.5],[.25,1.25],[.36,1.76],[1.1,1.77],[1.27,1.3],[1.28,1],[.95,.6],[.92,.5]],[[2.04,1.86],[2.7,1.86],[2.7,.72],[2.06,.72]],[2.06,1.79]),
 symbol:f(.85,-2,2.26,1.44,1.238,.292,[[.18,.33],[.22,.9],[.34,1.34],[.95,1.31],[1.2,1],[1.15,.8],[.85,.4],[.8,.33]],[[1.74,1.12],[2.4,1.12],[2.4,.65],[2.05,.65],[1.74,.9]],[1.76,1.02]),
 hb20:f(.86,-2.05,1.87,1.5,1.275,.309,[[.2,.3],[.22,1],[.34,1.41],[.85,1.39],[1.2,1.08],[.95,.6],[.75,.3]],[[1.3,1.45],[2,1.45],[2,.72],[1.46,.72]],[1.32,1.38]),
 h1:f(.96,-2.54,2.6,1.93,1.59,.355,[[-.16,.34],[-.16,1.86],[1.05,1.86],[1.05,.34]],[[2.24,1.95],[2.8,1.95],[2.8,.62],[2.27,.62]],[2.26,1.88],{corre:1.18}),
 sprinter:f(1.02,-3.18,3.7,2.8,2.138,.356,[[-.67,.36],[-.67,2.5],[.9,2.5],[.9,.36]],null,null,{corre:1.5}),
 padron:f(1.27,-5.5,6.99,3.3,2.944,.5,[[-4.84,.42],[-4.84,2.5],[-3.83,2.5],[-3.83,.42]],null,null,{corre:1.02}),
 dual:f(1.27,-5.5,6.99,3.3,2.944,.51,[[-4.93,.4],[-4.93,2.5],[-3.75,2.5],[-3.75,.4]],null,null,{corre:1.2})
}
export const PINTURA=[0xe8e7e5,0xaeb6bb,0x607989,0x57595b,0x99534b,0xf3f2e9,0x23262b,0x7b2024,0x2c4a6b]
export const COLOR={taxi:0xf8ba00,van:0xf1f1ec,bus:0xf1f1ec,alimentador:0x2f8a3c,dual:0xe31837}
// En celular hay menos modelos: menos descargas y menos llamadas de dibujo.
export const modelosDe=movil=>Object.keys(FICHAS).filter(k=>!movil||!['sportage4','prado150','mazda3','hb20','dual'].includes(k))
const FLOTA={
 taxi:['picanto3','grandi10'],particular:['logan2','duster1','sportage4','mazda3','corollacross','prado150','hb20'],
 aplicacion:['symbol','logan2','hb20','corollacross'],van:['h1'],bus:['sprinter'],alimentador:['padron'],dual:['dual','padron']
}
export const flota=(tipo,movil)=>{const l=modelosDe(movil);return FLOTA[tipo].filter(k=>l.includes(k))}

// Una sola tabla de poses: la que se quiere y a cuál se cae si elDoradoGente.js no
// la tiene. Al integrar no hay que tocar nada: basta con que GENTE exporte ANIM.
// Dónde se usa `jala`: toda persona de este módulo con maleta===1 que camina (de la
// bahía a la puerta, del equipaje a la fila y dentro de la cinta). GENTE la pone
// sola al ver q.maleta, y aquí q.anim siempre es la pose quieta.
export const POSE={
 quieto:['quieto'],sentado:['sentado'],celular:['celular'],sube:['sube','quieto'],carga:['carga','atiende'],
 espera:['espera','quieto'],abrazo:['abrazo','atiende'],saluda:['saluda','atiende'],guardia:['guardia','quieto'],asigna:['tableta','atiende'],habla:['habla','atiende']
}
