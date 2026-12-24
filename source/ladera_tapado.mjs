// Metros cuadrados de calzada y andén que quedan debajo de una lámina de pasto, en las vías dadas y dentro de una celda ya armada.
// Lo usan prueba_montearroyo.mjs y prueba_bosqueMedina.mjs: en la ladera, la mancha de bosque asomaba hasta 40 cm sobre la calzada.
export function tapado(g,vias,c,altura,mats,P=.5){
 const {ceil,floor,min,max,hypot}=Math,[i,j]=c.split('_').map(Number),seg=(x,z,a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return hypot(x-a[0]-u*t,z-a[1]-v*t)}
 const X0=i*256-128,Z0=j*256-243,N=256/P,alto=new Float32Array(N*N).fill(-9),pasto=alto.slice(),cerca=new Uint8Array(N*N)
 for(const [w,l] of vias)for(let k=1;k<l.length;k++){const [a,b]=[l[k-1],l[k]],r=w+2.2;for(let p=max(0,ceil((min(a[0],b[0])-r-X0)/P));p<=min(N-1,floor((max(a[0],b[0])+r-X0)/P));p++)for(let q=max(0,ceil((min(a[1],b[1])-r-Z0)/P));q<=min(N-1,floor((max(a[1],b[1])+r-Z0)/P));q++)if(!cerca[p*N+q]&&seg(X0+p*P,Z0+q*P,a,b)<r)cerca[p*N+q]=1}
 const vial=new Set(['road','paving','pavers']),verdes=new Set(['grass'])
 g.updateMatrixWorld(true);g.traverse(o=>{
  if(!o.isMesh||o.isInstancedMesh)return
  const n=Object.keys(mats).find(k=>mats[k]===o.material)??'',capa=verdes.has(n)?pasto:vial.has(n)||n.startsWith('pielPopular')?alto:null;if(!capa)return
  const p=o.geometry.attributes.position,ix=o.geometry.index,M=ix?ix.count:p.count,e=o.matrixWorld.elements
  for(let k=0;k<M;k+=3){
   const [A,B,C]=[0,1,2].map(q=>ix?ix.getX(k+q):k+q).map(q=>[p.getX(q)+e[12],p.getY(q)+e[13],p.getZ(q)+e[14]]),D=(B[2]-C[2])*(A[0]-C[0])+(C[0]-B[0])*(A[2]-C[2]);if(Math.abs(D)<1e-6)continue
   for(let a=max(0,ceil((min(A[0],B[0],C[0])-X0)/P));a<=min(N-1,floor((max(A[0],B[0],C[0])-X0)/P));a++)for(let b=max(0,ceil((min(A[2],B[2],C[2])-Z0)/P));b<=min(N-1,floor((max(A[2],B[2],C[2])-Z0)/P));b++){
    if(!cerca[a*N+b])continue;const x=X0+a*P,z=Z0+b*P,w=((B[2]-C[2])*(x-C[0])+(C[0]-B[0])*(z-C[2]))/D,v=((C[2]-A[2])*(x-C[0])+(A[0]-C[0])*(z-C[2]))/D;if(w<0||v<0||w+v>1)continue
    const y=w*A[1]+v*B[1]+(1-w-v)*C[1]-altura(x,z);if(y<.7&&y>capa[a*N+b])capa[a*N+b]=y}}})
 let m=0,donde;for(let k=0;k<N*N;k++)if(alto[k]>-1&&pasto[k]>alto[k]+.005){m+=P*P;donde??=[X0+floor(k/N)*P,Z0+k%N*P]}
 return [m,donde]
}
