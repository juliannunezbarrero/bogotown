import {ferrocarrilPorSector,senderosCruces} from './crucesEspecialesDatos.js'

export function ajustarSenderosCruces(zonas,id){
 const ajustes=senderosCruces[id]
 if(!ajustes)return zonas
 const [quitar,recuperar]=ajustes
 const descartadas=new Set(quitar)
 return [...zonas.filter((_,i)=>!descartadas.has(i)),...recuperar.map(([tipo,eje])=>[tipo,eje.map(p=>p.slice())])]
}

export function* dibujarFerrocarril(b,id,nivel){
 for(const eje of ferrocarrilPorSector[id]||[])yield* dibujarRieles(b,eje,nivel)
}
// Balasto, dos rieles de trocha métrica y traviesas sobre un eje en metros.
export function* dibujarRieles(b,eje,nivel){
 for(let k=1;k<eje.length;k++){
  const [x,z]=eje[k-1],[X,Z]=eje[k],dx=X-x,dz=Z-z,l=Math.hypot(dx,dz)
  if(l<.004)continue
  if(k%28===0)yield
  const u=dx/l,v=dz/l
  const p=(s,d,y)=>[x+s*u-d*v,y,z+s*v+d*u]
  const franja=(m,c,a,f,e,y,s=0,largo=l)=>b.face(m,[p(s,a,y),p(s,f,y),p(largo,f,y),p(largo,a,y)],c,[0,0,e,0,e,largo/2,0,largo/2])
  franja('road',0x776d60,-1.35,1.35,1,.168)
  for(const lado of [-.49,.49])franja('steel',0x656369,lado-.031,lado+.031,.12,.238)
  if(nivel<1)continue
  for(let s=.22;s<l-.2;s+=.66)franja('solid',0x66574b,-.85,.85,.8,.20,s,s+.16)
 }
}
