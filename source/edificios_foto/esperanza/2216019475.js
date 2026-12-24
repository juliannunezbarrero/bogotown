// Hyatt Place, Calle 24A con Carrera 40. Fotos de calle de mar-2025: pórtico negro de dos pisos y torre de ladrillo claro que vuela encima.
export const medidas={ancho:50.6,fondo:38.7,alto:38.5}
export default function edificio({caja,pano,ventana,baranda}){
 const negro=0x35363a,claro=0xb08b66,azul=0x566170,franja=0xc9d3d3
 // Plataforma: marco negro y vidrio retirado.
 caja(0,50.2,0,9.4,3.2,17.6,'liso',0x2b2c30)
 caja(0,50.2,8.1,9.4,0,3.2,'liso',negro);caja(0,1.6,0,8.1,0,3.2,'liso',negro);caja(48.4,50.2,0,8.1,0,3.2,'liso',negro)
 caja(5.3,38.5,0,9.4,17.6,36.8,'liso',0x55565a)
 for(let k=0;k<12;k++){
  const a=1.8+k*3.87,b=a+3.7
  ventana('frente',a,b,4.9,8,3.2,{vidrio:0x4a5862,marco:0x1f2023,grosor:.05,saliente:.03,nx:2})
  if(k<3||k>7)ventana('frente',a,b,.3,3.4,3.2,{vidrio:0x3f4c56,marco:0x1f2023,grosor:.05,saliente:.03,nx:2})
 }
 caja(16.6,31.2,0,3.3,3.1,3.2,'liso',0x141518)
 for(const x of [18,23.4,29.2])caja(x,x+.6,0,3.5,1.6,2.2,'concreto',0x9a8f7c)
 for(const y of [3.5,4.35])pano('frente',1.7,48.3,y,y+.38,3.1,'liso',franja)
 pano('frente',1.7,48.3,3.88,4.35,3.12,'liso',0x1d2c3c)
 // Marquesina de la entrada con luces redondas.
 caja(15.6,32,3.4,3.6,.5,3.2,'metal',0x55585c)
 for(let k=0;k<9;k++)caja(10+k*3.6,11.6+k*3.6,8,8.1,.0,2.2,'liso',0xe8e4d6)
 // Cuerpo azul gris atrás y torre clara adelante.
 caja(10.5,17.2,9.4,36.5,6.4,24,'liso',azul)
 caja(16,39.4,10.2,38.5,1.6,20.5,'ladrillo',claro)
 caja(17,38.6,9.4,10.2,3,19.5,'liso',0x2b2c30)
 for(let p=0;p<9;p++){
  const y=11.2+p*3.05
  // Parejas de ventanas corridas de un piso al otro.
  for(let k=0;k<4;k++){const x=17.1+k*5.55+(p%2?.75:0);for(const d of [0,2.35])ventana('frente',x+d,x+d+.95,y,y+1.95,1.6,{vidrio:0x6f8391,marco:0x3b3a3a,grosor:.05,saliente:.03})}
  for(const x of [11.4,13.7])ventana('frente',x,x+.95,y,y+1.95,6.4,{vidrio:0x6f8391,marco:0x2f343b,grosor:.05,saliente:.03})
  for(let k=0;k<4;k++){ventana('izq',8+k*4,9+k*4,y,y+1.95,10.5,{vidrio:0x6f8391,marco:0x2f343b,grosor:.05,saliente:.03});ventana('der',4+k*4,5+k*4,y,y+1.95,39.4,{vidrio:0x6f8391,marco:0x3b3a3a,grosor:.05,saliente:.03})}
  for(let k=0;k<5;k++)ventana('fondo',18+k*4.3,19+k*4.3,y,y+1.95,20.5,{vidrio:0x6f8391,marco:0x3b3a3a,grosor:.05,saliente:.03})
 }
}
