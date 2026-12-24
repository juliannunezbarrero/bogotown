import {paraderoSitp} from './arborizacion.js'
// Fundación Santa Fe de Bogotá y parque Santa Ana. Huellas de Catastro y OpenStreetMap.
// El centro comercial Santa Ana se dibuja en santaAnaCentro.js.
// Referencias exteriores: Cencosud / Mall & Retail, y El Equipo Mazzanti / ArchDaily.
const campus=1363929541, acceso7=1184349161, ambulatorio=134492255
const anexos=new Set([1430541477,1298046742,48644406,1136703081,532145812,1028265238,1623737414])
const vecinos=new Map([
 [379198020,[8,'ASOCIACIÓN MÉDICA DE LOS ANDES']],
 [1772209517,[6,'UNIVERSIDAD DE LOS ANDES']],
 [392822789,[9,'SANTA ANA MEDICAL CENTER']]
])
const claro=0xd7d3c9,gris=0x9d9c94,oscuro=0x3a3e3b,negro=0x25282a,acero=0x92948e
const crema=0xc8b79c,ladrillo=0xb37556,oxido=0xa45538,verde=0x4c6040,rojo=0xbc2338
const tau=Math.PI*2
const distancia=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
const area2=(A,B,C)=>(B[0]-A[0])*(C[1]-A[1])-(B[1]-A[1])*(C[0]-A[0])
const positiva=r=>r.reduce((s,A,i)=>{const B=r[(i+1)%r.length];return s+A[0]*B[1]-A[1]*B[0]},0)>0?r:r.slice().reverse()
const mezclar=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]
const tintas=[
 ['Santa Ana','CENTRO COMERCIAL BOUTIQUE','#fff7ed','#a52644'],
 ['JUMBO','','#ffffff','#309344'],
 ['BODYTECH','CLUB MÉDICO DEPORTIVO','#ffece0','#dc4922'],
 ['ZONA GOURMET','','#f5e7be','#514239'],
 ['PARQUEADERO','↓  P  •  ENTRADA','#fff8e9','#465c5b'],
 ['WOK','','#f7f0d2','#264239'],
 ['Crepes & Waffles','','#fff0cd','#684525'],
 ['Fundación Santa Fe de Bogotá','HOSPITAL UNIVERSITARIO','#244f4b','#dddcd2'],
 ['URGENCIAS','PEDIATRÍA  →','#fff8ec','#a82e32'],
 ['ADMISIONES','ACCESO CARRERA SÉPTIMA','#f8fcf8','#386660'],
 ['EDIFICIO AMBULATORIO','CALLE 119','#fff5de','#47625e'],
 ['ASOCIACIÓN MÉDICA DE LOS ANDES','','#f0efdc','#43605a'],
 ['UNIVERSIDAD DE LOS ANDES','','#f2e6cf','#4e5149'],
 ['SANTA ANA MEDICAL CENTER','','#f3f8ef','#426560'],
 ['FUNDACIÓN SANTA FE','ACCESO CARRERA NOVENA','#fff6e8','#365e58'],
 ['SANTA ANA','111  •  TRANSVERSAL 8','#fbf4da','#325651'],
 ['AMBULANCIAS','NO ESTACIONAR','#fff8ea','#973837'],
 ['SALIDA','','#fff4d0','#523d36'],
 ['CAFÉ','','#fff6df','#625341'],
 ['CARRERA 7','CALLE 119  •  USAQUÉN','#f1f5e4','#406258']
]

