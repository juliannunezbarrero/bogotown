// Vértices de la suela de cada pie del protagonista, para las pruebas y
// medir_carrera.mjs. casual-man trae la suela como malla aparte
// (Casual_Man_7); una persona realista es una sola malla y su suela son los
// vértices que siguen al hueso Foot_ a menos de 3 cm del piso en reposo.
export function suelas(raiz){
 const vieja=raiz.getObjectByName('Casual_Man_7'),lados=[[],[]]
 if(vieja){
  const p=vieja.geometry.attributes.position
  for(let i=0;i<p.count;i++)lados[p.getX(i)>0?0:1].push(i)
  return {malla:vieja,lados}
 }
 const malla=raiz.getObjectByProperty('isSkinnedMesh',true)
 const {position:p,skinIndex:s,skinWeight:w}=malla.geometry.attributes
 for(const [l,lado] of ['L','R'].entries()){
  const j=malla.skeleton.bones.findIndex(b=>b.name==='Foot_'+lado)
  for(let i=0;i<p.count;i++){
   let suma=0
   for(let c=0;c<4;c++)if(s.getComponent(i,c)===j)suma+=w.getComponent(i,c)
   if(suma>=.5&&p.getY(i)<.03)lados[l].push(i)
  }
 }
 return {malla,lados}
}

// Altura mínima en el mundo de unos vértices, con piel y morph targets.
export function alturaMinima(T,malla,indices){
 const v=new T.Vector3()
 let y=Infinity
 for(const i of indices)y=Math.min(y,malla.localToWorld(malla.getVertexPosition(i,v)).y)
 return y
}
