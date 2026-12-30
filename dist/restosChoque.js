// Chispas o cascotes en el punto del choque, con polvo, para que se vea contra
// qué fue. La cámara va detrás: tienen que asomar por encima del capó.
// Una sola nube de puntos para todos los golpes, sin objetos nuevos por cuadro.
const {sin,cos,min,max,PI}=Math
const total=96,vida=.95,lejos=-1e4
// Golpe en m/s: el efecto llega entero a 80 km/h. Un toque de menos de 15 suelta unas chispas, sin polvo.
const entero=22,seco=4.2
const parte=(fuerza,desde)=>max(0,min(1,(fuerza-desde)/(entero-desde)))
// humo: humoCompartido de desgaste.js.
export function crearRestos(T,scene,humo){
 const lugar=new T.BufferAttribute(new Float32Array(total*3).fill(lejos),3).setUsage(T.DynamicDrawUsage)
 const color=new T.BufferAttribute(new Float32Array(total*4),4).setUsage(T.DynamicDrawUsage)
 const vel=new Float32Array(total*3),edad=new Float32Array(total).fill(vida),piso=new Float32Array(total),peso=new Float32Array(total)
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',lugar);geo.setAttribute('color',color)
 // Redondas y de borde suave: un punto sin imagen es un cuadrado y parecía confeti.
 const lado=16,disco=new Uint8Array(lado*lado*4).fill(255)
 for(let i=0;i<lado*lado;i++)disco[4*i+3]=255*max(0,min(1,1.9-2*Math.hypot(i%lado-7.5,(i/lado|0)-7.5)/7.5))
 const punta=new T.DataTexture(disco,lado,lado);punta.magFilter=punta.minFilter=T.LinearFilter;punta.needsUpdate=true
 const nube=new T.Points(geo,new T.PointsMaterial({size:.085,map:punta,vertexColors:true,transparent:true,depthWrite:false}))
 nube.name='Restos del choque';nube.frustumCulled=false;nube.visible=false
 scene.add(nube)
 const punto=new T.Vector3(),polvo=humo(T,scene)
 let turno=0,resta=0,serie=0,estreno=false
 return {
  nube,
  // Durante la carga quedan visibles sin nada que mostrar, para que su programa se enlace ahí y no en el primer choque: en un celular
  // sin enlace en paralelo esa espera era un tirón.
  estrenar(si){estreno=nube.visible=si;if(polvo.mesh)polvo.mesh.visible=si},
  // g: {x,z,nx,nz,auto}, con la normal hacia el carro que se maneja.
  soltar(g,y,fuerza){
   const n=4+Math.round(32*parte(fuerza,2.3)),denso=parte(fuerza,seco)
   for(let k=0,m=Math.round(14*denso);k<m;k++){
    const s=++serie*2.39996
    punto.set(g.x+g.nx*.1-g.nz*.55*sin(s),y+.3+.8*Math.random(),g.z+g.nz*.1+g.nx*.55*sin(s))
    polvo.emitir(nube,punto,(g.auto?.55:.3)*(.6+.4*denso),s)
   }
   resta=2.6
   for(let k=0;k<n;k++){
    const i=turno++%total,abre=(Math.random()-.5)*PI*.9,u=g.nx*cos(abre)-g.nz*sin(abre),w=g.nx*sin(abre)+g.nz*cos(abre)
    const v=(g.auto?1.6:.7)*(.5+Math.random())*(1+fuerza*.09)
    lugar.setXYZ(i,g.x+u*.06,y+(Math.random()-.5)*.35,g.z+w*.06)
    vel[3*i]=u*v;vel[3*i+1]=(g.auto?2.4:2)+2.6*Math.random();vel[3*i+2]=w*v
    edad[i]=Math.random()*.18;piso[i]=y-.5;peso[i]=g.auto?9.8:8
    // La imagen final aclara los colores: un amarillo pálido salía blanco.
    if(g.auto){const c=Math.random();color.setXYZW(i,1,.2+.22*c,.015+.03*c,1)}
    else{const c=.1+.12*Math.random();color.setXYZW(i,c,c*.94,c*.84,1)}
   }
   color.needsUpdate=lugar.needsUpdate=nube.visible=true
  },
  // El motor roto de una moto tirada: una bocanada por llamada.
  humear(x,y,z,denso){
   punto.set(x,y,z);polvo.emitir(nube,punto,denso,++serie*2.39996);resta=2.6
  },
  mover(dt,p){
   if(estreno)return
   if(resta>0){resta-=dt;polvo.animar(dt,p)}
   if(!nube.visible)return
   let vivos=0
   for(let i=0;i<total;i++){
    if(edad[i]>=vida)continue
    edad[i]+=dt
    if(edad[i]>=vida){lugar.setY(i,lejos);continue}
    vivos++;color.setW(i,min(1,2.2*(1-edad[i]/vida)))
    vel[3*i+1]-=peso[i]*dt
    lugar.setXYZ(i,lugar.getX(i)+vel[3*i]*dt,max(piso[i],lugar.getY(i)+vel[3*i+1]*dt),lugar.getZ(i)+vel[3*i+2]*dt)
   }
   lugar.needsUpdate=color.needsUpdate=true;nube.visible=vivos>0
  }
 }
}
