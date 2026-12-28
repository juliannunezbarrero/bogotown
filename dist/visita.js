// Visita a pie a un local con interior (casaInterior.js): el fundido, la
// entrada, la salida al mismo andén y lo que pasa si un viaje la interrumpe.
// La usan los almacenes de ropa (ropa.js) y la salsoteca (salsoteca.js).
// mundo: lo mismo que reciben las casas para sus interiores (casas.js).
//  - alEntrar(quien,interior): ya se está adentro, con la pantalla aún en negro.
//  - alSalir(quien): se salió por la puerta o por un viaje, la muerte o la R.
//  - preparar(interior): lo que deba estar listo antes de aclarar la pantalla. Es
//    opcional y se espera a lo sumo ESPERA: con mala señal se entra sin eso.
//  - alFallar(quien): no se pudo entrar (policía o descarga).
const ESPERA=6000
export function visita({mundo,p,say,preparar,alEntrar,alSalir,alFallar}){
 // sistema: casaInterior.js, cargado con la primera entrada. dentro: con quién
 // se entró. regreso: de dónde se entró, y allá se sale.
 // turno: un viaje en pleno fundido deja sin efecto la entrada o la salida.
 let sistema=null,dentro=null,regreso=null,cambiando=false,turno=0
 function fundir(v){
  const f=document.getElementById('fundido')
  if(f){f.textContent='';f.style.opacity=v}
  return new Promise(r=>setTimeout(r,v?330:60))
 }
 async function terminar(t){
  if(t!==turno)return
  await fundir(0)
  if(t===turno)cambiando=false
 }
 function dejar(){const q=dentro;dentro=null;alSalir(q)}
 return {
  async entrar(q,clave){
   if(cambiando||dentro||p.seat)return
   // Con la policía detrás no se entra.
   if(mundo.puede?.()){alFallar(q);return}
   const t=++turno
   cambiando=true
   try{
    await fundir(1)
    if(t!==turno)return
    if(!sistema){
     const {interiorCasa}=await import('./casaInterior.js')
     if(t!==turno)return
     sistema=interiorCasa({...mundo,p})
    }
    const interior=await sistema.cargar(clave)
    if(preparar)await Promise.race([preparar(interior),new Promise(r=>setTimeout(r,ESPERA))])
    if(t!==turno||p.seat)return
    const impedimento=mundo.puede?.()
    if(impedimento){say(impedimento);return}
    regreso={x:p.x,z:p.z,a:p.a+Math.PI}
    sistema.entrar(interior);dentro=q;alEntrar(q,interior)
   }catch(e){
    if(t!==turno)return
    console.warn('Interior de un local',e);alFallar(q)
   }finally{await terminar(t)}
  },
  async salir(){
   if(cambiando||!dentro)return
   const t=++turno
   cambiando=true
   try{
    await fundir(1)
    if(t!==turno||!sistema.adentro)return
    sistema.salir(regreso.x,regreso.z,regreso.a);dejar()
   }finally{await terminar(t)}
  },
  cancelar(){
   if(!cambiando)return
   turno++;cambiando=false;fundir(0)
  },
  actualizar(dt){
   sistema?.actualizar(dt)
   if(dentro&&!sistema.adentro&&!cambiando)dejar()
  },
  cercano:()=>sistema?.adentro?sistema.cercano():null,
  retrato(si){sistema?.retrato(si)},
  get cambiando(){return cambiando},
  get dentro(){return dentro},
  get plano(){return sistema?.adentro??null}
 }
}
// Quien atiende pasa del andén al local (vendedor: {u,v,a} del plano) y vuelve.
export function atender(q,interior){
 const {x,y,z}=interior.g.position,{u,v,a}=interior.plano.vendedor
 q.cota=y;q.g.position.set(x+u,y,z+v);q.g.rotation.y=a;q.marca.visible=false
}
export function volverAlAnden(q){
 q.cota=null;q.espera=0;q.orientado=false;q.marca.visible=true
 q.g.position.x=q.x;q.g.position.z=q.z
}
