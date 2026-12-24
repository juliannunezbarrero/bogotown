// Hotel Macao, Calle 24 con Carrera 44A. Fotos de calle de mar-2025: granito negro, celosías de madera y balcones a la derecha.
export const medidas={ancho:19.4,fondo:46.6,alto:29.5}
export default function edificio({caja,pano,ventana,baranda}){
 const negro=0x3b4047,madera=0x5a3d33,vidrio=0x6d7c88
 caja(0,18.2,3.6,28.4,.9,23.5,'liso',negro)
 caja(.6,17.6,0,3.6,2.2,23.5,'liso',0x24272b)
 caja(9.8,18.6,0,22,23.5,46,'concreto',0x6b6d70)
 // Dos celosías de madera que suben toda la fachada.
 for(const a of [4.2,11.3]){
  caja(a,a+2.5,3.4,27.6,.1,.9,'liso',madera)
  for(let y=3.9;y<27.4;y+=.62)pano('frente',a,a+2.5,y,y+.16,.07,'liso',0x33221d)
 }
 for(let p=0;p<8;p++){
  const y=4+p*3
  ventana('frente',.5,3.7,y+.2,y+2.4,.9,{vidrio,marco:0x202327,grosor:.06,saliente:.04,nx:2})
  baranda('frente',.4,3.8,y+.05,.95,.25,{color:0x6a4f43})
  caja(.4,3.8,y-.1,y+.05,.2,.9,'liso',0x2c3036)
  if(p<1||p>3)ventana('frente',7.4,10.4,y+.2,y+2.5,.9,{vidrio:0x8397a6,marco:0x202327,grosor:.05,saliente:.03,nx:2})
  ventana('frente',14.4,17.8,y+.2,y+2.4,.9,{vidrio,marco:0x202327,grosor:.06,saliente:.04,nx:2})
  baranda('frente',14.3,18,y+.05,.95,.25,{color:0x6a4f43})
  caja(14.3,18,y-.1,y+.05,.2,.9,'liso',0x2c3036)
  for(const z of [5,10,15,20])ventana('fondo',2+z*.35,3.4+z*.35,y+.4,y+1.9,23.5,{vidrio,marco:0x202327,grosor:.06,saliente:.03})
 }
 for(let p=0;p<9;p++)pano('der',.9,23.5,3.6+p*2.75,3.64+p*2.75,18.21,'liso',0x24282d)
 pano('der',8,9.4,9,17,18.22,'vidrio',vidrio)
 // Primer piso de vidrio con puertas y placa sobre la entrada.
 ventana('frente',1,5.6,.2,3.1,2.2,{vidrio:0x39434a,marco:0x9a9d9e,grosor:.06,saliente:.04,nx:4})
 ventana('frente',6.4,11.8,.2,3.1,2.2,{vidrio:0x4a5358,marco:0x9a9d9e,grosor:.06,saliente:.04,nx:4})
 ventana('frente',12.6,17.2,.2,3.1,2.2,{vidrio:0x39434a,marco:0x9a9d9e,grosor:.06,saliente:.04,nx:4})
 caja(0,18.4,28.4,29.5,.5,23.5,'liso',0x2c3036)
}
