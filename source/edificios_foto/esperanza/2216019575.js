// Edificio de vidrio junto al Hotel Risot, Calle 24 con Carrera 40. Fotos de calle de mar-2025: muro cortina sobre banda gris con cuatro arcos.
export const medidas={ancho:10.1,fondo:15.7,alto:20.6}
export default function edificio({caja,pano,ventana}){
 const gris=0x5b5d63,vidrio=0x7f97ad
 caja(0,10.1,3.2,20.2,1,15.7,'concreto',0xa9a59c)
 caja(0,10.1,0,3.2,1.6,15.7,'liso',0x24252a)
 caja(0,10.1,5.9,8.6,.2,1,'concreto',gris);caja(9.55,10.1,2.9,20.4,.3,1.6,'liso',0x4a4c52)
 for(let k=0;k<4;k++)ventana('frente',.6+k*2.3,2.1+k*2.3,6.6,8,.2,{vidrio:0x6c7e8c,marco:0xc7c7c2,grosor:.07,saliente:.04,nx:2})
 for(let p=0;p<3;p++){
  const y=8.7+p*3.8
  ventana('frente',.1,9.45,y,y+3.8,.9,{vidrio,marco:0x596470,grosor:.04,saliente:.02,nx:5,ny:2})
  // Hojas abatibles abiertas.
  for(const x of [1.2,4,7])caja(x,x+1.3,y+2.2,y+2.28,.35,.9,'metal',0x3a3f45)
 }
 pano('frente',.1,5.4,3.2,5.7,.97,'vidrio',0x3e4a56)
 pano('frente',5.4,9.5,3.2,5.7,.96,'liso',0x9d4a72)
 ventana('frente',.2,9.4,.3,2.8,1.6,{vidrio:0x57454e,marco:0x1b1b1d,grosor:.06,saliente:.03,nx:6})
 pano('frente',3,9.4,2.3,2.8,1.5,'liso',0x7d2f57)
 for(let p=0;p<5;p++)for(const x of [2,6.5])ventana('fondo',x,x+1.8,4+p*3.2,5.6+p*3.2,15.7,{vidrio:0x6c7e8c,marco:0xc7c7c2,grosor:.06,saliente:.03})
 caja(0,10.1,20.2,20.6,.4,15.7,'concreto',gris)
}
