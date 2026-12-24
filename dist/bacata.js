import {reflejar} from './metal.js'

// BD Bacatá, entre las calles 19 y 20. Ejes del edificio en metros del juego.
export const sustituye=(id,sector)=>sector==='7_32'&&id===2220615188
const ox=1884.45, oz=7949.1, giro=.068
const mundo=(u,v)=>[ox+u-giro*v,oz+v+giro*u]
const acero='#57646a', aluminio='#9eaaac', sombra='#2e383b', gris='#838687', cubierta='#555a5b'
const cristal=['#496777','#4c6a79','#496676','#4d6978','#526d7a','#4f6b7a']
const cristalContinuo='cristalBacata'
const cristalBase=['#425d6b','#4b6571','#506b75','#55717c']
const cristalSur=['#536f68','#5d7871','#69847b','#52716c']
const fritado=['#798586','#728183','#859092','#748182']
const dorado='#d6b365'
const piso=3.15
const sinReticula=[-1,0,-1,0,-1,0,-1,0]

function geometria(b,altura){
 const cota=altura(...mundo(54,41))
 function punto(u,y,v){
  const [x,z]=mundo(u,v)
  return [x,(typeof y==='function'?y(x,z):cota+y)-altura(x,z),z]
 }
 function paño(e,a,d,abajo,arriba,m,c,s=0,uv=null){
  const P=(u,y)=>punto(e[0]+u*e[2]+s*e[3],y,e[1]+u*e[3]-s*e[2])
  const base=typeof abajo==='number'?abajo:0
  b.face(m,[P(d,abajo),P(a,abajo),P(a,arriba),P(d,arriba)],c,uv??(m===cristalContinuo?sinReticula:[d/3,base/3,a/3,base/3,a/3,arriba/3,d/3,arriba/3]))
 }
 function losa(p,y,m,c){
  b.face(m,p.map(([u,v])=>punto(u,y,v)),c,p.flatMap(([u,v])=>[u/3,v/3]))
 }
 function techo(u0,v0,u1,v1,y,m,c){
  losa([[u0,v0],[u0,v1],[u1,v1],[u1,v0]],y,m,c)
 }
 function caja(u0,v0,u1,v1,y0,y1,m,c){
  for(const e of caras(u0,v0,u1,v1))paño(e,0,e[4],y0,y1,m,c)
  techo(u0,v0,u1,v1,y1,m,c)
 }
 function trazo(e,u,v,a,d,grosor,c){
  const P=(t,y)=>punto(e[0]+t*e[2]+.222*e[3],y,e[1]+t*e[3]-.222*e[2])
  b.face('solid',[P(v,d),P(u,a),P(u,a+grosor),P(v,d+grosor)],c,[0,0,1,0,1,1,0,1])
 }
 return {paño,techo,losa,caja,trazo}
}
function caras(u0,v0,u1,v1){
 return [[u0,v0,1,0,u1-u0],[u1,v0,0,1,v1-v0],[u1,v1,-1,0,u1-u0],[u0,v1,0,-1,v1-v0]]
}

// Una fachada de vidrio por tramo, con despiece por paños y bandas a distancia corta.
function* muro(k,e,y0,y1,n,paleta,semilla,obra=false){
 const ancho=e[4]
 const filas=Math.max(1,Math.round((y1-y0)/piso))
 const columnas=n===2?Math.max(1,Math.round(ancho/2.15)):n===1?Math.min(5,Math.ceil(ancho/4.4)):1
 const paso=ancho/columnas
 const y=(i)=>y0+(y1-y0)*i/filas
 for(let j=0;j<columnas;j++){
  const u=j*paso
  const color=paleta[(j*7+semilla*3)%paleta.length]
  if(obra){
   for(let i=0;i<filas;i++){
    k.paño(e,u,u+paso,y(i),y(i+1),'solid',sombra,-.62)
    k.paño(e,u,u+paso,y(i),y(i)+.42,'solid',gris,.04)
   }
   k.paño(e,u,u+Math.min(.53,paso*.38),y0,y1,'solid',gris,.072)
  }else{
   // Una celda UV por módulo y planta, con la misma retícula en los tres niveles.
   const modulos=Math.max(1,Math.round(ancho/2.15))
   const l=j*modulos/columnas,r=(j+1)*modulos/columnas
   k.paño(e,u,u+paso,y0,y1,cristalContinuo,color,0,[r,0,l,0,l,filas,r,filas])
  }
 }
 yield
}

