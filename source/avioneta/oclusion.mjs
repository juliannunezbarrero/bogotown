// Oclusión ambiental por rayos en CPU, con un árbol de cajas.
const {min,max,sqrt,cos,sin,PI,floor,abs}=Math
export function oclusion(t,{rayos=40,alcance=.75}={}){
 const n=t.length/9,orden=Uint32Array.from({length:n},(_,i)=>i),cen=new Float32Array(n*3)
 for(let i=0;i<n;i++)for(let a=0;a<3;a++)cen[i*3+a]=(t[i*9+a]+t[i*9+3+a]+t[i*9+6+a])/3
 const caja=[],hijo=[] // caja: 6 por nodo; hijo: [izquierda o -1, desde, cuántos]
 const armar=(a,b)=>{
  const k=hijo.length/3,c=[1e9,1e9,1e9,-1e9,-1e9,-1e9],e=[1e9,1e9,1e9,-1e9,-1e9,-1e9]
  for(let q=a;q<b;q++){const i=orden[q];for(let v=0;v<9;v++){const x=t[i*9+v],d=v%3;if(x<c[d])c[d]=x;if(x>c[d+3])c[d+3]=x}for(let d=0;d<3;d++){const x=cen[i*3+d];if(x<e[d])e[d]=x;if(x>e[d+3])e[d+3]=x}}
  caja.push(...c);hijo.push(-1,a,b-a)
  if(b-a>5){
   let d=0;for(let i=1;i<3;i++)if(e[i+3]-e[i]>e[d+3]-e[d])d=i
   const s=orden.slice(a,b).sort((p,q)=>cen[p*3+d]-cen[q*3+d]);orden.set(s,a);const m=(a+b)>>1
   armar(a,m);hijo[k*3]=armar(m,b)
  }
  return k
 }
 armar(0,n)
 const C=Float32Array.from(caja),H=Int32Array.from(hijo),pila=new Int32Array(64)
 // Distancia al primer triángulo; el orden no importa porque se busca el mínimo.
 function rayo(ox,oy,oz,dx,dy,dz,lim){
  const ix=1/(dx||1e-9),iy=1/(dy||1e-9),iz=1/(dz||1e-9);let s=0,mejor=lim;pila[s++]=0
  while(s){
   const k=pila[--s],c=k*6
   const x1=(C[c]-ox)*ix,x2=(C[c+3]-ox)*ix,y1=(C[c+1]-oy)*iy,y2=(C[c+4]-oy)*iy,z1=(C[c+2]-oz)*iz,z2=(C[c+5]-oz)*iz
   const a=max(min(x1,x2),min(y1,y2),min(z1,z2),0),b=min(max(x1,x2),max(y1,y2),max(z1,z2),mejor)
   if(a>b)continue
   if(H[k*3]>=0){pila[s++]=H[k*3];pila[s++]=k+1;continue}
   for(let q=H[k*3+1],f=q+H[k*3+2];q<f;q++){
    const i=orden[q]*9,ax=t[i],ay=t[i+1],az=t[i+2],ex=t[i+3]-ax,ey=t[i+4]-ay,ez=t[i+5]-az,fx=t[i+6]-ax,fy=t[i+7]-ay,fz=t[i+8]-az
    const px=dy*fz-dz*fy,py=dz*fx-dx*fz,pz=dx*fy-dy*fx,det=ex*px+ey*py+ez*pz
    if(abs(det)<1e-12)continue
    const inv=1/det,tx=ox-ax,ty=oy-ay,tz=oz-az,u=(tx*px+ty*py+tz*pz)*inv
    if(u<0||u>1)continue
    const qx=ty*ez-tz*ey,qy=tz*ex-tx*ez,qz=tx*ey-ty*ex,v=(dx*qx+dy*qy+dz*qz)*inv
    if(v<0||u+v>1)continue
    const d=(fx*qx+fy*qy+fz*qz)*inv;if(d>1e-4&&d<mejor)mejor=d
   }
  }
  return mejor
 }
 const dirs=Array.from({length:rayos},(_,i)=>{const r=sqrt((i+.5)/rayos),a=i*2.399963;return [r*cos(a),r*sin(a),sqrt(1-r*r)]})
 return {rayo,tapado([x,y,z],[a,b,c]){
  const q=abs(c)<.9?[0,0,1]:[1,0,0];let ux=q[1]*c-q[2]*b,uy=q[2]*a-q[0]*c,uz=q[0]*b-q[1]*a;const l=sqrt(ux*ux+uy*uy+uz*uz);ux/=l;uy/=l;uz/=l
  const vx=b*uz-c*uy,vy=c*ux-a*uz,vz=a*uy-b*ux;let s=0
  for(const [p,r,w] of dirs){const d=rayo(x+a*.003,y+b*.003,z+c*.003,ux*p+vx*r+a*w,uy*p+vy*r+b*w,uz*p+vz*r+c*w,alcance);if(d<alcance)s+=(1-d/alcance)**.8}
  return s/rayos
 }}
}
