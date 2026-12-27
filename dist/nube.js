// Partida en la nube. Con «Continuar con Google» la partida se copia a la carpeta privada de
// la aplicación en el Drive del jugador (sólo este juego la ve), sin servidor propio.
// El juego sigue guardando en localStorage; esto trae la copia antes de empezar y la sube después.

// El identificador de cliente OAuth es público. Vacío: el botón no aparece.
export const CLIENTE=''
const PERMISO='https://www.googleapis.com/auth/drive.appdata',ARCHIVO='partida.json'
const MARCA='bogotown.nube'
// Nombre y foto para saludar al jugador; se quedan en este equipo.
export const PERFIL='bogotown.perfil'
const CUENTA=PERMISO+' openid profile'
export const CLAVES=['arsenal','misiones','casas','garaje','ropero','trabajos','nombre','musica','genero'].map(c=>'bogotown.'+c)

export function partida(almacen){
 const datos={}
 for(const c of CLAVES){const v=almacen.getItem(c);if(v!=null)datos[c]=v}
 return datos
}
export function restaurar(almacen,datos){
 for(const c of CLAVES){
  if(typeof datos?.[c]==='string')almacen.setItem(c,datos[c])
  else almacen.removeItem(c)
 }
}
const hayAvance=datos=>['arsenal','misiones','casas','garaje'].some(c=>datos['bogotown.'+c])

// Deja iguales este equipo y la nube. drive: {leer(), escribir(copia)}.
// elegirNube() se pregunta sólo cuando los dos tienen avances que nunca se han juntado.
export async function sincronizar(drive,almacen,elegirNube,ahora=Date.now()){
 const nube=await drive.leer(),local=partida(almacen),vista=+almacen.getItem(MARCA)||0
 if(nube?.datos&&nube.fecha>vista&&(vista||!hayAvance(local)||await elegirNube())){
  restaurar(almacen,nube.datos);almacen.setItem(MARCA,nube.fecha)
  return 'traida'
 }
 await drive.escribir({fecha:ahora,datos:local});almacen.setItem(MARCA,ahora)
 return 'subida'
}

function drive(token){
 let id=null
 const pedir=async(url,opciones={})=>{
  const r=await fetch('https://www.googleapis.com/'+url,{...opciones,headers:{Authorization:'Bearer '+token,...opciones.headers}})
  if(!r.ok)throw Error('Drive '+r.status)
  return r
 }
 async function buscar(){
  if(id)return id
  const q=encodeURIComponent(`name='${ARCHIVO}'`)
  id=(await(await pedir(`drive/v3/files?spaces=appDataFolder&q=${q}&fields=files(id)&orderBy=modifiedTime desc`)).json()).files[0]?.id||null
  return id
 }
 return {
  async leer(){
   if(!await buscar())return null
   return (await pedir(`drive/v3/files/${id}?alt=media`)).json()
  },
  async escribir(copia){
   if(!await buscar()){
    id=(await(await pedir('drive/v3/files',{method:'POST',headers:{'Content-Type':'application/json'},
     body:JSON.stringify({name:ARCHIVO,parents:['appDataFolder']})})).json()).id
   }
   await pedir(`upload/drive/v3/files/${id}?uploadType=media`,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify(copia)})
  }
 }
}

let libreria=null
export function cargarGoogle(doc=document){
 return libreria??=new Promise((listo,fallo)=>{
  const s=doc.createElement('script')
  s.src='https://accounts.google.com/gsi/client';s.onload=listo
  s.onerror=()=>{libreria=null;fallo(Error('No cargó el inicio de Google'))}
  doc.head.appendChild(s)
 })
}
// Debe llamarse desde un clic y con la librería ya cargada: abre la ventana de Google.
const pedirToken=()=>new Promise((listo,fallo)=>{
 google.accounts.oauth2.initTokenClient({client_id:CLIENTE,scope:CUENTA,
  callback:r=>r.access_token&&google.accounts.oauth2.hasGrantedAllScopes(r,PERMISO)?listo(r.access_token):fallo(Error(r.error||'Sin permiso')),
  error_callback:e=>fallo(Error(e.type))}).requestAccessToken()
})

async function guardarPerfil(token,almacen){
 try{
  const r=await fetch('https://www.googleapis.com/oauth2/v3/userinfo',{headers:{Authorization:'Bearer '+token}})
  if(!r.ok)return
  const {name,given_name,picture}=await r.json()
  almacen.setItem(PERFIL,JSON.stringify({nombre:given_name||name||'',foto:/^https:\/\/[\w.-]+\.googleusercontent\.com\//.test(picture)?picture:''}))
 }catch(e){console.warn('Perfil',e)}
}
export function perfil(almacen=localStorage){
 try{return JSON.parse(almacen.getItem(PERFIL))}catch{return null}
}

// Entra, junta las dos partidas y sigue subiendo los cambios mientras se juega.
export async function conectar(elegirNube,almacen=localStorage){
 const token=await pedirToken(),d=drive(token)
 await guardarPerfil(token,almacen)
 const resultado=await sincronizar(d,almacen,elegirNube)
 let ultima=JSON.stringify(partida(almacen)),ocupada=false
 const subir=async()=>{
  const datos=partida(almacen),texto=JSON.stringify(datos)
  if(ocupada||texto===ultima)return
  ocupada=true
  try{
   const fecha=Date.now()
   await d.escribir({fecha,datos});almacen.setItem(MARCA,fecha);ultima=texto
  }catch(e){console.warn('No se pudo guardar en Google',e)}
  finally{ocupada=false}
 }
 setInterval(subir,30000)
 addEventListener('visibilitychange',()=>{if(document.hidden)subir()})
 return resultado
}
