// Primer punto del segmento dentro de un cilindro vertical cerrado.
// Recortar ambos intervalos evita convertir un blanco a la espalda en t=0.
export function entradaCilindro(x,y,z,u,v,w,r,h){
 const a=u*u+w*w,b=x*u+z*w,c=x*x+z*z-r*r
 let inicio=0,fin=1
 if(a<1e-12){
  if(c>0)return Infinity
 }else{
  const d=b*b-a*c
  if(d<0)return Infinity
  const raiz=Math.sqrt(d)
  inicio=Math.max(0,(-b-raiz)/a)
  fin=Math.min(1,(-b+raiz)/a)
 }
 if(Math.abs(v)<1e-9){
  if(y<0||y>h)return Infinity
 }else{
  const pie=-y/v,cabeza=(h-y)/v
  inicio=Math.max(inicio,Math.min(pie,cabeza))
  fin=Math.min(fin,Math.max(pie,cabeza))
 }
 return inicio<=fin?inicio:Infinity
}

export function primero(a,b){
 if(!a)return b
 return b&&b.t<a.t?b:a
}

// La cámara puede asomarse por una esquina. Comprobar siempre desde el
// personaje, con el mismo terreno y obstáculos para ambos sentidos del tiro.
export function libre(altura,piso,x,y,z,tx,ty,tz,r=.09,tope,except){
 const obstruccion=piso.bloqueaAccion||piso.bloqueaCamara
 const n=Math.max(1,Math.ceil(Math.hypot(tx-x,tz-z)/.22))
 for(let j=1;j<=n;j++){
  const f=j/n,X=x+(tx-x)*f,Z=z+(tz-z)*f,Y=y+(ty-y)*f
  const nivel=altura(X,Z)+piso.nivelCamara(X,Z)
  if(Y<nivel+.22||Y<nivel+14&&obstruccion(X,Z,r,except)){
   tope?.set(X,Math.max(Y,nivel+.23),Z)
   return false
  }
 }
 return true
}