// Cuando una junta mide menos de un píxel, un recorte binario alterna
// entre vidrio y ladrillo al mover la cámara. En los mipmaps pequeños
// integrar el fondo oscuro en el color sin añadir transparencias ni pases.
function filtrarCelosia(mapa){
 const {data,width}=mapa.image
 const niveles=[{data,width,height:width}]
 for(let n=width/2;n>=1;n/=2){
  const previo=niveles.at(-1).data,p=new Uint8Array(n*n*4)
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
   const k=4*(y*n+x),a=8*(y*2*n+x),b=a+n*8
   for(let c=0;c<4;c++)p[k+c]=(previo[a+c]+previo[a+4+c]+previo[b+c]+previo[b+4+c]+2)>>2
  }
  niveles.push({data:p,width:n,height:n})
 }
 for(const {data:p,width:n} of niveles){
  if(n>32)continue
  const mezcla=n===32?.45:1
  for(let i=0;i<p.length;i+=4){
   const hueco=mezcla*(1-p[i+3]/255),sombra=Math.sqrt(1-.75*hueco)
   for(let k=0;k<3;k++)p[i+k]=Math.round(p[i+k]*sombra)
   p[i+3]+=Math.round(255*hueco)
  }
 }
 mapa.mipmaps=niveles
 mapa.generateMipmaps=false
 return mapa
}
function materiales(T,mats){
 if(mats.caladoSantafe)return
 // Doce hiladas de piezas enganchadas. El recorte revela el vidrio a 90 cm del ladrillo.
 const n=128,px=new Uint8Array(n*n*4),panel=new Uint8Array(n*n*4)
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  const j=y*12/n,i=x*6/n+(Math.floor(j)%2)*.5
  const s=i-Math.floor(i),t=j-Math.floor(j)
  const semilla=(19*Math.floor(i)+7*Math.floor(j)+13)%7
  const k=(y*n+x)*4, luz=t>.72?7:t<.22?-8:0
  px[k]=161+semilla*3+luz
  px[k+1]=76+semilla*2+luz
  px[k+2]=48+semilla+luz*.5
  px[k+3]=s>.055&&s<.945&&t>.12&&t<.88?255:0
  const junta=x%32<1||y%32<1,tono=(x*19+y*13+(x*y)%15)%11
  panel[k]=(junta?139:224)+tono
  panel[k+1]=(junta?135:218)+tono
  panel[k+2]=(junta?126:206)+tono
  panel[k+3]=255
 }
 const textura=bytes=>{
  const t=new T.DataTexture(bytes,n,n)
  t.colorSpace=T.SRGBColorSpace
  t.wrapS=t.wrapT=T.RepeatWrapping
  t.minFilter=T.LinearMipmapLinearFilter
  t.magFilter=T.LinearFilter
  t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true
  return t
 }
 mats.caladoSantafe=new T.MeshPhongMaterial({map:filtrarCelosia(textura(px)),vertexColors:true,alphaTest:.55,side:T.DoubleSide,shininess:9,specular:0x221410})
 mats.placaSantafe=new T.MeshPhongMaterial({map:textura(panel),vertexColors:true,shininess:11,specular:0x20201d})
 if(typeof document==='undefined')return
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=1024
 const g=canvas.getContext('2d')
 if(!g)return
 g.textAlign='center';g.textBaseline='middle'
 tintas.forEach(([nombre,sub,tinta,fondo],i)=>{
  const x=(i%2)*512,y=Math.floor(i/2)*96
  g.fillStyle=fondo;g.fillRect(x,y,512,96)
  g.fillStyle=tinta
  if(i===7||i===9||i===10||i===14){
   g.beginPath();g.arc(x+46,y+46,23,0,tau);g.fill()
   g.fillStyle=fondo
   g.fillRect(x+33,y+42,26,8);g.fillRect(x+42,y+33,8,26)
   g.fillStyle=tinta
  }
  if(i===0){
   g.strokeStyle='#f4bba7';g.lineWidth=3
   g.beginPath();g.moveTo(x+122,y+69);g.quadraticCurveTo(x+241,y+49,x+390,y+70);g.stroke()
  }
  const centro=x+((i===7||i===9||i===10||i===14)?284:256)
  g.font=i===0?'italic bold 52px Georgia':i===6?'bold 40px Georgia':i===7?'bold 31px Arial':'bold 38px Arial'
  g.fillText(nombre,centro,y+(sub?37:49),i===7?391:484)
  g.font='bold 17px Arial'
  if(sub)g.fillText(sub,centro,y+72,446)
 })
 const atlas=new T.CanvasTexture(canvas)
 atlas.colorSpace=T.SRGBColorSpace;atlas.anisotropy=4
 mats.rotuloSantafe=new T.MeshPhongMaterial({map:atlas,emissiveMap:atlas,emissive:0x42423d,specular:0x181818})
}
function marco(b,A,B){
 const L=distancia(A,B),u=(B[0]-A[0])/L,v=(B[1]-A[1])/L
 const punto=(s,y,d=0)=>[A[0]+u*s+v*d,y,A[1]+v*s-u*d]
 const muro=(s,e,y,h,d,c,m='solid',uv=null)=>{
  if(e-s<.012||h-y<.012)return
  const escala=m==='clay'?2.52:m==='placaSantafe'?3.72:3.2
  b.face(m,[punto(s,y,d),punto(s,h,d),punto(e,h,d),punto(e,y,d)],c,
   uv||[s/escala,y/escala,s/escala,h/escala,e/escala,h/escala,e/escala,y/escala])
 }
 function caja(s,e,y,h,d,r,c,m='solid',tapa=true){
  if(e-s<.012||h-y<.012||r-d<.012)return
  muro(s,e,y,h,r,c,m)
  b.face(m,[punto(s,y,d),punto(s,h,d),punto(s,h,r),punto(s,y,r)],c)
  b.face(m,[punto(e,y,r),punto(e,h,r),punto(e,h,d),punto(e,y,d)],c)
  b.face(m,[punto(e,y,d),punto(s,y,d),punto(s,y,r),punto(e,y,r)],c)
  if(tapa)b.face(m,[punto(s,h,d),punto(e,h,d),punto(e,h,r),punto(s,h,r)],c)
 }
 return {L,giro:Math.atan2(v,u),punto,muro,caja}
}
function rotulo(mats,f,i,s,y,w,h,d){
 if(!mats.rotuloSantafe)return
 const x=(i%2)*.5+.005,Y=1-Math.floor(i/2)*96/1024
 f.muro(s-w/2,s+w/2,y,y+h,d,0xffffff,'rotuloSantafe',[x+.49,Y-.089,x+.49,Y-.004,x,Y-.004,x,Y-.089])
}
function techo(T,b,r,y,c,m='cement'){
 const t=T.ShapeUtils.triangulateShape(r.map(([x,z])=>new T.Vector2(x,z)),[])
 for(const ids of t){
  const p=ids.map(i=>r[i])
  if(Math.abs(area2(...p))<.00001)continue
  if(area2(...p)>0)p.reverse()
  b.face(m,p.map(([x,z])=>[x,y,z]),c,p.flatMap(([x,z])=>[x*.31,z*.31]))
 }
}
function vidrio(f,a,e,y,h,d,nivel,paso=2.45){
 f.muro(a,e,y,h,d,0x6b8793,'glass')
 if(!nivel)return
 const n=Math.max(1,Math.round((e-a)/paso))
 for(let i=0;i<=n;i++){
  const x=a+(e-a)*i/n
  f.muro(x-.034,x+.034,y,h,d+.023,negro)
 }
 f.muro(a,e,y,y+.075,d+.031,acero)
 f.muro(a,e,h-.067,h,d+.031,acero)
 if(h-y>3.1)f.muro(a,e,h-.98,h-.93,d+.035,negro)
}
function entrada(mats,f,s,w,nivel,{marca=0,y=.22,prof=2.85,tinta=claro,h=3.75,signo=1.1}={}){
 const a=s-w/2,e=s+w/2
 f.caja(a-.37,e+.37,h,h+.44,-.04,prof,tinta)
 f.caja(a-.27,e+.27,h-.08,h,.04,prof-.11,negro)
 vidrio(f,a,e,y,h-.08,.057,nivel,1.08)
 for(const x of [a+.09,e-.09]){
  f.caja(x-.14,x+.14,y,h-.07,.06,prof-.44,tinta)
 }
 // Placa con profundidad, borde y emblema volumétrico junto a la identidad.
 f.caja(a+.12,e-.12,h+.04,h+signo+.16,prof-.03,prof+.12,0x365e58)
 rotulo(mats,f,marca,s,h+.1,w*.88,signo,prof+.125)
 if(nivel===2){
  const x=a+.31,cy=h+signo*.51
  f.caja(x,x+.48,cy-.08,cy+.08,prof+.13,prof+.19,0xf1eee4)
  f.caja(x+.16,x+.32,cy-.24,cy+.24,prof+.13,prof+.19,0xf1eee4)
 }
 if(nivel!==2)return
 for(let x=a+.76;x<e-.3;x+=1.76)f.muro(x-.043,x+.043,1.14,1.49,.114,acero)
 for(let i=1;i<=3;i++)f.caja(a-.27,e+.27,.12,.12+i*.038,(3-i)*.33,(4-i)*.33,0xada496,'paving')
 for(const x of [a+1.2,s,e-1.2])f.muro(x-.21,x+.21,h-.18,h-.09,prof-.12,0xe9dcc0)
}
function maceta(f,s,e,d,r,h){
 f.caja(s,e,.16,h,d,r,0xada28b,'cement')
 f.caja(s-.09,e+.09,h,h+.08,d-.08,r+.08,0xc0b59e,'cement')
 f.caja(s+.11,e-.11,h+.08,h+.28,d+.09,r-.14,0x51613b,'grass')
}

