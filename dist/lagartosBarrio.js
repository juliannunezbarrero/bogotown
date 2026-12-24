// Terrazas y Balcón de los Lagartos, Mirador del Puerto y Altos de Aragón.
// Mantener la planta y número de pisos de cada bloque. El segundo índice es
// la crujía que se abre al campo. Los perfiles sólo se cargan en la ladera.
const perfiles={
 '-17_-5':new Map([[2211661312,1],[2211661313,1],[2211661314,2],[2211661315,2],[2211661316,0]]),
 '-18_-5':new Map([[2211161600,3],[2211161601,3],[2211161602,3],[2211161603,3],[2211161604,3],
 [2211161605,1],[2211161608,0],[2211161609,2],[2211161613,2],[2211161614,4],[2211161615,4],
 [2211161616,4],[2211161617,1]]),
 '-17_-6':new Map([[1150289275,2],[580691765,2]]),
 '-18_-6':new Map([[379185503,4],[1897186961,4],[1757162647,4]])
}
export const sustituye=(id,celda)=>perfiles[celda]?.has(id)??false
const ladrillo='#eeb795',dintel='#d4c9b5',aluminio='#433f3b',piedra='#85786a'
const area=q=>q.reduce((s,[x,z],i)=>s+x*q[(i+1)%q.length][1]-z*q[(i+1)%q.length][0],0)
const perfilesVano=[
 // módulo, ancho relativo, profundidad de la terraza, cadencia de balcones
 [4.35,.84,1.33,2],[3.8,.77,.96,3],[3.4,.72,.86,3],[3.14,.66,.54,4],[4.25,.78,1.1,2]
]
export function* dibujar(b,t,n,d,altura,T){
 const grupo=perfiles[t.id]
 if(!grupo)return
 for(const [id,pisos,,ring] of d[1]){
  if(!grupo.has(id))continue
  const estilo=grupo.get(id),[modulo,ancho,fondo,cadencia]=perfilesVano[estilo]
  const q=area(ring)>0?ring:ring.slice().reverse()
  const alturas=q.map(([x,z])=>altura(x,z))
  const base=Math.min(...alturas)+.21
  const paso=estilo===0?3.02:2.9,corona=paso*pisos+.38
  const pos=([x,z],y)=>[x,base+y-altura(x,z),z]
  const triangulos=T.ShapeUtils.triangulateShape(q.map(v=>new T.Vector2(...v)),[])
  for(const [i,j,k] of triangulos){
   const r=[q[k],q[j],q[i]]
   b.face('solid',r.map(v=>pos(v,corona)),estilo===3?'#92503e':'#716f66',r.flat())
  }
  yield
  for(let i=0;i<q.length;i++){
   const [x,z]=q[i],s=q[(i+1)%q.length],l=Math.hypot(s[0]-x,s[1]-z)
   if(l<.03)continue
   const dx=(s[0]-x)/l,dz=(s[1]-z)/l
   const p=(u,v)=>[x+dx*u+dz*v,z+dz*u-dx*v]
   const panel=(u,w,y,h,v,c,m='solid')=>{
    const a=p(u,v),r=p(u+w,v)
    b.face(m,[pos(r,y),pos(a,y),pos(a,y+h),pos(r,y+h)],c,[0,0,w/2,0,w/2,h/2,0,h/2])
   }
   const caja=(u,v,y,w,h,prof,c)=>{
    const a=p(u,v)
    b.box('solid',c,a[0],base+y+h/2-altura(...a),a[1],w,h,prof,Math.atan2(dz,dx))
   }
   const suelo=Math.min(-.48,Math.min(alturas[i],alturas[(i+1)%q.length])-base-.46)
   panel(0,l,suelo,corona-suelo,0,ladrillo,'brick')
   if(l<1.8)continue
   panel(0,l,suelo,.51-suelo,.024,piedra)
   panel(0,l,corona-.16,.16,.04,dintel)
   const vista=dx<-.27,grande=l>6
   const num=Math.max(1,Math.round(l/modulo)),an=l/num
   const primero=Math.min(pisos-1,Math.max(0,Math.floor((Math.min(alturas[i],alturas[(i+1)%q.length])-base)/paso)))
   for(let f=primero;f<pisos;f++){
    const y=f*paso
    if(!n){
     panel(l*.09,l*.82,y+.7,1.59,.07,'#596366')
     continue
    }
    if(grande&&vista)panel(0,l,y+.04,.17,.054,estilo===0?dintel:piedra)
    for(let j=0;j<num;j++){
     const centro=an*(j+.5),balcon=f>primero&&vista&&l>3.7&&(j+i)%cadencia===0
     const acceso=f===primero&&vista&&grande&&j===Math.floor(num/2)
     const w=an*(vista?ancho:.59),a=centro-w*.5
     const y0=y+(balcon||acceso?.18:.78),h=y+2.53-y0
     panel(a-.065,w+.13,y0-.07,h+.14,.081,aluminio)
     panel(a,w,y0,h,.097,(j+f+id)%5===1?'#768585':'#536468','glass')
     if(n===2){
      panel(centro-.036,.072,y0,h,.121,aluminio)
      if(w>2.8)panel(a+w*.25,.066,y0,h,.123,aluminio)
      if(!balcon)panel(a-.1,w+.2,y0-.12,.106,.128,dintel)
     }
     if(acceso)caja(centro,.61,y+2.71,w+.46,.19,1.28,aluminio)
     if(balcon){
      caja(centro,fondo*.5,y-.04,w+.22,.19,fondo+.14,dintel)
      panel(a-.09,w+.18,y+.14,.79,fondo,estilo===1?ladrillo:'#526364')
      caja(centro,fondo,y+.95,w+.22,.071,.075,aluminio)
      if(n===2)for(const k of [-1,1]){
       caja(centro+k*(w*.5+.06),fondo*.5,y+.13,.088,.85,fondo,piedra)
       panel(centro+k*w*.41,.052,y+.12,.86,fondo+.03,aluminio)
      }
     }
    }
    if(f%4===3)yield
   }
   if(n&&vista&&l>10){
    caja(l*.5,-.28,corona,l,.19,.64,dintel)
    if(estilo===0||estilo===4){
     // Pérgola de las terrazas superiores, retirada del borde de cubierta.
     const w=Math.min(l-1,6.4)
     for(const s of [-1,1])caja(l/2+s*w/2,-.53,corona,.13,1.96,.14,aluminio)
     caja(l/2,-.53,corona+1.94,w+.17,.15,.16,aluminio)
     if(n===2)for(let u=-w/2;u<=w/2;u+=.76)caja(l/2+u,-1.54,corona+2.09,.09,.09,2.48,aluminio)
    }
   }
   yield
  }
 }
}
