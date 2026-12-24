// Hotel Risot, Calle 24 con Carrera 40. Fotos de calle de mar-2025: vidrio con franjas negras entre bordes rojos, banda gris con arcos y marquesina dorada.
export const medidas={ancho:10.1,fondo:19.6,alto:22.5}
export default function edificio({caja,pano,ventana}){
 const gris=0x5b5d63,rojo=0xb23a41,vidrio=0x7c93a8
 caja(0,10.1,3.2,22,1,19.6,'concreto',0xa9a59c)
 caja(0,10.1,0,3.2,2,19.6,'liso',0x24252a)
 caja(0,10.1,5.9,8.6,.2,1,'concreto',gris)
 caja(8.9,10.1,5.7,22.4,.05,1,'liso',rojo);caja(0,1.2,8.6,22.4,.4,1,'liso',rojo)
 for(const a of [1.6,5.4])ventana('frente',a,a+2.5,6.6,8,.2,{vidrio:0x6c7e8c,marco:0xc7c7c2,grosor:.08,saliente:.04,nx:2})
 for(let p=0;p<4;p++){
  const y=8.75+p*3.4
  ventana('frente',1.3,8.8,y,y+2.75,.9,{vidrio,marco:0xd2d4d3,grosor:.05,saliente:.03,nx:2,ny:2})
  pano('frente',1.2,8.9,y+2.75,y+3.4,.86,'liso',0x2a2b30)
 }
 for(let p=0;p<5;p++)for(const x of [2,6.5])ventana('fondo',x,x+1.8,4+p*3.4,5.6+p*3.4,19.6,{vidrio:0x6c7e8c,marco:0xc7c7c2,grosor:.06,saliente:.03})
 caja(0,10.1,22,22.5,.4,19.6,'concreto',gris)
 pano('frente',1.4,8.8,3.5,5.8,.97,'vidrio',0x3e4a56);pano('frente',.2,1.3,3.5,5.8,.96,'liso',rojo)
 // Marquesina dorada; encima va el tablero del nombre.
 caja(0,9.6,2.85,3.3,-1.2,2,'metal',0xb99a4e)
 caja(4.3,7,3.3,4.45,-.98,-.8,'liso',0x151416)
 ventana('frente',3.6,8.6,.1,2.7,2,{vidrio:0x4c4a42,marco:0x1b1b1d,grosor:.06,saliente:.03,nx:4})
 pano('frente',.3,2.6,0,2.6,1.98,'liso',0x3a3b40)
}
