// Choque del avión contra lo construido. Cada cuadra cargada da un mapa de alturas de 2 m sacado de su
// propia malla, así que se choca con lo que se ve, volando o rodando. Los cables no cuentan: la casilla
// los haría muro hasta el piso. Se hace por turnos de 1 ms y sólo cuando el avión se
// acerca por debajo de su techo más alto: volando alto no cuesta nada.
const LADO=2,MARGEN=16,N=(256+2*MARGEN)/LADO
const BLANDOS=['follaje','ash','oak','trunk','briznas','grass','road','paint','paving','old','pavers','hilo']
export function* mapaAlturas(mallas,x0,z0,h=new Float32Array(N*N).fill(-1e9)){
 const poner=(i,j,y)=>{if(i>=0&&j>=0&&i<N&&j<N&&y>h[j*N+i])h[j*N+i]=y}
 const {floor,ceil,min,max,abs,hypot}=Math
 for(const m of mallas){
  const p=m.geometry.attributes.position.array,ix=m.geometry.index?.array,n=ix?ix.length:p.length/3
  for(let k=0;k<n;k+=3){
   if(k%1536===0)yield
   const a=3*(ix?ix[k]:k),b=3*(ix?ix[k+1]:k+1),c=3*(ix?ix[k+2]:k+2)
   const ax=(p[a]-x0)/LADO,ay=p[a+1],az=(p[a+2]-z0)/LADO,bx=(p[b]-x0)/LADO,by=p[b+1],bz=(p[b+2]-z0)/LADO,cx=(p[c]-x0)/LADO,cy=p[c+1],cz=(p[c+2]-z0)/LADO
   const alto=max(ay,by,cy),bajo=min(ay,by,cy)
   // Casi todo es detalle menor que una casilla.
   if(max(ax,bx,cx)-min(ax,bx,cx)<.6&&max(az,bz,cz)-min(az,bz,cz)<.6){poner(floor(ax),floor(az),alto);poner(floor(bx),floor(bz),alto);poner(floor(cx),floor(cz),alto);continue}
   const area=(bx-ax)*(cz-az)-(cx-ax)*(bz-az)
   // Interior de techos y planos inclinados: la altura del plano en el centro de cada casilla.
   if(abs(area)>.5)for(let j=max(0,floor(min(az,bz,cz)));j<=min(N-1,floor(max(az,bz,cz)));j++)for(let i=max(0,floor(min(ax,bx,cx)));i<=min(N-1,floor(max(ax,bx,cx)));i++){
    const u=((bx-i-.5)*(cz-j-.5)-(cx-i-.5)*(bz-j-.5))/area,v=((cx-i-.5)*(az-j-.5)-(ax-i-.5)*(cz-j-.5))/area,w=1-u-v
    if(u>=0&&v>=0&&w>=0)poner(i,j,max(bajo,min(alto,u*ay+v*by+w*cy)))
   }
   // Los bordes marcan las casillas que cruza un muro.
   for(const [x,y,z,X,Y,Z] of [[ax,ay,az,bx,by,bz],[bx,by,bz,cx,cy,cz],[cx,cy,cz,ax,ay,az]]){
    const s=max(1,ceil(1.5*hypot(X-x,Z-z)))
    for(let q=0;q<=s;q++){const t=q/s;poner(floor(x+(X-x)*t),floor(z+(Z-z)*t),y+(Y-y)*t)}
   }
  }
 }
 return h
}
// Nariz, cola, vientre y puntas de ala, en metros del avión: derecha, arriba, adelante.
const PUNTOS=[[0,1,2.6],[0,1.2,-4.6],[0,.3,0],[-5.4,2.1,.3],[5.4,2.1,.3],[-2.7,2.1,.3],[2.7,2.1,.3]]
// [segundos adelante, metros a la derecha], en orden de urgencia.
const ADELANTE=[[0,0],[0,-22],[0,22],[2,0],[2,-22],[2,22],[4,0]]
export function choqueAereo({ciudad,altura,mats}){
 const mapas=new WeakMap()
 function datos(q){
  let d=mapas.get(q.g)
  if(!d){
   const blandos=new Set(BLANDOS.map(k=>mats[k]).filter(Boolean))
   const mallas=q.g.children.filter(m=>m.isMesh&&!m.isInstancedMesh&&m.geometry.attributes.position&&!blandos.has(m.material))
   let tope=-1e9
   for(const m of mallas){if(!m.geometry.boundingBox)m.geometry.computeBoundingBox();tope=Math.max(tope,m.geometry.boundingBox.max.y)}
   mapas.set(q.g,d={mallas,tope,h:null,pasos:null})
  }
  return d
 }
 return e=>{
  const s=Math.sin(e.a),c=Math.cos(e.a),sr=Math.sin(e.alabeo),cr=Math.cos(e.alabeo),sc=Math.sin(e.cabeceo)
  const I=Math.floor((e.x+128)/256),J=Math.floor((e.z+243)/256)
  // La cuadra de hoy y las que vienen en 2 y 4 s, si el avión ya anda cerca de sus techos. También las de
  // al lado: un hangar de la cuadra vecina se asoma a ésta.
  const hasta=performance.now()+1
  for(const [t,l] of ADELANTE){
   const i=Math.floor((e.x+s*e.u*t+c*l+128)/256),j=Math.floor((e.z-c*e.u*t+s*l+243)/256),q=ciudad.activos.get(i+'_'+j)
   if(!q)continue
   const d=datos(q);if(e.y>d.tope+40||d.h&&!d.pasos)continue
   if(!d.h){d.h=new Float32Array(N*N).fill(-1e9);d.pasos=mapaAlturas(d.mallas,i*256-128-MARGEN,j*256-243-MARGEN,d.h)}
   while(performance.now()<hasta)if(d.pasos.next().done){d.pasos=null;break}
   if(performance.now()>=hasta)break
  }
  for(let i=I-1;i<=I+1;i++)for(let j=J-1;j<=J+1;j++){
   const x0=i*256-128-MARGEN,z0=j*256-243-MARGEN
   if(e.x<x0-6||e.z<z0-6||e.x>x0+N*LADO+6||e.z>z0+N*LADO+6)continue
   const q=ciudad.activos.get(i+'_'+j);if(!q)continue
   const d=datos(q);if(!d.h||e.y>d.tope+3)continue
   for(const [u,v,w] of PUNTOS){
    const r=u*cr+v*sr,y=e.y-u*sr+v*cr+w*sc,x=e.x+r*c+w*s,z=e.z+r*s-w*c
    const a=Math.floor((x-x0)/LADO),b=Math.floor((z-z0)/LADO)
    if(a<0||b<0||a>=N||b>=N)continue
    const h=d.h[b*N+a]
    // Menos de 5 m sobre el terreno son carros, rejas y andenes.
    if(y<h-.4&&h-altura(x,z)>5)return true
   }
  }
  return false
 }
}
