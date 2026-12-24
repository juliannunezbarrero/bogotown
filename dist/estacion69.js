// La huella larga y angosta entre 69 y 69A es una cubierta abierta.
// Eje longitudinal del catastro. La normal positiva da a la Séptima.
export const idEstacion=1682173381
const angulo=Math.atan2(-30,1.5),u=Math.cos(angulo),v=Math.sin(angulo)
const punto=(s,y,d)=>[873.45+s*u+d*v,y,2688.2+s*v-d*u]
const islas=[-10,0,10]
export function obstaculosEstacion(rectangulo){
 const registrar=(s,d,w,l)=>{
  const [x,,z]=punto(s,0,d)
  rectangulo(x,z,w,l,angulo)
 }
 for(const s of islas)registrar(s,0,4.28,1.18)
 registrar(-18,6.25,.64,2.24)
}
const letras={R:[30,17,17,30,20,18,17],L:[16,16,16,16,16,16,31],T:[31,4,4,4,4,4,4],E:[31,16,16,30,16,16,31],X:[17,17,10,4,10,17,17],
 A:[14,17,17,31,17,17,17],C:[15,16,16,16,16,16,15],O:[14,17,17,17,17,17,14]}
export function estacion69(b,nivel){
 const rojo=0xc11f2c,blanco=0xedeae0,gris=0x343c40
 const cara=(a,e,t,h,c)=>b.face('solid',[a,e,t,h],c)
 function caja(s,y,d,w,h,l,c){
  const p=(a,k,r)=>punto(s+a*w*.5,y+k*h*.5,d+r*l*.5)
  const A=p(-1,-1,1),B=p(-1,1,1),C=p(1,1,1),D=p(1,-1,1)
  const E=p(-1,-1,-1),F=p(-1,1,-1),G=p(1,1,-1),H=p(1,-1,-1)
  cara(A,B,C,D,c);cara(H,G,F,E,c);cara(B,F,G,C,c);cara(E,A,D,H,c)
  cara(E,F,B,A,c);cara(D,C,G,H,c)
 }
 function aviso(texto,S,Y,D,r,frente){
  const p=(i,j)=>frente?punto(S-i*r,Y-j*r,D):punto(S,Y-j*r,D-i*r)
  for(let k=0;k<texto.length;k++)for(let j=0;j<7;j++){
   const fila=letras[texto[k]][j]
   for(let i=0;i<5;i++){
    if(!(fila&(16>>i)))continue
    let m=i+1
    while(m<5&&(fila&(16>>m)))m++
    const a=k*6+i-texto.length*3,e=a+m-i
    cara(p(a,j+1),p(a,j),p(e,j),p(e,j+1),blanco)
    i=m-1
   }
  }
 }
 caja(0,5.12,0,30.12,.24,6.5,blanco)
 caja(0,5.64,0,30.19,.82,6.57,rojo)
 caja(0,6.09,0,30.23,.09,6.61,gris)
 if(nivel===2){
  for(let k=-14;k<=14;k+=2)caja(k,4.993,0,.038,.025,6.46,0x887e70)
  caja(0,5.241,3.299,30.08,.044,.046,0xf5b573)
  for(const s of [-15.107,15.107])caja(s,5.25,0,.03,.06,6.51,blanco)
 }
 for(const s of islas){
  caja(s,2.52,0,.63,5.13,.55,0xd6d1c7)
  if(!nivel)continue
  caja(s,.217,0,4.28,.285,1.18,0x958f82)
  caja(s,.365,0,4.29,.077,1.19,0xe8ac2e)
  for(const a of [-1,1]){
   caja(s+a*1.18,1.276,0,.88,1.75,.588,blanco)
   caja(s+a*1.18,.749,0,.887,.64,.607,rojo)
   caja(s+a*1.18,1.66,0,.899,.59,.618,gris)
   if(nivel===2){
    caja(s+a*1.18,1.73,.314,.52,.21,.022,0x9baea6)
    // Bastidor, lector, botones de grado y soporte lateral en la isla.
    const base=s+a*1.18
    caja(base,1.453,.322,.64,.093,.03,0x141b20)
    for(let i=-1;i<=1;i++)caja(base+i*.19,1.452,.346,.14,.054,.026,[0xe5b74a,0x658d68,rojo][i+1])
    caja(base,1.246,.312,.273,.081,.029,gris)
    caja(base,2.118,0,.92,.127,.63,rojo)
    for(const lado of [-1,1]){
     caja(base+.486*a,1.519,.15*lado,.07,.416,.092,0x252628)
     caja(base+.5*a,1.677,.15*lado,.098,.118,.114,0x456b56)
    }
    caja(s+a*1.84,.676,0,.097,.55,.11,0xf2b83e)
    caja(s,4.977,a*1.86,1.29,.063,.368,0xffedbf)
   }
  }
 }
 // Tótem esbelto con bastidor y dos paneles separados bajo las marcas.
 // Las ranuras de las pantallas no anuncian precios no verificados.
 const subir=2.14
 caja(-18,4.61,6.25,.39,9.22,1.08,gris)
 caja(-18,.41,6.25,.63,.81,1.76,0x939087)
 for(const lado of [-1,1])caja(-18,3.14,6.25+lado*.83,.47,4.86,.127,0x878682)
 for(const y of [4.095,4.97]){
  caja(-18,y,6.25,.58,.8,1.99,0xccc9bd)
  caja(-18,y,6.25,.594,.692,1.88,0x252a2b)
  if(nivel===2)for(const lado of [-1,1]){
   caja(-18+.303*lado,y,7.01,.023,.45,.173,y>4.5?rojo:0xd0a531)
   for(let i=0;i<4;i++)caja(-18+.303*lado,y-.164+.11*i,6.12,.019,.026,1.27,0x444a47)
  }
 }
 caja(-18,6.545+subir,6.25,.634,1.72,2.24,rojo)
 caja(-18,5.04+subir,6.25,.604,1.12,2.18,0x923331)
 caja(-18,3.87+subir,6.25,.604,1.02,2.18,0xb82322)
 caja(-18,4.32+subir,6.25,.625,.108,2.21,0xf5a924)
 if(nivel===2){
  aviso('TEXACO',-9,5.929,3.307,.082,true)
  aviso('TEXACO',-18.329,6.22+subir,6.25,.054,false)
  const vertice=(i,r)=>punto(-18.332,6.847+subir+Math.cos(i*Math.PI/5)*r,6.25+Math.sin(i*Math.PI/5)*r)
  for(let i=0;i<10;i++){
   b.face('solid',[vertice(0,0),vertice(i,i%2?.189:.448),vertice(i+1,i%2?.448:.189)],blanco)
  }
  caja(-18.32,5.04+subir,6.25,.024,.83,1.93,0x8f5434)
  caja(-18.352,5.04+subir,6.25,.029,.64,1.84,0xf3d9a1)
  caja(-18.379,5.04+subir,6.25,.031,.52,1.69,0x683921)
  aviso('CORRAL',-18.4,5.184+subir,6.25,.043,false)
  aviso('OXXO',-18.319,4.139+subir,6.25,.077,false)
 }
}
