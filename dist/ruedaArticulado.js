import {telefono} from './telefono.js'
// El eje entero gira como una sola malla. El flanco y los orificios se
// dibujan una vez por flota y las dos ruedas comparten los mismos mipmaps.
function texturaRin(T){
 if(typeof document==='undefined')return null
 const lienzo=document.createElement('canvas')
 lienzo.width=lienzo.height=512
 const c=lienzo.getContext('2d')
 if(!c.arc||!c.createRadialGradient)return null
 c.translate(256,256)
 const circulo=(x,y,r,color)=>{
  c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=color;c.fill()
 }
 const radial=(r,paradas)=>{
  const g=c.createRadialGradient(0,0,0,0,0,r)
  for(const [t,color] of paradas)g.addColorStop(t,color)
  circulo(0,0,r,g)
 }
 const repetir=(n,pintar)=>{
  c.save()
  for(let i=0;i<n;i++){pintar(i);c.rotate(2*Math.PI/n)}
  c.restore()
 }
 c.fillStyle='#17191b';c.fillRect(-256,-256,512,512)
 radial(256,[[0,'#1d2023'],[.58,'#13171c'],[.65,'#26282b'],[.78,'#37393c'],[.90,'#303235'],[.95,'#1d2024'],[1,'#131518']])
 repetir(100,i=>{
  c.fillStyle=i%2?'#18191b':'#222427';c.fillRect(-2,228,4,28)
  c.fillStyle='#48494a';c.fillRect(-1,225,1,13)
 })
 for(const r of [157,163,172,178,215,222,227]){
  c.beginPath();c.arc(0,0,r,0,2*Math.PI)
  c.lineWidth=2;c.strokeStyle='#181a1e';c.stroke()
  c.beginPath();c.arc(0,0,r+2,0,2*Math.PI)
  c.strokeStyle='#505153';c.stroke()
 }
 c.textAlign='center';c.textBaseline='middle'
 for(const [texto,inicio] of [['URBAN   RADIAL',-.53],['275/70 R22.5',2.68]]){
  c.save();c.rotate(inicio);c.font='bold 17px Arial'
  for(const letra of texto){
   c.fillStyle='#17191c';c.fillText(letra,0,-195)
   c.fillStyle='#636466';c.fillText(letra,0,-197);c.rotate(.079)
  }
  c.restore()
 }
 // Rin rojo de disco: pestaña clara, plato hundido con sombra en el borde,
 // diez ventanas, diez tuercas y la maza al centro.
 radial(152,[[0,'#a5141c'],[.50,'#b3161f'],[.60,'#8f1018'],[.66,'#b81822'],[.80,'#a3131b'],[.86,'#4a080c'],[.90,'#8f1118'],[.94,'#d2343c'],[.97,'#e05a60'],[1,'#5d0c11']])
 repetir(10,i=>{
  c.save();c.rotate(PI/10);circulo(0,-116,11,'#d0343c');circulo(0,-115,10,'#120405');c.restore()
  circulo(0,-92,8.5,'#4d070b');circulo(0,-93,7,'#c9ccca');circulo(0,-93,3.4,'#7d8180')
 })
 radial(66,[[0,'#7d0e15'],[.30,'#a8151d'],[.62,'#c01c26'],[.80,'#7a0d13'],[.90,'#d23a42'],[1,'#3c0609']])
 repetir(8,()=>circulo(0,-44,4.2,'#d8dad6'))
 circulo(0,0,17,'#2a2d30');circulo(0,-1,14,'#8e9394')
 const mapa=new T.CanvasTexture(lienzo)
 mapa.colorSpace=T.SRGBColorSpace;mapa.anisotropy=4
 return mapa
}

const {PI}=Math
export function ruedasArticulado(T,lote){
 const material=new T.MeshPhongMaterial({map:texturaRin(T),vertexColors:true,specular:0x262524,shininess:44})
 const niveles=[10,telefono?20:40].map(n=>{
  const l=lote(true)
  // Radio y distancia al centro del vehículo: llanta de hombro redondo, pestaña,
  // plato hundido y maza saliente.
  const perfil=n===10?[[.505,.92],[.505,1.255],[.30,1.262],[.24,1.19],[0,1.20]]:
   [[.505,.92],[.505,1.200],[.495,1.236],[.468,1.256],[.40,1.264],[.312,1.262],[.302,1.268],[.288,1.258],[.268,1.176],[.15,1.166],[.134,1.206],[.118,1.226],[.06,1.232],[0,1.232]]
  const caras=[]
  for(let j=1;j<perfil.length;j++){const [r,x]=perfil[j-1],[R,X]=perfil[j],k=Math.hypot(r-R,X-x);caras.push([(r-R)/k,(X-x)/k])}
  for(const lado of [-1,1])for(let j=1;j<perfil.length;j++){
   const nor=[],p=[],col=[],uvs=[],idx=[],color=material.map?0xffffff:perfil[j][0]<.31?0xa8151d:0x282a2d
   for(const [q,vecina] of [[j-1,j-2],[j,j]]){
    // Suavizar entre anillos vecinos, salvo en los quiebres de verdad.
    const A=caras[j-1],B=caras[vecina],suave=B&&A[0]*B[0]+A[1]*B[1]>.55?[A[0]+B[0],A[1]+B[1]]:A,k=Math.hypot(...suave),[r,x]=perfil[q]
    for(let i=0;i<=n;i++){
     const a=2*PI*i/n,s=Math.sin(a),c=Math.cos(a)
     p.push([lado*x,s*r,c*r]);nor.push([lado*suave[0]/k,suave[1]/k*s,suave[1]/k*c]);col.push([color,color,0]);uvs.push(null)
    }
   }
   for(let i=0;i<n;i++)idx.push([i,i+1,i+n+2],[i,i+n+2,i+n+1])
   l.malla(p,nor,col,uvs,idx)
  }
  const g=l.terminar(),p=g.attributes.position,uv=g.attributes.uv
  for(let i=0;i<p.count;i++){
   const y=p.getY(i),z=p.getZ(i)
   uv.setXY(i,.5-Math.sign(p.getX(i))*z/1.01,.5+y/1.01)
  }
  return g
 })
 return {material,niveles}
}