// El límite oriental es continuo. Los retiros están hacia la carrera 5.
const sur={u1:60.48,v0:44.25,v1:57.73,escalones:[
 [13.6,54,9.48],[54,80.7,19.19],[80.7,108,29.65],[108,135,36.02],
 [135,162,42.31],[162,189,48.68],[189,216,54.76]
],hotel:true}
const norte={u1:48.76,v0:.52,v1:22.98,escalones:[
 [13.6,43,12.1],[43,69,18.3],[69,95,23.7],[95,120.5,28.2],
 [120.5,145.7,32.1],[145.7,166.5,34.4],[166.5,187,35.91]
]}

function* torre(k,t,n){
 const {u1,v0,v1,escalones,hotel}=t
 for(const [i,[abajo,arriba,u0]] of escalones.entries()){
  const obra=hotel&&abajo>=162
  const aristas=caras(u0,v0,u1,v1)
  for(const [j,e] of aristas.entries()){
   yield* muro(k,e,abajo,arriba-.42,n,cristal,i+j*3,obra)
   k.paño(e,0,e[4],arriba-.42,arriba,'solid',obra?gris:acero,.11)
  }
  // Dibujar sólo la huella descubierta del retiro, incluido el parapeto.
  const limite=escalones[i+1]?.[2]??u1
  k.techo(u0,v0,limite,v1,arriba,'solid',cubierta)
  if(i<escalones.length-1){
   k.caja(u0,v0,limite,v0+.15,arriba,arriba+.94,'solid',aluminio)
   k.caja(u0,v1-.15,limite,v1,arriba,arriba+.94,'solid',aluminio)
   k.caja(u0,v0+.15,u0+.15,v1-.15,arriba,arriba+.94,'solid',aluminio)
  }
 }
}

const tipografia={
 B:['1110','1001','1110','1001','1110'],A:['0110','1001','1111','1001','1001'],
 C:['0111','1000','1000','1000','0111'],T:['1111','0110','0110','0110','0110'],
 Á:['0110','1001','1111','1001','1001'],S:['0111','1000','0110','0001','1110'],
 M:['1001','1111','1111','1001','1001'],R:['1110','1001','1110','1010','1001'],
 F:['1111','1000','1110','1000','1000'],I:['1111','0110','0110','0110','1111'],
 Q:['0110','1001','1001','1011','0111'],U:['1001','1001','1001','1001','0110'],
 N:['1001','1101','1111','1011','1001'],D:['1110','1001','1001','1001','1110'],
 O:['0110','1001','1001','1001','0110'],É:['1111','1000','1110','1000','1111'],
 E:['1111','1000','1110','1000','1111'],L:['1000','1000','1000','1000','1111'],
 '1':['0110','0010','0010','0010','0111'],'9':['0110','1001','0111','0001','1110'],
 '2':['1110','0001','0110','1000','1111'],'0':['0110','1001','1001','1001','0110'],
 '5':['1111','1000','1110','0001','1110']
}
function letrero(k,e,n,centro,y,tamaño,texto,color){
 if(n<2)return
 const unidad=tamaño/5
 let cursor=centro+unidad*(texto.length*5-.8)/2
 // Los paños recorren el frente en sentido contrario al de lectura.
 for(const letra of texto){
  const filas=tipografia[letra==='Í'?'I':letra]??[]
  for(const [i,fila] of filas.entries())for(const [j,digito] of [...fila].entries()){
   if(digito==='0')continue
   const u=cursor-(j+1)*unidad,h=y+(4-i)*unidad
   k.paño(e,u,u+unidad*.92,h,h+unidad*.91,'solid',color,e===frentes[2].e&&y>=5.75?.206:.082)
  }
  if('ÁÉÍ'.includes(letra))k.paño(e,cursor-2.85*unidad,cursor-2.05*unidad,y+5.35*unidad,y+5.85*unidad,'solid',color,y>=5.75?.206:.082)
  cursor-=unidad*5
 }
}

const fondo=v=>57.4+7.6*v/68
const ladoEste=Math.hypot(7.6,68)
const frentes=[
 {e:[0,0,1,0,fondo(0)],puerta:[14,22],direccion:'CALLE 20'},
 {e:[fondo(0),0,7.6/ladoEste,68/ladoEste,ladoEste],puerta:[49,54],direccion:''},
 {e:[fondo(68),68,-1,0,68.5],puerta:[45.8,56.8],direccion:'CALLE 19'},
 {e:[-3.5,68,0,-1,22],puerta:[5,12],direccion:'CARRERA 5'},
 {e:[-3.5,46,1,0,38.5],puerta:[6.6,13.4],direccion:'CARRERA 5'},
 {e:[35,46,0,-1,21],puerta:[7.2,14.2],direccion:'CARRERA 5'},
 {e:[35,25,-1,0,35],puerta:[13,20],direccion:'CARRERA 5'},
 {e:[0,25,0,-1,25],puerta:[7,15],direccion:'CARRERA 5'}
]

