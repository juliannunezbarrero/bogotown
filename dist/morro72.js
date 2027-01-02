// Pasto elevado en el separador central de la Calle 72 hasta la Carrera 80.
// Se siguen los bordillos existentes y no se modifica el arbolado.
export const sustituye=()=>false
const coincide=(r,x,z)=>r.some(([a,c])=>Math.abs(a-x)<.02&&Math.abs(c-z)<.02)
export function* dibujar(b,t,n,d){
 const piezas=t.id==='-24_4'?[[[-6016,902],[-6016,897.6],-6170,-6016.01,true,false]]:
  t.id==='-23_4'?[[[-6016,902],[-6016,897.6],-6015.99,-5783,false,true],
   [[-5760,951.1],[-5760,946.1],-5775,-5760.01,true,false]]:
  t.id==='-22_4'?[[[-5760,951.1],[-5760,946.1],-5759.99,-5604,false,true]]:[]
 for(const [a,c,inicio,fin,remateInicio,remateFin] of piezas){
  const borde=d[4].find(r=>coincide(r,...a)&&coincide(r,...c))
  if(!borde)continue
  const xs=[inicio]
  if(remateInicio)xs.push(inicio+3)
  for(let x=inicio+12;x<fin-3;x+=12)xs.push(x)
  if(remateFin)xs.push(fin-3)
  xs.push(fin)
  const seccion=x=>{
   const cortes=[]
   for(let i=0;i<borde.length;i++){
    const [a,c]=borde[i],[A,C]=borde[(i+1)%borde.length]
    if(Math.abs(A-a)<.001||x<Math.min(a,A)||x>Math.max(a,A))continue
    cortes.push(c+(C-c)*(x-a)/(A-a))
   }
   cortes.sort((a,c)=>a-c)
   if(cortes.length<2)return null
   const bajo=cortes[0]+.15,alto=cortes[cortes.length-1]-.15,centro=(bajo+alto)/2
   // Aumentar el relieve gradualmente hacia la Carrera 80; en las bocacalles
   // se desvanece para no levantar una pared en el extremo del separador.
   const altura=.58+.27*Math.max(0,Math.min(1,(x+6016)/412))
   const rampa=Math.min(1,remateInicio?(x-inicio)/3:1,remateFin?(fin-x)/3:1)
   return [[x,.295,bajo],[x,.295+(altura-.295)*rampa,centro],[x,.295,alto]]
  }
  let anterior=null
  for(let k=0;k<xs.length;k++){
   const actual=seccion(xs[k])
   if(anterior&&actual)for(let j=0;j<2;j++){
    let p=[anterior[j],actual[j],actual[j+1],anterior[j+1]]
    if((p[1][0]-p[0][0])*(p[2][2]-p[0][2])-(p[1][2]-p[0][2])*(p[2][0]-p[0][0])>0)p=p.reverse()
    b.face('grass',p,0x92b77e,p.flatMap(([x,,z])=>[x/6.3,z/6.3]))
   }
   anterior=actual
   if(k%4===3)yield
  }
 }
}
