// Lo que se siente al pisar un hueco. Los huecos de calleViva.js son calcomanías sobre el asfalto: el MDT no los
// conoce y ubicarAuto apoya el carro en un terreno liso, así que el golpe se calcula aparte. Se suma a la suspensión
// visual —carrocería y cámara— y le quita algo de velocidad. Nunca entra en la rasante, en la gravedad ni en las
// colisiones: control.js rehace la rasante en cada paso y realimentarla pondría el carro a rebotar solo.
// Quién dice dónde hay un hueco lo enlaza el juego (enlazarHuecos). Sin pantalla nadie lo enlaza y la calle es lisa,
// así que las pruebas de ladera y de gradas miden lo mismo de antes.
const {abs,sign,sin,cos,exp,sqrt,min,max}=Math,limitar=(x,a,b)=>min(b,max(a,x))
// Resorte de la carrocería: 2,2 rebotes por segundo y algo más de la mitad del amortiguamiento crítico. Es lo que
// deja ver un rebote y lo deja quieto en medio segundo, como una suspensión gastada de carro de ciudad.
const RIGIDEZ=190,AMORTIGUA=17
// Se integra con la solución exacta del oscilador, no paso a paso: a 20 Hz la amortiguación explícita se comía el
// 85 % del impulso en un solo paso y el mismo hueco se sentía distinto según el refresco. SIGMA es la caída y
// OMEGAD la frecuencia con que rebota.
const SIGMA=AMORTIGUA/2,OMEGAD=sqrt(RIGIDEZ-AMORTIGUA*AMORTIGUA/4)
// Cuánto mete cada golpe, en velocidad. Medido: el hueco de un metro a 8 m/s hunde 5,3 cm y baja la nariz 1,4°;
// el de plato a 5 m/s, 1,6 cm y 0,43°, que apenas se nota, como debe ser.
const SALTO=19,CABECEO=8.8,ALABEO=6.6
// Lo que cuesta el golpe, por rueda. Lo cobran el eje de adelante y el de atrás, así que un hueco malo a fondo
// quita cosa de 1 m/s entre los dos; uno de plato, menos de 30 cm/s.
const FRENO=2.6
// Topes, por si se encadenan varios. Un solo hueco, por malo que sea, se queda corto: son red de seguridad y no
// un recorte de todos los días, porque recortado el golpe se ve plano.
const TOPE=.135,TOPEGIRO=.058
// Profundidad en metros a partir del ancho que guarda calleViva.js: del plato de 45 cm, 3 cm hondo, a la llanta
// entera de 1,6 m, 11 cm. Sale del ancho y no del azar para que el mismo hueco golpee siempre igual.
export const hondoHueco=l=>.03+.08*limitar((l-.45)/1.15,0,1)
let huecoEn=null,resaltoEn=null
export function enlazarHuecos(fn){huecoEn=fn}
export function enlazarResaltos(fn){resaltoEn=fn}
// Los policías acostados, al revés que un hueco: el golpe va hacia arriba y la nariz sube con la rueda de adelante.
// [impulso, freno]. El impulso no es lo que mide el resalto sino lo brusco que es: lo que sacude no es cuánto
// levanta sino en cuántos metros lo hace. El pompeyano levanta 10 cm igual que el resalto corto, pero repartidos
// en 4,2 m, así que se cruza casi sin enterarse; el corto los levanta en 90 cm y por eso duele.
// Los dos ejes cobran por separado y el de atrás llega con la carrocería todavía arriba, así que el pico es casi
// el doble de un impulso suelto: por eso los números son la mitad de lo que uno pondría a ojo. Y son cortos porque
// el alto ya no se finge aquí: ubicarAuto() sube el carro encima del lomo, que es suelo de verdad. A la suspensión
// sólo le queda el rebote de la carrocería, que es lo secundario.
const RESALTOS=[[.009,1.3],[.007,1.1],[.011,1.8],[.02,3]]
// Sólo hay un jugador al volante: el golpe vive aquí y no en cada carro.
let hundido=0,vHundido=0,cabeceo=0,vCabeceo=0,alabeo=0,vAlabeo=0
// El hueco que ya le cobró a cada rueda, para no cobrarlo otra vez mientras sigue encima.
const ultimo=[null,null,null,null],ultimoR=[null,null,null,null]
export function soltarHuecos(c){
 hundido=vHundido=cabeceo=vCabeceo=alabeo=vAlabeo=0
 for(let i=0;i<4;i++)ultimo[i]=ultimoR[i]=null
 if(c)c.golpe=0
}
// Devuelve la fuerza del golpe de este paso, 0 si no hubo, para que el juego le ponga el ruido.
export function sentirHuecos(p,c,dt){
 // El paso se acota para que al volver de una pestaña dormida la rueda no recorra media cuadra de un golpe.
 const paso=min(dt,.05)
 let fuerza=0
 // El articulado y el intermunicipal pesan demasiado para que un hueco los mueva, y su cabina va sobre el eje.
 if((huecoEn||resaltoEn)&&paso>0&&!c.tm&&!c.bus){
  const a=c.a??p.a,u=sin(a),v=cos(a)
  // Vía y voladizos: los deja ubicarAuto en el carro. Una moto o una bicicleta van en fila por el eje.
  const via=c.ride?0:c.via??.78,f=c.ride?.62:c.ejeF??1.39,r=c.ride?.62:c.ejeR??1.42
  // Un cuadro largo salta por encima de un hueco chico: se mira el punto medio de lo que avanzó la rueda y se le
  // perdona medio paso de radio, que es justo lo que se habría recorrido por dentro.
  const avance=p.v*paso,margen=abs(avance)*.5
  const mx=p.x-u*avance*.5,mz=p.z+v*avance*.5
  for(let i=0;i<4;i++){
   const adelante=i<2,derecha=i%2===0,e=adelante?f:-r,l=derecha?via:-via
   // La moto y la bicicleta van en fila: sus dos lados son el mismo punto y el hueco cobraría dos veces por eje.
   if(!via&&!derecha)continue
   const rx=mx+e*u+l*v,rz=mz-e*v+l*u
   // El policía acostado va primero: si hay uno, la rueda está subida y un hueco ahí mismo no tiene sentido.
   if(resaltoEn){
    const rs=resaltoEn(rx,rz,margen)
    if(rs){
     if(ultimoR[i]!==rs){
      ultimoR[i]=rs
      const [alto,freno]=RESALTOS[rs.forma]
      // Cruzarlo despacio es montarse y bajar; rápido la rueda despega y cae del otro lado. Por eso crece con la
      // velocidad más que un hueco: pasar un resalto a fondo es justo lo que no hay que hacer.
      const golpe=alto*limitar(abs(p.v)/11,.15,1.45)
      fuerza=max(fuerza,golpe)
      p.resalto=1
      vHundido+=golpe*SALTO
      vCabeceo+=(adelante?1:-1)*golpe*CABECEO
      // A lo ancho el resalto es parejo: no ladea, salvo lo poco que una rueda llega antes que la otra.
      p.v-=sign(p.v)*min(abs(p.v),golpe*freno)
     }
     ultimo[i]=null
     continue
    }
    ultimoR[i]=null
   }
   const q=huecoEn?.(rx,rz,margen)
   if(!q){ultimo[i]=null;continue}
   if(ultimo[i]===q)continue
   ultimo[i]=q
   // Despacio la rueda baja y vuelve a subir; rápido se estrella contra el canto de salida. Por eso el golpe
   // crece con la velocidad y no sólo con lo hondo. La moto no lleva factor aparte: con 1,24 m entre ejes sus
   // dos ruedas caen casi a la vez y los dos impulsos se suman, así que ya sacude 1,4 veces lo de un carro.
   const golpe=hondoHueco(q.l)*limitar(abs(p.v)/7,.22,1.45)
   fuerza=max(fuerza,golpe)
   vHundido-=golpe*SALTO
   vCabeceo-=(adelante?1:-1)*golpe*CABECEO
   vAlabeo-=(derecha?1:-1)*golpe*ALABEO
   // Lo único del hueco que no es suspensión visual: el frenazo. Va acotado para que nunca devuelva el carro.
   p.v-=sign(p.v)*min(abs(p.v),golpe*FRENO)
  }
 }
 // Los tres ejes rebotan con el mismo resorte, así que la exponencial y el seno se calculan una sola vez. Sin
 // arreglos ni objetos: esto corre en cada cuadro.
 const caida=exp(-SIGMA*paso),co=caida*cos(OMEGAD*paso),se=caida*sin(OMEGAD*paso)/OMEGAD
 const y=hundido,cy=cabeceo,az=alabeo
 hundido=limitar(y*co+(vHundido+SIGMA*y)*se,-TOPE,TOPE);vHundido=vHundido*co-(SIGMA*vHundido+RIGIDEZ*y)*se
 cabeceo=limitar(cy*co+(vCabeceo+SIGMA*cy)*se,-TOPEGIRO,TOPEGIRO);vCabeceo=vCabeceo*co-(SIGMA*vCabeceo+RIGIDEZ*cy)*se
 alabeo=limitar(az*co+(vAlabeo+SIGMA*az)*se,-TOPEGIRO,TOPEGIRO);vAlabeo=vAlabeo*co-(SIGMA*vAlabeo+RIGIDEZ*az)*se
 c.obj.position.y+=hundido
 c.obj.rotation.x+=cabeceo
 c.obj.rotation.z+=alabeo
 // La cámara baja con la carrocería: pisos.js se lo suma a su apoyo y juego.js ya hereda el cabeceo en el capó.
 c.golpe=hundido
 return fuerza
}