// Volúmenes superpuestos registrados como un solo predio por Catastro.
const torreNueva=[[949.71,-2832.46],[972.33,-2849.27],[983.29,-2857.42],
 [1008.37,-2823.83],[977.39,-2800.82],[974.77,-2798.87]]
const pabellon=[[951.67,-2788.09],[968.35,-2773.37],[981.3,-2784.18],
 [972.15,-2800.28],[958.19,-2796.12]]
const norteClinico=[[946.7,-2885.7],[944.35,-2913.13],[949.05,-2914.1],
 [948.81,-2936.37],[987.58,-2940.66],[992.5,-2890.2]]

function torreHospital(T,mats,b,nivel){
 const r=positiva(torreNueva),Y=6.4,H=43.35
 const curvas=r.map((A,i)=>marco(b,A,r[(i+1)%r.length]))
 techo(T,b,r,H,0x79695c)
 for(const f of curvas){
  const L=f.L,[x,,z]=f.punto(L/2,0)
  const calado=x<966&&z>-2842
  // Doble piel. Las filas comparten bordes y se hunden al acercarse al
  // solárium; la pared interior se alcanza a ver por los ladrillos.
  const nx=nivel===2?Math.ceil(L/2.05):Math.ceil(L/4.2)
  const ny=nivel===2?18:11
  const exterior=(s,y)=>{
   const d=nivel&&calado?Math.max(0,1-((s/L-.53)/.45)**2-((y-32.99)/12.25)**2):0
   return .84-1.86*d*d
  }
  f.muro(0,L,-.48,6.06,-.09,0xd1c3a9,'cement')
  vidrio(f,.16,L-.16,.81,5.02,.04,nivel,2.18)
  f.caja(0,L,5.08,6.35,-.07,.91,0xa47458,'clay')
  f.muro(.02,L-.02,Y,H,-1.24,0x45463f)
  for(let p=0;p<10;p++){
   const y=Y+.64+p*3.56
   vidrio(f,.1,L-.1,y,y+2.34,-1.2,nivel===2&&p>=5?1:0,3.26)
   f.muro(.1,L-.1,y+2.38,y+2.7,-1.16,p%3===1?0x9d8168:0x675646)
   if(nivel===2&&calado&&p>=6)for(let s=2.1;s<L-1.6;s+=2.85){
    const h=.32+Math.sin(s*2.11+p)*.19
    f.caja(s,s+1.29,y+.08,y+.43+h,-1.14,-1.06,0x53683f,'grass')
   }
  }
  for(let j=0;j<ny;j++){
   const y=Y+(H-Y)*j/ny,h=Y+(H-Y)*(j+1)/ny
   for(let i=0;i<nx;i++){
    const a=L*i/nx,e=L*(i+1)/nx
    const d=(s,Y)=>f.punto(s,Y,exterior(s,Y))
    // El paso de tres metros coincide con seis ladrillos en el mapa alfa.
    b.face('caladoSantafe',[d(a,y),d(a,h),d(e,h),d(e,y)],0xffffff,[a/3,y/2.46,a/3,h/2.46,e/3,h/2.46,e/3,y/2.46])
   }
  }
  f.caja(0,L,H-.29,H+.08,-.08,.89,0xa85c3c,'clay')
  // Montantes detrás de la celosía, y barandas del jardín interior.
  if(nivel===2){
   for(let s=2.4;s<L-.8;s+=4.8)f.muro(s-.035,s+.035,Y,H,-.99,0x665547)
   if(calado)for(let p=6;p<10;p++){
    const y=Y+.64+p*3.56
    f.muro(.3,L-.3,y+.18,y+.24,-1.02,0x958b79)
   }
  }
  if(calado){
   entrada(mats,f,L*.58,11.4,nivel,{marca:14,h:4.63,prof:2.46,tinta:0x746958,signo:.85})
   if(nivel===2)for(const s of [2,L-2.8])maceta(f,s-1.18,s+1.18,.57,1.65,.61)
  }
 }
 const anexo=marco(b,[978,-2839],[990,-2839])
 anexo.caja(0,anexo.L,H,H+1.75,-3.2,1.7,0x887c6d,'cement')
 for(let i=0;i<4;i++)anexo.muro(.82,anexo.L-.86,H+.29+i*.22,H+.36+i*.22,1.73,oscuro)
}
function institucional(T,mats,b,ring,nivel,{pisos,marca=-1,alto=3.5,base=4.06,urgencias=false,tono=ladrillo}){
 const r=positiva(ring),H=base+(pisos-1)*alto+.5
 techo(T,b,r,H,0x9a8d7c)
 // Las entradas quedan en la fachada exterior más larga.
 const frentes=r.map((p,i)=>marco(b,p,r[(i+1)%r.length]))
 let principal=null
 for(const f of frentes){
  const [x,,z]=f.punto(f.L*.5,0)
  const candidato=urgencias?x>1040&&z<-2803:marca===10?z>-2912:true
  if(candidato&&(!principal||f.L>principal.L))principal=f
 }
 if(!principal)principal=frentes.reduce((a,f)=>a.L>f.L?a:f)
 for(const f of frentes){
  const L=f.L
  f.muro(0,L,-.66,H,-.017,tono,'clay')
  const plazas=principal===f&&marca>=0
  const m=Math.max(1,Math.ceil(L/(nivel===2?3.1:5.2)))
  for(let p=0;p<pisos;p++){
   const y=p===0?.63:base+(p-1)*alto+.35
   const e=p===0?base-.51:y+alto-.97
   const continuo=pisos>7&&p>0
   if(continuo){
    vidrio(f,.27,L-.27,y,e,.047,nivel,3.06)
   }else for(let i=0;i<m;i++){
    const a=L*i/m+(p?.36:.24),s=L*(i+1)/m-(p?.36:.24)
    vidrio(f,a,s,y,e,.046,nivel,3.06)
   }
   if(nivel)f.caja(0,L,e+.19,e+.35,.002,.16,p?0x98583e:gris,'clay')
  }
  f.caja(0,L,H-.43,H+.07,-.046,.18,0xa79178,'clay')
  if(marca===10&&L>2){
   // Celosía vertical del ambulatorio. Las franjas entre paños
   // dejan a la vista las ventanas corridas y las losas interiores.
   const tramos=Math.ceil(L/(nivel===2?5.46:9.1)),d=.61
   for(const [y,h] of [[.76,7.76],[9.41,11.48],[12.93,14.93],[16.3,22.4],
        [23.78,26.03],[27.57,30.08],[31.51,H+.38]]){
    for(let j=0;j<tramos;j++){
     const a=.055+(L-.11)*j/tramos,e=.055+(L-.11)*(j+1)/tramos
     f.muro(a,e,y,h,d,0xfff1e7,'caladoSantafe',
      [y/1.94,a/2.28,h/1.94,a/2.28,h/1.94,e/2.28,y/1.94,e/2.28])
    }
   }
  }
  if(plazas&&L>7){
   const w=Math.min(L*.68,urgencias?13.1:9.4)
   entrada(mats,f,L*.47,w,nivel,{marca,prof:urgencias?3.36:1.7,tinta:0xa9a293,h:3.46})
   if(urgencias&&L>22){
    rotulo(mats,f,8,L*.72,4.4,Math.min(13,L*.47),1.32,.2)
    rotulo(mats,f,16,L*.73,1.9,Math.min(8,L*.33),.85,.12)
   }
  }
 }
}

