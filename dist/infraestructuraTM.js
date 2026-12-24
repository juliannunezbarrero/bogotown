import {lotesTM} from './loteTM.js'

const acero=0x525d65,carbon=0x323a40,rojo=0xb82036,concreto=0x9b9a92
const pavimento=0xa8a59a,amarillo=0xe1ad36,vidrio=0x728c95
const {cos,sin,hypot,ceil,max,min,PI}=Math
const familias={
 inicial:{alto:3.45,pendiente:.065,techo:0xb9bdc1,acceso:.96,vidrio:0x809ca6},
 extensa:{alto:3.8,pendiente:.115,techo:0xc0cbd4,acceso:1.03,vidrio:0x65868e},
 urbana:{alto:3.6,pendiente:.035,techo:0xa6b5bd,acceso:.99,vidrio:0x687d82},
 intercambio:{alto:4.1,pendiente:.12,techo:0xc0c8c8,acceso:.96,vidrio:0x7b9da9},
 centro:{alto:3.75,pendiente:.06,techo:0xbdbfc3,acceso:.87,vidrio:0x778f9c},
 terminal:{alto:4.7,pendiente:.09,techo:0xaac0cc,acceso:.25,vidrio:0x677f89},
}
function familia(tipo,corredor){
 if(tipo===1)return 'terminal'
 if(tipo===2)return 'intercambio'
 if(tipo===3)return 'centro'
 if(['TZ002','TZ003','TZ005','TZ008'].includes(corredor))return 'extensa'
 if(['TZ016','TZ018','TZ022'].includes(corredor))return 'urbana'
 return 'inicial'
}

function vagon(lote,estilo,ancho,largo){
 const base=lote(),detalle=lote()
 const {alto:h,pendiente,techo,acceso:y,vidrio:pano}=familias[estilo]
 const portal=estilo==='terminal',ancha=portal||estilo==='intercambio',W=ancho/2,L=largo/2
 // El zócalo entra en el terreno para absorber pequeñas irregularidades
 // entre los apoyos, sin elevar el andén de abordaje.
 base.caja(concreto,0,(y-.36)/2,0,ancho,y+.36,largo)
 base.caja(pavimento,0,y+.027,0,ancho,.054,largo)
 const salida=ancha?2.35:1.65
 const metros=min(largo,salida*2)
 for(const s of [-1,1]){
  // Cada faldón termina en un perfil continuo con la canal de desagüe.
  base.caja(techo,s*W*.51,h,0,W*1.09,.15,largo+.4,0,0,-s*pendiente)
  base.caja(carbon,s*W*1.08,h-.095,0,.115,.19,largo+.4)
  base.caja(rojo,s*(W-.12),h-.43,0,.105,.31,largo)
  detalle.caja(0xf2eee1,s*(W-.16),h-.61,0,.076,.046,largo-.16)
  base.caja(amarillo,s*(W-.10),y+.062,0,.175,.021,largo-.06)
  for(const z of [-L+.26,L-.26]){
   base.caja(acero,s*(W-.18),(h+y)/2,z,.15,h-y,.16)
  }
  const n=max(1,ceil(largo/(portal?8:4.6)))
  for(let i=0;i<n;i++){
   const paso=largo/n,z=-L+paso*(i+.5)
   if(i>0)base.caja(acero,s*(W-.18),(h+y)/2,z-paso/2,.115,h-y,.145)
   detalle.caja(acero,0,h-.20,z,ancho,.18,.12)
   detalle.caja(0xf0e8cd,s*W*.47,h-.32,z,.13,.075,min(1.7,paso*.58))
   if(!portal){
    const largoVidrio=max(.35,(paso-metros)*.5)
    for(const q of [-1,1]){
     const d=z+q*(paso-largoVidrio)*.5
     detalle.caja(pano,s*(W-.16),y+1.24,d,.069,1.83,largoVidrio)
     detalle.caja(carbon,s*(W-.14),y+.46,d,.09,.18,largoVidrio)
     detalle.caja(amarillo,s*(W-.11),y+1.15,d,.035,.085,largoVidrio)
    }
   }
  }
  for(const z of [-L*.57,L*.57]){
   detalle.caja(acero,s*W*.39,y+.51,z,.4,.12,1.85)
   detalle.caja(carbon,s*W*.39,y+.27,z,.31,.46,.125)
  }
 }
 if(portal){
  for(const z of [-L*.46,L*.46]){
   detalle.caja(0x8c9ba8,W*.48,y+.80,z,.09,1.26,1.60)
   detalle.caja(carbon,W*.48,y+1.52,z,.57,.11,1.87)
   detalle.caja(0xdad7c4,-W*.35,y+.47,z,.51,.08,1.9)
  }
 }else{
  for(const s of [-1,1]){
   // Transición de acceso, pasamanos y validadores junto al final libre.
   detalle.caja(pavimento,0,y-.10,s*(L-.68),ancho*.76,.20,1.33)
   for(const x of [-W*.67,W*.67]){
    detalle.caja(amarillo,x,y+.54,s*(L-.44),.063,1.08,.068)
    detalle.caja(amarillo,x,y+1.06,s*(L-.78),.068,.068,.89)
   }
  }
  if(estilo==='centro'||estilo==='intercambio'){
   detalle.caja(0xbbb9b1,-W*.55,y+.74,L*.60,ancho*.28,1.48,1.22)
   detalle.caja(vidrio,-W*.55,y+1.65,L*.60,ancho*.28,.44,1.23)
   for(const x of [-.39,.39]){
    detalle.caja(carbon,x,y+.44,L*.73,.15,.87,.36)
    detalle.caja(amarillo,x,y+.75,L*.73,.24,.063,.075)
   }
  }
 }
 return [base.terminar(), detalle.terminar()]
}

