// 1433 Cl. 93 y extremo de Cl. 93A, panoramas de febrero de 2025.
// Coordenadas y cotas aproximadas sobre el retiro occidental de la 14A.
const esquinas=[
 {x:181.1,z:-4.65,sentido:1,altura:7.3},
 {x:181.0,z:-128.7,sentido:-1,altura:7.85}
]
const base=.285,oscuro=0x343a37,terracota=0xbe856e
const verde=[0x48633b,0x536e3f,0x405938,0x62764a]
const oliva=[0x687044,0x82904b,0x58673c]
const vino=[0x72534b,0x6b4947,0x54663b]

export function jardines14a({b,pad,circle}){
 // Perfil cerrado por anillos. Se comparte entre el ciprés, las matas y el globo.
 const copa=(material,colores,x,z,perfil,lados,fase,irregular=.12)=>{
  const anillos=perfil.map(([y,r,dx=0,dz=0],fila)=>Array.from({length:lados},(_,i)=>{
   const a=fase+i*2*Math.PI/lados
   const ancho=r*(1+irregular*Math.sin(i*2.7+fila*.82))
   return [x+dx+ancho*Math.cos(a),y,z+dz+ancho*Math.sin(a)]
  }))
  for(let j=1;j<anillos.length;j++)for(let i=0;i<lados;i++){
   const a=anillos[j-1],c=anillos[j],k=(i+1)%lados
   const cara=perfil[j][1]===0?[a[k],a[i],c[i]]:perfil[j-1][1]===0?[a[i],c[i],c[k]]:[a[k],a[i],c[i],c[k]]
   b.face(material,cara,colores[(i+j)%colores.length])
  }
 }
 for(const {x,z,sentido,altura} of esquinas){
  const Z=s=>z+sentido*s
  // Piedra al pie de los objetos en el retiro. La franja de paso queda al este.
  pad('pavers',0xb9b4ac,x+.22,z,3.16,8.25,.303,2.6)
  // El muro bajo mira a la esquina; las secciones más profundas al fondo
  // siguen el escalonamiento sin ocupar el giro ni el acceso de la fachada.
  const niveles=[[-2.52,-.62,.96,2.16],[-.62,.83,.72,1.93],[.83,2.50,.50,1.70]]
  for(const [ini,fin,nivel,ancho] of niveles){
   const medio=Z((ini+fin)/2),largo=fin-ini
   b.box('clay',terracota,x,(base+nivel)/2,medio,ancho,nivel-base,largo)
   for(const orilla of [-1,1]){
    const borde=x+orilla*(ancho/2-.065)
    b.box('clay',0xcd9e87,borde,nivel+.024,medio,.18,.062,largo)
   }
   b.box('clay',0xc99a81,x,nivel+.025,Z(fin-.07),ancho-.31,.058,.17)
   pad('old',0x645645,x,medio,ancho-.328,largo-.118,nivel+.009,1.12)
   // Círculos solapados hasta las esquinas exteriores del murete.
   const n=Math.ceil(largo/.53),r=Math.hypot(ancho*.5+.03,largo/(n*2))
   for(let i=0;i<n;i++)circle(x,Z(ini+(i+.5)*largo/n),r)
  }
  b.box('clay',0xc99a81,x,.983,Z(-2.45),1.85,.058,.17)
  const arbol=Z(-1.48)
  b.rod('trunk',0x705944,[x,.957,arbol],[x+.065,3.08,arbol],.12,.048,7)
  const y=1.32,H=altura-y
  copa('solid',verde,x,arbol,[
   [y,.27],[y+H*.13,.65,.07],[y+H*.29,.71,.008],[y+H*.47,.56,-.045],
   [y+H*.63,.47,.066],[y+H*.79,.35,.057],[y+H*.91,.21,.032],[altura,0,.082]
  ],10,.38)
  for(const [dx,ds,h,r,tono] of [
   [-.55,-2.04,.97,.31,vino],[.56,-1.26,.97,.35,oliva],[-.52,-.98,.97,.27,verde],
   [.44,-.36,.73,.32,verde],[-.40,.23,.73,.27,oliva],[.48,.66,.73,.235,vino],
   [-.34,1.14,.51,.27,verde],[.32,1.64,.51,.30,oliva],[-.36,2.12,.51,.24,vino]
  ]){
   copa('solid',tono,x+dx,Z(ds),[[h,r*.54],[h+r*.55,r],[h+r*1.22,r*.67],[h+r*1.44,0]],6,ds)
  }
  for(const [dx,ds,h] of [[.43,-2.17,.97],[-.53,-.33,.73],[.42,1.11,.51],[-.25,1.72,.51],[.32,2.19,.51]]){
   for(let i=0;i<5;i++){
    const a=i*2.4+ds,u=Math.cos(a),v=Math.sin(a),X=x+dx,t=Z(ds)
    const raiz1=[X-v*.038,h,t+u*.038],raiz2=[X+v*.038,h,t-u*.038]
    const centro=[X+u*.10,h+.22+(i%2)*.047,t+v*.10],punta=[X+u*.23,h+.30+(i%3)*.063,t+v*.23]
    b.face('solid',[raiz1,raiz2,punta,centro],0x91a363)
    b.face('solid',[raiz2,raiz1,centro,punta],0x788d58)
   }
  }

  const poste=Z(-3.61),giro=sentido*.74
  const punto=(v,y)=>[x+v*.18,y,poste-v*giro]
  b.rod('solid',0x464943,punto(0,base),punto(0,.65),.145,.10,8)
  const curva=[[0,.62],[0,3.48],[.07,3.78],[.24,4.02],[.47,4.16],[.70,4.18],[.88,4.13],[1,4.02]]
  for(let i=1;i<curva.length;i++)b.rod('solid',oscuro,punto(...curva[i-1]),punto(...curva[i]),.048,.048,8)
  const [gx,,gz]=punto(1,4.02)
  b.rod('solid',oscuro,[gx,3.87,gz],[gx,4.04,gz],.084,.054,8)
  copa('solid',[0xe6e2d2,0xdcdacd],gx,gz,[[3.48,0],[3.54,.128],[3.66,.193],[3.78,.181],[3.89,.091],[3.91,0]],10,.08,0)
  circle(x,poste,.149)

  const toma=Z(3.64),rojo=0xb62830,metal=0x8b252a
  const tubo=(a,c,r,s,color)=>b.rod('solid',color,[x,a,toma],[x,c,toma],r,s,9)
  tubo(base,.42,.174,.166,metal)
  tubo(.42,.93,.116,.111,rojo)
  tubo(.899,.977,.136,.138,metal)
  tubo(.974,1.069,.127,.052,rojo)
  b.box('solid',metal,x,1.075,toma,.072,.037,.087)
  for(const lado of [-1,1])b.rod('solid',rojo,[x,.725,toma],[x+lado*.211,.725,toma],.076,.097,8)
  b.rod('solid',rojo,[x,.725,toma],[x,.725,toma+sentido*.192],.077,.094,8)
  for(const lado of [-1,1])b.box('solid',metal,x+lado*.214,.725,toma,.043,.113,.119)
  b.box('solid',metal,x,.725,toma+sentido*.198,.122,.111,.034)
  circle(x,toma,.253)
 }
}
