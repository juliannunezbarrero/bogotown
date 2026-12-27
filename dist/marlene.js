// Calle 92 Sur, junto a la doble calzada. Metros locales a partir del cruce.
const X=-13575.7,Z=13507.4,a=Math.atan2(.507,.862),c=Math.cos(a),s=Math.sin(a)
const aqui=(x,z)=>[X+c*x+s*z,Z-s*x+c*z]
const lotes=[[15,-45,10,48,2],[32,-58,14,24,6],[34,-31,14,20,6],[53,-48,13,24,6]]
export function agregarMarlene(d){
 for(const [i,[x,z,w,l,pisos]] of lotes.entries()){
  const r=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>aqui(x+u*w/2,z+v*l/2))
  d[1].push([3800091000+i,pisos,1,r,[0]])
 }
}
export function barrioSur(T,scene,altura){
 let raiz,luz,anterior
 function construir(){
  raiz=new T.Group();raiz.position.set(X,altura(X,Z),Z);raiz.rotation.y=a;scene.add(raiz)
  const piezas=[],luces=[],base=raiz.position.y
  const piso=(x,z)=>altura(...aqui(x,z))-base+.31
  function caja(x,y,z,w,h,l,color,brilla=false,angulo=0){
   const matriz=new T.Matrix4().makeRotationY(angulo).scale(new T.Vector3(w,h,l))
   matriz.setPosition(x,y,z)
   ;(brilla?luces:piezas).push([matriz,color])
  }
  function cartel(t,x,y,z,w,h,giro,color='#101521',pare=false){
   const cv=document.createElement('canvas');cv.width=512;cv.height=pare?512:128
   const g=cv.getContext('2d');g.fillStyle=color
   if(pare){
    g.beginPath()
    for(let i=0;i<8;i++){const u=(i+.5)*Math.PI/4;g.lineTo(256+245*Math.cos(u),256+245*Math.sin(u))}
    g.closePath();g.fill();g.strokeStyle='white';g.lineWidth=15;g.stroke()
   }else g.fillRect(0,0,512,128)
   g.fillStyle='#fff';g.font='bold '+(pare?130:66)+'px Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(t,256,cv.height/2,420)
   const mapa=new T.CanvasTexture(cv);mapa.colorSpace=T.SRGBColorSpace
   const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:mapa,side:T.DoubleSide,alphaTest:.45}))
   m.position.set(x,y,z);m.rotation.y=giro;raiz.add(m)
  }
  const ladrillo=new T.TextureLoader().load('red_brick.webp')
  ladrillo.colorSpace=T.SRGBColorSpace
  ladrillo.wrapS=ladrillo.wrapT=T.RepeatWrapping
  const pared=new T.MeshStandardMaterial({map:ladrillo,roughness:.92})
  for(const [i,[x,z,w,l,pisos]] of lotes.entries()){
   const y=piso(x,z),b=x-w/2,h=pisos*2.94
   if(i){
    const geo=new T.BoxGeometry(w,h+2,l)
    const {uv,position,normal}=geo.attributes
    for(let k=0;k<uv.count;k++)uv.setXY(k,(normal.getX(k)?position.getZ(k):position.getX(k))/3,position.getY(k)/3)
    const bloque=new T.Mesh(geo,pared)
    bloque.position.set(x,y+h/2-1,z);bloque.receiveShadow=bloque.castShadow=true;raiz.add(bloque)
   }else caja(x,y+h/2-1,z,w,h+2,l,0xb8aa90)
   caja(x,y+h+.095,z,w+.26,.19,l+.32,0x605958)
   for(let j=0;j<l/4;j++){
    const v=z-l/2+2+j*4
    if(i&&j%3===0)caja(b-.06,y+h/2,v,.2,h,3.99,0xc5a88a)
    for(let f=0;f<pisos;f++){
     const yy=y+f*2.94+1.55,tienda=!i&&!f
     const encendida=tienda||((i*7+j*5+f*13)%9<3)
     const ancho=tienda?3.56:1.83,alto=tienda?2.58:1.48
     caja(b-.18,yy,v,.12,alto+.16,ancho+.19,0x504942)
     caja(b-.26,yy,v,.055,alto,ancho,encendida?[0xffd09f,0xafdeff,0xffeee2][(j+f)%3]:0x233446,encendida)
     caja(b-.31,yy,v,.08,alto,.064,0x716e69)
     caja(b-.31,yy+alto*.19,v,.08,.053,ancho,0x716e69)
     caja(b-.28,yy-alto*.5,v,.29,.09,ancho+.28,0xcfc2b2)
     if(tienda){
      const color=[0x773622,0x0a5d59,0x273850,0x913f63][j%4]
      caja(b-.73,y+2.68,v,1.45,.11,3.84,color)
      caja(b-1.4,y+2.56,v,.09,.22,3.84,color)
      caja(b-.36,y+.13,v,.8,.28,3.9,0x878582)
      caja(b-.45,y+1.43,v-1.21,.1,2.55,1.04,0x314250)
      caja(b-.52,y+1.28,v-.91,.06,.4,.05,0xe2dbcc)
      for(let r=0;r<4;r++){
       caja(b-.44,yy-.89+.37*r,v+.53,.32,.06,2.04,0x423739)
       for(let k=0;k<9;k++)caja(b-.47,yy-.74+.37*r,v-.3+k*.21,.16,.19+.025*((j+k)%4),.154,[0xb44030,0xde9736,0xeeead5,0x406679,0x345342][(j*3+r+k)%5])
      }
      cartel(['PANADERÍA','DROGUERÍA','MERCADO','CAFÉ 92'][j%4],b-.39,y+3.02,v,3.78,.65,-Math.PI/2,[ '#784126','#186352','#334157','#913f63'][j%4])
     }
    }
   }
   for(const lado of [-1,1])for(let j=0;j<3;j++)for(let f=0;f<pisos;f++){
    const u=x+(j-1)*w*.29,v=z+lado*(l/2+.06)
    caja(u,y+1.6+f*2.94,v,1.65,1.4,.11,0x263a4a)
    caja(u,y+.88+f*2.94,v,1.86,.09,.24,0xc7bbab)
   }
   if(i)caja(x,y+h+.85,z,4,1.7,5,0x9b8879)
  }
  // Cerramiento rojo de obra, franjas del cruce, bolardos y redes aéreas.
  for(let j=0;j<22;j++){
   const z=21+j*2.45,x=-10+.14*z,y=piso(x,z)
   caja(x,y+1,z,.08,2,2.48,0xb23832,false,.139)
   caja(x,y+1.06,z-1.2,.11,2.12,.1,0x655a50)
   for(let i=0;i<8;i++)caja(x+.06,y+.18+i*.23,z,.035,.024,2.44,0xcf5144,false,.139)
  }
  for(let i=0;i<9;i++)caja(-3.4+i*.85,piso(0,-12)-.105,-12,.43,.018,3.45,0xe3dfce)
  for(let j=0;j<9;j++)caja(4.82,piso(4.82,-15-j*1.65)+.37,-15-j*1.65,.12,.78,.12,0x394044)
  caja(4.9,piso(4.9,-15)+1.3,-15,.065,2.6,.065,0xbdbbb5)
  cartel('PARE',4.9,piso(4.9,-15)+2.35,-15,.84,.84,Math.PI,'#af221d',true)
  for(let j=0;j<4;j++){
   const z=-18-j*20
   caja(5.8,piso(5.8,z)+4.16,z,.18,8.32,.18,0x918778)
   caja(5.8,piso(5.8,z)+7.9,z,1.7,.11,.13,0x4f4841)
   if(j<3)for(const u of [-.68,0,.68]){
    const puntos=[]
    for(let k=0;k<=16;k++)puntos.push(new T.Vector3(5.8+u,piso(5.8,z-20*k/16)+8-.56*Math.sin(Math.PI*k/16),z-20*k/16))
    raiz.add(new T.Line(new T.BufferGeometry().setFromPoints(puntos),new T.LineBasicMaterial({color:0x16171a})))
   }
  }
  function lote(lista,mat){
   const m=new T.InstancedMesh(new T.BoxGeometry(),mat,lista.length)
   lista.forEach(([t,color],i)=>{m.setMatrixAt(i,t);m.setColorAt(i,new T.Color(color))})
   m.receiveShadow=true;m.castShadow=lista===piezas;raiz.add(m)
  }
  lote(piezas,new T.MeshStandardMaterial({roughness:.89}))
  luz=new T.MeshBasicMaterial();lote(luces,luz)
  import('./GLTFLoader.js').then(async({GLTFLoader})=>{
   const carga=new GLTFLoader()
   for(const [id,h,lista] of [
    ['street_lamp_01',6.2,[[5,-24],[5,-44],[5,-64],[-5,-32]]],
    ['planter_box_01',.69,[[6,-26],[6,-37],[6,-54]]],
    ['concrete_road_barrier',.92,[[-6,26],[-5.6,29]]]]){
    const m=(await carga.loadAsync('sur/'+id+'/'+id+'_1k.gltf')).scene
    const b=new T.Box3().setFromObject(m),k=h/(b.max.y-b.min.y)
    for(const [x,z] of lista){
     const g=m.clone();g.scale.multiplyScalar(k);g.position.set(x,piso(x,z)-b.min.y*k,z);raiz.add(g)
    }
   }
  }).catch(e=>console.warn('Mobiliario de Bosa',e))
 }
 return (p,hora)=>{
  const cerca=Math.abs(p.x-X)<415&&Math.abs(p.z-Z)<415
  if(!raiz&&cerca)construir()
  if(!raiz)return
  raiz.visible=cerca
  if(cerca&&anterior!==hora){anterior=hora;luz.color.setScalar(hora>=18||hora<6?1.35:.32)}
 }
}
