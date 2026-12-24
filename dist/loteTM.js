// Las piezas estáticas de cada nivel comparten una sola geometría indexada.
// Las UV son opcionales. Para calcomanías se pasan cuatro puntos empezando
// por la esquina inferior izquierda, en el orden de lectura de la cara.
export function lotesTM(T) {
  const unidad = new T.BoxGeometry(1, 1, 1)
  const v = new T.Vector3(), a = new T.Vector3(), b = new T.Vector3(), normal = new T.Vector3()
  const color = new T.Color(), e = new T.Euler(), q = new T.Quaternion()
  const matricula = new T.Matrix4(), normalMatriz = new T.Matrix3()
  const pos = new T.Vector3(), escala = new T.Vector3()
  return function lote(conMapa=false) {
    const uv = [], p = [], n = [], c = [], indices = []
    function vertice(x, y, z, nx, ny, nz, tinte) {
      p.push(x,y,z); n.push(nx,ny,nz)
      color.setHex(tinte); c.push(color.r,color.g,color.b)
    }
    function cara(puntos, tintes, sentido, region) {
      if(conMapa){
        if(region){
          const [u,v,w,h]=region
          uv.push(u,v,w,v,w,h,u,h)
        }else for(let i=0;i<puntos.length;i++)uv.push(.5,.015625)
      }
      a.set(...puntos[1]).sub(v.set(...puntos[0]))
      b.set(...puntos[2]).sub(v.set(...puntos[0]))
      normal.crossVectors(a,b).normalize()
      const inversa = normal.dot(v.set(...sentido)) < 0
      if (inversa) normal.negate()
      const inicio = p.length / 3
      puntos.forEach(([x,y,z],i) => vertice(x,y,z,normal.x,normal.y,normal.z,tintes[i] ?? tintes[0]))
      for (let i = 1; i < puntos.length - 1; i++) {
        indices.push(inicio,inicio + (inversa?i+1:i),inicio + (inversa?i:i+1))
      }
    }
    function pieza(geo, tinte, x,y,z,sx,sy,sz,rx=0,ry=0,rz=0) {
      matricula.compose(pos.set(x,y,z),q.setFromEuler(e.set(rx,ry,rz)),escala.set(sx,sy,sz))
      normalMatriz.getNormalMatrix(matricula)
      const inicio=p.length/3, {position,normal:ng}=geo.attributes
      if(conMapa)for(let i=0;i<position.count;i++)uv.push(.5,.015625)
      for(let i=0;i<position.count;i++){
        v.fromBufferAttribute(position,i).applyMatrix4(matricula)
        normal.fromBufferAttribute(ng,i).applyNormalMatrix(normalMatriz)
        vertice(v.x,v.y,v.z,normal.x,normal.y,normal.z,tinte)
      }
      for(let i=0;i<geo.index.count;i++)indices.push(inicio+geo.index.getX(i))
    }
    function caja(tinte,x,y,z,sx,sy,sz,rx,ry,rz) {
      pieza(unidad,tinte,x,y,z,sx,sy,sz,rx,ry,rz)
    }
    function terminar() {
      const g = new T.BufferGeometry()
      g.setAttribute('position',new T.Float32BufferAttribute(p,3))
      g.setAttribute('normal',new T.Float32BufferAttribute(n,3))
      g.setAttribute('color',new T.Float32BufferAttribute(c,3))
      if(conMapa)g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
      g.setIndex(indices);g.computeBoundingSphere()
      return g
    }
    return {cara,pieza,caja,terminar}
  }
}

// Una sola lámina lineal para la flota, con paneles de servicio, juntas,
// escurridos verticales y desgaste concentrado en los faldones.
let lamina
export function acabadoBus(T,g){
 if(!lamina){
  const w=1024,h=512,datos=new Uint8Array(w*h*4)
  let semilla=1407
  const azar=()=>((semilla=Math.imul(semilla,1664525)+1013904223)>>>0)/4294967296
  // Las tapas tienen cuatro anchos distintos. El borde iluminado, el
  // burlete y la sombra del cierre sobreviven al filtrado de los mipmaps.
  const cortes=[0,183,368,533,777,1024]
  for(let i=0,tramo=0;i<w;i++){
   if(i===cortes[tramo+1])tramo++
   const j=i-cortes[tramo],ancho=cortes[tramo+1]-cortes[tramo]
   const borde=Math.min(j,ancho-j),x=Math.abs(j-ancho*.5)
   const chorro=azar()**7,polvoRueda=.55+.45*Math.cos(i*Math.PI/128)
   for(let k=0;k<h;k++){
    const y=k/128,bajo=Math.max(0,1-y/1.25)
    const polvo=bajo*(42+azar()*28+polvoRueda*53)+chorro*Math.max(0,1-y/1.6)*32
    let tono=247-polvo-azar()*5
    if(k>=73&&k<=180){
     const orilla=Math.min(borde,k-73,180-k)
     if(orilla===0)tono*=.30
     else if(orilla<3)tono*=.76
     if(k===76||j===3)tono+=31
     if(x<12&&k>=135&&k<=142){
      tono=(x>=10||k===135||k===142)?45:k===141?239:k>=138?101:20
      if(x<2&&k===139)tono=250
     }
     if((borde===7||borde===8)&&(k===81||k===82||k===172||k===173))tono=k%2?26:248
     if(azar()<bajo*.025)tono*=.48
    }
    if(k>=65&&k<73)tono*=.44+.06*(k-65)
    const o=4*(i+w*k)
    datos[o]=Math.min(255,tono)
    datos[o+1]=Math.min(255,tono-3*bajo)
    datos[o+2]=Math.min(255,tono-6*bajo)
    datos[o+3]=255
   }
  }
  lamina=new T.DataTexture(datos,w,h)
  lamina.wrapS=T.RepeatWrapping;lamina.anisotropy=4
  lamina.magFilter=T.LinearFilter;lamina.minFilter=T.LinearMipmapLinearFilter
  lamina.generateMipmaps=true;lamina.needsUpdate=true
 }
 if(!g.attributes.uv){
  const p=g.attributes.position,uv=new Float32Array(p.count*2)
  for(let i=0;i<p.count;i++){
   uv[2*i]=(p.getZ(i)+p.getX(i))/8
   uv[2*i+1]=p.getY(i)/4
  }
  g.setAttribute('uv',new T.BufferAttribute(uv,2))
 }
 return lamina
}
