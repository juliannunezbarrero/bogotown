// Casas de la Calle 166 entre las carreras 54 y 54C, una por una, según las fotos de calle de enero de 2025.
// Cada casa es una ficha de datos; un solo dibujante las interpreta. Medidas en metros, de izquierda a derecha mirando la fachada
// desde la calle: en el costado sur s crece hacia el occidente y en el norte, hacia el oriente.
import {preparar166,materiales166,piezas166,cara,via166,bordes,frente,celdaDe,mezcla,dist,chocar} from './calle166Piezas.js'
import {piezas} from './casasPiezas.js'
const {hypot,min,max,floor,round,abs,sin,cos,PI}=Math
export const prepararCelda=preparar166

// --- Linderos del costado norte ---------------------------------------------------------------------------
// El catastro lleva esos lotes hasta casi el sardinel. En las fotos la reja va más adentro y queda un andén ancho:
// aquí corren todas las rejas a una misma línea, y el choque del lote las sigue porque se mueve el anillo.
const CERCA=5.4
const corridos=new Set([2213008961,2213008962,2213008963,2212550244,2212550245,2212550248,2212550249,2212550253,2212554375,2212554376])
const correr=r=>r.map((p,i)=>{
 const o=via166.de(...p).o;if(o<0||o>CERCA-.02)return p
 const q=[r[(i+1)%r.length],r[(i+r.length-1)%r.length]].map(v=>[v,via166.de(...v).o]).sort((a,b)=>b[1]-a[1])[0]
 return q[1]-o<1?p:mezcla(p,q[0],(CERCA-o)/(q[1]-o))
})
export function arboladoOnce(id,d){
 for(const p of d[1])if(corridos.has(p[0]))p[3]=correr(p[3])
 // En esta cuadra no hay árboles sobre el andén (ortofoto 2025); la palma la pone el módulo de la calle.
 d[3]=d[3].filter(([x,z])=>{const {s,o,d:q}=via166.de(x,z);return !(q<9&&s>5&&s<150&&abs(o)<8)})
}

// --- Acabados ---------------------------------------------------------------------------------------------
const BLANCO=0xe9e7e0,PLACA=0xcfccc4,NEGRO=0x25272a,CAFE=0x4a3a30,TANQUE=0x2b4fb0
// El ladrillo de estas casas es claro y anaranjado: sale mejor de la piel arena teñida que de la roja, que en sombra se va a vino.
const LADRILLO=['co_arena',0xeed2c8],SALMON=['co_arena',0xf6dcd2],CLARO=['co_arena',0xffead8],OSCURO=['tolete',0xc4b2ae],BLOQUE=['bloque',0xffffff],MURO=['co_arena',0xf6e8e2],CEMENTO=['cemento',0xe4e0d8]
// Ventanas: marco, hojas y reja.
const V={
 roja:{marco:BLANCO,hojas:2,moldura:[0xa8323a,.13],reja:{tipo:'equis',color:0xe6e2d8}},
 rojaAlta:{marco:BLANCO,anchos:[.25,1,1,.3],moldura:[0xa8323a,.14],reja:{paso:.24,color:0xcfcabd,grueso:.012}},
 blanca:{marco:BLANCO,hojas:3},blanca2:{marco:BLANCO,hojas:2},
 rombos:{marco:BLANCO,anchos:[.35,1.6,.4],reja:{tipo:'rombos',paso:.13,color:0xe4e2dc,grueso:.014}},
 azul:{marco:BLANCO,anchos:[.5,1,1,.5],cortina:0x2a3f9c,caida:.985},
 negra:{marco:NEGRO,anchos:[.4,1,1,.45]},negra2:{marco:NEGRO,hojas:2},negraReja:{marco:NEGRO,anchos:[.4,1,.45],reja:{tipo:'cuadros',paso:.3,color:0xdedbd0,grueso:.014}},
 negraRombos:{marco:NEGRO,anchos:[1,1.6,.45],reja:{tipo:'rombos',paso:.14,color:0x1b1c1f,grueso:.02}},
 verde:{marco:0x24332f,hojas:2,travesanos:[.3]},
 vino:{marco:0x8f8a76,anchos:[.4,1,.35],moldura:[0x8d4238,.12]},
 cafe:{marco:CAFE,anchos:[.35,1.3,.35],reja:{paso:.2,color:0xe2dfd4,grueso:.012}},
 cafe2:{marco:CAFE,hojas:2},celosia:{marco:0x2c2d2b,hojas:3,travesanos:[.33,.66]}
}
// Puertas y portones: lámina abajo y vidrio con reja arriba.
const G={
 blanco:{color:0xdedcd4,hojas:3,vidrio:[.52,.95],reja:{paso:.13,color:0xe6e4dc}},
 blancoEquis:{color:0xe0ded6,hojas:3,vidrio:[.4,.95],reja:{tipo:'rombos',paso:.1,color:0xe9e7e0,grueso:.014}},
 cafe:{color:0x7d6f55,hojas:3,vidrio:[.42,.95],reja:{paso:.15,color:0x8d7f62,grueso:.018}},
 taupe:{color:0x8e867b,hojas:4,vidrio:[.6,.96],reja:{paso:.2,color:0x8e867b}},
 grisBarras:{color:0x9a9da0,hojas:3,vidrio:[.3,.96],lamas:4,luna:0x39415f},
 negro:{color:0x2a2627,hojas:2,vidrio:[.35,.96],reja:{tipo:'cuadros',paso:.24,color:0x2a2627,grueso:.03}},
 pardo:{color:0x6b6058,hojas:4,vidrio:[.3,.96],lamas:7,luna:0x35322f},
 liso:{color:0x8f9294,hojas:1},vino:{color:0x5a2026,hojas:1},ocre:{color:0xa97a45,hojas:3,ranuras:'v',paso:.16},
 puerta:{color:0xe2e0d8,hojas:1,vidrio:[.5,.95],reja:{paso:.12,color:0xe8e6de}},
 puertaEquis:{color:0xe2e0d8,hojas:1,vidrio:[.44,.97],reja:{tipo:'equis',color:0xe9e7de}},
 puertaGris:{color:0x868b90,hojas:1,vidrio:[.55,.92]},puertaCafe:{color:0x7d6f55,hojas:1,vidrio:[.5,.9],reja:{paso:.12,color:0x8d7f62}},
 puertaVino:{color:0x4b242a,hojas:1,vidrio:[.45,.97],reja:{tipo:'rombos',paso:.1,color:0xd9d6cc,grueso:.012}},
 puertaNegra:{color:0x202226,hojas:1,vidrio:[.3,.96],reja:{tipo:'rombos',paso:.12,color:0x17181a,grueso:.02}}
}
const oscuro=(c,k=.62)=>(round((c>>16&255)*k)<<16)|(round((c>>8&255)*k)<<8)|round((c&255)*k)

