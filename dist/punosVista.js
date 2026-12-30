// Los dos puños del jugador en primera persona: guardia, vaivén al caminar y golpe alternado.
// Cada puño mira hacia +Z (los nudillos), con el dorso hacia +Y y el pulgar hacia el centro de la vista.
import {mergeGeometries} from './BufferGeometryUtils.js'
const {sin,cos,PI,min,max,exp}=Math
const paso=t=>t<=0?0:t>=1?1:t*t*(3-2*t)
const mezcla=(a,b,t)=>a+(b-a)*t

/** Geometría de una mano; k=1 la derecha, k=-1 la izquierda. Va de espaldas a la cámara: su +X es la izquierda de la vista. */
export function geometriaPuno(T,k,{piel=0xba856a,dorso=0xc58f74,manga=0x293a48}={}){
 k=-k
 const partes=[],v=new T.Vector3(),c=new T.Color(),arriba=new T.Vector3(0,1,0)
 // sombra: qué tanto se oscurece lo que queda hacia abajo o entre dedos.
 function añadir(g,color,sombra=.25){
  const p=g.attributes.position,n=g.attributes.normal,rgb=new Float32Array(p.count*3)
  for(let i=0;i<p.count;i++){
   c.setHex(color).multiplyScalar(1-sombra*(.5-.5*n.getY(i)))
   c.toArray(rgb,i*3)
  }
  g.setAttribute('color',new T.BufferAttribute(rgb,3));g.deleteAttribute('uv');partes.push(g)
 }
 const bola=(color,x,y,z,a,b,d,giro=0,s)=>{
  const g=new T.SphereGeometry(1,14,10).scale(a,b,d)
  // La normal de una esfera aplastada no es la de la esfera.
  g.computeVertexNormals()
  añadir(g.rotateX(giro).translate(x,y,z),color,s)
 }
 // Tramo redondo entre dos puntos, con su punta redondeada en cada extremo.
 function hueso(color,a,b,r1,r2=r1,s){
  const A=new T.Vector3(...a),B=new T.Vector3(...b),eje=B.clone().sub(A),L=eje.length(),perfil=[]
  for(let i=0;i<=4;i++)perfil.push(new T.Vector2(max(1e-4,r1*sin(i*PI/8)),-r1*cos(i*PI/8)))
  for(let i=0;i<=4;i++)perfil.push(new T.Vector2(max(1e-4,r2*cos(i*PI/8)),L+r2*sin(i*PI/8)))
  añadir(new T.LatheGeometry(perfil,12).applyQuaternion(new T.Quaternion().setFromUnitVectors(arriba,eje.normalize())).translate(...a),color,s)
 }
 // Palma y dorso.
 bola(piel,0,-.006,.034,.044,.029,.056)
 bola(dorso,.001*k,.005,.05,.043,.024,.043,.12)
 // Cuatro dedos: nudillo, falange que baja por el frente y la que vuelve hacia la palma.
 for(let i=0;i<4;i++){
  const x=-k*(.0325-.0212*i),alto=[.012,.0145,.012,.006][i],z=[.083,.087,.083,.074][i],r=[.0118,.0122,.0116,.0104][i]
  hueso(dorso,[x*.8,alto+.002,z-.045],[x,alto,z],r*.8,r*1.04,.2)
  hueso(piel,[x,alto-.004,z+.004],[x,alto-.036,z+.009],r,r*.97,.45)
  hueso(piel,[x,alto-.038,z+.006],[x*.96,alto-.043,z-.031],r*.95,r*.86,.5)
 }
 // El pulgar cruza por delante de los dedos.
 hueso(piel,[-k*.03,-.012,.022],[-k*.05,-.018,.057],.0165,.0135,.3)
 hueso(dorso,[-k*.05,-.018,.057],[-k*.031,-.031,.093],.0132,.0108,.3)
 bola(0xd9a994,-k*.0275,-.0245,.0985,.0066,.0036,.0085,.5,.1)
 // Muñeca, antebrazo que engruesa hacia el codo y la manga con su dobladillo.
 hueso(piel,[0,-.004,.0],[k*.012,-.012,-.12],.0275,.036,.3)
 hueso(piel,[k*.012,-.012,-.12],[k*.03,-.026,-.27],.036,.04,.3)
 hueso(manga,[k*.028,-.024,-.225],[k*.05,-.045,-.46],.0475,.058,.4)
 const aro=new T.TorusGeometry(.046,.0048,8,20).lookAt(v.set(k*.094,-.09,-1)).translate(k*.0278,-.0238,-.222)
 añadir(aro,manga,.55)
 return mergeGeometries(partes)
}

export function punosVista(T,camera){
 const base=new T.Group(),material=new T.MeshStandardMaterial({vertexColors:true,roughness:.68})
 base.name='Puños en primera persona';base.visible=false;camera.add(base)
 const manos=[1,-1].map(k=>{const m=new T.Mesh(geometriaPuno(T,k),material);m.name=k>0?'Puño derecho':'Puño izquierdo';base.add(m);return {k,m}})
 let tiempo=0,marcha=0,alerta=0,subir=0
 return {
  /** Piel y manga de la persona que lleva el jugador. */
  vestir(colores){for(const {k,m} of manos){m.geometry.dispose();m.geometry=geometriaPuno(T,k,colores)}},
  mover({visible,ataque=-1,combo=0,velocidad=0,dt=1/60}){
   base.visible=!!visible
   if(!visible){subir=0;return}
   dt=min(.1,dt)
   tiempo+=dt*(5+max(0,velocidad)*1.8)
   marcha+=(paso(velocidad/4.8)-marcha)*(1-exp(-dt*12))
   // Después de pegar, la guardia queda arriba un momento y luego baja.
   alerta=ataque>=0?2.4:max(0,alerta-dt)
   subir+=((alerta>0?1:0)-subir)*(1-exp(-dt*(alerta>0?16:4)))
   const ancho=min(1,camera.aspect/1.05),t=ataque
   for(const {k,m} of manos){
    const pega=t>=0&&(combo?1:-1)===k
    // Toma impulso, sale recto al centro de la mira y vuelve.
    const atras=pega?paso(t/.12)*(1-paso((t-.12)/.14)):0
    const golpe=pega?paso((t-.12)/.25)*(1-paso((t-.46)/.42)):0
    const cubre=t>=0&&!pega?paso(t/.2)*(1-paso((t-.6)/.4)):0
    const fase=tiempo+(k>0?0:PI*.5)
    m.position.set(
     k*mezcla(mezcla(.215,.175,subir)*mezcla(.62,1,ancho),.02,golpe)-k*.02*cubre+.012*marcha*sin(tiempo),
     mezcla(mezcla(-.29,-.2,subir),-.09,golpe)+.03*cubre+.004*sin(tiempo*.33+k)+.017*marcha*cos(fase*2)*(1-golpe),
     mezcla(mezcla(-.5,-.49,subir)-(k<0?.045:0),-.74,golpe)+.075*atras+.03*cubre)
    // En guardia el pulgar mira arriba; al pegar la mano gira y el dorso queda arriba.
    m.rotation.set(-mezcla(mezcla(.7,.92,subir),.3,golpe),PI-k*mezcla(-.24,-.1,golpe),k*mezcla(.62,.08,golpe)+.03*marcha*sin(tiempo),'YXZ')
   }
  }
 }
}