export function santafe(T,mats,b,id,pisos,ring,nivel){
 if(anexos.has(id))return true
 if(id!==campus&&id!==acceso7&&id!==ambulatorio&&!vecinos.has(id))return false
 materiales(T,mats)
 if(id===campus){
  institucional(T,mats,b,ring,nivel,{pisos:3,alto:3.6,marca:7,tono:0xb97452})
  institucional(T,mats,b,pabellon,nivel,{pisos:4,alto:3.7,tono:0xab6448})
  torreHospital(T,mats,b,nivel)
 }
 if(id===acceso7)institucional(T,mats,b,ring,nivel,{pisos:4,alto:3.33,marca:9,urgencias:true})
 if(id===ambulatorio)institucional(T,mats,b,norteClinico,nivel,{pisos:11,alto:3.33,marca:10,tono:0xb88465})
 const q=vecinos.get(id)
 if(q)institucional(T,mats,b,ring,nivel,{pisos:q[0],marca:11+[379198020,1772209517,392822789].indexOf(id),tono:0xb68365})
 return true
}

function losa(b,A,B,w,y,m,c){
 const f=marco(b,A,B),L=f.L,n=Math.ceil(L/2.25)
 const x=n>1?L/n:L
 for(let i=0;i<n;i++){
  const s=i*x,e=(i+1)*x
  b.face(m,[f.punto(s,y,-w/2),f.punto(e,y,-w/2),f.punto(e,y,w/2),f.punto(s,y,w/2)],c,
   [s/2,0,e/2,0,e/2,w/2,s/2,w/2])
 }
 return f
}
function sendero(b,p,w,m,c){
 for(let i=1;i<p.length;i++)losa(b,p[i-1],p[i],w,.214,m,c)
}
function banca(f,s,d){
 const p=f.punto(s,0,d)
 const A=f.punto(s-1.23,0,d),B=f.punto(s+1.23,0,d)
 const banco=marco(f.b,[A[0],A[2]],[B[0],B[2]])
 banco.caja(.08,2.35,.59,.68,-.28,.25,0x795d44)
 banco.caja(.08,2.35,.83,1.07,-.27,-.19,0x876848)
 for(const a of [.25,2.06])banco.caja(a,a+.12,.20,.59,-.24,.2,negro)
 return p
}
function farol(f,s,d){
 f.caja(s-.075,s+.075,.18,4.66,d-.075,d+.075,oscuro)
 f.caja(s-.37,s+.37,4.59,4.77,d-.18,d+.18,negro)
 f.muro(s-.32,s+.32,4.59,4.66,d+.19,0xddceb0)
}
function plazaNovena(T,mats,b,nivel){
 const borde=[[937.94,-2863.4],[939.5,-2840.4],[941.2,-2818.4],[943.4,-2793.6],[944.1,-2767.7]]
 sendero(b,borde,2.58,'paving',0xb7b1a4)
 sendero(b,[[940.1,-2863.4],[942.2,-2840.33],[945.0,-2824]],1.21,'pavers',0xa58f76)
 for(const [A,B,w] of [
  [[947.0,-2855.3],[949.9,-2837.1],7.7],
  [[945.7,-2832.4],[957.0,-2817.4],9.8],
  [[944.1,-2815.2],[953.3,-2802.65],6.5],
  [[1026,-2868.7],[1049.5,-2871.9],4.2],
  [[1057.9,-2848.4],[1062.8,-2822.2],3.13]
 ]){
  const f=losa(b,A,B,w,.255,'paving',0xc5b9a8);f.b=b
  if(nivel!==2)continue
  for(let i=3.88;i<f.L-2.28;i+=5.47){
   f.muro(i-.035,i+.035,.255,.277,w*.5,gris)
   if(i>7)banca(f,i,-w*.34)
   else farol(f,i,-w*.42)
  }
 }
 const plazoleta=marco(b,[944.6,-2828.4],[952.9,-2816.4])
 for(let j=0;j<4;j++){
  const a=j*.27,e=plazoleta.L-j*.26
  plazoleta.caja(a,e,.15,.237+j*.117,.32+j*.4,.72+j*.4,0xb0a797,'paving')
 }
 if(nivel===2){
  maceta(plazoleta,.72,3.66,-.9,.18,.55)
  maceta(plazoleta,9.34,plazoleta.L-.36,2.7,3.74,.64)
  for(const s of [3.46,9])plazoleta.caja(s-.055,s+.055,.43,1.42,1.12,1.23,acero)
  const L=Math.hypot(.35,5.1)
  paraderoSitp(b,938.625,-2765.65,5.1/L,-.35/L,{
   via:'Carrera 7',base:.25,cubierta:0,ancho:4.74,vuelo:.83,poste:[-2.59,-.21]
  })
 }
}
function parqueSantaAna(T,mats,b,nivel){
 const caminos=[
  [[929.2,-2240.8],[934.83,-2257.05],[954.04,-2266.7],[977.5,-2264.66],[1000,-2259.8],[1028,-2259.55],[1056.4,-2250.23],[1080.3,-2247.28],[1104.0,-2255.4]],
  [[946.68,-2167.2],[954.67,-2186.7],[958.28,-2211.8],[954.04,-2266.7],[957.7,-2280.2]],
  [[997.8,-2282.5],[997.5,-2261.3],[997.0,-2249.85]],
  [[1060.42,-2289.86],[1056.4,-2250.23],[1060.84,-2242.62]]
 ]
 for(const p of caminos)sendero(b,p,1.86,'pavers',0xaa9780)
 if(nivel!==2)return
 for(const [A,B] of [
  [[940,-2246],[945,-2266]],[[951,-2188],[956,-2213]],[[978,-2260],[1003,-2254]],
  [[1012,-2253],[1042,-2253]],[[1062,-2255],[1100,-2261]],[[1001,-2274],[1023,-2275]]
 ]){
  const f=marco(b,A,B);f.b=b
  banca(f,f.L*.3,0);banca(f,f.L*.65,1.1)
  farol(f,f.L*.83,1.22)
 }
 const señal=marco(b,[931.8,-2236.5],[935.5,-2237.13])
 señal.caja(0,señal.L,.75,1.75,-.15,.12,0x405c47)
 for(const s of [.23,señal.L-.23])señal.caja(s-.06,s+.06,.18,.92,-.09,.07,oscuro)
 rotulo(mats,señal,15,señal.L/2,.85,señal.L-.22,.79,.128)
}
export function entornoSantafe(T,mats,b,sector,nivel){
 if(!nivel)return
 if(sector==='4_-8')parqueSantaAna(T,mats,b,nivel)
 if(sector==='4_-10')plazaNovena(T,mats,b,nivel)
 if(sector==='4_-11'){
  sendero(b,[[948.03,-2884.25],[967.2,-2885.75],[986.32,-2887.91]],1.72,'paving',0xc2b7a6)
  sendero(b,[[1023.6,-2882.9],[1040.01,-2884.52],[1054.86,-2886.25],[1071.6,-2888.3]],2.21,'pavers',0xa69687)
  if(nivel===2){
   const A=[1057.45,-2877.37],B=[1061.8,-2877.85],f=marco(b,A,B)
   f.caja(0,f.L,1.51,2.91,-.22,.37,0x963c39)
   for(const s of [.29,f.L-.29])f.caja(s-.07,s+.07,.2,1.55,-.05,.13,acero)
   rotulo(mats,f,8,f.L/2,1.58,f.L-.18,1.26,.379)
  }
 }
}
export function obstaculosSantafe(agregar,id,ring){
 if(id!==campus&&id!==acceso7)return
 if(id===campus){
  const r=positiva(torreNueva)
  for(let i=0;i<r.length;i++){
   const f=marco(null,r[i],r[(i+1)%r.length]),[x,,z]=f.punto(f.L*.5,0)
   agregar(x,z,f.L,.32,f.giro)
  }
 }
}