// --- Fichas -----------------------------------------------------------------------------------------------
// pisos, de abajo hacia arriba: h alto, o lo que vuela sobre el andén, m muro, losa [color,alto,sale], e escala de la piel, v vanos y piezas.
// Pieza: [tipo, s0, s1, y0, y1, estilo, ajustes]. v ventana, g portón o puerta, i hueco sin ventana, r reja, m muro o franja que
// sobresale, l lámina, x persiana, b balaustres, c calado, t bajante, k contador. corona: lo que va sobre la última placa.
const casas={
// COSTADO SUR, de la Carrera 54 hacia el occidente
// Esquina de la 54. No sale en las fotos: ladrillo con placas blancas, como sus vecinas.
2213008958:{flanco:SALMON,pisos:[
 {h:2.7,m:SALMON,v:[['g',.45,3.15,0,2.3,'blanco'],['g',3.75,4.7,0,2.2,'puerta'],['v',5.4,7.1,.95,2.1,'negraReja']]},
 {h:2.6,o:.5,m:SALMON,losa:[BLANCO,.28,.05],v:[['v',.7,3.2,.85,2.15,'negra'],['v',4.6,6.9,.85,2.15,'negra']]},
 {h:2.6,o:.5,m:SALMON,losa:[BLANCO,.28,.05],v:[['v',.7,3.2,.85,2.15,'negra'],['v',4.6,6.9,.85,2.15,'negra']]}],
 corona:{h:.95,m:SALMON,calado:2,claro:BLANCO},tanques:[[2,4,TANQUE]],
 costado:{lado:'este',v:[[['v',1.2,3.1,1,2.1,'negraReja'],['g',4.4,7.1,0,2.3,'grisBarras'],['g',8.2,9.1,0,2.2,'puertaGris'],['v',10.6,12.9,1,2.1,'negraReja']],
  [['v',1.2,3.2,.85,2.1,'negra'],['v',5.2,7.6,.85,2.1,'negra'],['v',10.4,12.9,.85,2.1,'negra']],[['v',1.2,3.2,.85,2.1,'negra'],['v',5.2,7.6,.85,2.1,'negra'],['v',10.4,12.9,.85,2.1,'negra']]]}},
// Dos pisos en gris oscuro con marcos rojos y alero de teja ondulada.
2213008957:{flanco:['panete',0x8a8884],pisos:[
 {h:2.6,m:['panete',0x84827e],v:[['v',.3,1.5,.75,1.95,'roja'],['g',2.15,3.2,0,2.05,'puertaEquis',{moldura:[0xa8323a,.13]}],['v',4.4,5.6,.95,1.9,'roja'],['k',4.05,4.5,.05,.55,{fondo:.32}],['g',6.85,8.7,0,2.45,'blanco',{hojas:2}]]},
 {h:2.7,o:.5,m:['panete',0x84827e],losa:[0x93918c,.2,.01],v:[['m',0,8.93,.2,.24,0xb5474c,.02],['v',.35,1.95,.85,2.2,'rojaAlta'],['v',5.1,7.9,.8,2.1,'rojaAlta'],['t',8.8,0,2.6,0xd8d8d4]]}],
 alero:{piel:['eternit',0x8f9090],sale:.35,sube:1.1,fondo:4.5}},
// Cuatro pisos angostos en tableta roja oscura.
2213008959:{flanco:['panete',0xd2d4d3],pisos:[
 {h:2.7,m:['panete',0x9a4644],v:[['g',.4,1.35,0,2.25,'puerta'],['k',1.45,1.75,1.1,1.6,{}],['g',1.95,2.95,0,2.25,'puertaGris'],['m',3.75,4.53,0,2.7,['tableta',0xffc9a0],.04]]},
 {h:2.85,o:.45,m:['tableta',0xd08c8e],v:[['v',.3,2.35,.6,2.45,'negra2'],['v',3,4.15,1.85,2.4,'negra']]},
 {h:2.75,o:.75,m:['tableta',0xd08c8e],losa:[0xb9b4aa,.14,.02],v:[['v',.35,1.75,.65,2.15,'blanca2',{travesanos:[.25]}],['v',2.5,4.3,.65,2.15,'blanca',{travesanos:[.25]}]]},
 {h:2.75,o:.75,m:['tableta',0xd08c8e],v:[['v',1.1,3.4,.8,2.1,'blanca']]}],corona:{h:.35,m:['tableta',0xd08c8e]}},
// Tres pisos rosados y terraza con cubierta metálica.
2213008960:{flanco:['panete',0xd8a898],pisos:[
 {h:2.7,m:['tableta',0xffc9a0],v:[['g',.5,3.05,0,2.6,'taupe'],['g',3.45,4.2,0,2.25,'puerta']]},
 {h:2.85,o:.45,m:['tableta',0xffcdb4],v:[['m',0,4.49,0,.3,0xe6a29a,.015],['m',.6,1.75,.55,1.75,0xe6a29a,.015],['v',.65,1.2,1.95,2.55,'cafe2'],['v',2.3,3.75,.75,2.5,'cafe2',{travesanos:[.25],moldura:[0xdd9a90,.16]}]]},
 {h:2.8,o:.75,m:['panete',0xe9aa9e],losa:[0xc4a48e,.14,.02],v:[['v',.6,1.8,.75,2.25,'cafe2',{travesanos:[.28],moldura:[0xd9b394,.16]}],['v',2.6,3.8,.75,2.25,'cafe2',{travesanos:[.28],moldura:[0xd9b394,.16]}]]}],
 corona:{h:.18,m:['panete',0xd9b99e],baranda:{h:1,paso:.13,color:0x8c9195},techo:{y0:2.2,y1:2.95,sale:.75,fondo:5,piel:['zinc',0xc9ccce],postes:0x9ba0a4,canto:0xe4e4e0}}},
// Beige acanalada abajo y ocre arriba; el primer piso va en gris azulado.
2213008956:{flanco:['bloque',0xd8cabc],pisos:[
 {h:2.7,m:['panete',0x5e646e],v:[['g',.35,1.2,0,2.2,'puerta'],['v',1.7,3.1,.9,2.15,'cafe2',{reja:{tipo:'cuadros',paso:.24,color:0x8a6a58}}],['g',3.7,4.6,0,2.2,'puerta'],['g',5.1,7.6,0,2.4,'blanco'],['g',7.95,8.6,0,2.2,'vino']]},
 {h:2.8,o:.5,m:['panete',0xbfb094],acanala:.55,v:[['v',1.8,3.5,.95,2.2,'blanca'],['v',6.5,7.4,.95,2.2,'blanca2']]},
 {h:2.7,o:.8,m:['baldosa',0xd6bd96],losa:[0xa89a80,.12,.02],v:[['v',1,3.8,.6,2.25,'blanca',{hojas:4}],['v',5.4,7.8,.6,2.25,'blanca']]}],
 corona:{h:.3,m:['panete',0xb39f80],cornisa:[0xb9aa90,.18,.25]}},
// La moderna: costados en gris carbón, fachada de vidrio y terraza con pórtico.
2213013008:{flanco:['panete',0x4d525e],pisos:[
 {h:3.1,m:['panete',0x3c3f46],v:[['g',.35,1.25,0,2.3,'vino'],['m',1.5,1.8,0,3.1,0x17181a,.14],['x',2,5.6,0,2.75,{color:0x74777c}],['m',5.8,6.1,0,3.1,0x17181a,.14],['v',6.3,8.4,.1,2.7,'negra2']]},
 {h:2.7,o:.55,m:['panete',0x8a97a6],losa:[0x1d1f23,.35,.7],v:[['v',.25,8.5,.42,2.7,'negra',{marco:0xb8c2cc,hojas:6,anchos:[1,1,1,1,1,1],travesanos:[.5],tono:.62}]]},
 {h:2.7,o:.55,m:['panete',0x8a97a6],v:[['v',.25,8.5,0,2.55,'negra',{marco:0xb8c2cc,anchos:[1,1,1,1,1,1],travesanos:[.5],tono:.66}]]}],
 corona:{h:.35,m:['panete',0x4d525e],baranda:{h:1.15,circulos:.5,color:0x363a44},portico:{h:3,fondo:4.6,color:0x4d525e,piel:['panete',0xc9b79c]}}},
// Ladrillo con franja blanca bajo el segundo piso.
2212554370:{flanco:LADRILLO,pisos:[
 {h:2.7,m:['panete',0xdedad0],v:[['g',.45,1.35,0,2.2,'puertaCafe'],['g',2,5,0,2.4,'ocre'],['g',5.8,8.6,0,2.4,'grisBarras']]},
 {h:2.7,o:.5,m:['co_arena',0xe8d4cc],losa:[BLANCO,.5,.03],v:[['v',.8,2.7,.85,2.35,'negra2',{travesanos:[.3]}],['v',3.7,5.4,.85,2.35,'negra2',{travesanos:[.3]}],['v',6.4,8.3,.85,2.35,'negra2',{travesanos:[.3]}]]},
 {h:2.7,o:.5,m:['co_arena',0xe8d4cc],v:[['v',.8,2.7,.75,2.25,'negra2',{travesanos:[.3]}],['v',3.7,5.4,.75,2.25,'negra2',{travesanos:[.3]}],['v',6.4,8.3,.75,2.25,'negra2',{travesanos:[.3]}]]}],
 corona:{h:.35,m:['co_arena',0xe8d4cc],cornisa:[PLACA,.14,.2]}},
// Angosta en crema, con balcón y cubierta sobre la terraza.
2212554371:{flanco:BLOQUE,pisos:[
 {h:2.65,m:['panete',0xcabfa6],v:[['g',.35,1.3,0,2.2,'puertaCafe'],['g',1.7,4.1,0,2.35,'cafe']]},
 {h:2.6,o:.5,m:['panete',0xd9cba9],losa:[0xe6e0cf,.22,.05],v:[['v',.6,1.9,.8,2.1,'cafe2'],['v',2.6,3.9,.8,2.1,'cafe2']]}],
 corona:{h:.2,m:['panete',0xd9cba9],baranda:{h:.95,paso:.14,color:0x4b4e52},techo:{y0:2.5,y1:2.3,sale:.35,fondo:4.5,piel:['eternit',0xb9bab6],postes:0x6d7073,canto:0x8b8d8e}}},
// Angosta de tres pisos, en ladrillo y pañete gris.
2212554372:{flanco:CEMENTO,pisos:[
 {h:2.65,m:LADRILLO,v:[['g',.35,2.75,0,2.35,'negro'],['g',3.2,4.1,0,2.2,'puertaGris']]},
 {h:2.6,o:.5,m:['panete',0xb8b5ac],losa:[0xa9a59b,.2,.03],v:[['v',.5,2.3,.8,2.1,'negra'],['v',2.9,4,.8,2.1,'negra2']]},
 {h:2.6,o:.5,m:LADRILLO,losa:[PLACA,.2,.03],v:[['v',.5,2.3,.8,2.1,'negra'],['v',2.9,4,.8,2.1,'negra2']]}],corona:{h:.6,m:LADRILLO},tanques:[[2.2,3.5,0x2f3a45]]},
// Crema de tres pisos con marcos vinotinto y dos portones cafés plegables.
2212554369:{flanco:['panete',0xf0dcaa],pisos:[
 {h:2.75,m:['panete',0xf0dcaa],v:[['m',0,.22,0,2.75,0x8d4238,.05],['g',.3,3.25,0,2.6,'cafe',{moldura:[0x8d4238,.1]}],['g',3.95,7.15,0,2.6,'cafe',{moldura:[0x8d4238,.1]}],['g',7.75,8.55,0,2.45,'puertaCafe',{moldura:[0x8d4238,.1]}]]},
 {h:2.75,o:.55,m:['panete',0xf8e4b4],losa:[0x8d4238,.2,.04],v:[['m',0,8.93,.2,.25,0xf4f0e4,.03],['m',8.75,8.93,0,2.75,0x8d4238,.05],['v',.35,2.35,1,2.3,'vino'],['v',5.2,7.7,1,2.3,'vino']]},
 {h:2.75,o:.55,m:['panete',0xf8e4b4],losa:[0x8d4238,.16,.04],v:[['m',8.75,8.93,0,2.75,0x8d4238,.05],['v',.35,2.35,.9,2.2,'vino'],['v',5.2,7.7,.9,2.2,'vino']]}],
 corona:{h:.75,m:['panete',0xf8e4b4],cornisa:[0x8d4238,.14,.05]}},
// Beige con el tercer piso en ladrillo y calados.
2212554368:{flanco:CEMENTO,pisos:[
 {h:2.75,m:['panete',0x8f8272],v:[['t',.1,0,2.7,0xe0ded8],['g',.3,3.45,0,2.55,'blancoEquis'],['k',3.65,3.95,.6,2.2,{}],['g',4.35,5.15,0,2.3,'puertaVino'],['g',5.9,8.2,0,2.5,'blancoEquis']]},
 {h:2.75,o:.55,m:['panete',0xc9b89e],losa:[0xa89881,.25,.02],v:[['t',.1,0,2.75,0xe0ded8],['v',.7,3.2,.85,2.2,'negra',{anchos:[.4,1,.9,.7]}],['v',4.1,5.1,.85,2.2,'cafe2'],['v',6.1,7.9,.85,2.2,'celosia'],['t',8.6,0,2.75,0xe0ded8]]},
 {h:2.7,o:.8,m:LADRILLO,losa:[0xb1ada3,.16,.03],v:[['c',.35,3.35,.24,1,{}],['c',4,6,.24,1,{}],['c',6.6,8.35,.24,1,{}],['v',.3,3.4,1.1,2.62,'negra'],['v',3.95,6.05,1.1,2.62,'negra'],['v',6.55,8.4,1.1,2.62,'negra2'],
  ['m',0,.26,.16,2.7,LADRILLO,.08],['m',3.46,3.88,.16,2.7,LADRILLO,.08],['m',6.1,6.48,.16,2.7,LADRILLO,.08],['m',8.45,8.71,.16,2.7,LADRILLO,.08]]}],
 alero:{piel:['eternit',0xb9b7b0],sale:.3,sube:.7,fondo:5,canto:0xa8a49b}},
// Enchapada en piedra color arena, con rejas negras de rombos.
2212554367:{flanco:CEMENTO,pisos:[
 {h:2.75,m:['baldosa',0xffe2d6],e:2.4,v:[['v',.45,5.45,.95,2.2,'negraRombos',{opaca:0x2a2a30}],['g',6.6,7.75,0,2.2,'puertaNegra'],['k',6,6.4,.3,1,{color:0xcfcac0}],['t',8.5,0,2.7,0x2b2b30]]},
 {h:2.75,o:.55,m:['baldosa',0xffe2d6],e:2.4,losa:[0xaaa39a,.16,.01],v:[['v',.6,8.15,.9,2.4,'negraRombos'],['t',8.72,0,2.75,0x2b2b30]]},
 {h:2.6,o:.7,m:['baldosa',0xffe2d6],e:2.4,v:[['v',.8,4,.9,2.45,'negra'],['v',5,8,.9,2.45,'negra'],['t',8.72,0,2.6,0x2b2b30]]}],
 alero:{piel:['zinc',0x9a9ea2],sale:.15,sube:.35,fondo:6,canto:0x4a4c50}},
// Ladrillo con franja blanca, cortinas azules y terraza bajo una cubierta metálica abierta.
2212554366:{flanco:['panete',0xe4e2dc],pisos:[
 {h:2.75,m:['co_arena',0xdccac2],v:[['g',.55,4.05,0,2.15,'grisBarras'],['g',5.55,7.7,0,2.15,'grisBarras'],['k',8.15,8.5,1.1,1.8,{}]]},
 {h:2.7,o:.55,m:['co_arena',0xeeeaea],losa:[0xeceae4,.4,.05],v:[['v',1.1,4.05,.8,2.3,'azul'],['v',5.9,7.95,.8,2.2,'azul']]}],
 corona:{h:1.2,m:['panete',0xeceae4],grueso:.16,machones:[[.0,.55],[4.35,4.75],[6.7,7.05],[8.6,8.84]],ladrillo:['co_arena',0xeccbb8],remate:['tolete',0xe0b09c],franja:[0xeceae4,.12,.07],techo:{y0:2.35,y1:3.1,sale:.55,fondo:6.5,piel:['zinc',0xc2c6ca],postes:0x7d868e,canto:0xc9cdd1}}},
// Cuatro pisos en ladrillo rojo, ventanas verde oscuro y cubiertas curvas de policarbonato.
2212554365:{flanco:['zinc',0xb4b2ac],pisos:[
 {h:2.75,m:LADRILLO,v:[['g',.45,3,0,2.65,'pardo'],['g',3.5,6,0,2.65,'pardo'],['g',6.5,8.8,0,2.65,'pardo']]},
 {h:2.75,o:.5,m:SALMON,v:[['v',.75,2.75,.55,2.4,'verde'],['v',3.85,5.6,.55,2.4,'verde'],['v',6.7,8.4,.55,2.4,'verde'],['m',3.15,3.4,0,2.75,SALMON,.09],['m',6.1,6.35,0,2.75,SALMON,.09],['m',8.95,9.15,0,2.75,SALMON,.09],['m',0,.2,0,2.75,SALMON,.09]]},
 {h:2.75,o:.5,m:SALMON,v:[['v',.75,2.75,.55,2.4,'verde'],['v',3.85,5.6,.55,2.4,'verde'],['v',6.7,8.4,.55,2.4,'verde'],['m',3.15,3.4,0,2.75,SALMON,.09],['m',6.1,6.35,0,2.75,SALMON,.09],['m',8.95,9.15,0,2.75,SALMON,.09],['m',0,.2,0,2.75,SALMON,.09]]}],
 corona:{h:1.05,m:SALMON,machones:[[0,.45],[3.1,3.45],[6.05,6.4],[8.8,9.15]],ladrillo:SALMON,curvas:{color:0xe2d6b4,y:2.3,r:1.55,vanos:[[3.4,6.1],[6.35,8.85]]},cuerpo:{fondo:1.5,h:3,m:['zinc',0xb4b2ac],v:[['v',.6,2.6,.4,2.2,'negra2'],['v',3.7,5.7,.3,2.2,'negra2'],['v',6.7,8.5,.3,2.2,'negra2']]}}},
// Rosada oscura de tres pisos; el último, casi todo en ventana.
2212554364:{flanco:LADRILLO,pisos:[
 {h:2.75,m:['pintado',0xb98482],v:[['g',.35,1.2,0,2.25,'puerta'],['g',1.6,4.3,0,2.35,'blanco'],['g',4.9,5.8,0,2.25,'puerta'],['v',6.5,8.2,.9,2.2,'blanca2']]},
 {h:2.65,o:.5,m:['pintado',0xcc9492],losa:[0xc98a80,.1,.01],v:[['v',1.2,3.7,.8,2.25,'blanca',{moldura:[0xa8574f,.1]}],['v',5.2,7.6,.8,2.25,'blanca',{moldura:[0xa8574f,.1]}]]},
 {h:2.45,o:.5,m:['pintado',0xcc9492],v:[['v',.8,4.1,.5,2.15,'blanca'],['v',4.7,8,.5,2.15,'blanca']]}],
 alero:{piel:['teja',0xc0a49a],sale:.35,sube:.9,fondo:4.5,canto:0x7c4f42}},
// Malva de dos pisos.
2212554363:{flanco:['panete',0xc98a90],pisos:[
 {h:2.75,m:['panete',0xcb8084],v:[['g',.5,1.4,0,2.25,'puerta'],['g',1.8,3,0,2.25,'puerta'],['g',3.9,4.8,0,2.25,'puerta'],['g',5.5,8.2,0,2.4,'taupe']]},
 {h:2.65,o:.5,m:['graniplast',0xc48e96],v:[['m',0,8.99,2.1,2.65,0xc0828c,.02],['v',.9,2.4,.75,1.95,'blanca2'],['v',3.8,5.2,.75,1.95,'blanca2'],['v',6.6,8.1,.75,1.95,'blanca2']]}],
 corona:{h:.35,m:['panete',0xc0828c],cornisa:[0xd8b0b0,.1,.08]},tanques:[[6.8,5,0x2f3a45]]},
// Ladrillo de dos pisos con franja blanca y portones blancos.
2212554362:{flanco:LADRILLO,pisos:[
 {h:2.7,m:['panete',0xe0ddd4],v:[['g',.5,3.4,0,2.4,'blanco'],['g',4,4.9,0,2.2,'puerta'],['g',5.6,8.6,0,2.4,'blancoEquis']]},
 {h:2.65,o:.5,m:LADRILLO,losa:[0xe9e7e0,.3,.05],v:[['v',.9,3,.8,2.1,'blanca'],['v',4,5.4,.8,2.1,'blanca2'],['v',6.4,8.3,.8,2.1,'blanca']]}],
 corona:{h:1,m:LADRILLO,calado:1,franja:[BLANCO,.26,.06]},tanques:[[7.4,6,TANQUE]]},
// Esquina de la 54C: cuatro pisos, culata de ladrillo y pañete, y tanques azules en la placa.
2212554361:{flanco:['bloque',0xf4dccb],bajo:['cemento',0xd8d0c0,5.4],pisos:[
 {h:2.75,m:['panete',0xcdc2ab],v:[['g',.5,3.3,0,2.4,'blanco'],['g',3.9,4.8,0,2.2,'puertaGris'],['l',5.6,8.6,0,2.4,{color:0xd9c9a4,ranuras:'h',paso:.12}]]},
 {h:2.65,o:.5,m:['panete',0xbfb8a2],losa:[0x8a5c50,.22,.05],v:[['v',.7,2.1,.7,2.2,'negra2'],['v',3.2,4.6,.7,2.2,'negra2'],['v',5.8,8.5,.7,2.2,'negra']]},
 {h:2.65,o:.5,m:LADRILLO,losa:[PLACA,.18,.03],v:[['v',.7,2.1,.7,2.2,'negra2'],['v',3.2,4.6,.7,2.2,'negra2'],['v',5.8,8.5,.7,2.2,'negra']]},
 {h:2.6,o:.5,m:LADRILLO,losa:[PLACA,.18,.03],v:[['v',.7,4.6,.75,2.15,'negra'],['v',5.6,8.6,.75,2.15,'negra']]}],
 corona:{h:.12,m:['panete',0x6a625a],cornisa:[0x5b534c,.12,.5]},tanques:[[1.1,2.2,TANQUE],[1.1,3.8,TANQUE],[1.1,5.4,TANQUE],[1.1,7,TANQUE]],
 costado:{lado:'oeste',m:[['panete',0xcdc2ab],LADRILLO,LADRILLO,LADRILLO],v:[[['l',.6,3.6,0,2.4,{color:0xd9c9a4,ranuras:'h',paso:.12}],['g',4.3,5.2,0,2.2,'puertaGris'],['g',6.2,9,0,2.4,'blanco'],['v',10.4,12.8,.95,2.1,'negraReja']],
  ...[0,1,2].map(()=>[['v',.8,3.4,.75,2.15,'negra'],['v',4.8,6.6,.75,2.15,'negra2'],['v',8.4,9.8,.75,2.15,'negra2'],['v',11,13.2,.75,2.15,'negra']])]}},

// COSTADO NORTE, de la Carrera 54 hacia el occidente (s=0 es el lado occidental)
// Bodega de un piso tras el muro de bloque de los grafitis. La puerta café es el 54-06.
2213008961:{flanco:BLOQUE,pisos:[{h:3.95,m:MURO,e:2.3,v:[['m',0,.24,0,3.95,0xb6b0a2,.02],['g',4.72,5.82,0,2.25,'liso',{color:0x4d3f33,paso:9,moldura:[0x2c2622,.09]}]]}],
 mural:'letras',alero:{piel:['eternit',0x9b9b97],sale:.16,sube:.9,fondo:10,canto:0x4b4a47}},
// En obra: muro y vidriera abajo, segundo piso de bloque a la vista con los vanos sin ventana, y cubierta metálica.
2213008962:{flanco:BLOQUE,vigas:1,pisos:[
 {h:4.15,m:['panete',0xc6bda9],v:[['m',5.35,5.6,0,4.15,0xa9a292,.05],['m',5.6,8.3,0,4.05,['bloque',0xffffff],.03],['v',.5,2.9,2.95,4,'negra',{marco:0x9a8a6a}],['v',3.1,5.2,2.95,4,'negra2'],['m',0,8.3,4,4.15,0xa8a296,.06]]},
 {h:4.2,o:.12,m:BLOQUE,v:[['i',1.35,3.65,1.25,2.85],['i',4.95,7.5,1.25,2.85],['m',0,8.3,2.85,3.1,0xb3ad9f,.02],['m',4.15,4.42,0,4.2,0xb3ad9f,.03],['m',0,8.3,0,.14,0xa8a296,.05]]}],
 frente:{persiana:[1.2,5.35],macizo:1.25,porton:[0,1.2],h:3},mural:'azul',corona:{h:.02,m:BLOQUE},cubierta:{h:.35,color:0xdfe2e4,piel:['zinc',0xd8848c]},
 vidriera:{lado:'este',s0:.45,s1:.98,y0:5.7,y1:7.9}},
// Cuatro pisos de ladrillo claro tras la persiana gris.
2213008963:{flanco:BLOQUE,vigas:1,pisos:[
 {h:3.1,m:CLARO,v:[['g',.6,3.6,0,2.4,'negro'],['g',4.6,5.6,0,2.2,'puertaGris']]},
 ...[0,1,2].map(()=>({h:2.95,m:CLARO,v:[['v',.6,2.15,.55,2.2,'negra2',{anchos:[.4,1]}],['v',3.55,6.2,.4,2.35,'negra',{anchos:[.35,1.5,.4]}]]}))],
 retiro:1.1,frente:{persiana:[4.05,7.85],macizo:1.25,porton:[0,4.05],h:3.05},corona:{h:.75,m:CLARO,cornisa:[0x8f7a66,.1,.05]}},
// Al fondo de un patio abierto donde guardan carros.
2212550242:{flanco:BLOQUE,pisos:[
 {h:2.6,m:BLOQUE,v:[['g',.6,3.4,0,2.3,'liso',{color:0x8c8f90}],['v',4.6,6.8,.9,2.1,'negra']]},{h:2.5,m:LADRILLO,losa:[PLACA,.2,.03],v:[['v',.7,2.9,.8,2.1,'negra'],['v',4.6,6.8,.8,2.1,'negra']]}],corona:{h:.4,m:LADRILLO}},
// Blanca, con antepecho curvo y altillo de vidrio; al oriente, la culata de bloque.
2212550244:{flanco:BLOQUE,vigas:1,retiro:2.3,pisos:[
 {h:2.95,m:['panete',0xd8d5cc],v:[['g',.6,3.5,0,2.4,'blanco'],['g',4.6,5.5,0,2.2,'puerta']]},
 {h:2.7,m:['panete',0xf0eee8],o:.3,v:[['v',1,2.8,.35,2.2,'negra2'],['v',4.4,6.2,.35,2.2,'negra2']]},
 {h:2.5,m:['panete',0xf0eee8],o:.3,v:[['m',0,7.73,-.1,1,0xf2f0ea,.22],['v',.1,7.6,1.02,2.45,'negra',{marco:0x5b5348,anchos:[1,1,1,1,1]}]]}],
 alero:{piel:['eternit',0xa9a8a2],sale:.2,sube:.35,fondo:5,canto:0x7a5a48},
 frente:{techo:[['zinc',0xf2f2f0],2.55,2.95],piezas:[['l',.1,4.6,0,2.15,{color:0xa39a86,paso:.3}],['l',4.75,7.6,0,2.15,{color:0xa39a86,paso:.3}]],fuera:'este'}},
// Ladrillo oscuro con antepecho de franjas blancas.
2212550245:{flanco:LADRILLO,retiro:2.3,pisos:[
 {h:2.65,m:LADRILLO,v:[['g',.5,3.4,0,2.35,'taupe'],['g',4.4,5.3,0,2.2,'puertaCafe']]},
 {h:2.6,o:.5,m:LADRILLO,losa:[PLACA,.2,.04],v:[['v',1.4,2.7,.8,2.15,'negra2'],['v',4.4,5.7,.8,2.15,'negra2']]}],
 corona:{h:1.35,m:LADRILLO,listas:3,franja:[BLANCO,.16,.05]},
 frente:{techo:[['eternit',0xd8d6cf],2.45,2.62],piezas:[['r',.1,3.9,.04,2.15,{color:CAFE,paso:.13,rieles:[0,.45,.6,1]}],['m',3.95,4.15,0,2.3,LADRILLO,.2],['r',4.2,7.85,.04,2.15,{color:CAFE,paso:.13,rieles:[0,.45,.6,1]}]]}},
// Tres pisos, con la culata sobre el vecino.
2212550246:{flanco:BLOQUE,vigas:1,pisos:[
 {h:2.65,m:SALMON,v:[['g',.6,3.5,0,2.35,'negro'],['g',4.4,5.3,0,2.2,'puertaGris'],['v',5.9,7.5,.9,2.1,'negra2']]},
 {h:2.6,o:.5,m:SALMON,losa:[BLANCO,.3,.05],v:[['v',1,3,.8,2.15,'negra'],['v',4.9,6.9,.8,2.15,'negra']]},
 {h:2.6,o:.5,m:SALMON,losa:[BLANCO,.24,.05],v:[['v',.7,2.9,.8,2.3,'negra2'],['v',3.6,4.8,.8,2.3,'negra2'],['v',5.5,7.4,.8,2.3,'negra2']]}],
 alero:{piel:['eternit',0xa9a69f],sale:.25,sube:.5,fondo:5,canto:0x8f8a80},
 frente:{techo:[['eternit',0xeceae4],2.42,2.62],piezas:[['r',.1,3.9,.04,2.15,{color:NEGRO,paso:.12,rieles:[0,.5,1]}],['m',3.95,4.2,0,2.35,LADRILLO,.24],['m',4.2,8.05,0,.85,LADRILLO,.16],['r',4.25,8,.88,2.15,{color:NEGRO,paso:.14}]]}},
// Ladrillo de dos pisos con antepecho blanco calado, ventanal de rombos y reja negra sobre muro bajo.
2212550248:{flanco:SALMON,retiro:2.4,pisos:[
 {h:2.65,m:SALMON,v:[['g',4.6,7.5,0,2.3,'blancoEquis',{color:0xa39e92,hojas:4}],['g',1.4,2.3,0,2.2,'puertaCafe']]},
 {h:2.6,o:.55,m:SALMON,losa:[0xe3e1da,.2,.05],v:[['v',2.2,6.9,.75,2.15,'rombos']]}],
 corona:{h:1.25,m:SALMON,calado:2,claro:0xecebe6,ancho:1.15,franja:[0xe3e1da,.3,.1]},
 frente:{techo:[['eternit',0xeeece8],2.4,2.68],piezas:[['r',.12,3.75,.05,2.2,{color:NEGRO,paso:.14,grueso:.026,rieles:[0,.55,.72,1]}],['m',3.8,3.98,0,2.4,0x25272a,.12],['m',4,7.8,0,.95,['tolete',0xffffff],.18],['r',4,7.75,.98,2.25,{color:NEGRO,paso:.24,grueso:.04,rieles:[0,.18,1]}],['k',6.3,6.95,.22,.85,{color:0xe6e4dc,sale:.1}],['m',0,.12,0,2.4,CAFE,.12]]}},
// Tres pisos de ladrillo con antepecho calado y reja café.
2212550249:{flanco:BLOQUE,vigas:1,retiro:2.4,pisos:[
 {h:2.65,m:SALMON,v:[['g',.6,3.5,0,2.3,'taupe'],['g',4.8,5.7,0,2.2,'puertaCafe']]},
 {h:2.6,o:.55,m:SALMON,v:[['v',.9,3.1,.75,2.05,'cafe',{reja:0}],['v',4.3,6.6,.75,2.05,'cafe',{reja:0}]]},
 {h:2.65,o:.55,m:SALMON,losa:[0xe3e1da,.3,.1],v:[['c',.4,3.6,.4,.95,{color:0xc9826a,hueco:0x3a2620}],['c',4.2,7.5,.4,.95,{color:0xc9826a,hueco:0x3a2620}],['v',.6,3.3,1.1,2.5,'negra',{hojas:4,anchos:[1,1,1,1]}],['v',4.3,7.2,1.1,2.5,'negra',{anchos:[1,1,1,1]}]]}],
 alero:{piel:['eternit',0x9c9992],sale:.3,sube:.6,fondo:5,canto:0x8d897f},
 frente:{techo:[['eternit',0xe6e4de],2.42,2.68],piezas:[['m',0,.2,0,2.4,CAFE,.16],['r',.22,3.85,.05,2.25,{color:0x54443a,paso:.12,grueso:.024,rieles:[0,.5,.62,1]}],['m',3.88,4.08,0,2.4,CAFE,.16],['r',4.1,7.72,.05,2.25,{color:0x54443a,paso:.12,grueso:.024,rieles:[0,.5,.62,1]}],['m',7.75,7.95,0,2.4,CAFE,.16]]}},
// Dos pisos enchapados en piedra, con un techo blanco inclinado encima y portones negros.
2212550250:{flanco:OSCURO,pisos:[
 {h:2.6,m:OSCURO,v:[['g',.6,3.4,0,2.3,'negro'],['g',4.8,5.7,0,2.2,'puertaNegra']]},
 {h:2.5,m:['laja',0xd6d2cc],v:[['v',3.4,5.2,.55,2.1,'negra2'],['v',.5,2.7,.05,2.4,'negra',{hojas:3}],['m',2.8,3,0,2.5,0x3a3835,.04]]}],
 alero:{piel:['zinc',0xffffff],sale:1.5,sube:.9,fondo:2.5,canto:0xe9e9e6},
 frente:{piezas:[['l',.3,2.7,.04,2.15,{color:0x26282b,paso:.12}],['l',2.75,5.1,.04,2.15,{color:0x26282b,paso:.12}],['r',5.2,7.7,.04,2.15,{color:0x26282b,paso:.11,lamina:.9}],['m',7.75,8,0,2.35,CAFE,.16]]}},
// Ladrillo naranja, placas blancas y terraza cerrada en vidrio blanco; cerca de balaustres y machón con el contador.
2212550251:{flanco:['co_arena',0xfae2d6],pisos:[
 {h:2.65,m:['co_arena',0xfae2d6],v:[['v',1.3,3.7,.65,2.05,'negra',{reja:{tipo:'equis',color:0xe6e4dc}}],['g',4.7,5.75,0,2.25,'puertaEquis',{color:0x23262a}],['t',.12,0,2.65,0xe4e2dc]]},
 {h:2.6,o:.55,m:['co_arena',0xfae2d6],losa:[0xe9e8e4,.24,.06],v:[['v',.7,2.9,.75,2.05,'negra',{reja:{paso:.22,color:0xcfccc2,grueso:.012}}],['v',4.6,7.4,.75,2.05,'negra',{reja:{tipo:'cuadros',paso:.3,color:0xdcd9ce,grueso:.012}}],['t',.1,.1,2.6,0xe9e8e4]]}],
 corona:{h:1.2,m:['co_arena',0xfae2d6],franja:[0xe3e2dd,.22,.1],acristalada:{h:1.75,fondo:7,color:0xf0f0ee,techo:0xf0ebc8}},
 frente:{piezas:[['m',.2,3,0,.8,SALMON,.18],['b',.2,3,.82,1.75,{}],['p',3.2,.34,1.35,SALMON],['b',3.4,4.15,.1,1.75,{filas:2}],['p',4.42,.5,1.5,SALMON],['b',4.7,7.1,.08,1.75,{filas:2}],['p',7.28,.36,1.4,SALMON],['p',7.72,.6,2.15,SALMON,{franjas:[.55,.95,1.5],contador:1}]]}},
// Ladrillo oscuro de dos pisos con falda de teja roja.
2212550252:{flanco:OSCURO,pisos:[
 {h:2.6,m:OSCURO,v:[['v',.9,3.2,.6,2.1,'cafe'],['g',4.3,5.2,0,2.2,'puertaNegra'],['v',5.7,7.1,.8,2.1,'cafe2']]},
 {h:2.6,o:.55,m:OSCURO,losa:[0xe2dfd6,.26,.06],v:[['v',.7,2.8,.7,2.05,'cafe'],['v',4,7,.7,2.05,'cafe']]}],
 alero:{piel:['teja',0xb8827c],sale:.4,sube:1.35,fondo:3.4,canto:0xe2dfd6},altillo:{fondo:4.6,h:2.1,m:['panete',0xb9ad97],v:[['v',1,3,1.1,1.9,'cafe2'],['v',4.4,6.4,1.1,1.9,'cafe2']],piel:['teja',0xc8a088]},
 frente:{piezas:[['p',.16,.3,1.5,SALMON],['r',.35,3.6,.06,1.85,{color:0xd9d8d2,paso:.13,rieles:[0,.45,1],equis:0}],['p',3.8,.3,1.5,SALMON],['m',4,7.6,0,.8,SALMON,.18],['b',4,7.6,.82,1.75,{}]],matas:1}},
// Cuatro pisos: ladrillo con nervaduras, antepecho blanco arriba y culata sobre la vecina.
2212550253:{flanco:BLOQUE,vigas:1,retiro:2.2,bajo:['cemento',0xcfc6b2,5.6],pisos:[
 {h:2.7,m:LADRILLO,v:[['g',.6,3.5,0,2.35,'blanco'],['g',4.6,5.5,0,2.2,'puertaGris']]},
 {h:2.6,o:.5,m:SALMON,nervios:.42,losa:[0xd8d2c6,.5,.04],v:[['v',.9,3,.85,2.2,'blanca'],['v',4.6,6.8,.85,2.2,'blanca']]},
 {h:2.7,o:.5,m:SALMON,nervios:.42,losa:[0xd3cdc0,.2,.05],v:[['v',.9,3,.95,2.3,'blanca'],['v',4.6,6.8,.95,2.3,'blanca']]},
 {h:2.4,o:.8,m:['panete',0xe0ddd4],losa:[0xc9c5ba,.12,.02],v:[['v',.2,7.6,1.05,2.3,'negra',{marco:0x707478,anchos:[1,1,1,1,1]}]]}],
 alero:{piel:['eternit',0x9b9890],sale:.15,sube:.3,fondo:5,canto:0x6e6a62},
 frente:{techo:[['teja',0xe08a80],2.5,2.72],piezas:[['r',.1,3.9,.05,2.3,{color:0xd6d5cf,paso:.14,rieles:[0,.5,1]}],['p',4.05,.24,2.3,SALMON],['m',4.2,5.3,0,.9,SALMON,.16],['r',4.2,5.3,.92,2.3,{color:0xd6d5cf,paso:.14}],['p',5.45,.24,1.9,SALMON],['r',5.6,7.7,.05,2.3,{color:0xd6d5cf,paso:.13,rieles:[0,.4,.75,1]}]]}},
// Tres pisos con el último abierto como balcón.
2212554373:{flanco:LADRILLO,pisos:[
 {h:2.7,m:LADRILLO,v:[['g',.6,3.4,0,2.35,'negro'],['g',4.3,5.2,0,2.2,'puertaCafe'],['v',5.8,7.3,.9,2.1,'negra2']]},
 {h:2.6,o:.5,m:LADRILLO,losa:[PLACA,.2,.03],v:[['v',.8,2.6,.8,2.2,'blanca2'],['v',3.4,4.6,.8,2.2,'blanca2'],['v',5.4,7.2,.8,2.2,'blanca2']]},
 {h:2.6,o:.5,m:LADRILLO,losa:[0xcfc8ba,.26,.06],v:[['i',.6,3.4,1.05,2.35],['i',4.2,5.2,1.05,2.35],['v',5.7,7.4,1.05,2.3,'negra2']]}],
 alero:{piel:['eternit',0xa8a49a],sale:.3,sube:.5,fondo:5,canto:0x9a917f},
 frente:{techo:[['teja',0xe08a80],2.42,2.66],piezas:[['r',.1,3.9,.05,2.2,{color:0xcfcec8,paso:.13,rieles:[0,.5,1]}],['p',4.1,.3,2.25,SALMON],['r',4.3,7.8,.05,2.2,{color:0xcfcec8,paso:.13,rieles:[0,.5,1]}]]}},
// Dos pisos con antepecho de listas blancas.
2212554374:{flanco:LADRILLO,pisos:[
 {h:2.65,m:LADRILLO,v:[['v',.8,3,.8,2.1,'negraReja'],['g',3.9,4.8,0,2.2,'puertaNegra'],['g',5.2,7.7,0,2.3,'taupe']]},
 {h:2.6,o:.5,m:LADRILLO,losa:[BLANCO,.24,.05],v:[['v',.8,2.5,.75,2.1,'blanca2'],['v',3.3,4.9,.75,2.1,'blanca2'],['v',5.7,7.3,.75,2.1,'blanca2']]}],
 corona:{h:1.2,m:LADRILLO,listas:2,franja:[BLANCO,.2,.05]},tanques:[[2,6,0x2f3a45]],
 frente:{piezas:[['m',.1,3.2,0,.75,LADRILLO,.18],['b',.1,3.2,.78,1.7,{}],['p',3.4,.34,1.6,LADRILLO],['r',3.6,4.7,.06,1.75,{color:0xe2e0d8,paso:.12}],['p',4.9,.34,1.6,LADRILLO],['r',5.1,8,.06,1.75,{color:0xe2e0d8,paso:.12,rieles:[0,.5,1]}]],matas:1}},
// Dos pisos con un cuarto de ladrillo en la terraza.
2212554375:{flanco:SALMON,retiro:2.2,pisos:[
 {h:2.65,m:SALMON,v:[['g',.6,3.5,0,2.3,'cafe'],['g',4.5,5.4,0,2.2,'puertaCafe']]},
 {h:2.6,o:.5,m:SALMON,losa:[0xe3e1da,.24,.05],v:[['v',.9,3.2,.75,2.1,'negra'],['v',4.6,7,.75,2.1,'negra']]}],
 corona:{h:.95,m:SALMON,franja:[0xe3e1da,.2,.05],baranda:{h:0}},altillo:{fondo:4,h:2.2,s:[3.6,8],m:LADRILLO,v:[['v',1,2.4,.9,1.9,'cafe2']],piel:['plancha',0xd8d6d0]},
 frente:{techo:[['eternit',0xb9b7b0],2.4,2.62],piezas:[['m',.1,2.2,0,.9,LADRILLO,.16],['r',.1,2.2,.92,2.15,{color:0x7c7f80,paso:.13}],['p',2.4,.3,2.2,LADRILLO],['r',2.6,3.7,.05,2.15,{color:0x7c7f80,paso:.13}],['p',3.9,.3,2.2,LADRILLO],['l',4.1,7.9,.04,2.15,{color:0x8b8d8a,paso:.18}]],fuera:'oeste'}},
// Esquina de la 54C: ladrillo con placas blancas y fachada a las dos calles.
2212554376:{flanco:LADRILLO,retiro:.6,pisos:[
 {h:2.7,m:['panete',0xbb8068],v:[['v',.6,2.4,.9,2.1,'negraReja'],['g',3.2,4.15,0,2.25,'puerta'],['g',4.9,7.6,0,2.4,'grisBarras']]},
 {h:2.6,o:.5,m:LADRILLO,losa:[BLANCO,.26,.05],v:[['v',.7,3.2,.75,2.1,'negra'],['v',4.7,7.2,.75,2.1,'negra']]},
 {h:2.55,o:.5,m:LADRILLO,losa:[BLANCO,.22,.05],v:[['v',.7,3.2,.8,2.1,'negra'],['v',4.7,7.2,.8,2.1,'negra']]}],
 alero:{piel:['eternit',0xa9a69f],sale:.4,sube:.7,fondo:5,canto:0x9a4a3c},
 costado:{lado:'oeste',m:[['panete',0xbb8068],LADRILLO,LADRILLO],v:[[['g',1.2,4,0,2.4,'blanco'],['v',5.4,7.4,.9,2.1,'negraReja'],['g',9,9.95,0,2.25,'puerta'],['v',12,14.4,.9,2.1,'negraReja']],
  [['v',1,3.4,.75,2.1,'negra'],['v',5.4,7.4,.75,2.1,'negra'],['v',9.4,10.8,.75,2.1,'negra2'],['v',12.4,14.8,.75,2.1,'negra']],[['v',1,3.4,.75,2.1,'negra'],['v',5.4,7.4,.75,2.1,'negra'],['v',9.4,10.8,.75,2.1,'negra2'],['v',12.4,14.8,.75,2.1,'negra']]]}}
}
const mios=new Map(Object.entries(casas).map(([id,c])=>[+id,c]))
export const sustituye=id=>mios.has(id)
export const fichas=mios

