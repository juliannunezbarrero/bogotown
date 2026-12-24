import {lotesTM} from './loteTM.js'

// La plataforma sigue el eje local del bus. Los huecos se sitúan frente
// a las diez hojas correderas, sin añadir obstáculos al volumen de la isla.
const acero=0x49555e,aluminio=0x9da9ad,claro=0xc7cfd0,amarillo=0xf3b826
const rojo=0xb71e32,carbon=0x28343c,anden=1.07
function estructura(lote,puertas){
 const base=lote(),detalle=lote(),avisos=lote(true)
 const panel=(m,x,a,b,y,h,c,d=c)=>m.cara(
  [[x,y,a],[x,y,b],[x,h,b],[x,h,a]],[c,c,d,d],[Math.sign(x),0,0])
 base.caja(0x595e62,0,.315,0,3.44,1.23,27.98)
 base.caja(0xa1a2a0,0,anden-.072,0,3.5,.144,28)
 base.caja(acero,0,3.52,0,3.78,.12,25.5)
 base.caja(claro,0,3.69,0,1.14,.24,25.44)
 for(const s of [-1,1]){
  // Cubierta plegada y viga de borde con canal de sombra.
  base.cara([[s*.57,3.81,-12.72],[s*1.91,3.62,-12.72],
   [s*1.91,3.62,12.72],[s*.57,3.81,12.72]],[aluminio],[0,1,0])
  base.caja(aluminio,s*1.87,3.537,0,.11,.19,25.52)
  base.caja(acero,s*1.506,3.25,0,.135,.46,25.22)
  base.caja(amarillo,s*1.665,1.034,0,.175,.087,27.98)
  base.caja(rojo,s*1.584,3.264,0,.048,.401,25.2)
  avisos.cara([[s*1.613,3.065,s*2.36],[s*1.613,3.065,-s*2.36],
   [s*1.613,3.463,-s*2.36],[s*1.613,3.463,s*2.36]],[0xffffff],[s,0,0],[0,.51,1,1])
  // El esquema del recorrido ocupa la otra mitad de la misma textura.
  for(const z of [-10.16,10.16]){
   detalle.caja(carbon,s*1.59,2.443,z,.061,.513,3.452)
   avisos.cara([[s*1.624,2.228,z+s*1.694],[s*1.624,2.228,z-s*1.694],
    [s*1.624,2.658,z-s*1.694],[s*1.624,2.658,z+s*1.694]],[0xffffff],[s,0,0],[0,0,1,.486])
  }
  for(const y of [3.041,3.44])panel(detalle,s*1.611,-12.57,12.57,y,y+.024,claro)
  for(let i=-12;i<=12;i+=2){
   detalle.cara([[s*.57,3.817,i-.024],[s*1.9,3.633,i-.024],[s*1.9,3.633,i+.024],
    [s*.57,3.817,i+.024]],[acero],[0,1,0])
   panel(detalle,s*1.728,i-.016,i+.016,.09,.92,carbon)
  }
  for(const z of [-12.41,-8.11,0,8.11,12.41]){
   base.caja(acero,s*1.51,2.064,z,.11,2,.11)
   detalle.caja(aluminio,s*1.51,1.266,z,.147,.39,.16)
  }
  // Paños de vidrio fijo e intercalados de embarque. El reflejo opaco
  // evita ordenar capas de transparencia cuando se cruzan los dos buses.
  let a=-12.4
  for(const centro of [...puertas,13.08]){
   const b=centro-.68,n=Math.ceil((b-a)/1.38)
   for(let i=0;i<n;i++){
    const z=a+(b-a)*i/n,h=a+(b-a)*(i+1)/n,x=s*1.503
    panel(base,x,z,h,1.085,3.04,0x334953,0x93afb8)
    panel(detalle,x+s*.006,z,h,1.085,1.478,acero,aluminio)
    panel(detalle,x+s*.009,z,h,2.005,2.046,amarillo)
    panel(detalle,x+s*.009,z,h,1.476,1.518,carbon)
    panel(detalle,x+s*.012,z,z+.046,1.085,3.03,acero)
    panel(detalle,x+s*.014,z+.046,z+.064,1.085,3.03,claro)
    detalle.cara([[x+s*.004,2.23,z],[x+s*.004,2.13,h],
     [x+s*.004,2.42,h],[x+s*.004,2.56,z]],[0x617d89,0x5b7580,0x819ba6,0x849faa],[s,0,0])
   }
   if(b>=12.4)break
   for(const l of [-1,1]){
    detalle.caja(acero,s*1.519,2.042,centro+l*.684,.108,1.94,.091)
    panel(detalle,s*1.578,centro+l*.684-.032,centro+l*.684+.032,1.25,2.37,amarillo)
   }
   detalle.caja(0x232d35,s*1.55,3.018,centro,.17,.085,1.56)
   panel(detalle,s*1.645,centro-.11,centro+.11,2.991,3.036,0x9ec9a2)
   a=centro+.68
  }
  // Baranda de los extremos, travesaños y rótulo transversal.
  base.caja(acero,0,3.248,s*12.47,3.12,.436,.23)
  base.caja(rojo,0,3.245,s*12.595,3.06,.387,.049)
  avisos.cara([[-s*1.516,3.075,s*12.623],[s*1.516,3.075,s*12.623],
   [s*1.516,3.423,s*12.623],[-s*1.516,3.423,s*12.623]],[0xffffff],[0,0,s],[0,.51,1,1])
  for(const l of [-1,1]){
   base.cara([[l*.57,3.81,s*12.72],[l*1.9,3.62,s*12.72],
    [l*1.9,3.57,s*12.72],[l*.57,3.57,s*12.72]],[aluminio],[0,0,s])
   base.caja(amarillo,l*1.536,1.65,s*13.14,.057,1.16,.057)
   base.caja(amarillo,l*1.536,2.214,s*13.12,.064,.069,1.5)
   detalle.caja(amarillo,l*1.536,1.695,s*13.12,.056,.051,1.5)
   detalle.caja(amarillo,l*1.536,1.656,s*13.82,.058,1.17,.061)
  }
  for(const y of [1.695,2.214])detalle.caja(amarillo,0,y,s*13.823,3.03,.055,.057)
  for(const x of [-.524,.524])detalle.caja(acero,x,1.642,s*13.82,.055,1.16,.057)
  detalle.caja(acero,0,1.405,s*6.7,.58,.095,2.6)
  for(const l of [-1,1])detalle.caja(aluminio,0,1.228,s*6.7+l*1.08,.19,.32,.096)
 }
 for(const z of [-10,-5,0,5,10]){
  detalle.caja(acero,0,3.386,z,3.09,.154,.126)
  detalle.caja(0xfff9dd,0,3.408,z+1.25,.31,.085,1.84)
 }
 return {base:base.terminar(),detalle:detalle.terminar(),avisos:avisos.terminar()}
}

