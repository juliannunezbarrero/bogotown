// Postes que se dibujan con cada sector: semáforos, alumbrado, señales, placas
// de calle, paraderos y bolardos. Quien los dibuja los anota y aquí quedan en
// una cuadrícula mientras su grupo está en la escena. Sólo los consultan los
// vehículos que ruedan libres; los peatones y el tráfico siguen sus recorridos.
const {floor}=Math,LADO=16,cuadros=new Map(),montados=new Map()
const clave=(x,z)=>floor(x/LADO)*8192+floor(z/LADO)
// b es el lote del sector; los postes viajan en su grupo como x,z,radio.
export function anotarPoste(b,x,z,radio){
 const u=b.g?.userData
 if(u)(u.postes??=[]).push(x,z,radio)
}
export function montarPostes(g){
 desmontarPostes(g)
 const p=g.userData.postes
 if(!p?.length)return
 const propios=[]
 for(let i=0;i<p.length;i+=3){
  const o={x:p[i],z:p[i+1],radio:p[i+2]},k=clave(o.x,o.z)
  if(!cuadros.has(k))cuadros.set(k,[])
  cuadros.get(k).push(o);propios.push(o)
 }
 montados.set(g,propios)
}
export function desmontarPostes(g){
 const propios=montados.get(g)
 if(!propios)return
 for(const o of propios){
  const k=clave(o.x,o.z),lista=cuadros.get(k)
  lista.splice(lista.indexOf(o),1)
  if(!lista.length)cuadros.delete(k)
 }
 montados.delete(g)
}
// El poste que toca un círculo de radio r. `libre` descarta los que no cuentan.
export function posteEn(x,z,r,libre,c){
 for(let i=floor((x-r-.2)/LADO);i<=floor((x+r+.2)/LADO);i++)for(let j=floor((z-r-.2)/LADO);j<=floor((z+r+.2)/LADO);j++){
  const lista=cuadros.get(i*8192+j)
  if(lista)for(const o of lista)if((x-o.x)**2+(z-o.z)**2<(r+o.radio)**2&&!libre?.(c,o))return o
 }
 return null
}
