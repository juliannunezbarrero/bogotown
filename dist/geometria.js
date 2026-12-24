// Geometría de fachada · metros, Y vertical, Z hacia la calle. Reutilizable por receta.
const rgb = new Map();
function bytes(hex){
  if(!rgb.has(hex))rgb.set(hex,hex.match(/../g).map(c=>{
    let x=parseInt(c,16)/255;
    return Math.round(255*(x<=.04045?x/12.92:((x+.055)/1.055)**2.4))
  }));
  return rgb.get(hex)
}
const caras=[[4,5,7,6],[1,0,2,3],[0,4,6,2],[5,1,3,7],[6,7,3,2],[0,1,5,4]];
export function construir([id,x,y,z,width,height,depth],mid,close) {
 const mesh=Array.from({length:close?3:2},()=>({p:[],n:[],c:[],i:[]}));
 let seed=mid?.semilla||1;
 const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 // Calibración del acceso en la carrera 16. Las dos jardineras centrales
 // y el vestíbulo tienen ejes distintos del eje estructural de la torre.
 let region=0
 function alinear([u,v,t]){
   if(!region)return [u,v,t-1.32]
   const jardin=region===2
   if(u>5.2)u=9.35+(u-5.2)*.58
   else if(jardin&&u< -11.35)u-=.64
   else if(!jardin&&u< -5.2)u=-1.05+(u+5.2)*1.424
   else u+=4.15
   return [u,v,jardin?t*.975-.27:t-1.32]
 }
 function quad(verts,col,mat=0){
   emitir(verts.map(alinear),bytes(col),mat)
 }
 function emitir(verts,c,mat){
   const a=mesh[+(mat===2||mat===3)],j=a.p.length/3;
   const A=verts[0],B=verts[1],C=verts[2];
   const u=B[0]-A[0],v=B[1]-A[1],w=B[2]-A[2],s=C[0]-A[0],t=C[1]-A[1],r=C[2]-A[2];
   const x=v*r-w*t,y=w*s-u*r,z=u*t-v*s,k=Math.hypot(x,y,z);
   const nx=Math.round(127*(x/k)),ny=Math.round(127*(y/k)),nz=Math.round(127*(z/k));
   for(const p of verts){a.p.push(p[0],p[1],p[2]);a.n.push(nx,ny,nz);a.c.push(c[0],c[1],c[2])}
   a.i.push(j,j+1,j+2);if(verts.length===4)a.i.push(j,j+2,j+3);
 }
 function rect(x,y,z,w,h,c,mat=0,angle=0){
   const dx=w*.5*Math.cos(angle),dz=w*.5*Math.sin(angle);
   quad([[x-dx,y-h/2,z-dz],[x+dx,y-h/2,z+dz],[x+dx,y+h/2,z+dz],[x-dx,y+h/2,z-dz]],c,mat);
 }
 function box(x,y,z,w,h,d,c,mat=0,angle=0,tilt=0,mask=63){
   const co=Math.cos(angle),si=Math.sin(angle),a=Math.cos(tilt),b=Math.sin(tilt);
   // Cada esquina se alinea una vez aunque se comparta entre tres caras.
   const p=[],color=bytes(c);
   for(let n=0;n<8;n++){
    const u=n&1?w/2:-w/2,v=n&2?h/2:-h/2,t=n&4?d/2:-d/2,l=u*a-v*b;
    p.push(alinear([x+co*l-si*t,y+u*b+v*a,z+si*l+co*t]))
   }
   for(let k=0;k<6;k++)if(mask&(1<<k)){
     const f=caras[k]
     emitir([p[f[0]],p[f[1]],p[f[2]],p[f[3]]],color,mat)
   }
 }
 function post([x,y,z,u,v,w,r,c,mat]){
   for(let i=0;i<10;i++){
     const a=i*Math.PI*.2,b=a+Math.PI*.2;
     const px=r*Math.sin(a),pz=r*Math.cos(a),qx=r*Math.sin(b),qz=r*Math.cos(b);
     quad([[x+px,y,z+pz],[x+qx,y,z+qz],[u+qx,v,w+qz],[u+px,v,w+pz]],c,mat);
   }
 }
 function finish(){
   return mesh.map(a=>({p:new Float32Array(a.p),n:new Int8Array(a.n),c:new Uint8Array(a.c),
       i:a.p.length/3>65535?new Uint32Array(a.i):new Uint16Array(a.i)}));
 }
 if(!mid){
  box(0,height*.433,-depth*.5,width,height*.866,depth+2.7,'8a9195');
  box(0,height*.933,-depth*.5,width*.91,height*.134,depth,'a6abad');
  for(let k=1;k<=10;k++)rect(0,k*height*.086,1.37,width,.24,'d7d5d1');
  return finish();
 }
 const {alt,paso,pisos,ret,frente,tramos,pal,jardines,sello}=mid;
 const [white,blue,glass,dark,wood,red,green]=pal;
 function windowRow(cx,Y,Z,span,n,lit){
   const shade=['344453','c1bfbb','b0afac','36414b','a7adb0','5d6b79','b7b6ae','273643'];
   // En el nivel medio una sola hoja cubre la hilera en su plano real.
   // El volumen de la torre ya hace de fondo tras el vidrio.
   if(!close){rect(cx,Y,Z,span,2.85,lit?'82909d':'586775',2);return}
   for(let i=0;i<n;i++){
    let x=cx+span*((i+.5)/n-.5);
    const blind=shade[Math.floor(rnd()*shade.length)];
    const down=rnd()<.42?2.85:.3+rnd()*2.18;
    rect(x,Y,Z-.25,span/n+.004,2.91,'1f2c36');
    if(Y<5.6){
     rect(x,Y+1.01,Z+.034,span/n,.057,'252b30');
     if(down>2.7)for(let j=-3;j<=3;j++)rect(x+j*.146,Y,Z-.093,.03,2.76,'9e9f9e');
    }
    rect(x,Y+(2.84-down)*.5,Z-.125,span/n,down,blind);
    rect(x,Y,Z,span/n,2.85,glass,2);
   }
   for(let i=0;i<=n;i++)rect(cx+span*(i/n-.5),Y,Z+.02,.048,2.84,dark);
   for(const k of [-1,1])rect(cx,Y+k*1.393,Z+.022,span,.052,dark);
 }
 for(let k=1;k<=pisos;k++){
   const y=alt+(k-1)*paso,off=Math.max(0,k-ret[0]+1),w=width-off*ret[2],z=frente-off*ret[1];
   const s=w/30;
   box(0,y+1.415,z-4.1,w,2.994,5.2,blue,0,0,0,15);
   box(0,y-.066,z-1.61,w,.184,1.32,white,0,0,0,61);
   if(k===1){
    windowRow(0,y+1.42,z-1.05,w,24,true);
    box(0,y-.05,z-.55,w,.175,1.22,white);
    rect(0,y+.555,z,w,1,glass,3);
    rect(0,y+1.076,z+.02,w,.053,dark);
    for(let i=-10;i<=10;i++)rect(i*(w-.09)/20,y+.54,z+.02,.028,1.08,dark);
    for(const x of [-11.12,-4.99,5.2,11.2])box(x,y+1.42,z-.43,.125,2.84,1.18,white,0,0,0,13);
    continue
   }
   for(const side of [-1,1]){
    let start=0;
    for(const [end,d,n,a] of tramos){
      const x=side*(start+end)*s*.5,span=(end-start)*s,ang=side*a;
      windowRow(x,y+1.42,z+d,span,n,d>=0);
      if(d>=0){
        box(x,y-.06,z-.437,span,.2,1.1,white,0,0,0,61);
        for(const edge of [-1,1])box(x+edge*(span-.1)/2,y+1.42,z-.652,.12,2.91,1.55,white,0,0,0,13)
      }else{
        const cz=z-(a>0?.44:.07),width=span/Math.cos(a);
        box(x,y-.06,cz,width,.18,.143,white,0,ang,0,49);
        const L=x-span/2,R=x+span/2,zl=cz-span/2*Math.tan(ang),zr=cz+span/2*Math.tan(ang);
        quad([[L,y+.025,z-1.33],[L,y+.025,zl],[R,y+.025,zr],[R,y+.025,z-1.33]],white);
        quad([[L,y-.151,z-1.33],[R,y-.151,z-1.33],[R,y-.151,zr],[L,y-.151,zl]],'b2b3ae');
        rect(x,y+.55,cz,width,.997,glass,3,ang);
        rect(x,y+1.07,cz+.026,width,.055,dark,0,ang);
        if(close)rect(x,y+.55,cz+.021,.028,1.05,dark,0,ang)
      }
      start=end
    }
    box(side*(w/2-.09),y+1.413,z-.881,.18,2.96,1.97,white,0,0,0,13)
   }
   if(off>0)box(0,y-.17,z+.25,w,.16,1.85,white)
 }
 box(0,height-1.68,-3.7,27.12,.23,5.89,white);
 box(0,height-.8,-4.13,12.8,1.6,3.47,'c7c9c3');
 region=1
 if(!close){
   // Agrupar los ocho fijos de la entrada en dos alas. La puerta queda
   // 18 cm detrás de ellas, por delante del fondo del vestíbulo.
   box(0,alt/2,-3.25,width,alt,5.96,'383c41');
   rect(-3.17,1.52,0,3.921,2.97,glass,2);
   rect(-.72,1.52,-.18,.931,2.97,glass,2);
   rect(3.14,1.52,0,3.941,2.97,glass,2);
   box(0,alt-.19,.835,width,.38,1.52,white);
   for(const side of [-1,1])rect(side*9.65,1.55,.01,8.8,3,wood);
   region=2
   for(const [x,w] of jardines)box(x,.259,2.39,w,.518,3.72,green);
   for(let i=0;i<sello[1];i++){
     const x=sello[0]+i*sello[2];
     for(const k of [-1,1]){
       rect(x+.42*k,1.35,3.22,.095,.96,red);
       rect(x,1.35+.419*k,3.22,.87,.095,red)
     }
   }
   rect(2.32,.8,3.86,4.56,.43,dark);
   return finish()
 }
 // Detalles exclusivos de la primera planta. Las piezas están cuantizadas en milímetros.
 const b=close.b;
 // La jardinera se identifica por su base de ladrillo. El resto del
 // inventario incluye la escultura y las letras tridimensionales.
 const maceta=b[6].indexOf(close.p.indexOf('74685c'))
 for(let i=0;i<b[0].length;i++){
   if(i===maceta)region=2
   const v=b.map(c=>c[i]);
   const p=v.slice(0,6).map(q=>q*.001)
   const puerta=region===1&&p[0]<-6&&p[2]<-1.9&&p[4]<3.12
   if(puerta)p[2]-=1.54
   box(...p,puerta&&p[0]<-8?'362629':close.p[v[6]],v[7],v[8]*.0001,v[9]*.0001);
 }
 region=1
 for(const v of close.v)rect(...v);
 for(const v of close.r)post(v);
 region=2
 // Setos cerca del ojo. El follaje utiliza la misma textura que los árboles y
 // se agrupa en una malla sólo cuando se pide el nivel de acceso. Cada rama
 // se proyecta en una dirección distinta, con hojas más oscuras en la base.
 const follaje=mesh[2]
 const palidas=['bed679','e0e885','c6df81','cade91'],oscuras=['829966','8fb37a','a8ba72','a1bf88']
 function rama(u,v,h,largo,ancho,a,inclinacion,c){
  const x=Math.cos(a)*ancho,z=Math.sin(a)*ancho
  const X=u-inclinacion*z,Z=v+inclinacion*x
  const k=follaje.p.length/3
  const pos=[[u-x,h,v-z],[u+x,h,v+z],[X+x,h+largo,Z+z],[X-x,h+largo,Z-z]]
  for(let i=0;i<4;i++){
   follaje.p.push(...alinear(pos[i]))
   follaje.n.push(0,127,0)
   for(const valor of c)follaje.c.push(i<2?Math.round(valor*.25):valor)
  }
  follaje.i.push(k,k+1,k+2,k,k+2,k+3)
 }
 for(const [x,z,w,d,top,base,col] of close.j){
   const clara=col==='98a240'||col==='92a044'
   const bajo=top-.122, lado=clara?palidas:oscuras
   box(x,(bajo+base)*.5,z,w-.094,bajo-base,d-.09,clara?'546a32':'364528',7)
   // Extender las ramas también hacia los costados para tapar el núcleo.
   const n=Math.ceil(w/.208),m=Math.ceil(d/.21)
   for(let i=0;i<n;i++)for(let j=0;j<m;j++){
    const u=x+w*((i+.32+rnd()*.36)/n-.5),v=z+d*((j+.38+rnd()*.24)/m-.5)
    const borde=i===0||i===n-1||j===0||j===m-1
    const h=borde?base+.004:bajo-.062
    const altura=top-h+rnd()*.10+.025
    const a=rnd()*Math.PI*2
    rama(u,v,h,altura,.196+rnd()*.092,a,rnd()*1.19-.55,bytes(lado[Math.floor(rnd()*4)]))
    if(borde||rnd()>.74)rama(u,v,h,altura*.96,.189+rnd()*.066,a+1.42,rnd()*.67-.33,bytes(lado[Math.floor(rnd()*4)]))
   }
 }
 return finish()
}

