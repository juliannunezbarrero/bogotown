// Dónde queda cada discoteca. x,z: el pie de la fachada, en el centro de la portada; normal: hacia la calle.
// ancho, alto y fondo: la portada, que cubre el primer piso del local. salida: metros de la portada a donde se sale.
// Medidos con rayos sobre las fachadas del juego. Lo usan discotecas.js (la calle) y casaInterior.js (el salón).
export const SITIOS=[
 {id:'neblina',nombre:'Neblina',genero:'electronica',lugar:'Zona T · Calle 84A',portero:'Don Wálter',lema:'ELECTRÓNICA HASTA QUE AMANEZCA',
  x:279.2,z:914.03,normal:[0,-1],ancho:5.2,alto:3.3,fondo:.35,salida:1.5,luces:['#8a2be2','#16d3ff','#ff2fa8']},
 {id:'ladrillo',nombre:'Clave y Ladrillo',genero:'salsa',lugar:'Chapinero · Calle 64',portero:'Don Abelardo',lema:'SALSA BRAVA · PISTA DE MADERA',
  x:466.2,z:3134.85,normal:[-.03,.9995],ancho:5,alto:3,fondo:.3,salida:1.5,luces:['#ff8a1f','#ff3b2f','#ffd15c']},
 {id:'paramo',nombre:'Perreo Páramo',genero:'regueton',lugar:'Avenida Primera de Mayo',portero:'El Mono Sáenz',lema:'FRÍO AFUERA · PERREO ADENTRO',
  x:-4628.91,z:10494.23,normal:[-.061,.998],ancho:5.4,alto:3.5,fondo:1.5,salida:1.5,luces:['#2dff7a','#ffe12f','#ff3fd0']}
]
// Esquina del salón en el mundo: centrado detrás de la puerta y muy por encima de las torres de la cuadra.
export const salon=s=>({x:s.x-6.5,z:s.z-8.5,sobre:90})