function rotulo(T,nombre,paradas){
 const lienzo=document.createElement('canvas')
 lienzo.width=512;lienzo.height=128
 const c=lienzo.getContext('2d')
 c.fillStyle='#b71e32';c.fillRect(0,0,512,64)
 c.fillStyle='#fffaf2';c.font='bold 42px Arial';c.textBaseline='middle';c.textAlign='center'
 c.fillText(nombre,256,34,414)
 for(const x of [9,474])for(let i=0;i<3;i++)c.fillRect(x+i*5,21+i*8,19,5)
 c.fillStyle='#f5f2e9';c.fillRect(0,64,512,64)
 c.fillStyle='#b71e32';c.fillRect(36,95,440,4)
 c.font='bold 14px Arial'
 paradas.forEach((p,i)=>{
  const x=Math.round(36+440*i/(paradas.length-1)),actual=p.nombre===nombre
  c.fillStyle=actual?'#b71e32':'#253747'
  c.fillRect(x-6,91,12,12)
  c.fillText(p.nombre,x,i%2?116:80,i===0||i===paradas.length-1?70:116)
  c.fillStyle=actual?'#ffc330':'#f5f2e9';c.fillRect(x-3,94,6,6)
 })
 const mapa=new T.CanvasTexture(lienzo)
 mapa.colorSpace=T.SRGBColorSpace
 return new T.MeshBasicMaterial({map:mapa,toneMapped:false})
}

export function fabricaEstacion(T,puertas,rutas){
 const lote=lotesTM(T)
 const geo=estructura(lote,puertas),metal=new T.MeshLambertMaterial({vertexColors:true})
 const letreros=new Map()
 return function crear(nombre){
  const grupo=new T.Group(),detalle=new T.Mesh(geo.detalle,metal)
  grupo.name='Estación '+nombre
  const base=new T.Mesh(geo.base,metal)
  base.receiveShadow=detalle.receiveShadow=true
  grupo.add(base,detalle)
  if(typeof document!=='undefined'){
   if(!letreros.has(nombre)){
    const recorrido=rutas.find(r=>r.paradas.some(p=>p.nombre===nombre))
    letreros.set(nombre,rotulo(T,nombre,recorrido.paradas))
   }
   detalle.add(new T.Mesh(geo.avisos,letreros.get(nombre)))
  }
  return {grupo,detalle}
 }
}
