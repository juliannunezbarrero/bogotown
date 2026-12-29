// Con aguacero, dos de cada tres peatones de vida.js abren sombrilla. Son un solo dibujo con una fila por persona: la
// matriz sale del grupo del peatón y del lugar de su mano derecha, que se mide una vez (brazos() la deja quieta).
const TOPE=24,RADIO=.54,CAIDA=.17,VARA=.8
const TELAS=[0x1b1c20,0x1b1c20,0x24262c,0x1f2a44,0x1f2a44,0x5b1f28,0x24463c,0x8a2f33,0x2f6078,0xb08a35]
export const llevaSombrilla=q=>q.id%3!==0&&!q.conductor&&!q.guion&&!q.reaccion&&!q.alarma
function geometria(T){
 const pos=[],color=[],cara=(a,b,c,k)=>{pos.push(...a,...b,...c);for(let i=0;i<3;i++)color.push(k,k,k)}
 const N=8,alto=VARA,borde=i=>[Math.cos(i*Math.PI*2/N)*RADIO,alto-CAIDA,Math.sin(i*Math.PI*2/N)*RADIO],medio=i=>borde(i).map((v,j)=>j===1?alto-CAIDA*.3:v*.58)
 for(let i=0;i<N;i++){
  const k=i%2?1:.86
  cara([0,alto,0],medio(i+1),medio(i),k);cara(medio(i),medio(i+1),borde(i+1),k);cara(medio(i),borde(i+1),borde(i),k)
 }
 for(let i=0;i<4;i++){
  const p=j=>[Math.cos((j+.5)*Math.PI/2)*.008,Math.sin((j+.5)*Math.PI/2)*.008],[a,b]=p(i),[c,d]=p(i+1)
  cara([a,-.09,b],[a,alto,b],[c,alto,d],.12);cara([a,-.09,b],[c,alto,d],[c,-.09,d],.12)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(color,3))
 g.computeVertexNormals();return g
}
export function sombrillas(T,scene){
 let malla
 const m=new T.Matrix4(),inversa=new T.Matrix4(),tinta=new T.Color(),una=new T.Vector3(1,1,1),lugar=new T.Vector3(),giro=new T.Quaternion(),ladeo=new T.Quaternion().setFromEuler(new T.Euler(-.24,0,-.2))
 function crear(){
  malla=new T.InstancedMesh(geometria(T),new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.7}),TOPE)
  malla.name='Sombrillas';malla.frustumCulled=false;malla.castShadow=false;malla.count=0
  for(let i=0;i<TOPE;i++)malla.setColorAt(i,tinta.set(TELAS[0]))
  scene.add(malla)
 }
 return {
  actualizar(peatones){
   if(!malla)crear()
   let n=0
   for(let i=0;i<peatones.length;i++){
    const q=peatones[i],si=!!q.g&&llevaSombrilla(q)
    // brazos() cuenta las poses con el brazo arriba: la mano se mide desde la tercera.
    if(!si||!q.g){q.sombrilla=0;q.mano=null;continue}
    q.sombrilla||=1
    if(!q.mano&&q.sombrilla>3&&q.g.visible){
     const h=q.brazos[1].m.matrixWorld.elements
     q.mano=new T.Vector3(h[12],h[13],h[14]).applyMatrix4(inversa.copy(q.g.matrixWorld).invert())
    }
    if(!q.mano||!q.g.visible||q.cobertura.value<.6||n>=TOPE)continue
    lugar.copy(q.mano).multiply(q.g.scale).applyQuaternion(q.g.quaternion).add(q.g.position)
    malla.setMatrixAt(n,m.compose(lugar,giro.copy(q.g.quaternion).multiply(ladeo),una))
    malla.setColorAt(n++,tinta.set(TELAS[(q.id>>>7)%TELAS.length]))
   }
   malla.count=n;malla.visible=n>0
   malla.instanceMatrix.needsUpdate=malla.instanceColor.needsUpdate=true
  },
  quitar(peatones){if(malla)malla.visible=false;for(const q of peatones){q.sombrilla=0;q.mano=null}}
 }
}
