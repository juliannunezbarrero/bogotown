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
 radial(152,[[0,'#5e6569'],[.35,'#9fa4a2'],[.5,'#d0d1c8'],[.64,'#919692'],[.76,'#414445'],[.82,'#272b2c'],[.87,'#636766'],[.91,'#d6d7ce'],[.94,'#61696c'],[.97,'#e4e6de'],[1,'#62696d']])
 repetir(10,()=>{
  circulo(0,-107,16,'#b6b7b2');circulo(0,-106,15,'#373a39');circulo(0,-109,12,'#101214')
  circulo(0,-72,11,'#555852');circulo(0,-72,8,'#232526')
  c.beginPath()
  for(let i=0;i<6;i++)c.lineTo(Math.cos(i*Math.PI/3)*7,-72+Math.sin(i*Math.PI/3)*7)
  c.fillStyle='#c8c7bd';c.fill()
  circulo(0,-72,4,'#565855')
 })
 radial(54,[[0,'#acb1ae'],[.72,'#767b7a'],[.81,'#454647'],[.94,'#c0c0b9'],[1,'#212328']])
 const mapa=new T.CanvasTexture(lienzo)
 mapa.colorSpace=T.SRGBColorSpace;mapa.anisotropy=4
 return mapa
}

export function ruedasArticulado(T,lote){
 const material=new T.MeshPhongMaterial({map:texturaRin(T),vertexColors:true,specular:0x262524,shininess:44})
 const niveles=[10,28].map(n=>{
  const l=lote(true)
  for(const lado of [-1,1]){
   // Radio y distancia al centro del vehículo.
   const perfil=n===10?[[.505,.92],[.505,1.27],[0,1.27]]:
    [[.505,.92],[.505,1.218],[.45,1.27],[0,1.30]]
   for(let j=1;j<perfil.length;j++){
    const [r,x]=perfil[j-1],[R,X]=perfil[j]
    const color=material.map?0xffffff:j===perfil.length-1?0x939697:0x282a2d
    for(let i=0;i<n;i++){
     const a=2*Math.PI*i/n,b=2*Math.PI*(i+1)/n
     const punto=(x,r,a)=>[lado*x,Math.sin(a)*r,Math.cos(a)*r]
     const p=[punto(x,r,a),punto(x,r,b),punto(X,R,b)]
     if(R)p.push(punto(X,R,a))
     const m=(a+b)/2
     l.cara(p,[color],[lado*(r-R),(X-x)*Math.sin(m),(X-x)*Math.cos(m)])
    }
   }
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