// --- Piezas sueltas sobre un lienzo -----------------------------------------------------------------------
const pinta=m=>Array.isArray(m)?m:['solid',m]
// Trazo ancho por una lista de puntos [s,y], para los grafitis.
const trazo=(k,f,l,g,c,o)=>{for(let i=1;i<l.length;i++){
 let [a,b]=l[i-1],[e,h]=l[i];const d=hypot(e-a,h-b);if(d<.01)continue
 const u=(e-a)/d,v=(h-b)/d,x=v*g/2,y=u*g/2,z=g*.28;a-=u*z;b-=v*z;e+=u*z;h+=v*z
 k.b.face('solid',[f.P(a+x,b-y,o),f.P(e+x,h-y,o),f.P(e-x,h+y,o),f.P(a-x,b+y,o)],c)}}
const curva=(l,m=3)=>{const r=[];for(let i=0;i<l.length-1;i++){const p=[l[max(0,i-1)],l[i],l[i+1],l[min(l.length-1,i+2)]]
 for(let j=0;j<m;j++){const t=j/m;r.push([0,1].map(e=>.5*(2*p[1][e]+(p[2][e]-p[0][e])*t+(2*p[0][e]-5*p[1][e]+4*p[2][e]-p[3][e])*t*t+(3*p[1][e]-p[0][e]-3*p[2][e]+p[3][e])*t*t*t)))}}
 r.push(l.at(-1));return r}