function rotulo(T,nombre,ancho,estilo){
 if(typeof document==='undefined')return null
 const lienzo=document.createElement('canvas')
 lienzo.width=768;lienzo.height=96
 const c=lienzo.getContext('2d')
 c.fillStyle='#b82036';c.fillRect(0,0,768,96)
 c.fillStyle='#f9f4e8'
 c.font='bold 43px Arial';c.textBaseline='middle';c.textAlign='center'
 c.fillText(nombre,384,48,720)
 const mapa=new T.CanvasTexture(lienzo)
 mapa.colorSpace=T.SRGBColorSpace
 const m=new T.MeshBasicMaterial({map:mapa,toneMapped:false})
 const portal=estilo==='terminal'
 return new T.InstancedMesh(new T.PlaneGeometry(min(ancho*.93,portal?6:5),portal?.66:.42),m,4)
}

export {familia as familiaEstacionTM}

export function fabricaInfraestructuraTM(T){
 const lote=lotesTM(T),metal=new T.MeshLambertMaterial({vertexColors:true})
 const geometria=new Map()
 return function crear(e){
  const {nombre,ancho,largo,modulos,anexos,estilo}=e
  const paso=largo/modulos
  const matriz=new T.Matrix4(),rotacion=new T.Quaternion(),eje=new T.Vector3(0,1,0)
  const pivote=new T.Vector3(),escala=new T.Vector3(1,1,1)
  const grupo=new T.Group(),detalle=new T.Group()
  grupo.name='Estación '+nombre
  grupo.add(detalle)
  const piezas=anexos.length?anexos:Array.from({length:modulos},(_,i)=>[
   0,(i+.5)*paso-largo/2,0,Math.round(min(26,paso-1.6)*2)/2,ancho,
  ])
  // Las cubiertas de terminal pueden superar los cien metros. Mantener
  // las instancias agrupadas por tamaño incluso al dividir un pabellón.
  const secciones=[]
  for(const [x,z,a,l,w] of piezas){
   const n=l>30?ceil(l/20):1
   for(let i=0;i<n;i++){
    const d=((i+.5)/n-.5)*l
    secciones.push([x-sin(a)*d,z+cos(a)*d,a,l/n,w])
   }
  }
  const porTamano=new Map(),ajustes=[]
  for(const p of secciones){
   const clave=[estilo,p[4],p[3]].join('/')
   if(!porTamano.has(clave))porTamano.set(clave,[])
   porTamano.get(clave).push(p)
  }
  for(const [clave,lista] of porTamano){
   if(!geometria.has(clave))geometria.set(clave,vagon(lote,estilo,lista[0][4],lista[0][3]))
   const [base,accesorios]=geometria.get(clave)
   const vagones=new T.InstancedMesh(base,metal,lista.length)
   const elementos=new T.InstancedMesh(accesorios,metal,lista.length)
   ajustes.push(altura=>{
    lista.forEach(([x,z,a,l,w],i)=>{
     // Variar sólo la coordenada vertical. Los soportes quedan verticales
     // y la huella coincide exactamente con plataformaCercana.
     const c=cos(a),s=sin(a)
     const h=(u,v)=>altura(x+c*u-s*v,z+s*u+c*v)
     const du=(h(w/2,0)-h(-w/2,0))/w,dv=(h(0,l/2)-h(0,-l/2))/l
     const y=(h(0,l/2)+h(0,-l/2))*.5
     matriz.compose(pivote.set(x,y,z),rotacion.setFromAxisAngle(eje,-a),escala)
     matriz.elements[1]=du;matriz.elements[9]=dv
     vagones.setMatrixAt(i,matriz);elementos.setMatrixAt(i,matriz)
    })
    for(const m of [vagones,elementos]){
     m.instanceMatrix.needsUpdate=true
     m.boundingSphere=null
    }
   })
   vagones.receiveShadow=elementos.receiveShadow=true
   grupo.add(vagones);detalle.add(elementos)
  }
  // Un único lote por estación para los corredores entre vagones.
  if(e.enlaces?.length){
   const puente=lote(),h=familias[estilo].acceso
   for(const [X,Z,a,L,w] of e.enlaces){
    const n=ceil(L/6),l=L/n
    for(let i=0;i<n;i++){
     const t=(i+.5)*l-L/2,x=X-sin(a)*t,z=Z+cos(a)*t
     const caja=(d,y,ancho,alto,color)=>puente.caja(color,x+d*cos(a),y,z+d*sin(a),ancho,alto,l,0,-a)
     caja(0,(h-.25)/2,w,h+.25,concreto)
     caja(0,h+.027,w,.054,pavimento)
     for(const lado of [-1,1]){
      const d=lado*(w/2-.07)
      caja(d,h+.56,.072,1.03,acero)
      caja(d,h+1.1,.096,.071,amarillo)
      caja(d,h+.78,.078,.36,vidrio)
     }
    }
   }
   const conector=new T.Mesh(puente.terminar(),metal)
   const pos=conector.geometry.attributes.position,original=new Float32Array(pos.count)
   for(let i=0;i<pos.count;i++)original[i]=pos.getY(i)
   ajustes.push(altura=>{
    for(let i=0;i<pos.count;i++)pos.setY(i,original[i]+altura(pos.getX(i),pos.getZ(i)))
    pos.needsUpdate=true
    conector.geometry.boundingSphere=null
   })
   conector.receiveShadow=true
   grupo.add(conector)
  }
  const aviso=rotulo(T,nombre,ancho,estilo)
  if(aviso){
   const [x,z,a,L,W]=piezas[0]
   const h=familias[estilo].alto-.47
   const marcas=[[0,L*.5+.15,0],[0,-L*.5-.15,PI],[W*.5+.09,0,PI*.5],[-W*.5-.09,0,-PI*.5]]
   ajustes.push(altura=>{
    marcas.forEach(([u,v,b],i)=>{
     const dx=cos(a)*u-sin(a)*v,dz=sin(a)*u+cos(a)*v
     matriz.compose(pivote.set(x+dx,h+altura(x+dx,z+dz),z+dz),rotacion.setFromAxisAngle(eje,b-a),escala)
     aviso.setMatrixAt(i,matriz)
    })
    aviso.instanceMatrix.needsUpdate=true;aviso.boundingSphere=null
   })
   detalle.add(aviso)
  }
  const asentar=altura=>{for(const ajustar of ajustes)ajustar(altura)}
  asentar(()=>0)
  return {grupo,detalle,asentar}
 }
}

