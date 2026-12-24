// Dibujo por software de la avioneta para revisarla sin tarjeta gráfica:
// búfer de profundidad, texturas, caras traseras descartadas y luz sencilla.
import {png} from './pintura.mjs'
const {tan,min,max,hypot,floor,ceil,sqrt,abs}=Math
const uni=a=>{const l=hypot(...a)||1;return a.map(v=>v/l)},dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cru=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
const srgb=Uint8Array.from({length:4097},(_,i)=>{const c=i/4096;return 255*(c<=.0031308?c*12.92:1.055*c**(1/2.4)-.055)+.5})
const lin=Float32Array.from({length:256},(_,i)=>{const c=i/255;return c<=.04045?c/12.92:((c+.055)/1.055)**2.4})
// piezas: [{pos,nor,uv,col,ind,tex:{px,w,h},brillo,alfa,emite}] ya en el mundo.
export function dibujar(piezas,{ojo,mira,fov=40,orto=0,w=1200,h=750,luz=[.5,.8,-.45],K=2,corte=.02,doble=false,arriba=[0,1,0]}){
 const W=w*K,H=h*K,z=new Float32Array(W*H).fill(1e9),C=new Float32Array(W*H*3)
 const f=uni(mira.map((v,i)=>v-ojo[i])),r=uni(cru(f,arriba)),u=cru(r,f),foc=orto?H/orto:H/2/tan(fov*Math.PI/360),L=uni(luz)
 for(let y=0;y<H;y++){const t=y/H;for(let x=0;x<W;x++){const o=(y*W+x)*3;C[o]=.42+.25*t;C[o+1]=.56+.18*t;C[o+2]=.78+.04*t}}
 let malas=0
 for(const paso of [0,1])for(const p of piezas){
  if((p.alfa?1:0)!==paso)continue
  const {pos,nor,uv,col,ind,tex}=p,n=pos.length/3,S=new Float32Array(n*3)
  for(let i=0;i<n;i++){const d=[pos[i*3]-ojo[0],pos[i*3+1]-ojo[1],pos[i*3+2]-ojo[2]],e=dot(d,f),k=orto?foc:foc/max(e,1e-4);S[i*3]=W/2+dot(d,r)*k;S[i*3+1]=H/2-dot(d,u)*k;S[i*3+2]=e}
  for(let t=0;t<ind.length;t+=3){
   const [a,b,c]=[ind[t],ind[t+1],ind[t+2]]
   if(S[a*3+2]<corte||S[b*3+2]<corte||S[c*3+2]<corte)continue
   const x0=S[a*3],y0=S[a*3+1],x1=S[b*3],y1=S[b*3+1],x2=S[c*3],y2=S[c*3+1],A=(x1-x0)*(y2-y0)-(x2-x0)*(y1-y0)
   if(abs(A)<1e-9||A>0&&!doble)continue
   const X0=max(0,floor(min(x0,x1,x2))),X1=min(W-1,ceil(max(x0,x1,x2))),Y0=max(0,floor(min(y0,y1,y2))),Y1=min(H-1,ceil(max(y0,y1,y2)))
   if(X0>X1||Y0>Y1)continue
   const iz=orto?[1,1,1]:[1/S[a*3+2],1/S[b*3+2],1/S[c*3+2]]
   // Nivel de textura según el tamaño del triángulo en pantalla.
   let lod=0
   if(tex){const ua=Math.abs((uv[b*2]-uv[a*2])*(uv[c*2+1]-uv[a*2+1])-(uv[c*2]-uv[a*2])*(uv[b*2+1]-uv[a*2+1]))*tex.w*tex.h;lod=max(0,min(tex.niveles.length-1,Math.round(.5*Math.log2(max(1,ua/abs(A))))))}
   const T=tex?.niveles[lod]
   for(let y=Y0;y<=Y1;y++)for(let x=X0;x<=X1;x++){
    const px=x+.5,py=y+.5,wa=((x1-px)*(y2-py)-(x2-px)*(y1-py))/A,wb=((x2-px)*(y0-py)-(x0-px)*(y2-py))/A,wc=1-wa-wb
    if(wa<0||wb<0||wc<0)continue
    const q=wa*iz[0]+wb*iz[1]+wc*iz[2],e=orto?wa*S[a*3+2]+wb*S[b*3+2]+wc*S[c*3+2]:1/q,o=y*W+x
    if(e>=z[o]-1e-6)continue
    const ka=wa*iz[0]/q,kb=wb*iz[1]/q,kc=wc*iz[2]/q,m=(arr,i,s)=>ka*arr[a*s+i]+kb*arr[b*s+i]+kc*arr[c*s+i]
    let N=uni([m(nor,0,3),m(nor,1,3),m(nor,2,3)])
    const P=[m(pos,0,3),m(pos,1,3),m(pos,2,3)],V=orto?f.map(v=>-v):uni([ojo[0]-P[0],ojo[1]-P[1],ojo[2]-P[2]])
    if(dot(N,V)<-.35)malas++
    let R=m(col,0,3),G=m(col,1,3),B=m(col,2,3)
    if(T){const U=m(uv,0,2),vv=1-m(uv,1,2),tx=min(T.w-1,max(0,floor(U*T.w))),ty=min(T.h-1,max(0,floor(vv*T.h))),j=(ty*T.w+tx)*3;R*=T.px[j];G*=T.px[j+1];B*=T.px[j+2]}
    if(!p.emite){
     const nl=max(0,dot(N,L)),cielo=.5+.5*N[1],I=[.36*cielo+.13+1.05*nl,.39*cielo+.13+1.0*nl,.46*cielo+.12+.92*nl]
     R*=I[0];G*=I[1];B*=I[2]
     const hh=uni([L[0]+V[0],L[1]+V[1],L[2]+V[2]]),s=max(0,dot(N,hh))**(p.brillo?.[1]??30)*(p.brillo?.[0]??.05)*(nl>0?1:0)
     const nv=max(0,dot(N,V)),fr=(p.espejo??0)+(p.espejo?.25*(1-nv)**4:0),ry=2*nv*N[1]-V[1],env=ry>0?[.45+.2*(1-ry),.58+.15*(1-ry),.80]:[.20,.21,.16]
     R=R*(1-fr)+env[0]*fr+s;G=G*(1-fr)+env[1]*fr+s;B=B*(1-fr)+env[2]*fr+s
    }
    const g=o*3
    if(p.alfa){C[g]=C[g]*(1-p.alfa)+R*p.alfa;C[g+1]=C[g+1]*(1-p.alfa)+G*p.alfa;C[g+2]=C[g+2]*(1-p.alfa)+B*p.alfa}
    else{z[o]=e;C[g]=R;C[g+1]=G;C[g+2]=B}
   }
  }
 }
 const sal=Buffer.alloc(w*h*3)
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)for(let c=0;c<3;c++){let s=0;for(let i=0;i<K;i++)for(let j=0;j<K;j++)s+=min(1,C[((y*K+i)*W+x*K+j)*3+c]);sal[(y*w+x)*3+c]=srgb[floor(s/K/K*4096)]}
 return {png:png(sal,w,h),malas:malas/(K*K)}
}
export function textura(px,w,h){
 const niveles=[{px:Float32Array.from(px,v=>lin[v]),w,h}]
 while(niveles.at(-1).w>8&&niveles.at(-1).h>8){const a=niveles.at(-1),W=a.w>>1,H=a.h>>1,b=new Float32Array(W*H*3);for(let y=0;y<H;y++)for(let x=0;x<W;x++)for(let c=0;c<3;c++)b[(y*W+x)*3+c]=(a.px[(y*2*a.w+x*2)*3+c]+a.px[(y*2*a.w+x*2+1)*3+c]+a.px[((y*2+1)*a.w+x*2)*3+c]+a.px[((y*2+1)*a.w+x*2+1)*3+c])/4;niveles.push({px:b,w:W,h:H})}
 return {niveles,w,h}
}