const mancha=(k,f,[s,y],rs,ry,c,o)=>{const N=10,q=i=>f.P(s+rs*cos(i*2*PI/N)*(1+.09*sin(i*2.7)),y+ry*sin(i*2*PI/N),o);for(let i=0;i<N;i+=2)k.b.face('solid',[f.P(s,y,o),q(i),q(i+1),q(i+2)],c)}
// Trazos abstractos, sin firma de nadie: sólo el gesto y los colores de la foto.
const murales={
 letras(k,f){
  const N=0x23252b,C=0xe6d3b4,W=0xe9e6df,T=[
   [[[1.2,2.4],[1.3,1.95],[1.55,1.6],[1.05,1.25],[.95,.75],[1.6,.85]],.36,W],
   [[[1.85,2.2],[2.35,2.3],[2.4,1.75],[2,1.25],[2.05,.6],[2.75,.55]],.4,C],
   [[[3.35,2.45],[2.95,1.7],[2.8,1.05],[3.2,.5],[3.85,.6],[4,1.15],[3.55,1.45],[3.05,1.2]],.42,C]]
  for(const [s,y,r] of [[.75,1.7,.26],[1.5,2.4,.2],[4.35,1.85,.24],[4.1,.45,.3],[.7,.7,.26]])mancha(k,f,[s,y],r,r,0xe2b9a4,.014)
  const L=T.map(([l,g,c])=>[curva(l),g,c]);for(const [l,g] of L)trazo(k,f,l,g+.17,N,.022);for(const [l,g,c] of L)trazo(k,f,l,g,c,.034)
  f.texto('54-06',5.27,2.62,.13,0xe8e8e2,{o:.062});f.cara('solid',0x31473f,4.98,5.56,2.56,2.81,.045)
 },
 azul(k,f){
  const a=5.72,c=0x9fc0d2
  for(const [s,y,x,h] of [[a+.05,.25,.95,2.15],[a+.95,.35,.85,1.75],[a+1.75,.3,.75,2]])f.cara('solid',0x3b5560,s,s+x+.05,y,y+h,.044)
  for(const l of [[[a+.2,.4],[a+.2,2.2],[a+.75,2.1],[a+.7,1.45],[a+.25,1.35]],[[a+.85,.45],[a+1.05,1.75],[a+1.35,.5]],[[a+.4,.9],[a+1,1.1],[a+.6,.45]],[[a+1.4,1.95],[a+1.9,1.7],[a+1.45,1.25],[a+2,.95],[a+1.55,.45]],[[a+2.1,2.15],[a+2.15,.5],[a+2.45,1.3],[a+2.4,.45]],[[a+.9,2.15],[a+1.25,2.35],[a+1.3,1.95]],[[a+1.8,2.3],[a+2.45,1.9]]])trazo(k,f,l,.06,c,.058)
  for(const [s,y] of [[a+1.05,2.3],[a+1.6,2.2],[a+.15,.75]])mancha(k,f,[s,y],.17,.2,0xb9786c,.066)
 },
 verde(k,f){
  mancha(k,f,[1.95,1.25],1.75,1.2,0xb5483f,.014);mancha(k,f,[1.95,1.25],1.66,1.12,0x6d9a5c,.024)
  const T=[[[[.75,.45],[.85,1.5],[1.5,1.95],[2.05,1.55],[2.15,.4]],.5],[[[.95,1.05],[2,1.05]],.3],[[[2.75,.45],[2.7,1.85],[3.2,1.5],[2.85,1.15],[3.25,.5]],.4]].map(([l,g])=>[curva(l),g])
  for(const [l,g] of T)trazo(k,f,l,g+.17,0x1e2022,.036);for(const [l,g] of T)trazo(k,f,l,g,0xe6d2b2,.05)
 }
}
// Paño con la piel a escala: e=2 agranda la pieza al doble.
function pano(k,f,[m,c],a,e,l,h,vanos,o,esc){
 if(!esc)return f.muro(m,c,a,e,l,h,vanos,o)
 const xs=[...new Set([a,e,...vanos.flatMap(q=>[q[0],q[1]])].map(x=>min(e,max(a,x))))].sort((p,q)=>p-q)
 for(let i=1;i<xs.length;i++){const x0=xs[i-1],x1=xs[i],mid=(x0+x1)/2;let y=l
  const tira=(y0,y1)=>{if(x1-x0>.004&&y1-y0>.004)k.piel(m,c,[f.P(x1,y0,o),f.P(x1,y1,o),f.P(x0,y1,o),f.P(x0,y0,o)],[x1,y0,x1,y1,x0,y1,x0,y0].map(v=>v/esc))}
  for(const [,,y0,y1] of vanos.filter(q=>q[0]<mid&&q[1]>mid).sort((p,q)=>p[2]-q[2])){tira(y,y0);y=max(y,y1)}
  tira(y,h)}
}
const marcoSaliente=(f,a,e,l,h,[c,g],o)=>{
 if(f.n<2){f.cara('solid',c,a-g,e+g,l-g,h+g,o+.008);return}
 for(const q of [[a-g,e+g,h,h+g],[a-g,e+g,l-g,l],[a-g,a,l,h],[e,e+g,l,h]])if(q[3]>q[2]+.01)f.caja('solid',c,...q,o,o+.045)
}
// Hojas de puerta o portón: lámina ranurada abajo y vidrio con reja arriba.
const LUNAS=[0x3a424a,0x323941,0x424a51]
function hojas(f,a,e,l,h,{color,hojas:m=1,vidrio,luna,reja,lamas,ranuras='v',paso=.13},o){
 f.porton(a,e,l,h,{color,ranuras,paso:max(paso,(e-a)/14),hojas:m,o})
 if(!f.n||!vidrio)return
 const y0=l+(h-l)*vidrio[0],y1=l+(h-l)*vidrio[1],w=(e-a)/m
 // Los garajes se ven oscuros por dentro: aquí el vidrio con cuarto parecería una vitrina.
 for(let i=0;i<m;i++)f.cara('solid',luna??LUNAS[i%3],a+w*i+.06,a+w*(i+1)-.06,y0,y1,o+.02)
 if(f.n<2)return
 if(lamas)for(let i=0;i<lamas;i++){const y=y0+(y1-y0)*(i+.5)/lamas+.08;f.cara('solid',color,a+.05,e-.05,y,y+.09,o+.034)}
 if(reja?.tipo==='equis')for(let i=0;i<m;i++)flor(f,a+w*i+.07,a+w*(i+1)-.07,y0,y1,reja.color,o+.034,m>1?1:2)
 else if(reja)for(let i=0;i<m;i++)f.reja(a+w*i+.07,a+w*(i+1)-.07,y0,y1,{grueso:.014,...reja,o:o+.034,rieles:[]})
}
// Reja de hierro torcido: cuadros con una equis y un punto en el centro.
function flor(f,a,e,l,h,c,o,cols=max(1,round((e-a)/.5)),t=.012){
 const filas=max(1,round((h-l)/.42)),w=(e-a)/cols,H=(h-l)/filas
 const q=(s0,y0,s1,y1,g)=>{const d=hypot(s1-s0,y1-y0),i=(y1-y0)/d*g/2,j=(s1-s0)/d*g/2;f.b.face('solid',[f.P(s0+i,y0-j,o),f.P(s1+i,y1-j,o),f.P(s1-i,y1+j,o),f.P(s0-i,y0+j,o)],c)}
 for(let i=0;i<=cols;i++)f.cara('solid',c,a+w*i-t,a+w*i+t,l,h,o)
 for(let j=0;j<=filas;j++)f.cara('solid',c,a,e,l+H*j-t,l+H*j+t,o)
 for(let i=0;i<cols;i++)for(let j=0;j<filas;j++){const x=a+w*i,y=l+H*j;q(x,y,x+w,y+H,t*1.7);q(x,y+H,x+w,y,t*1.7);f.cara('solid',c,x+w/2-.035,x+w/2+.035,y+H/2-.035,y+H/2+.035,o+.006)}
}
// Bloques calados: dos hileras de huecos con su travesaño.
function calado(k,f,a,e,l,h,{color=0xcfc3ae,hueco=0x4b4038,filas=2,paso=.42},o){
 if(!f.n){f.cara('solid',color,a,e,l,h,o);return}
 const H=(h-l)/filas
 for(let j=0;j<filas;j++){const y=l+H*j+H*.12,Y=y+H*.72
  f.cara('solid',hueco,a,e,y,Y,o+.012);if(f.n<2)continue
  const m=max(1,round((e-a)/paso)),w=(e-a)/m,[u0,g,u1,q]=piezas.co_e0,v0=g+(q-g)*(j%4)/8*2,v1=v0+(q-g)/8
  // Una hilera de la celosía de la lámina, tapizada a lo largo del antepecho.
  for(let i=0;i<m;i++){const x=a+w*i,X=x+w;k.b.face('carpinteria-conjuntos',[f.P(X,y,o+.024),f.P(X,Y,o+.024),f.P(x,Y,o+.024),f.P(x,y,o+.024)],color,[u1,1-v0,u1,1-v1,u0,1-v1,u0,1-v0])}
 }
}
// Balaustres: barras oscuras con ojales blancos de hierro.
function balaustres(f,a,e,l,h,{barra=0x2b2d30,adorno=0xe9e8e2,filas=1},o){
 f.reja(a,e,l,h,{color:barra,paso:.13,grueso:.015,rieles:[.04,.5,.94],puntas:.07,o});if(f.n<2)return
 const m=max(1,round((e-a)/.26)),q=(s0,y0,s1,y1,g)=>{const d=hypot(s1-s0,y1-y0),i=(y1-y0)/d*g/2,j=(s1-s0)/d*g/2;f.b.face('solid',[f.P(s0+i,y0-j,o+.016),f.P(s1+i,y1-j,o+.016),f.P(s1-i,y1+j,o+.016),f.P(s0-i,y0+j,o+.016)],adorno)}
 for(let r=0;r<filas+1;r++){const y=l+(h-l)*(filas>1?[.2,.5,.8][r]:[.26,.7][r]),H=.15
  for(let i=0;i<m;i++){const x=a+(e-a)*(i+.5)/m,w=.04;q(x,y-H,x+w,y,.022);q(x+w,y,x,y+H,.022);q(x,y+H,x-w,y,.022);q(x-w,y,x,y-H,.022)}}
}
// Persiana metálica de lamas inclinadas: la inclinación da la luz de cada lama.
function persiana(k,f,a,e,l,h,{color=0x5d6063,paso=.2,parales=1.35}={},o){
 f.cara('solid',oscuro(color,.42),a,e,l,h,o);if(!f.n)return
 const m=round((h-l)/(f.n<2?paso*2.2:paso)),H=(h-l)/m
 for(let i=0;i<m;i++){const y=l+H*i;f.hoja('solid',color,a,e,o+.012,y+H*.86,o+.075,y+H*.1)}
 const p=max(1,round((e-a)/parales));for(let i=0;i<=p;i++){const s=a+(e-a)*i/p,x=min(e-.05,max(a,s-.03));f.caja('solid',oscuro(color,.7),x,x+.06,l,h,o,o+.1,{bajo:false})}
}
const contador=(f,a,e,l,h,{color=0xdcdad2,sale=.09,fondo}={},o)=>{f.caja('solid',color,a,e,l,h,o,o+(fondo??sale));if(f.n<2)return;const d=o+(fondo??sale)+.012,w=e-a,H=h-l
 if(fondo){for(let i=0;i<5;i++)f.cara('solid',0x6c6e70,a+w*.35,e-w*.12,l+H*(.2+i*.13),l+H*(.26+i*.13),d)}
 else{f.cara('solid',0x4a4d50,a+w*.28,e-w*.28,l+H*.55,h-H*.18,d);f.cara('solid',oscuro(color,.8),a+w*.1,e-w*.1,l+H*.42,l+H*.45,d)}}
