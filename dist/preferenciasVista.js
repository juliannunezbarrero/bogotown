export const efectosVista={niebla:{value:1},ao:{value:1},reflejos:{value:1},suave:{value:1},perfil:{value:1},causticas:{value:1},resplandor:{value:1},cine:{value:1}}
export function configurarVista(hud,invalidar){
 const clave='bogotown.interfaz'
 let datos={}
 try{datos=JSON.parse(localStorage.getItem(clave))||{}}catch{}
 function guardar(){try{localStorage.setItem(clave,JSON.stringify(datos))}catch{}}
 for(const control of document.querySelectorAll('[data-ajuste]')){
  const k=control.dataset.ajuste
  if(typeof datos[k]==='boolean')control.checked=datos[k]
  function aplicar(){
   if(efectosVista[k])efectosVista[k].value=Number(control.checked)
   else hud.classList.toggle('sin-'+k,!control.checked)
  }
  aplicar()
  control.onchange=()=>{datos[k]=control.checked;aplicar();guardar();invalidar()}
 }
 const escala=document.querySelector('#tamanoRadar')
 escala.value=datos.tamano??100
 function ajustar(){
  hud.style.setProperty('--escalaRadar',escala.value/100)
  escala.nextElementSibling.textContent=escala.value+'%'
 }
 ajustar()
 escala.oninput=ajustar
 escala.onchange=()=>{datos.tamano=escala.value;guardar()}
}
