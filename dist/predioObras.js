// Antigua fábrica de Bavaria en Techo: lo que se ve desde la calle y ni Catastro ni las zonas traen.
// Marquesina de concreto sobre la portería de la Boyacá (fotos de calle, mar-2026) y los dos silos
// blancos sueltos del patio (imagen aérea; la altura es a ojo).
// El suelo, los árboles y los volúmenes están en las celdas (source/predios/obras.mjs) y la reja en
// source/predios/cerramientos/bavaria.json.
const concreto=0xc6d0dc,oscuro=0x9aa5b2
const pilares=[7942,7945.2,7958.8,7965].flatMap(z=>[[-6238.6,z],[-6233.4,z]])
const silos=[['-23_31',-5850,7932],['-23_32',-5968,8197]]
export function* dibujar(b,t,n){
 if(t.id==='-24_31'||t.id==='-24_32')marquesina(b,n,t.id==='-24_31'?[7938.4,7949]:[7949,7966.4],t.id)
 for(const [id,x,z] of silos)if(id===t.id){
  b.rod('solid',0xd9d6cc,[x,-.4,z],[x,22,z],2.5,2.5,n===2?18:n?10:6)
  b.rod('cement',oscuro,[x,22,z],[x,22.5,z],2.62,2.62,n===2?18:n?10:6)
  b.rod('solid',0xcfccc2,[x,22.5,z],[x,23.6,z],2.5,.5,n===2?18:n?10:6)
  if(n===2)for(const d of [-.24,.24])b.rod('steel',0x77736a,[x+2.62,.2,z+d],[x+2.62,23,z+d],.025,.025,5)
  if(n===2)for(let y=.6;y<22.8;y+=.6)b.rod('steel',0x77736a,[x+2.62,y,z-.24],[x+2.62,y,z+.24],.018,.018,4)
 }
 yield
}
function marquesina(b,n,[z0,z1],id){
 const z=(z0+z1)/2,l=z1-z0,x=-6236
 b.box('cement',concreto,x,4.25,z,7.4,.34,l,0)
 b.box('cement',oscuro,x,4.6,z,6.6,.36,l-.3,0)
 for(const [X,Z] of pilares)if(Z>=z0&&Z<z1)b.box('cement',concreto,X,1.9,Z,.42,4.4,.42,0)
 // Mesas de ventilación sobre la cubierta.
 const m=id==='-24_31'?7944:7960
 b.box('cement',oscuro,x,5.2,m,1.3,.9,1.3,0);b.box('cement',concreto,x,5.75,m,3.4,.24,3.4,0)
}
export function murosInstitucionales(id,rect){
 for(const [x,z] of pilares)if(id===(z<7949?'-24_31':'-24_32'))rect(x,z,.42,.42,0)
 for(const [c,x,z] of silos)if(id===c)for(const a of [0,Math.PI/4])rect(x,z,3.6,3.6,a)
}