const estilo=(t,it)=>{const [,,,,,q,x]=it;return typeof q==='string'?{...t[q],...x}:{...q,...x}}
// Interpreta una pieza. y0 es la cota del piso; o, la cara del muro.
function pieza(k,f,it,y0,o){
 const n=f.n,[t,a,e,l,h,q]=it,Y=y0+l,X=y0+h
 if(t==='v'){
  const s=estilo(V,it);if(!n){f.cara('solid',0x4d555b,a,e,Y,X,o+.02);return}
  if(s.moldura)marcoSaliente(f,a,e,Y,X,s.moldura,o)
  const hondo=n===2?.1:-.02;if(s.opaca!=null){f.cara('solid',s.opaca,a,e,Y,X,o-hondo);if(n===2)f.reja(a,e,Y,X,{...s.reja,o:o+.02})}
  else f.ventana(a,e,Y,X,{...s,o:o-hondo,reja:n===2&&s.reja&&s.reja.tipo!=='equis'?{...s.reja,rieles:[0,1],o:o+.02}:undefined})
  if(n===2&&s.reja?.tipo==='equis')flor(f,a+.03,e-.03,Y+.03,X-.03,s.reja.color,o+.02)
 }else if(t==='g'){
  const s=estilo(G,it);if(!n){f.cara('solid',s.color,a,e,Y,X,o+.02);return}
  if(s.moldura)marcoSaliente(f,a,e,max(Y,y0+.1),X,s.moldura,o)
  hojas(f,a,e,Y-(l?0:.06),X,s,n===2?o-.1:o+.02)
 }else if(t==='i'){f.cara('solid',0x1d1b1a,a,e,Y,X,n===2?o-.24:o+.02)}
 else if(!n&&!'mlx'.includes(t))return
 else if(t==='r')f.reja(a,e,Y,X,{...q,o:o+(q.o??.02)})
 else if(t==='m'){const g=it[6]??.05,[m,c]=pinta(q);if(n===2&&(e-a)*(h-l)>.02)f.caja(m,c,a,e,Y-(l||g<.1?0:.3),X,o,o+g,{bajo:l>0});else f.cara(m,c,a,e,Y,X,o+max(.014,g))}
 else if(t==='l')f.porton(a,e,Y,X,{...q,o:o+.02})
 else if(t==='x')persiana(k,f,a,e,Y,X,q,o+.02)
 else if(t==='b')balaustres(f,a,e,Y,X,q,o)
 else if(t==='c')calado(k,f,a,e,Y,X,q,o)
 else if(t==='t'){if(n)f.caja('solid',h,a-.045,a+.045,y0+e,y0+l,o,o+.1,{bajo:false})}
 else if(t==='k'){if(n)contador(f,a,e,Y,X,q,o)}
 else if(t==='p')pilar(f,a,e,l,h,q,o)
}
// Bajante: ['t',s,y0,y1,color]. Machón: ['p',s,ancho,alto,muro,{franjas,contador}].
function pilar(f,s,w,h,m,{franjas=[],contador:c}={},o){
 const a=s-w/2,e=s+w/2;f.caja(m[0],m[1],a,e,-.3,h,o-w,o,{atras:f.n===2});if(f.n<2)return
 f.caja('solid',PLACA,a-.04,e+.04,h,h+.07,o-w-.04,o+.04);f.caja('solid',PLACA,a+.07,e-.07,h+.07,h+.15,o-w+.07,o-.07,{bajo:false})
 for(const y of franjas)f.cara('solid',0xe4e3de,a,e,y,y+.1,o+.013)
 if(c)contador(f,a+.1,e-.12,h-.85,h-.18,{color:0xd9d6c6,sale:.05},o)
}

