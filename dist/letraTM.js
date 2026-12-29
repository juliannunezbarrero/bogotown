// Letra de los buses troncales, dibujada a trazos: geométrica, angosta y negra,
// con la «a» de un solo piso y la «M» de patas abiertas. Con las fuentes del
// sistema el rótulo salía distinto en cada computador.
// Unidades: 100 es la altura de la mayúscula, y crece hacia arriba desde la línea base.
// Cada letra es [ancho, ...piezas] y las piezas se pintan una sobre otra:
//  {p}: polígonos, {a}: anillos [cx,cy,rx,ry,rx interior,ry interior] y
//  {t,g}: trazo de grosor g por [x,y] y curvas [x1,y1,x2,y2,x,y].
const caja=(x,y,X,Y)=>[[x,y],[X,y],[X,Y],[x,Y]]
const P=(...p)=>({p}),A=(...a)=>({a:[a]}),t=(g,...t)=>({t,g})
const X=71
export const letras={
 T:[56,P(caja(0,83,56,100),caja(18.5,0,37.5,90))],
 r:[31,P(caja(0,0,17.5,X)),{c:[[10,46],[15,64,21,73,32,72.5],[32,55],[23,56,17.5,52,17.5,42],[10,40]]}],
 a:[47,A(23.5,35.5,23.5,37,7,22.5),P(caja(29.5,0,47,X))],
 n:[47,P(caja(0,0,17.5,X)),{c:[[10,48],[15,64,21,73,31,73],[42,73,47,66,47,53],[47,0],[29.5,0],[29.5,49],[29.5,55.5,28,58,24.5,58],[20,58,17.5,54,17.5,47],[10,44]]}],
 s:[37,t(15.5,[33,57.5],[27,65,8.5,68,8.5,53],[8.5,38,29,37,29,20.5],[29,3,10,5,3,14.5])],
 M:[84,P([[0,0],[10,100],[27.5,100],[42,47],[56.5,100],[74,100],[84,0],[66,0],[60.5,58],[47,0],[37,0],[23.5,58],[18,0]])],
 i:[17.5,P(caja(0,0,17.5,X)),A(8.75,89,10.5,10.5,0,0)],
 l:[17.5,P(caja(0,0,17.5,102))],
 e:[47,{c:[[47,30],[17,30],[17,18,21,12.5,28,12.5],[34,12.5,39,15,43.5,19],[43.5,3.5],[38.5,0,33,-1.5,26,-1.5],[9,-1.5,0,13,0,35.5],[0,58,9,72.5,24.5,72.5],[40,72.5,47,59,47,38]],h:[[17,43],[31,43],[31,54,28.5,59.5,24.3,59.5],[19.5,59.5,17,54,17,43]]}],
 o:[48,A(24,35.5,24,37,7,22.5)],
 0:[50,A(25,50,25,51.5,7.5,36)],
 1:[50,P([[18,0],[36,0],[36,100],[22,100],[6,87],[6,70],[18,78]])],
 2:[50,t(17,[9,69],[9,99,41,99,41,72],[41,52,17,33,10,8]),P(caja(1.5,0,48.5,16.5))],
 3:[50,t(16.5,[8.5,74],[9,99.5,40,99.5,40,74],[40,59,31,53.5,19,53.5]),t(16.5,[19,53.5],[33,53.5,41.5,45,41.5,29],[41.5,.5,8,.5,7.5,27])],
 4:[50,P(caja(27,0,43.5,100),caja(0,19,50,34.5),[[0,34.5],[25,100],[40,100],[16,34.5]])],
 5:[50,P(caja(9,84,45,100),[[9,100],[25,100],[23.5,54],[7,49]]),t(16.5,[13,52],[22,64,41.5,61,41.5,33],[41.5,.5,8.5,.5,6,24])],
 6:[50,A(25,31.5,25,33,8,18.5),t(17,[33.5,100],[20,75,8.5,54,8.5,31])],
 7:[50,P(caja(2,83.5,48,100),[[30,84],[48,84],[48,92],[26,0],[8,0]])],
 8:[50,A(25,74.5,22.5,27,7,13.5),A(25,28,25,29.5,8,15.5)],
 9:[50,A(25,68.5,25,33,8,18.5),t(17,[16.5,0],[30,25,41.5,46,41.5,69])],
 B:[50,P(caja(1,0,18.5,100)),t(16,[10,92],[21,92],[44,92,44,54.5,21,54.5],[10,54.5]),t(16,[10,54.5],[22,54.5],[48,54.5,48,8,22,8],[10,8])],
 N:[50,P(caja(0,0,16,100),caja(34,0,50,100),[[0,100],[17.5,100],[50,0],[32.5,0]])],
 X:[50,P([[0,0],[19,0],[50,100],[31,100]],[[31,0],[50,0],[19,100],[0,100]])]
}
export const anchoTexto=(texto,aire)=>[...texto].reduce((n,l)=>n+(letras[l]?.[0]??26)+aire,-aire)
// Centra `texto` en (cx) con la línea base en y; `alto` es el de la mayúscula y
// `aire` la separación entre letras, en centésimas de ese alto. `ensanche`
// estira a lo ancho: el nombre del sistema va más abierto que los números.
export function trazar(c,texto,cx,y,alto,aire=8,ensanche=1){
 const k=alto/100,kx=k*ensanche;let x0=cx-anchoTexto(texto,aire)*kx/2
 for(const l of texto){
  const [ancho,...piezas]=letras[l]??[26]
  const u=x=>x0+x*kx,v=y0=>y-y0*k
  const camino=q=>q.forEach((d,i)=>d.length>2?c.bezierCurveTo(u(d[0]),v(d[1]),u(d[2]),v(d[3]),u(d[4]),v(d[5])):i?c.lineTo(u(d[0]),v(d[1])):c.moveTo(u(d[0]),v(d[1])))
  // Óvalo de costados casi rectos, como corresponde a una letra angosta.
  const ovalo=(X,Y,a,b)=>{
   const p=.68,q=.56
   camino([[X,Y+b],[X+a*q,Y+b,X+a,Y+b*p,X+a,Y],[X+a,Y-b*p,X+a*q,Y-b,X,Y-b],[X-a*q,Y-b,X-a,Y-b*p,X-a,Y],[X-a,Y+b*p,X-a*q,Y+b,X,Y+b]]);c.closePath()
  }
  for(const {p,a,t,g,c:forma,h} of piezas){
   if(t){c.beginPath();camino(t);c.lineWidth=g*k;c.strokeStyle=c.fillStyle;c.stroke();continue}
   for(const q of p??[]){c.beginPath();camino(q);c.closePath();c.fill()}
   for(const [X,Y,m,n,M,N] of a??[]){c.beginPath();ovalo(X,Y,m,n);if(M)ovalo(X,Y,M,N);c.fill('evenodd')}
   if(forma){c.beginPath();camino(forma);c.closePath();if(h){camino(h);c.closePath()}c.fill('evenodd')}
  }
  x0+=(ancho+aire)*kx
 }
}
