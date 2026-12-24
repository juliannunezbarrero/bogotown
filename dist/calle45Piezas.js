// Lo que la Calle 45 comparte con la 63: sus piezas de fachada, y el separador con otra guía.
import {vano} from './calle63.js'
const {min,max,floor,hypot,abs}=Math,PB=3.45
export {marca,vano,rejas,liso,asfaltar} from './calle63.js'
// Primer piso de oficinas: vidrio entre machones y una puerta con marquesina, sin locales.
export function vestibulo({h,l:{L},rgb,manda},c){
 h.cara('panete',rgb(c),0,L,-1.5,PB);const [m,g]=vano(L,4.2);if(L>2.5)for(let j=0;j<m;j++)h.cristal(j*g+.35,(j+1)*g-.35,.35,2.9,.03)
 if(manda&&L>7){const s=(floor(m/2)+.5)*g;h.poner('an_pe0',s,.1,.06,1.7,2.6);h.cajon(s-1.5,s+1.5,2.85,3.05,1.3,rgb('#55585b'))}
}
function dentro(r,x,z){let s=false;for(let i=0,j=r.length-2;i<r.length;j=i,i+=2){const a=r[i],c=r[i+1],e=r[j],g=r[j+1];if((c>z)!==(g>z)&&x<(e-a)*(z-c)/(g-c)+a)s=!s}return s}
// `eje` trae el punto medio cada 40 m desde `x0` hacia el occidente. Devuelve el medio ancho del separador, negativo si es de losa.
export function separadorDe({contornos,duros,eje},x0,gris){
 const islas=[...contornos,...duros],cajas=islas.map(r=>{let a=1e9,b=-1e9,c=1e9,d=-1e9;for(let i=0;i<r.length;i+=2){a=min(a,r[i]);b=max(b,r[i]);c=min(c,r[i+1]);d=max(d,r[i+1])}return [a,b,c,d]})
 function separadorVerde(x,z){
  for(let i=0;i<islas.length;i++){
   const [a,b,c,d]=cajas[i],r=islas[i];if(x<a||x>b||z<c||z>d||!dentro(r,x,z))continue
   // Ancho sobre la vertical, por los dos cruces que encierran el punto; el contorno viene crecido 1,2 m a cada lado.
   let lo=-1e9,hi=1e9,k=0;for(let i=0,j=r.length-2;i<r.length;j=i,i+=2)if((r[i]>x)!==(r[j]>x)){const t=(x-r[i])/(r[j]-r[i]),q=r[i+1]+(r[j+1]-r[i+1])*t;if(q<=z&&q>lo){lo=q;k=(r[j+1]-r[i+1])/(r[j]-r[i])}if(q>z)hi=min(hi,q)}
   const W=min(2.57,max(.36,((hi-lo)/hypot(1,k)-2.4)/2+.06));return i<contornos.length?W:-W
  }
  return 0
 }
 // Los sardineles de colores son de las calles de barrio; los de la avenida son grises. Con 2 tampoco lleva la baldosa ajedrezada.
 separadorVerde.sinPintar=(x,z)=>{const i=floor((x0-x)/40),a=eje[i],b=eje[i+1];if(!a||!b)return 0;const t=(a[0]-x)/40;return abs(z-a[1]-(b[1]-a[1])*t)<max(a[2],b[2])+3?x<gris?2:1:0}
 return separadorVerde
}
