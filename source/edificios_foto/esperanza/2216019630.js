// Edificio de la esquina de la Carrera 43A (gimnasio arriba, panadería abajo). Fotos de calle de mar-2025: cuatro pisos blancos sobre local café.
export const medidas={ancho:22.3,fondo:12.3,alto:22.6}
export default function edificio({caja,pano,ventana,inclinado}){
 const blanco=0xd4d1c8,cafe=0x4b302c,vidrio=0x5a6a72
 caja(0,18.3,3.9,18.7,0,9.3,'liso',blanco)
 caja(1,18.3,0,18,9.3,11.9,'liso',0xb9b6ae)
 caja(18.3,22.2,0,19,.5,9.4,'liso',cafe)
 caja(0,18.3,0,3.9,.9,9.3,'liso',0x3a2a27)
 caja(0,18.4,3,4.1,-.25,.9,'liso',cafe)
 // Franja del letrero: el nombre no se dibujó.
 caja(4.4,18.2,17.9,19.3,-.2,0,'liso',0x24405e)
 for(let p=0;p<4;p++){
  const y=4.5+p*3.4
  for(const [a,b,n] of [[.15,3.7,2],[5.1,9.2,2],[11,13.7,2],[14.7,17.4,2]])ventana('frente',a,b,y,y+2.15,0,{vidrio,marco:0x4c4340,grosor:.08,saliente:.04,nx:n})
  for(const a of [.3,4])ventana('izq',a,a+3,y,y+2.15,0,{vidrio,marco:0x4c4340,grosor:.08,saliente:.04,nx:2})
  for(const a of [3,8,13])ventana('fondo',a,a+2.6,y,y+1.6,11.9,{vidrio,marco:0x4c4340,grosor:.08,saliente:.04})
  ventana('frente',18.6,21.6,y+1.2,y+1.8,.5,{vidrio:0x6b6a55,marco:0x8b8460,grosor:.06,saliente:.04,nx:2})
  for(let k=1;k<3;k++)pano('frente',18.3,22.2,y+k*1.13-1,y+k*1.13-.95,.48,'liso',0x34201d)
 }
 ventana('frente',2,8.4,.5,2.9,.9,{vidrio:0x6d5a45,marco:0x2b1d1a,grosor:.07,saliente:.04,nx:4})
 ventana('frente',9.3,12,.5,2.9,.9,{vidrio:0x6d5a45,marco:0x2b1d1a,grosor:.07,saliente:.04,nx:2})
 pano('frente',12.8,18.1,0,2.9,.88,'liso',0x1c1817)
 pano('frente',18.8,21.8,0,2.9,.48,'liso',0x1c1817)
 // Cubierta metálica inclinada sobre la escalera.
 inclinado(9,22.3,19.6,0,22.4,11,'metal',0x6f7376)
 for(const [x,z] of [[9.2,.3],[21.9,.6],[9.2,9],[21.9,9]])caja(x,x+.2,18.6,19.8+z*.24,z,z+.2,'metal',0x55595c)
}
