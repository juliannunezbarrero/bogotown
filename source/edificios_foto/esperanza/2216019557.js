// Hotel de ladrillo de la Calle 24 con Carrera 43A. Fotos de calle de mar-2025: siete pisos de cuartos, escalera de vidrio al centro.
export const medidas={ancho:37.9,fondo:25.8,alto:24.2}
export default function edificio({caja,pano,ventana,baranda}){
 const ladrillo=0xb5603f,marco=0x5d3426,vidrio=0x8b989c
 caja(.4,37.9,3.6,23.4,0,21,'ladrillo',ladrillo)
 caja(.9,37.4,0,3.6,1.1,20.8,'ladrillo',0xa85a3c)
 caja(21.4,34,0,20,20.8,25.4,'ladrillo',0x9f5538)
 pano('frente',.4,37.9,3.45,3.62,-.02,'liso',0x4a3b33)
 caja(0,37.9,23.4,24.2,-.25,.5,'ladrillo',0x9f5538)
 // Escalera de vidrio en la mitad, con vigas de tablón en cada piso.
 for(let p=0;p<7;p++){
  const y=4.05+p*2.75
  ventana('frente',20.7,24.3,y,y+2.25,0,{vidrio:0x70828a,marco:0x4d3a31,grosor:.09,saliente:.05,nx:3})
  for(const x of [2,6.1,10.2,14.3,18.1,26.4,30.6,34.8])ventana('frente',x-.05,x+2.15,y+.35,y+1.75,0,{vidrio,marco,grosor:.17,saliente:.1,nx:2})
  for(let k=0;k<4;k++){ventana('izq',2.5+k*4.6,4.5+k*4.6,y+.35,y+1.75,.4,{vidrio,marco,grosor:.15,saliente:.08});ventana('der',2.5+k*4.6,4.5+k*4.6,y+.35,y+1.75,37.9,{vidrio,marco,grosor:.15,saliente:.08})}
  for(const x of [3,8,13,17])ventana('fondo',x,x+2,y+.35,y+1.75,21,{vidrio,marco,grosor:.15,saliente:.08})
 }
 // Primer piso retirado: ventanales, marquesina y garaje.
 ventana('frente',17.2,24.2,1.1,3.3,1.1,{vidrio:0x3d474b,marco:0xb9b9b2,grosor:.06,saliente:.04,nx:6})
 ventana('frente',25.6,32.4,1.1,3.3,1.1,{vidrio:0x3d474b,marco:0xb9b9b2,grosor:.06,saliente:.04,nx:6})
 ventana('frente',33.6,36.6,1.1,3.3,1.1,{vidrio:0x3d474b,marco:0xb9b9b2,grosor:.06,saliente:.04,nx:3})
 ventana('frente',3,5,.9,3.3,1.1,{vidrio:0x3d474b,marco:0xb9b9b2,grosor:.06,saliente:.04,nx:3})
 pano('frente',5.6,9,0,3.2,1.08,'metal',0x4a3328)
 pano('frente',11.5,16.2,0,3.2,1.08,'liso',0x2a2523)
 caja(9.4,16.6,3.15,3.42,-1.4,1.2,'metal',0x4b2f2a)
 caja(34.4,37.4,0,1.2,-.6,1.1,'ladrillo',ladrillo)
}
