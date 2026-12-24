import {efectos} from './efectos.js'

const {sin, cos, hypot, exp, abs, min, max} = Math
const sitios = [
  // Carrera 16. Los conos y la pila quedan junto al borde del andén.
  [0, 4.53, -142.66], [1, 4.23, -141.11], [1, 4.28, -140.14],
  [2, 4.25, -137.87], [2, 4.27, -137.91, 3],
  // Borde oriental del parque de la 93, fuera del sendero de los juegos.
  [0, 539.36, -174.7], [1, 539.42, -176.24], [1, 539.29, -177.47]
]
const tamanos = [
  {r:.115, alto:.115, fondo:.115, rebote:.59, freno:1.45},
  {r:.149, alto:.232, fondo:.149, rebote:.27, freno:4.1},
  {r:.194, alto:.151, fondo:.175, rebote:.19, freno:5}
]

export function objetos(T, escena, altura, bloqueo, calleCercana) {
  const grupo = new T.Group()
  grupo.name = 'Objetos de calle'
  escena.add(grupo)
  const fx = efectos(T, escena)
  const material = new T.MeshPhongMaterial({vertexColors:true, shininess:14, specular:0x282c30})
  const sombraGeo = new T.CircleGeometry(1, 14)
  sombraGeo.rotateX(-Math.PI/2)
  const sombraMat = new T.MeshBasicMaterial({
    color:0x332b28, opacity:.20, transparent:true, depthWrite:false, polygonOffset:true, polygonOffsetFactor:-1
  })
  const box = new T.BoxGeometry(1,1,1)
  const v = new T.Vector3(), n = new T.Vector3(), pesado = new T.Quaternion(), eje = new T.Vector3()
  const color = new T.Color(), arriba = new T.Vector3(0,1,0)
  const identidad = new T.Quaternion()

  function lote() {
    const posiciones=[], normales=[], colores=[]
    function vertice(x,y,z,nx,ny,nz) {
      posiciones.push(x,y,z); normales.push(nx,ny,nz); colores.push(color.r,color.g,color.b)
    }
    function pieza(g,tinte,x,y,z,sx,sy,sz){
      color.setHex(tinte)
      const {position:p, normal:n}=g.attributes
      for(let i=0,len=g.index?.count??p.count;i<len;i++){
        const k=g.index?g.index.getX(i):i
        v.set(n.getX(k)/sx,n.getY(k)/sy,n.getZ(k)/sz).normalize()
        vertice(x+sx*p.getX(k),y+sy*p.getY(k),z+sz*p.getZ(k),v.x,v.y,v.z)
      }
    }
    function triangulo(a,b,c,tinte){
      color.setHex(tinte)
      for(const q of [a,b,c]) {
        n.copy(q).normalize()
        vertice(q.x,q.y,q.z,n.x,n.y,n.z)
      }
    }
    function terminar(){
      const g=new T.BufferGeometry()
      g.setAttribute('position',new T.Float32BufferAttribute(posiciones,3))
      g.setAttribute('normal',new T.Float32BufferAttribute(normales,3))
      g.setAttribute('color',new T.Float32BufferAttribute(colores,3))
      g.computeBoundingSphere()
      return g
    }
    return {pieza,triangulo,terminar}
  }

  const pelota=lote()
  pelota.pieza(new T.SphereGeometry(1,20,14),0xe9e6d9,0,0,0,.114,.114,.114)
  const ico=new T.IcosahedronGeometry(1,0).attributes.position
  const nodos = new Map()
  for(let i=0;i<ico.count;i++) {
    const a=new T.Vector3().fromBufferAttribute(ico,i).normalize()
    const id=a.toArray().map(x=>Math.round(x*100)).join(',')
    nodos.set(id,a)
  }
  for(const a of nodos.values()){
    const u=new T.Vector3(0,1,0).cross(a).normalize()
    const w=new T.Vector3().crossVectors(a,u)
    const centro=a.clone().multiplyScalar(.116)
    const borde=Array.from({length:5},(_,i)=>{
      const k=i*Math.PI/2.5
      return a.clone().addScaledVector(u,.312*cos(k)).addScaledVector(w,.312*sin(k)).normalize().multiplyScalar(.116)
    })
    for(let i=0;i<5;i++)pelota.triangulo(centro,borde[i],borde[(i+1)%5],0x222e3d)
  }

  const cono=lote()
  cono.pieza(box,0x373536,0,-.211,0,.304,.041,.304)
  const bandas=[
    [-.19,-.083,.116,.088,0xf26d1f],[-.083,-.018,.088,.071,0xffe9c9],
    [-.018,.05,.071,.053,0xe85c1b],[.05,.105,.053,.038,0xffe9c9],
    [.105,.23,.038,.015,0xf57c27]
  ]
  for(const [a,b,r1,r2,c] of bandas){
    cono.pieza(new T.CylinderGeometry(r2,r1,b-a,14),c,0,(a+b)*.5,0,1,1,1)
  }
  const caja=lote()
  caja.pieza(box,0xc49462,0,0,0,.388,.302,.35)
  caja.pieza(box,0xaa784d,0,-.138,0,.393,.025,.354)
  caja.pieza(box,0xd6a572,0,.14,0,.392,.022,.354)
  caja.pieza(box,0xe1b77c,0,.153,0,.060,.008,.354)
  caja.pieza(box,0xe1b77c,0,.094,.177,.06,.118,.005)
  caja.pieza(box,0xe2d5bc,.105,.053,.18,.102,.063,.004)
  for(let i=0;i<6;i++)caja.pieza(box,0x544739,.069+i*.013,.053,.183,.005,.033,.002)
  const geometrias=[pelota.terminar(),cono.terminar(),caja.terminar()]
  const piezas=sitios.map(([tipo,x,z,apoyo],i)=>({
    tipo,i,origenX:x,origenZ:z,apoyo,x,z,y:0,vx:0,vy:0,vz:0,rx:0,ry:0,rz:0,
    angulo:i*.89, piso:0,cooldown:0,inicial:false,activo:false,malla:null,sombra:null
  }))

  function piso(x,z) {
    return altura(x,z)+(calleCercana(x,z)[0]<0?.185:.312)
  }
  function instalar(o){
    if(o.malla)return
    o.malla=new T.Mesh(geometrias[o.tipo],material)
    o.sombra=new T.Mesh(sombraGeo,sombraMat)
    o.malla.name=['Balón','Cono','Caja'][o.tipo]
    grupo.add(o.malla,o.sombra)
  }
  function colocar(o){
    const r=tamanos[o.tipo].r
    o.malla.position.set(o.x,o.y,o.z)
    o.sombra.position.set(o.x,o.piso+.003,o.z)
    o.sombra.scale.setScalar(r*(1.1+min(.55,max(0,o.y-o.piso-tamanos[o.tipo].alto))*.44))
  }
  function iniciar(o){
    if(o.inicial||bloqueo(o.x,o.z,tamanos[o.tipo].r+.04))return o.inicial
    const base=o.apoyo===undefined?null:piezas[o.apoyo]
    if(base&&!iniciar(base))return false
    instalar(o)
    o.piso=piso(o.x,o.z)
    o.y=o.piso+tamanos[o.tipo].alto+(base&&!base.activo?.302:0)
    o.malla.rotation.set(0,o.angulo,0)
    o.inicial=true
    colocar(o)
    return true
  }

  function impulso(o,u,w,fuerza,elevacion,directos){
    o.vx=o.vx*.41+u*fuerza
    o.vy=max(0,o.vy*.38)+elevacion
    o.vz=o.vz*.41+w*fuerza
    o.rx=w*fuerza*2.3
    o.ry=(o.i%2?1:-1)*fuerza*.84
    o.rz=-u*fuerza*2.3
    o.activo=true
    o.apoyo=undefined
    o.cooldown=.2
    for(const encima of piezas){
      if(encima.apoyo!==o.i||!encima.inicial||directos?.has(encima))continue
      impulso(encima,u,w,fuerza*.63,elevacion*.69)
    }
  }

  function semialto(o){
    const {alto,r,fondo}=tamanos[o.tipo]
    if(!o.tipo)return r
    const {x,y,z,w}=o.malla.quaternion
    return r*abs(2*(x*y+w*z))+alto*abs(1-2*(x*x+z*z))+fondo*abs(2*(y*z-w*x))
  }

  function paso(o,dt){
    const tam=tamanos[o.tipo], r=o.tipo===2?.18:.12
    const x=o.x+o.vx*dt,z=o.z+o.vz*dt
    if(!bloqueo(x,o.z,r))o.x=x
    else o.vx*=-.55
    if(!bloqueo(o.x,z,r))o.z=z
    else o.vz*=-.55
    o.piso=piso(o.x,o.z)
    const h=o.piso+semialto(o)
    o.vy-=11.8*dt
    o.y+=o.vy*dt
    const tierra=o.y<=h
    if(tierra){
      o.y=h
      o.vy=o.vy<-.68?-o.vy*tam.rebote:0
      const freno=exp(-tam.freno*dt)
      o.vx*=freno;o.vz*=freno
      if(!o.tipo){
        o.rx=o.vz/tam.r;o.rz=-o.vx/tam.r;o.ry*=freno
      }else{
        o.rx*=freno;o.ry*=freno;o.rz*=freno
      }
    }
    const velocidad=hypot(o.rx,o.ry,o.rz)
    if(velocidad>.02){
      eje.set(o.rx/velocidad,o.ry/velocidad,o.rz/velocidad)
      pesado.setFromAxisAngle(eje,velocidad*dt)
      o.malla.quaternion.premultiply(pesado)
      if(tierra)o.y=o.piso+semialto(o)
    }
    if(tierra&&!o.vy&&hypot(o.vx,o.vz)<.07&&velocidad<.12){
      if(!o.tipo){o.activo=false;return}
      const q=o.malla.quaternion,{x,y,z,w}=q
      const ax=2*(x*y+w*z),ay=1-2*(x*x+z*z),az=2*(y*z-w*x)
      if(abs(ay)>=max(abs(ax),abs(az))&&(o.tipo===2||ay>0))eje.set(0,Math.sign(ay),0)
      else if(abs(ax)>abs(az))eje.set(Math.sign(ax),0,0)
      else eje.set(0,0,Math.sign(az)||1)
      eje.applyQuaternion(q)
      pesado.setFromUnitVectors(eje,arriba)
      pesado.slerp(identidad,exp(-12*dt))
      q.premultiply(pesado)
      o.y=o.piso+semialto(o)
      if(eje.y>.9995)o.activo=false
    }
  }

  let anteriorX=null,anteriorZ=null
  function actualizar(p,dt){
    const dx=anteriorX===null?0:p.x-anteriorX,dz=anteriorZ===null?0:p.z-anteriorZ
    anteriorX=p.x;anteriorZ=p.z
    const desplazamiento=hypot(dx,dz)
    const aPie=!p.seat&&desplazamiento>.001&&desplazamiento<1.5
    const pasos=max(1,Math.ceil(dt/.025)), intervalo=dt/pasos
    for(const o of piezas){
      const X=o.x-p.x,Z=o.z-p.z,d2=X*X+Z*Z
      const visible=d2<34*34&&iniciar(o)
      if(o.malla)o.malla.visible=o.sombra.visible=!!visible
      if(!visible)continue
      o.cooldown=max(0,o.cooldown-dt)
      if(!o.tipo&&aPie&&!o.cooldown&&o.y<o.piso+.43&&d2<.52**2&&X*dx+Z*dz>0){
        const distancia=hypot(X,Z)||1
        const fuerza=min(6.4,2.25+desplazamiento/max(.01,dt)*.91)
        impulso(o,.57*dx/desplazamiento+.43*X/distancia,.57*dz/desplazamiento+.43*Z/distancia,fuerza,.48)
      }
      if(!o.activo)continue
      for(let i=0;i<pasos&&o.activo;i++)paso(o,intervalo)
      colocar(o)
    }
    fx.actualizar(dt)
  }

  function reaccion(x,z,tx,ty,tz,arma,u,w){
    const n=hypot(u,w)
    if(n<.001||arma<0||arma>2)return 0
    u/=n;w/=n
    const alcance=[1.68,24,12][arma]
    const limite=min(alcance,max(.60,(tx-x)*u+(tz-z)*w+.14))
    const golpes=[]
    for(const o of piezas){
      const X=o.x-x,Z=o.z-z,adelante=X*u+Z*w
      if(adelante<-.04||adelante>limite+tamanos[o.tipo].r)continue
      const tolerancia=[.36,.24+adelante*.041,.54+adelante*.17][arma]+tamanos[o.tipo].r
      if(abs(X*w-Z*u)>tolerancia||!iniciar(o))continue
      golpes.push({o,X,Z,adelante})
    }
    const directos=new Set(golpes.map(({o})=>o))
    for(const {o,X,Z,adelante} of golpes){
      const apertura=arma===2?.32:.11, d=hypot(X,Z)||1
      const empuje=[3.15,5.5,7.15][arma]*(1-.38*adelante/alcance)
      impulso(o,u*(1-apertura)+apertura*X/d,w*(1-apertura)+apertura*Z/d,
        empuje*(o.tipo===0?1.25:1),[1.28,1.96,3.1][arma],directos)
      fx.impacto(o.x,o.y,o.z,o.tipo===2?3:arma)
    }
    return golpes.length
  }

  return {actualizar,reaccion}
}