export function plataformaCercana(e,x,z,r){
 const dx=x-e.x,dz=z-e.z
 const largo=dx*sin(e.a)-dz*cos(e.a),ancho=dx*cos(e.a)+dz*sin(e.a)
 for(const [x,z,a,l,w] of e.enlaces??[]){
  const u=ancho-x,v=-largo-z
  if(Math.abs(u*cos(a)+v*sin(a))<w*.5+r&&Math.abs(v*cos(a)-u*sin(a))<l*.5+r)return true
 }
 if(e.anexos.length){
  for(const [x,z,a,l,w] of e.anexos){
   const u=ancho-x,v=-largo-z
   const lateral=u*cos(a)+v*sin(a),longitud=-u*sin(a)+v*cos(a)
   if(Math.abs(longitud)>l*.5+r)continue
   if(e.portal){
    if(Math.abs(Math.abs(lateral)-(w*.5-.18))<r+.12&&
       Math.abs(Math.abs(longitud)-(l*.5-.26))<r+.13)return true
   }else if(Math.abs(lateral)<w*.5+r)return true
  }
  return false
 }
 const paso=e.largo/e.modulos,mod=(largo+e.largo*.5)/paso
 if(e.portal)return absColumna(e,mod,ancho,paso,r)
 if(hypot(dx,dz)>e.radio+r||Math.abs(ancho)>e.ancho*.5+r||mod<0||mod>=e.modulos)return false
 return Math.abs(mod-Math.floor(mod)-.5)*paso<min(13,(paso-1.6)*.5)+r
}

function absColumna(e,mod,ancho,paso,r){
 if(Math.abs(Math.abs(ancho)-(e.ancho*.5-.18))>r+.12||mod<0||mod>=e.modulos)return false
 const d=Math.abs(mod-Math.floor(mod)-.5)*paso
 return Math.abs(d-(min(26,paso-1.6)*.5-.26))<r+.13
}
