// Separadores de pasto de una avenida ancha y su andén de ladrillo, con las respuestas que pide ciudad.js (`separadorVerde` y
// `sinPintar`). Los contornos vienen crecidos 0,5 m a cada lado: contornos entre dos calzadas, bandas junto a TransMilenio.
// medio: la avenida cada 40 m desde x0 hacia el occidente, [x, z del centro, medio ancho hasta el andén de afuera].
const {floor,hypot,max,min}=Math
export function crearSeparador({contornos,bandas,medio,x0}){
 const islas=[...contornos,...bandas],cajas=islas.map(r=>{let a=1e9,b=-1e9,c=1e9,d=-1e9;for(let i=0;i<r.length;i+=2){a=min(a,r[i]);b=max(b,r[i]);c=min(c,r[i+1]);d=max(d,r[i+1])}return [a,b,c,d]})
 const enIsla=(r,x,z)=>{let s=false;for(let i=0,j=r.length-2;i<r.length;j=i,i+=2){const a=r[i],c=r[i+1],e=r[j],g=r[j+1];if((c>z)!==(g>z)&&x<(e-a)*(z-c)/(g-c)+a)s=!s}return s}
 // Cuánto entra el pasto desde el sardinel: medio separador entre dos calzadas, todo el ancho en una banda.
 const verde=(x,z)=>{
  for(let n=0;n<islas.length;n++){
   const [a,b,c,d]=cajas[n],r=islas[n];if(x<a||x>b||z<c||z>d||!enIsla(r,x,z))continue
   let lo=-1e9,hi=1e9,k=0;for(let i=0,j=r.length-2;i<r.length;j=i,i+=2)if((r[i]>x)!==(r[j]>x)){const t=(x-r[i])/(r[j]-r[i]),q=r[i+1]+(r[j+1]-r[i+1])*t;if(q<=z&&q>lo){lo=q;k=(r[j+1]-r[i+1])/(r[j]-r[i])}if(q>z)hi=min(hi,q)}
   const ancho=(hi-lo)/hypot(1,k)-1;return min(2.57,max(.36,n<contornos.length?ancho/2+.06:ancho))
  }
  return 0
 }
 const enAvenida=(x,z)=>{const i=floor((x0-x)/40),a=medio[i],b=medio[i+1];if(!a||!b)return [1e9,0];const t=(a[0]-x)/40;return [Math.abs(z-a[1]-(b[1]-a[1])*t),max(a[2],b[2])]}
 // 2 quita los sardineles de colores y la baldosa del barrio; 3, además, pone el andén de afuera en ladrillo.
 verde.sinPintar=(x,z)=>{const [d,m]=enAvenida(x,z);return d<m-9.5?2:d<m?3:0}
 return verde
}
// Pasto que no cubre la franja del borde y asfalto donde había retazos de andén en un cruce.
export function* dibujarSeparador(b,n,T,pasto=[],sueltos=[]){
 const cara=(m,r,y,c,rep)=>{const p=[];for(let i=0;i<r.length;i+=2)p.push([r[i],y,r[i+1]]);for(let k=2;k<p.length;k++){const q=[p[0],p[k-1],p[k]];if((q[1][0]-q[0][0])*(q[2][2]-q[0][2])-(q[1][2]-q[0][2])*(q[2][0]-q[0][0])>0)q.reverse();b.face(m,q,c,q.flatMap(([x,,z])=>[x/rep,z/rep]))}}
 for(const [,,r] of sueltos)cara('road',r,.181,new T.Color(0xbcbcbf),6.3)
 if(!n)return
 const verde=new T.Color(0x99c67c);let k=0;for(const r of pasto){cara('grass',r,.262,verde,5.8);if(++k%60===0)yield}
}
