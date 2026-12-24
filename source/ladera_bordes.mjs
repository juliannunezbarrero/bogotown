// Bordes de andén al aire: recorre las piezas de piso ya armadas y busca dónde un andén termina a más de `tope` metros de lo que sigue
// (calzada, pasto, otro andén o el suelo). Devuelve [metros de borde al aire, dónde empieza, peor escalón, lista, cota(x, z)]. Cotas sobre el terreno.
export function bordes(grupos,[x0,x1,z0,z1],altura,mats,{P=.25,tope=.25,dentro=()=>true}={}){
 const {ceil,floor,min,max,round}=Math,nx=round((x1-x0)/P),nz=round((z1-z0)/P),alto=new Float32Array(nx*nz),anden=new Uint8Array(nx*nz),rampa=anden.slice()
 const piso=n=>n==='paving'||n==='pavers'||n==='grass'||n==='road'||n==='concreto'||n==='old'||n==='solid'||n==='cement'||n.startsWith('pielPopular')?1:0
 for(const g of grupos){g.updateMatrixWorld(true);g.traverse(o=>{
  if(!o.isMesh||o.isInstancedMesh)return
  const n=Object.keys(mats).find(k=>mats[k]===o.material)??'',clase=piso(n);if(!clase)return
  const p=o.geometry.attributes.position,ix=o.geometry.index,M=ix?ix.count:p.count,e=o.matrixWorld.elements
  for(let k=0;k<M;k+=3){
   const [A,B,C]=[0,1,2].map(q=>ix?ix.getX(k+q):k+q).map(q=>[p.getX(q)+e[12],p.getY(q)+e[13],p.getZ(q)+e[14]]),D=(B[2]-C[2])*(A[0]-C[0])+(C[0]-B[0])*(A[2]-C[2]);if(Math.abs(D)<1e-5)continue
   // Sólo lo que se pisa: fuera muros, setos y bordillos de canto.
   const nx_=(B[1]-A[1])*(C[2]-A[2])-(B[2]-A[2])*(C[1]-A[1]),nz_=(B[0]-A[0])*(C[1]-A[1])-(B[1]-A[1])*(C[0]-A[0]);if(Math.abs(D)<.8*Math.hypot(nx_,D,nz_))continue
   for(let a=max(0,ceil((min(A[0],B[0],C[0])-x0)/P));a<=min(nx-1,floor((max(A[0],B[0],C[0])-x0)/P));a++)for(let b=max(0,ceil((min(A[2],B[2],C[2])-z0)/P));b<=min(nz-1,floor((max(A[2],B[2],C[2])-z0)/P));b++){
    const x=x0+a*P,z=z0+b*P,w=((B[2]-C[2])*(x-C[0])+(C[0]-B[0])*(z-C[2]))/D,v=((C[2]-A[2])*(x-C[0])+(A[0]-C[0])*(z-C[2]))/D;if(w<0||v<0||w+v>1)continue
    const y=w*A[1]+v*B[1]+(1-w-v)*C[1]-altura(x,z);if(y<.5&&y>alto[a*nz+b]){alto[a*nz+b]=y;rampa[a*nz+b]=n==='paving'||n.startsWith('pielPopular')?0:1}}}})}
 // Los barrios visten el andén con pieles de casas, las mismas de algunas calzadas: se reconoce por la altura, sobre la calzada (0,2 m).
 // Las rampas de adoquín y los umbrales de los garajes suben por su cuenta.
 for(let k=0;k<alto.length;k++)anden[k]=alto[k]>.26&&!rampa[k]?1:0
 let m=0,donde,peor=0;const lista=[]
 // Se mira a medio metro y a 75 cm: el bordillo, que va de canto, ocupa lo primero.
 for(let a=3;a<nx-3;a++)for(let b=3;b<nz-3;b++){const k=a*nz+b;if(!anden[k]||!dentro(x0+a*P,z0+b*P))continue
  for(const d of [2*nz,-2*nz,2,-2]){if(anden[k+d])continue;const s=alto[k]-max(alto[k+d],alto[k+d*1.5]??0);if(s>peor)peor=s;if(s>tope){m+=P;donde??=[x0+a*P,z0+b*P];lista.push([x0+a*P,z0+b*P,s]);break}}}
 return [m,donde,peor,lista,(x,z)=>alto[round((x-x0)/P)*nz+round((z-z0)/P)]]
}