// --- La casa ----------------------------------------------------------------------------------------------
const vanoDe=t=>t==='v'||t==='g'||t==='i'
// Un piso de fachada: muro con vanos hundidos, losa, acanalado o nervaduras, y sus piezas.
function nivel(k,f,p,y,o,base){
 const n=f.n,L=f.L,h=p.h,huecos=n===2?p.v.filter(q=>vanoDe(q[0])).map(q=>[q[1],q[2],y+q[3]-(q[0]==='g'&&!q[3]?.06:0),y+q[4]]):[]
 pano(k,f,p.m,0,L,base??y,y+h,huecos,o,p.e)
 if(n===2)for(const q of p.v)if(vanoDe(q[0]))f.jambas(p.m[0],p.m[1],q[1],q[2],y+q[3]-(q[0]==='g'&&!q[3]?.06:0),y+q[4],q[0]==='i'?.24:.1,o)
 if(p.losa){const [c,g,s]=p.losa;if(n)f.caja('solid',c,0,L,y,y+g,o,o+s);else f.cara('solid',c,0,L,y,y+g,o+.02)}
 if(n===2&&p.acanala)for(let s=p.acanala;s<L-.1;s+=p.acanala)if(!p.v.some(q=>q[0]==='v'&&s>q[1]-.04&&s<q[2]+.04))f.cara('solid',oscuro(p.m[1],.72),s-.012,s+.012,y+(p.losa?.[1]??0),y+h,o+.012)
 if(n===2&&p.nervios)for(let s=.12;s<L;s+=p.nervios)if(!p.v.some(q=>q[0]==='v'&&s>q[1]-.12&&s<q[2]+.12))f.caja(p.m[0],oscuro(p.m[1],.92),s-.06,s+.06,y+(p.losa?.[1]??0),y+h,o,o+.07,{bajo:false})
 for(const q of p.v)pieza(k,f,q,y,o)
}
// Lo que vuela sobre el andén: costados y cielo raso.
function vuelo(k,f,m,o0,o1,y0,y1){
 const [P,L]=[f.P,f.L],b=(p,uv)=>k.piel(m[0],m[1],p,uv)
 b([P(0,y0,o1),P(0,y1,o1),P(0,y1,0),P(0,y0,0)],[o1,y0,o1,y1,0,y1,0,y0]);b([P(L,y0,0),P(L,y1,0),P(L,y1,o1),P(L,y0,o1)],[0,y0,0,y1,o1,y1,o1,y0])
 if(o1>o0+.01)f.hoja('solid',0xa9a59c,L,0,o0,y0,o1,y0)
 else if(o1<o0-.01)f.hoja('cement',0xc9c6be,0,L,o1,y0,o0,y0)
}
// Falda de teja u ondulada con su canto; la cumbrera queda `fondo` metros adentro.
function falda(k,f,{piel:[m,c],sale=.3,sube=.8,fondo=4,canto=0x77746c},y,o){
 const n=f.n,L=f.L,P=f.P,e=o+sale,Y=y+sube,d=.09
 f.hoja(m,c,-.02,L+.02,-fondo,Y,e,y+d);f.hoja(m,oscuro(c,.85),-.02,L+.02,-fondo-3,y+d,-fondo,Y);if(!n)return
 f.cara('solid',canto,-.02,L+.02,y-.04,y+d,e+.004);f.hoja('solid',0x5c5852,L+.02,-.02,o,y-.04,e,y-.04)
 for(const [s,z] of [[-.02,1],[L+.02,0]]){const q=[P(s,y,e),P(s,Y,-fondo),P(s,y,-fondo-3)];k.b.face('solid',z?q:q.reverse(),oscuro(c,.7))}
}
// Techo metálico abierto de una terraza, con parales y vigas.
function techoAbierto(k,f,{y0,y1,sale,fondo,piel:[m,c],postes,canto},y,o){
 const n=f.n,L=f.L,e=o+sale,a=y+y0,b=y+y1,en=q=>b+(a-b)*(e-q)/(e+fondo)
 f.hoja(m,c,0,L,-fondo,a,e,b);f.hoja('solid',oscuro(c,.62),L,0,-fondo,a-.03,e,b-.03);f.cara('solid',canto,0,L,b-.13,b+.02,e+.006)
 if(!n)return
 f.cara('solid',0x8d8a84,0,L,y,a,-fondo+.02)
 for(let i=0;i<4;i++){const s=.12+(L-.24)*i/3;f.caja('solid',postes,s-.05,s+.05,y,en(o-.25)-.06,o-.3,o-.2,{atras:true,bajo:false});if(n===2)f.hoja('solid',oscuro(postes,.6),s+.04,s-.04,-fondo,en(-fondo)-.16,e,en(e)-.16)}
 if(n===2)for(const q of [o-.25,-1.2,-fondo*.65])f.hoja('solid',oscuro(postes,.7),L,0,q-.05,en(q-.05)-.1,q+.05,en(q+.05)-.1)
}
// Sobre la última placa: antepecho con calado, listas o machones, baranda, terraza cubierta, pórtico…
function corona(k,f,c,y,o){
 const n=f.n,L=f.L,h=c.h,[m,t]=c.m,g=c.grueso??.12
 if(n===0||h<.03){if(h>.03)f.cara(m,t,0,L,y,y+h,o)}
 else{f.caja(m,t,0,L,y,y+h,o-g,o,{atras:true,bajo:false,tapa:'solid',ctapa:pinta(c.remate??PLACA)[1]})}
 if(!n)return
 if(c.franja){const [q,H,s]=c.franja;f.caja('solid',q,0,L,y,y+H,o,o+s)}
 if(c.cornisa){const [q,H,s]=c.cornisa;f.caja('solid',q,-.02,L+.02,y+h-H*.3,y+h+H*.7,o-.2,o+s)}
 const l0=c.franja?.[1]??.1
 if(c.calado){const H=min(.32,(h-l0-.12)/c.calado),q=c.ancho??1.3;for(let j=0;j<c.calado;j++){const Y=y+l0+.08+j*(h-l0-.06)/c.calado,N=max(1,floor((L-.3)/q)),w=(L-.3)/N
  for(let i=0;i<N;i++){const a=.15+w*i,s=c.claro??0xcdbfa6;if(n===2)f.cara('solid',s,a+.02,a+w-.02,Y-.03,Y+H+.03,o+.012);calado(k,f,a+.07,a+w-.07,Y,Y+H,{color:s,filas:1},o+.012)}}}
 if(c.listas)for(let j=0;j<c.listas;j++){const Y=y+l0+(h-l0)*(j+.45)/(c.listas+.2);f.caja('solid',BLANCO,0,L,Y,Y+.13,o,o+.03,{bajo:false})}
 for(const [a,e] of c.machones??[])f.caja(c.ladrillo[0],c.ladrillo[1],a,e,y,y+h+(c.curvas?.12:0),o-g,o+.05,{bajo:false})
 if(c.remate)f.caja(c.remate[0],c.remate[1],0,L,y+h,y+h+.07,o-g-.03,o+.06)
 if(c.baranda?.h){const q=c.baranda,Y=y+h;if(q.circulos){f.cara('solid',q.color,.05,L-.05,Y,Y+q.h,o-.03);if(n===2)for(let r=0;r<2;r++)for(let s=.45,i=0;s<L-.3;s+=q.circulos,i++){const R=(i+r)%2?.09:.14;mancha(k,f,[s,Y+q.h*(.3+.4*r)],R,R,0xc9d0d6,o-.016)}}
  else f.reja(.03,L-.03,Y,Y+q.h,{color:q.color,paso:q.paso,grueso:.018,rieles:[0,.94,1],o:o-.05})}
 if(c.techo)techoAbierto(k,f,c.techo,y,o)
 // Pórtico: dos costados altos, una losa al fondo y vigas a la vista adelante.
 if(c.portico){const {h:H,fondo:d,color:q,piel}=c.portico,Y=y+H,P=f.P
  f.cara(piel[0],piel[1],.2,L-.2,y,Y,-d+.03);f.ventana(1,L-1,y+.2,y+2.3,{marco:0x2a2c30,hojas:5,o:-d+.05})
  for(const s of [0,L-.22]){f.caja('panete',q,s,s+.22,y,Y,-d,o,{atras:false,bajo:false})}
  f.caja('panete',q,0,L,Y,Y+.22,-d-.1,o-1.6);f.caja('solid',q,0,L,Y,Y+.22,o-.18,o)
  f.hoja('solid',0xb9a688,L-.2,.2,-d,Y-.01,o-1.6,Y-.01)
  if(n===2)for(let i=1;i<7;i++){const s=L*i/7;f.caja('solid',0x8d949c,s-.04,s+.04,Y+.04,Y+.18,o-1.6,o-.18)}}
 // Cuarto retirado detrás del antepecho, y medias bóvedas de policarbonato sobre sus vanos.
 if(c.cuerpo){const q=c.cuerpo,F=k.atras(f,q.fondo);nivel(k,F,{h:q.h,m:q.m,v:q.v},y,0);f.hoja('zinc',0xc2c4c4,0,L,-q.fondo-6,y+q.h+.02,-q.fondo+.1,y+q.h);for(const s of [0,1])k.piel(q.m[0],q.m[1],(z=>s?z:z.reverse())([f.P(s*L,y,-q.fondo-6),f.P(s*L,y+q.h,-q.fondo-6),f.P(s*L,y+q.h,-q.fondo),f.P(s*L,y,-q.fondo)]),[0,0,0,q.h,6,q.h,6,0])}
 if(c.curvas){const {color:q,y:H,r,vanos}=c.curvas,N=n===2?5:3,P=f.P,D=c.cuerpo?.fondo??2
  for(const [a,e] of vanos){const W=[];for(let i=0;i<=N;i++){const t=PI/2*i/N;W.push([o+.25-(D+.3)*(1-cos(t)),y+H-r*.55+r*sin(t)])}
   for(let i=1;i<=N;i++){const [o0,y0]=W[i-1],[o1,y1]=W[i];f.hoja('solid',q,a,e,o1,y1,o0,y0);f.hoja('solid',oscuro(q,.8),e,a,o1,y1-.02,o0,y0-.02)}
   // Las dos puntas van cerradas con la misma lámina: es lo que se ve desde la calle.
   if(n===2)for(const s of [a,e]){const q0=P(s,W[0][1],W[N][0]);for(let i=1;i<=N;i++){const x=[q0,P(s,W[i-1][1],W[i-1][0]),P(s,W[i][1],W[i][0])];k.b.face('solid',x,oscuro(q,.86));k.b.face('solid',[...x].reverse(),oscuro(q,.86))}}
   if(n===2)for(const s of [a+.05,e-.05]){f.caja('solid',0x5d5a52,s-.03,s+.03,y+h,y+H-r*.5,o-.1,o-.02,{bajo:false,atras:true});for(let i=1;i<=N;i++){const [o0,y0]=W[i-1],[o1,y1]=W[i];f.hoja('solid',0x8a7a52,s-.03,s+.03,o1,y1+.015,o0,y0+.015)}}}}
 // Terraza cerrada en perfil blanco y vidrio, con techo claro translúcido.
 if(c.acristalada){const {h:H,fondo:d,color:q,techo}=c.acristalada,Y=y+h,E=k.atras(f,-o+.03),N=n===2?.055:.08
  f.hoja('solid',techo,0,L,-d,Y+H+.35,o+.12,Y+H);f.hoja('solid',0xffffff,L,0,-d,Y+H+.33,o+.12,Y+H-.02);f.cara('solid',q,0,L,Y+H-.1,Y+H+.04,o+.125)
  f.cara('solid',0xe9dfc2,0,L,y,Y+H+.3,-d+.02)
  const barra=(F,l,g)=>{const m=round(l/g);for(let i=0;i<=m;i++){const s=l*i/m;F.cara('solid',q,max(0,s-N),min(l,s+N),Y,Y+H,.0)}for(const t of [.02,.32,.62])F.cara('solid',q,0,l,Y+H*t,Y+H*t+.05,0)}
  barra(E,L,1.15);for(const s of [0,1]){const F=k.lienzo(...(s?[f.punto(L,o),f.punto(L,-d)]:[f.punto(0,-d),f.punto(0,o)]),{piso:f.piso});barra(F,F.L,1.6);F.cara('co_arena',0xfae2d6,0,F.L,y,Y,-.001)}}
}
function* casa(k,ficha,ring){
 const n=k.n,fr=frente(ring,via166);if(!fr)return
 const {A,B,L}=fr,u=(B[0]-A[0])/L,v=(B[1]-A[1])/L,piso=(k.altura(...A)+k.altura(...B))/2+.3
 const mover=(p,d)=>[p[0]+v*d,p[1]-u*d] // d metros hacia adentro del lote
 // El lindero es la reja; la fachada queda `retiro` metros más adentro.
 const r=ficha.retiro??0,a=r?mover(A,r):A,e=r?mover(B,r):B
 const anillo=bordes(ring).map(([p])=>p===A?a:p===B?e:p),alto=ficha.pisos.reduce((s,p)=>s+p.h,0),f=k.lienzo(a,e,{piso})
 // Fachada principal.
 let y=0,o=0
 for(const [i,p] of ficha.pisos.entries()){
  const O=p.o??0;nivel(k,f,p,y,O,i?undefined:-.35)
  if(n&&(O||o))vuelo(k,f,p.m,o,O,y,y+p.h);y+=p.h;o=O
  if(n===2&&i===1&&ficha.pisos.length>2)yield
 }
 if(n===2)yield
 // Placa de cubierta y muros de los demás lados: culatas a la vista.
 const {lienzos,techo}=k.volumen(anillo,{piso,alto,techo:ficha.cubierta?.piel??['plancha',0xc9c6be],sin:()=>true})
 if(o)f.hoja('cement',0xc9c6be,0,L,0,alto,o,alto)
 const sobre=ficha.corona&&!ficha.corona.baranda?min(.95,ficha.corona.h):ficha.corona?.h>.3?.35:.12,[fm,fc]=ficha.flanco,rumbo=via166.rumbo(fr.s)
 for(const F of lienzos){
  if(F.A===a&&F.B===e)continue
  const lado=-F.v*rumbo[0]+F.u*rumbo[1],cual=lado>.7?'oeste':lado<-.7?'este':'atras',C=ficha.costado
  if(C&&C.lado===cual&&F.L>9){
   let y=0;for(const [i,p] of ficha.pisos.entries()){nivel(k,F,{h:p.h,m:C.m?.[i]??p.m,losa:p.losa,v:C.v[i].filter(q=>q[2]<F.L-.2)},y,0,i?undefined:-.45);y+=p.h;if(n===2)yield}
   if(ficha.corona){const {techo:_,tanques:__,...q}=ficha.corona;corona(k,F,q,alto,0)}else if(n)F.caja('solid',PLACA,0,F.L,alto,alto+.25,-.12,.05,{bajo:false})
   continue
  }
  const base=-.6
  if(ficha.bajo&&cual!=='atras'){const [m,c,h]=ficha.bajo;F.cara(m,c,0,F.L,base,h);F.cara(fm,fc,0,F.L,h,alto+sobre)}
  else F.cara(fm,fc,0,F.L,base,alto+sobre)
  // Columnas y vigas de amarre a la vista en el bloque.
  if(ficha.vigas&&n===2&&F.L>6){const c=0xaaa496,m=round(F.L/4.2);for(let i=0;i<=m;i++){const s=min(F.L-.24,max(0,F.L*i/m-.12));F.cara('cemento',c,s,s+.24,base,alto+sobre,.014)}let y=0;for(const p of ficha.pisos){y+=p.h;F.cara('cemento',c,0,F.L,y-.2,y+.05,.026)}}
  const W=ficha.vidriera;if(W&&W.lado===cual&&n){F.ventana(F.L*W.s0,F.L*W.s1,W.y0,W.y1,{marco:0x9fa4a8,anchos:[1,1,1,1,1,1,1],o:.04,tono:.68})}
  if(n)F.hoja('solid',PLACA,0,F.L,-.14,alto+sobre,.02,alto+sobre)
  if(n===2)k.lienzo(F.B,F.A,{piso}).cara(fm,fc,0,F.L,alto,alto+sobre,.14)
 }
 if(ficha.cubierta&&n){const {h,color}=ficha.cubierta;for(const F of lienzos)F.caja('solid',color,0,F.L,alto,alto+h,-.1,.06,{atras:true})}
 if(ficha.alero)falda(k,f,ficha.alero,alto,o)
 if(ficha.corona)corona(k,f,ficha.corona,alto,o)
 if(n&&ficha.altillo){const q=ficha.altillo,[s0,s1]=q.s??[0,L],P=mover(f.punto(s0),q.fondo),Q=mover(f.punto(s1),q.fondo),g=5,r=[P,Q,mover(Q,g),mover(P,g)]
  const {lienzos:Z}=k.volumen(r,{piso,alto:alto+q.h,techo:q.piel,sin:()=>true});for(const F of Z){const es=(F.A===P&&F.B===Q);if(es)nivel(k,F,{h:q.h,m:q.m,v:q.v},alto,0);else F.cara(q.m[0],q.m[1],0,F.L,alto,alto+q.h);if(n===2)F.caja('solid',PLACA,-.03,F.L+.03,alto+q.h,alto+q.h+.1,-.1,.12)}}
 if(n)for(const [s,d,c] of ficha.tanques??[])k.tanque(mover(f.punto(s),d),techo+.05,{color:c,r:.52,alto:1.05})
 if(n===2&&ficha.mural&&murales[ficha.mural]){yield;murales[ficha.mural](k,f)}
 // Frente de la reja: portones, muro bajo, techo del garaje.
 const q=ficha.frente;if(!q||!n)return
 if(n===2)yield
 const R=max(0,via166.de(...mezcla(a,e,.5)).o-CERCA),c=k.lienzo(mover(a,-R),mover(e,-R),{piso})
 if(q.persiana){
  const [s0,s1]=q.persiana,h=q.h;c.caja('cemento',0xd9cfb8,s0,s1,-.3,q.macizo,r?-.16:0,.05);persiana(k,c,s0,s1,q.macizo,h,{color:0x6d7073},.02)
  if(q.porton)persiana(k,c,...q.porton,-.05,h,{color:0x585b5e,paso:.17,parales:2},.02)
  const g=q.porton?0:s0;c.caja('solid',0x85898c,g,s1+.05,h,h+.17,-R-.05,.3);c.caja('solid',0x55585b,s1-.06,s1+.06,-.2,h,.05,.16,{bajo:false})
  return
 }
 for(const it of q.piezas)pieza(k,c,it,0,0)
 // Medianeras del garaje y piso del patio.
 if(R>.3){
  const alto=q.techo?q.techo[1]-.05:1.1,o=pinta(ficha.flanco)
  // Cada casa pone la cara de adentro; la de afuera, sólo donde no hay garaje al lado.
  for(const s of [0,1]){const P=c.punto(s?L:0),Q=f.punto(s?L:0),ver=[s?[Q,P]:[P,Q]];if(q.fuera===(s?'este':'oeste'))ver.push(s?[P,Q]:[Q,P])
   for(const [p,w] of ver){const F=k.lienzo(p,w,{piso});if(q.fuera==='este'&&s){F.cara('cemento',0xc4baa4,0,F.L,-.3,.95);calado(k,F,.02,F.L-.02,.95,2,{color:0xe6dfcc,filas:4,paso:.5},0);for(let i=0;i<=5;i++)F.cara('solid',0x6a5f50,(F.L-.08)*i/5,(F.L-.08)*i/5+.08,2,alto)}else F.cara(o[0],o[1],0,F.L,-.3,alto)}}
  const X=[[.02,0],[L-.02,0],[L-.02,-R],[.02,-R]].map(([s,o])=>c.punto(s,o)).reverse();cara(k.b,'tablon',0xe8d8cc,X.map(([x,z])=>[x,.325,z]),X.flat())
  if(q.techo){const [[m,t],y0,y1]=q.techo;c.hoja(m,t,0,L,-R-.02,y1,.22,y0);c.hoja('solid',0x57534d,L,0,-R-.02,y1-.04,.22,y0-.04);c.caja('solid',0x4b4640,0,L,y0-.14,y0-.03,.04,.12);if(n===2)for(let s=.15;s<L;s+=.3)c.cara('solid',0xf0eee8,s,s+.15,y0-.035,y0+.012,.226)}
 }
 if(q.matas&&n===2)for(let i=0;i<4;i++)k.arbusto(c.punto(L*(q.piezas[0][0]==='m'?.08:.56)+.75*i,-.75),{r:.38,alto:1.25,verde:0x6f8f58,y:.3,flor:i===2?0xb8434e:undefined})
}