function* podio(k,n,altura){
 const local=(x,z)=>altura(x,z)-.13
 // Galería central retirada hacia el interior. Las alas acristaladas enmarcan el frente occidental.
 for(const [indice,{e,puerta:[a,b],direccion}] of frentes.entries()){
  const largo=e[4], entrada=indice===0||indice===2||indice===7
  const base=entrada?5.75:4.85
  const fachadaSur=indice===2
  for(const [l,r] of [[0,a],[b,largo]]){
   k.paño(e,l,r,local,base,cristalContinuo,cristalBase[indice%4],fachadaSur?-.87:-.29)
   if(fachadaSur){
    const borde=(u,d)=>[e[0]+u*e[2]-d*e[3],e[1]+u*e[3]+d*e[2]]
    k.losa([borde(l,0),borde(r,0),borde(r,.89),borde(l,.89)],base-.016,'solid','#373c3c')
   }
   if(n>0){
    const modulos=Math.ceil((r-l)/2.28)
    for(let i=0;i<=modulos;i++){
     const u=Math.min(r-.10,l+(r-l)*i/modulos)
     k.paño(e,u,u+.10,local,base,'solid',acero,fachadaSur?-.66:0)
    }
   }
  }
  k.paño(e,a,b,local,base-.8,cristalContinuo,entrada?'#273b40':'#465457',entrada?-4.35:-.54)
  if(entrada){
   const frente=u=>[e[0]+u*e[2],e[1]+u*e[3]]
   const interior=([u,v])=>[u-e[3]*4.35,v+e[2]*4.35]
   const izquierda=frente(a),derecha=frente(b)
   k.paño([...izquierda,-e[3],e[2]],0,4.35,local,base-.8,'solid','#454949')
   k.paño([...interior(derecha),e[3],-e[2]],0,4.35,local,base-.8,'solid','#454949')
   k.losa([izquierda,derecha,interior(derecha),interior(izquierda)],base-.81,'solid','#514f48')
   k.losa([izquierda,interior(izquierda),interior(derecha),derecha],(x,z)=>altura(x,z)+.12,'paving','#aeaaa1')
   k.paño(e,a,a+.18,local,base,'solid',gris)
   k.paño(e,b-.18,b,local,base,'solid',gris)
   k.paño(e,a,b,base-.8,base,'solid','#292d2e',-.01)
   letrero(k,e,n,(a+b)/2,base-.62,.42,'BACATÁ',dorado)
   letrero(k,e,n,(a+b)/2,base-.78,.14,direccion,'#e3d9c2')
  }
  for(let i=0;i<3;i++){
   const y=base+i*2.66
   k.paño(e,0,largo,y,y+.35,'solid',i===2?gris:acero,.17)
   const paños=n===2?Math.ceil(largo/2.35):n===1?Math.ceil(largo/6):1
   for(let j=0;j<paños;j++){
    const l=largo*j/paños,r=largo*(j+1)/paños
    const vidrio=fachadaSur?(i===2?fritado:cristalSur):cristalBase
    const muro=fachadaSur&&l<largo*.09&&i>0
    k.paño(e,l,r,y+.35,y+2.66,muro?'solid':cristalContinuo,muro?'#9b9a96':vidrio[(indice+j)%4])
    if(n===2&&!muro){
     k.paño(e,l,l+.053,y+.35,y+2.66,'solid',aluminio,.032)
     if(fachadaSur&&i===2)for(let u=l+.32;u<r-.08;u+=.34)
      k.paño(e,u,u+.043,y+.35,y+2.66,'solid','#a4acad',.022)
    }
   }
  }
  const top=base+7.98
  k.paño(e,0,largo,top,14.2,'solid',acero,.16)
  if(fachadaSur){
   k.paño(e,0,45.15,5.93,7.08,'solid','#262a2b',.19)
   for(const u of [10.3,41.1]){
    letrero(k,e,n,u+1.38,6.22,.69,'SMART','#eae6db')
    letrero(k,e,n,u-2.07,6.22,.69,'FIT',dorado)
    if(n===2){
     const curva=t=>6.025+.18*t*t-.085*t
     for(let j=0;j<8;j++){
      const t=j/4-1,r=(j+1)/4-1
      k.trazo(e,u-2.07+1.11*t,u-2.07+1.11*r,curva(t),curva(r),.068,dorado)
     }
    }
   }
   k.paño(e,57.8,65.8,5.93,6.85,'solid','#444341',.19)
   letrero(k,e,n,61.8,6.23,.42,'CAFÉ QUINDÍO','#ddd0b1')
  }
  if(indice===0){
   k.paño(e,27,36,4.1,5.39,'solid','#2d3931',.058)
   letrero(k,e,n,31.5,4.44,.62,'CARULLA','#d2bc69')
  }
  yield
 }
 // Las tres losas visibles del basamento y el patio del frente sobre la carrera 5.
 for(const [u,v0,v1] of [[0,0,25],[35,25,46],[-3.5,46,68]]){
  k.losa([[u,v0],[u,v1],[fondo(v1),v1],[fondo(v0),v0]],14.2,'solid',cubierta)
 }
 const andén=(x,z)=>altura(x,z)+.115
 k.techo(-2.1,25,34.8,45.85,andén,'paving','#99968c')
 k.techo(-5.4,46,-3.46,67.9,andén,'paving','#aaa59c')
 k.techo(-3.4,68,55,69.65,andén,'paving','#aaa59c')
 k.techo(-1.3,.14,-.04,24.95,andén,'paving','#a4a099')
 // Frente norte del patio: bandas blancas y negras de la escalera acristalada.
 const lados=n===2?14:8,radio=2.35
 for(let i=0;i<lados;i++){
  const arco=j=>{
   const fase=Math.PI*2*j/lados
   return [28+radio*Math.cos(fase),27.4+radio*Math.sin(fase)]
  }
  const [u,v]=arco(i),[b,c]=arco(i+1),largo=Math.hypot(b-u,c-v)
  const e=[u,v,(b-u)/largo,(c-v)/largo,largo]
  k.paño(e,0,largo,local,9.9,cristalContinuo,'#485c61')
  for(const h of [2.15,4.52,6.9,9.27]){
   k.paño(e,0,largo,h,h+.3,'solid','#d3d4cd',.045)
   k.paño(e,0,largo,h+.3,h+.52,'solid','#242c2e',.041)
  }
 }
 if(n>0){
  const junta=(x,z)=>andén(x,z)+.013
  for(let u=.5;u<=33;u+=2.6)k.techo(u,25,u+.056,45.85,junta,'solid','#6e6b64')
  for(let v=26;v<=45;v+=2.5)k.techo(-2, v,34.7,v+.048,junta,'solid','#6e6b64')
 }
 yield
}