// --- Muro del lote esquinero de la 54 -----------------------------------------------------------------------
// Catastro no trae el lote: es un patio cercado con muro de bloque, puntas arriba y grafitis.
const muroEsquina=[[-3688,-6925.9],[-3682.35,-6928.05],[-3690.1,-6947.9]].map((p,i)=>i<2?via166.F(via166.de(...p).s,CERCA):p)
function esquina(k){
 const n=k.n;for(const [i,b] of muroEsquina.entries()){
  if(!i)continue;const f=k.lienzo(...(i===1?[muroEsquina[0],b]:[muroEsquina[1],b]),{piso:(k.altura(...muroEsquina[i-1])+k.altura(...b))/2+.3}),L=f.L,h=3.55
  pano(k,f,MURO,0,L,-.5,h,[],0,2.3);if(!n){continue}
  f.cara('bloque',0xd8c8bc,0,L,h,h+.001,0);const g=k.lienzo(b,muroEsquina[i-1],{piso:f.piso});g.cara('bloque',0xffffff,0,L,-.5,h,.16)
  f.caja('solid',0x9d988b,0,L,h,h+.1,-.18,.03)
  const m=i===1?1:5;for(let j=0;j<=m;j++){const s=max(0,min(L-.26,L*j/m-.13));if(i>1||j)f.cara('cemento',0xc9c1ae,s,s+.26,-.5,h,.012)}
  if(n<2)continue
  for(let s=.3;s<L-.1;s+=.55){f.caja('solid',0x4b4640,s-.012,s+.012,h+.1,h+.55,-.09,-.066,{bajo:false,atras:true});for(const t of [-1,1])k.b.face('solid',[f.P(s-t*.13,h+.3,-.07),f.P(s-t*.13+.02,h+.28,-.07),f.P(s+t*.13+.02,h+.52,-.07),f.P(s+t*.13,h+.54,-.07)],0x4b4640)}
  if(i===1)murales.verde(k,f)
 }
}
// El andén de `via166.js` llega al borde catastral de cada lote: aquí sigue hasta la línea de rejas, y se embaldosa el patio abierto de s=39.
const LOSAS=[[13.45,27.7,4.08,CERCA,1],[27.7,35.6,4.03,CERCA,1],[43.5,58.9,4.22,CERCA],[67.4,83.2,4.38,CERCA],[107.1,114.8,4.7,CERCA],[131,138.9,4.52,CERCA],[138.9,146.6,5.14,CERCA],[35.7,43.4,6.36,15.2]]
function* suelo(k,id){
 for(const [s0,s1,o0,o1,rojo] of LOSAS){const m=max(1,round((s1-s0)/4));for(let i=0;i<m;i++){const a=s0+(s1-s0)*i/m,e=s0+(s1-s0)*(i+1)/m,q=[via166.F(a,o0),via166.F(e,o0),via166.F(e,o1),via166.F(a,o1)]
  if(celdaDe(mezcla(q[0],q[2],.5))===id)cara(k.b,rojo?'co_salmon':'losas',rojo?0xe6dcd8:0xe6e2da,q.map(([x,z])=>[x,.322,z]).reverse(),[...q].reverse().flat())}}
 yield
}
export function* dibujar(b,t,n,d,altura,T,mats){
 materiales166(T,mats)
 const k=piezas166(b,altura,T,n)
 // Piel con uv en metros sobre cualquier cara, y un lienzo paralelo metido `d` metros.
 k.piel=(m,c,p,uv)=>cara(b,m,c,p,uv)
 k.atras=(f,d)=>k.lienzo(f.punto(0,-d),f.punto(f.L,-d),{piso:f.piso})
 for(const p of d[1]){const c=mios.get(p[0]);if(!c)continue;yield* casa(k,c,p[3]);yield}
 if(n)yield* suelo(k,t.id)
 if(t.id===celdaDe(muroEsquina[1])){esquina(k);yield}
}
// Rejas de los antejardines que quedan fuera del lote, y el muro de la esquina.
const patios=[[[-3739.1,-6908.4],[-3731.6,-6911.5]],[[-3761.6,-6900.2],[-3754.1,-6903.1]],[[-3768.9,-6896.7],[-3761.4,-6899.6]],[[-3776.1,-6893.9],[-3768.9,-6896.7]],[[-3790.8,-6888.2],[-3783.4,-6891.2]],[[-3798.4,-6885.4],[-3790.8,-6888.2]]]
export function murosInstitucionales(id,rect){
 for(const [A,B] of patios){const m=mezcla(A,B,.5);if(celdaDe(m)!==id)continue
  const w=via166.de(...m).o-CERCA+.05,L=dist(A,B),x=(B[1]-A[1])/L,z=-(B[0]-A[0])/L;chocar(rect,[A[0]-x*w/2,A[1]-z*w/2],[B[0]-x*w/2,B[1]-z*w/2],w)}
 if(id===celdaDe(muroEsquina[1])){chocar(rect,muroEsquina[0],muroEsquina[1],.2);chocar(rect,muroEsquina[1],muroEsquina[2],.2)}
}