export function materiales(T,mats){
 if(mats&&!mats[cristalContinuo]){
  const cristal=new T.MeshPhongMaterial({
   vertexColors:true,envMap:mats.env,reflectivity:.36,shininess:88,specular:0x52616f
  })
  // Filtrar los perfiles en la superficie del vidrio. Las tiras de geometría
  // más estrechas que un píxel producían puntos al desplazarse la cámara.
  cristal.customProgramCacheKey=()=> 'bacata-perfiles'
  cristal.onBeforeCompile=s=>{
   const paso='varying vec2 panoBD;\n'
   s.vertexShader=paso+s.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\npanoBD=uv;')
   s.fragmentShader=paso+s.fragmentShader.replace('#include <opaque_fragment>',`
    if(panoBD.x>=0.){
     vec2 pixel=max(fwidth(panoBD),vec2(.0001));
     vec2 perfil=vec2(.034,.084);
     vec2 distancia=abs(fract(panoBD+.5)-.5);
     vec2 fraccion=clamp(((pixel+perfil)*.5-distancia)/pixel,vec2(0.),min(vec2(1.),perfil/pixel));
     fraccion=mix(fraccion,perfil,smoothstep(vec2(.45),vec2(1.),pixel));
     outgoingLight=mix(outgoingLight,vec3(.043,.068,.082),max(fraccion.x,fraccion.y)*.78);
    }
    #include <opaque_fragment>
   `)
  }
  mats[cristalContinuo]=reflejar(cristal,mats.sonda)
 }
}

export function* dibujar(b,{id},n,_datos,altura,T,mats){
 if(id!=='7_32')return
 materiales(T,mats)
 const k=geometria(b,altura)
 yield* podio(k,n,altura)
 for(const t of [norte,sur])yield* torre(k,t,n)
 // Pasarelas elevadas entre las torres, sobre la cubierta del basamento.
 for(const y of [47.1,81.7]){
  yield* muro(k,[40,22.98,0,1,21.27],y,y+2.55,n,cristalBase,1)
  yield* muro(k,[44.6,44.25,0,-1,21.27],y,y+2.55,n,cristalBase,2)
  k.caja(40,22.97,44.6,44.26,y-.37,y,'solid','#858b8b')
  k.caja(40,22.97,44.6,44.26,y+2.55,y+2.87,'solid','#858b8b')
 }
}
