import {reflejar} from './metal.js'
import {altura} from './relieve.js'

// Chicó Norte III. Las aristas anotadas en cada predio corresponden al anillo
// catastral de la celda. El eje s va de derecha a izquierda al mirar la puerta.
const grafito=0x303337,tiza=0xd3cdbf,arena=0xbcae95,bronce=0x936a46,pizarra=0x55585a
const marfil=0xe8e4d6,acero=0x878b89,vidrio=0x4a545a,carbon=0x22252a
const ocre=0xe7b69a
const tipos=new Map([
 // Altura del primer nivel, ancho del módulo de piso, color de medianera.
 [246911031,[3.72,3.07,0x9c7058]], // Casa Chicó, Tv. 21
 [639406226,[3.44,3.08,0xab8164]], // Parque 96
 [606849547,[4.2,3.47,0xa07559]], // Esquina del parque con la 96
 [1070840639,[5.65,2.95,0xbab5ac]], // Botánika, sobre el parque
 [1951756753,[3.54,3.04,0xa47258]], // Parque de Navarra
 [1498816433,[3.66,3.07,0xb2aca3]], // Calle 97, tramo occidental
 [929612547,[3.67,3.07,0x97816e]], // Loft Chicó 97
 [763003358,[3.47,3.05,0xab7452]], // Nove
 [1202728658,[4.31,3.19,0xa26b54]], // Hotel, Tv. 21 con 98
 [335165057,[3.47,3.05,0xa47257]] // Ozum
])
const placas=['CASA CHICÓ','95 - 63','96 - 42','BOTÁNIKA','PARQUE DE NAVARRA','19A - 54','LOFT 97','NOVE','DoubleTree','EDIFICIO OZUM']
function materiales(T,mats){
 if(mats.portal21)return
 const cristal=new T.MeshPhongMaterial({vertexColors:true,transparent:true,opacity:.243,depthWrite:false,
  specular:0x373737,shininess:81,envMap:mats.env,reflectivity:.66})
 mats.portal21=reflejar(cristal,mats.sonda)
 // El granito refleja la calle débilmente aun a ras de piso.
 mats.granito21=reflejar(new T.MeshPhongMaterial({vertexColors:true,envMap:mats.env,
  specular:0x232223,shininess:78,reflectivity:.019}),mats.sonda)
 // Un mismo recorte alfa reúne tres pasos de lamas, los montantes de
 // balaustradas, las cuatro líneas de los balcones y los rombos de Navarra.
 const bytes=new Uint8Array(128*160*4).fill(255)
 for(let y=0;y<160;y++)for(let x=0;x<128;x++){
  const pie=x<3||x===63||x===64||x>124
  const hierro=y<12?Math.abs(x%16-7)<2:y<22?x%16===7:y<32?x%32===15:
   y<64?pie||y===60||y===61:y<128?pie||y>=75&&y<124&&(y-75)%15<3:
   x%32===0||x%32===31||Math.abs(Math.abs(x%32-15.5)+1.086*Math.abs(y-143.5)-15.5)<1.06
  if(!hierro)bytes[(y*128+x)*4+3]=0
 }
 const hierro=new T.DataTexture(bytes,128,160)
 hierro.wrapS=T.RepeatWrapping;hierro.generateMipmaps=true;hierro.anisotropy=4
 hierro.magFilter=T.LinearFilter;hierro.minFilter=T.LinearMipmapLinearFilter;hierro.needsUpdate=true
 mats.hierro21=new T.MeshPhongMaterial({map:hierro,vertexColors:true,alphaTest:.214,side:T.DoubleSide})
 mats.tinta21=reflejar(new T.MeshPhongMaterial({vertexColors:true,envMap:mats.env,
  specular:0x343338,shininess:86,reflectivity:.086}),mats.sonda)
 if(typeof document==='undefined'){mats.adoquin21=mats.paving;return}
 // Módulo repetible de adoquines trabados a espina de pez.
 const patio=document.createElement('canvas')
 patio.width=patio.height=128
 const ctx=patio.getContext('2d')
 ctx.fillStyle='#78756f';ctx.fillRect(0,0,128,128)
 for(let j=-1;j<8;j++)for(let i=-1;i<8;i++){
  const k=(i-j+12)%4
  if(k===1||k===2)continue
  ctx.fillStyle=['#b1ada8','#a39f9a','#b6b3ac','#bbb8b4'][((i+8)%8*5+(j+8)%8*3+Math.abs(i*j))%4]
  ctx.fillRect(i*16+.58,j*16+.58,k?14.84:30.84,k?30.84:14.84)
 }
 const piedra=new T.CanvasTexture(patio)
 piedra.wrapS=piedra.wrapT=T.RepeatWrapping;piedra.repeat.set(2,2);piedra.anisotropy=4
 piedra.colorSpace=T.SRGBColorSpace
 mats.adoquin21=new T.MeshLambertMaterial({map:piedra,vertexColors:true})

 // Las placas y la marca del hotel ocupan un único atlas de 512 × 384.
 const c=document.createElement('canvas')
 c.width=512;c.height=384
 const g=c.getContext('2d')
 g.textBaseline='middle';g.textAlign='center'
 for(let i=0;i<10;i++){
  const x=(i%2)*256,y=Math.floor(i/2)*51
  g.save();g.translate(x+128,y+25)
  g.shadowColor='#231e19';g.shadowOffsetY=2;g.shadowBlur=2
  g.fillStyle=i===8?'#fffced':'#e7d9bd'
  if(i===8){
   g.shadowBlur=0;g.shadowOffsetY=0;g.fillStyle='#141210'
   g.font='bold 33px Georgia';g.fillText(placas[i],19,-7,198)
   g.font='bold 14px Arial';g.fillText('BY HILTON',19,13)
   g.lineWidth=2.4;g.strokeStyle='#151210'
   for(const s of [-1,1]){
    const a=-99+s*4
    g.beginPath();g.moveTo(a,14);g.lineTo(a,-6)
    g.moveTo(a,7);g.bezierCurveTo(a+18*s,-1,a+14*s,-17,a,-15)
    g.bezierCurveTo(a-10*s,-12,a-6*s,-6,a,-1);g.stroke()
   }
  }else{
   g.font=(i===3?'27px Georgia':'bold 29px Arial')
   g.fillText(placas[i],0,0,226)
  }
  g.restore()
 }
 g.fillStyle='#fffcf0';g.font='bold 42px Arial'
 for(let j=0;j<10;j++)g.fillText('DOUBLETREE'[j],25+j*51,285)
 g.font='bold 24px Arial';g.fillText('by Hilton',74,352)
 g.lineWidth=3.7;g.strokeStyle='#fffbef'
 for(const s of [-1,1]){
  const x=206+s*6
  g.beginPath();g.moveTo(x,379);g.lineTo(x,343)
  g.moveTo(x,367);g.bezierCurveTo(x+s*29,355,x+s*26,328,x,328)
  g.bezierCurveTo(x-13*s,329,x-10*s,345,x-4*s,351);g.stroke()
 }
 g.beginPath();g.arc(345,351,29,0,Math.PI*2);g.fill()
 g.lineWidth=5;g.strokeStyle='#b82220';g.stroke()
 g.fillStyle='#202226';g.font='bold 30px Arial';g.fillText('30',345,351)
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 mats.placas21=new T.MeshPhongMaterial({map,alphaTest:.37,emissiveMap:map,emissive:0x666057})
}

// El eje principal de Ozum sigue el garaje. Prolongarlo hasta el remate
// de la chimenea mantiene los dos peldaños fuera del quiebre catastral.
function alineacion(id,ring){
 if(id!==335165057)return ring
 const [x,z]=ring[5],u=x-ring[0][0],v=z-ring[0][1],L=Math.hypot(u,v)
 const t=((ring[3][0]-x)*u+(ring[3][1]-z)*v)/(L*L),p=ring.slice()
 p[3]=[x+u*t,z+v*t]
 return p
}
export function noroccidente(T,mats,b,id,pisos,ring,nivel,diferir=false){
 const tipo=tipos.get(id)
 if(!tipo)return false
 ring=alineacion(id,ring)
 const [base,paso,color]=tipo,det=nivel===2
 if(escaleras[id])prepararPeldanos(id,ring,pisos,det)
 if(det)materiales(T,mats)
 const n=pisos-(id===1070840639||id===335165057?2:1),techo=base+n*paso,alto=techo+.38
 const planta=f=>base+f*paso
 // La codificación de plantas, uso y acabado debe coincidir con urbano.
 const tipoUV=id===606849547?8:id===1202728658?16:id===1951756753||id===335165057?2:1
 let pendiente
 const trazado=[]
 function frente(i,j,diseno){
  const [x,z]=ring[i],[X,Z]=ring[j%ring.length],L=Math.hypot(X-x,Z-z)
  const u=(X-x)/L,v=(Z-z)/L
  trazado.push(ring[i])
  let avance=0
  // Hundir solo los apoyos de planta baja. El suelo se interpola en
  // triángulos de 4, 8 o 16 m, según la distancia al personaje.
  const p=(s,y,d)=>[x+u*s+v*(d+avance),y>0&&y<=.16?-.117:y,z+v*s-u*(d+avance)]
  const plano=(a,e,y,h,d,c,m='solid',uv)=>{
   if(e-a<.001||h-y<.001)return
   const r=m==='clay'?3.28:4.36
   b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c,uv||[a/r,y/r,a/r,h/r,e/r,h/r,e/r,y/r])
  }
  if(!diseno||!nivel){
   // Las medianeras conservan juntas y variación tonal del material urbano.
   const fin=diseno?0:L>7&&i%3===0?256:512
   const m=2048+fin+131,T=(n+1)*512+tipoUV*16+.25,H=T+n+1.09
   const k=m+Math.max(1,Math.round(L/3.46))
   // La cuerda de una medianera de 33 m puede dejar hasta 55 cm de
   // luz sobre el terreno. Mantener los vanos a la altura original.
   const cota=T-Math.min(.21,.62*(H-T)/(alto-.1))
   plano(0,L,-.52,alto,0,color,'urbano',[m,cota,m,H,k,H,k,cota])
   return
  }
  const lado=(s,y,h,d,r,c,m='solid')=>b.face(m,[p(s,y,d),p(s,h,d),p(s,h,r),p(s,y,r)],c,[0,y/3.28,0,h/3.28,(r-d)/3.28,h/3.28,(r-d)/3.28,y/3.28])
  const losa=(a,e,y,d,r,c,m='solid')=>b.face(m,[p(a,y,d),p(e,y,d),p(e,y,r),p(a,y,r)],c,[a/3,d/3,e/3,d/3,e/3,r/3,a/3,r/3])
  // El cantiléver se ve desde la acera. Solo se cierran las tapas expuestas.
  function caja(a,e,y,h,d,r,c,m='solid',caras=3){
   if(e-a<.002||h-y<.002)return
   plano(a,e,y,h,d,c,m)
   if(d-r<.014)return
   if(caras&1){
    lado(a,y,h,r,d,c,m)
    lado(e,y,h,d,r,c,m)
   }
   if(caras&2)losa(a,e,y,d,r,c,m)
   if(caras&4)losa(a,e,h,r,d,c,m)
  }
  function placa(i,s,y,w,h,d){
   if(!det||!mats.placas21||!placas[i])return
   const u=(i%2)*.5+.003,v=1-(Math.floor(i/2)*51+2)/384
   plano(s-w/2,s+w/2,y,y+h,d,0xffffff,'placas21',[u+.494,v-.12,u+.494,v,u,v,u,v-.12])
  }
  // En el recibidor la vitrina es transparente y tiene un fondo modelado.
  // No se deja una segunda pared oculta a ras del vidrio.
  function puerta(a,e,{tono=arena,numero=-1,y=2.83,f=2.58,vuelo=1.54,teca=false,subida=0}={}){
   const s=(a+e)*.5,w=e-a,n=2*Math.ceil(w/3.46),m=teca?bronce:tono
   if(!det){
    plano(a,e,.1,y,0,0x393b40)
    return
   }
   const dintel=Math.min(y-.1,2.52+subida)
   const hotel=id===1202728658,oscuro=hotel||id===639406226||teca
   plano(a,e,.16,y,-f,oscuro?0x49453c:0xa29784)
   if(oscuro){
    plano(a+.21,e-.21,y-.24,y-.191,.024-f,0xf3c577,'warm')
    for(let l=a+.25;l<e-.16;l+=.234)plano(l,l+.085,.32,y-.27,.016-f,hotel?0x695239:0x715843)
   }
   lado(a,.16,y,.01,-f,tono);lado(e,.16,y,-f,.01,tono)
   losa(a,e,.309+subida,-f,.135,0xbeb6a4)
   if(subida)plano(a,e,.1,.309+subida,.008,tono)
   losa(a,e,y,0,-f,0x54483b)
   losa(a+.16,e-.16,y-.018,-.75,-.84,0xf5d5ad,'warm')
   // Una hoja oscura del ascensor, escritorio, zócalo y luz indirecta.
   const inicio=s+(hotel?1.19:teca?.76:.56),mesa=Math.min(2.08,e-inicio-(teca?.63:.26))
   plano(a+w*.244,a+w*.487,.32+subida,2.28+subida,.026-f,pizarra)
   plano(a+w*.361,a+w*.367,.32+subida,2.28+subida,.04-f,carbon)
   caja(inicio-.07,inicio+mesa,.3+subida,1.08+subida,1.22-f,.55-f,m,'solid',5)
   plano(inicio+.04,inicio+mesa-.08,.44+subida,.48+subida,1.23-f,tiza)
   caja(inicio-.12,inicio+mesa+.05,1.08+subida,1.16+subida,1.28-f,.48-f,carbon,'solid',7)
   // Una piedra corrida junto al bambú de Botánika y una
   // banca de cuero en el vestíbulo amplio del hotel.
   if(teca||hotel){
    const u=a+.76,v=s-(hotel?1.09:.756)
    caja(u,v,.318,.638,-1.29,-1.65,0x393838,'solid',1)
    caja(u-.075,v+.075,.638,.802,-1.11,-1.81,hotel?0x9b7652:0x9a9993,'solid',7)
    if(hotel){
     caja(u-.075,v+.075,.8,1.216,-1.694,-1.88,0x866146,'solid',7)
     caja(inicio-.19,inicio+mesa+.11,.342,.398,1.241-f,.53-f,bronce,'solid',1)
     for(const u of [inicio+.53,inicio+1.56]){
      plano(u-.21,u+.21,1.214,1.483,1.067-f,carbon)
      plano(u-.048,u+.048,1.139,1.227,1.046-f,acero)
     }
    }
   }
   for(let k=0;k<=n;k++){
    const t=a+w*k/n
    caja(t-.043,t+.043,.22,y,.063,-.072,grafito,'solid',1)
   }
   plano(a,e,.309+subida,y,.01,oscuro?0x1a242b:0x54575c,'portal21')
   plano(a,e,dintel,dintel+.054,.071,grafito)
   plano(a,e,1.21+subida,1.244+subida,.019,0xb5b3aa)
   for(const t of [s-.12,s+.12]){
    caja(t-.023,t+.023,.911+subida,1.8+subida,.149,.107,acero,'solid',5)
    for(const h of [1.024,1.689])caja(t-.021,t+.021,h+subida,h+.044+subida,.108,.016,pizarra,'solid',7)
   }
   // Tapete, lector de acceso y visera.
   losa(s-.89,s+.89,.323+subida,-.45,subida?.48:.85,0x383636)
   caja(e-.24,e-.09,1.33+subida,1.64+subida,.104,.018,carbon)
   plano(e-.219,e-.111,1.519+subida,1.593+subida,.116,acero)
   rayas(e-.212,e-.117,1.381+subida,1.483+subida,.118,.023,acero)
   plano(e-.179,e-.149,1.496+subida,1.507+subida,.119,0x77af83,'warm')
   caja(a-.14,e+.14,y,y+.166,vuelo,0,m,'solid',7)
   plano(a-.14,e+.14,y+.129,y+.19,vuelo+.024,grafito)
   if(vuelo>.75){
    for(const t of [a+.41,e-.41])losa(t-.069,t+.069,y-.012,vuelo-.28,vuelo-.415,marfil,'warm')
   }
   if(numero>=0){
    const h=Math.min(.47,base-y-.24)
    if(id===763003358){
     caja(e+.16,e+.94,1.45,1.68,.062,0,grafito,'solid',1)
     placa(numero,e+.55,1.461,.766,.2,.076)
    }else if(h>.2)placa(numero,s,y+.22,Math.min(w-.12,h*5.14),h,.146)
   }
   if(teca){
    for(const t of [a+.26,e-.26]){
     caja(t-.13,t+.13,.32,y,-.45,-.84,bronce,'solid',1)
     for(let j=0;j<6;j++){
      const x=t+(j%3-1)*.17,m=x-.028
      plano(m,x,.34,2.34+j*.42,-1.13,0x838655)
      const Y=1.82+.32*j
      b.face('ash',[p(x-.58,Y-.26,-1.07),p(x-.44,Y+.68,-1.16),p(x+.6,Y+.57,-1.13),p(x+.5,Y-.31,-1.17)],0x75a160)
     }
    }
   }
  }
  function garaje(a,e,h=2.52,metal=carbon){
   if(!det){plano(a,e,.1,h,0,metal);return}
   const s=(a+e)/2
   plano(a,e,.109,h,-.16,metal)
   lado(a,.109,h,0,-.16,grafito);lado(e,.109,h,-.16,0,grafito)
   losa(a,e,h,0,-.16,grafito);losa(a,e,.306,-.16,.131,pizarra)
   rayas(a,e,.393,h-.04,-.115,.137,pizarra)
   for(const t of [a,s,e])plano(t-.052,t+.052,.15,h,.014,grafito)
   plano(a,e,h-.11,h,.025,carbon)
   plano(a,e,.312,.376,.026,carbon)
   if(id!==335165057){
    plano(s-.201,s+.201,1.093,1.176,.042,grafito)
    caja(s-.13,s+.13,1.113,1.149,.083,.03,acero,'solid',5)
   }
  }

  // Barrotes, diagonales de las rejas y tensores de marquesinas.
  function tira(a,y,e,h,d,w,c){
   const q=.5*w/Math.hypot(e-a,h-y),x=(y-h)*q,z=(e-a)*q
   b.face('solid',[p(a-x,y-z,d),p(a+x,y+z,d),p(e+x,h+z,d),p(e-x,h-z,d)],c)
  }
  function rayas(a,e,y,h,d,paso,c,vertical=false,fino=0){
   const A=(fino===2?25:fino===1?15:3)/160,E=A+.025
   const U=(vertical?e-a:h-y)/paso*(fino===2?.25:.125)
   plano(a,e,y,h,d,c,'hierro21',vertical?[0,A,0,E,U,E,U,A]:[0,A,U,A,U,E,0,E])
  }
  function reja(a,e,y,h,d,n,rombos=false){
   if(!det)return
   const tono=id===1498816433?0x626464:carbon
   for(const t of [y,h])plano(a,e,t,t+.054,d+.031,tono)
   if(rombos){
    const U=n/4
    plano(a,e,y,h,d,carbon,'hierro21',[0,.808,0,.992,U,.992,U,.808])
   }else rayas(a,e,y,h,d,(e-a)/n,tono,true)
  }
  function cableado(d,y,montado=false){
   if(!det)return
   const N=Math.ceil(L/7.6)
   for(const k of id===1951756753?[0,.101,.269,.344,.496]:[0,.13,.44]){
    const caida=t=>y+k-(.57+k*.32)*4*t*(1-t)
    for(let j=0;j<N;j++)tira(L*j/N,caida(j/N),L*(j+1)/N,caida((j+1)/N),d+k*.32,.024,carbon)
   }
   if(montado){
    for(const x of [.23,L-.53]){
     caja(x,x+.085,y-.09,y+.046,d+.14,0,grafito,'solid',7)
     lado(x,y,y+.551,d,d+.149,grafito)
    }
    return
   }
   for(const s of [.82,L-.46]){
    caja(s-.091,s+.091,.114,y+.74,d+.1,d-.1,0x87807a,'cement',5)
    b.face('solid',[p(s+.091,.114,d-.1),p(s+.091,y+.74,d-.1),p(s-.091,y+.74,d-.1),p(s-.091,.114,d-.1)],0x777471)
    for(const t of [y+.16,y+.49])plano(s-.44,s+.44,t,t+.061,d+.16,carbon)
   }
  }
  // Usa las copas del atlas de arborización a escala de arbusto.
  function mata(pts,semilla,color,tupida=false){
   const c=Math.abs(Math.floor(semilla))%3,A=c===1?.5:0,B=c===2?0:.5
   const x=tupida?.082:.018,y=tupida?.096:.043
   const a=A+x,e=A+.5-x,f=B+y,h=B+.496-(tupida?.044:.008)
   const n=[0,1,0],uv=semilla%2?[e,f,e,h,a,h,a,f]:[a,f,a,h,e,h,e,f]
   b.face('follaje',pts,color,uv,[n,n,n,n])
  }
  function jardin(a,e,r,d,h,modo){
   const N=Math.max(1,Math.ceil((e-a)/5.3))
   const muro=modo==='espada'?0xa39f97:modo==='hierro'?carbon:ocre
   const m=id===606849547&&det?'granito21':modo==='espada'||modo==='hierro'?'solid':'clay'
   for(let j=0;j<N;j++){
    const s=a+j*(e-a)/N,t=a+(j+1)*(e-a)/N
    plano(s,t,.115,h,d,muro,m)
    losa(s,t,h,r,d,muro)
    if(!j)lado(s,.115,h,r,d,muro,m)
    if(j===N-1)lado(t,.115,h,d,r,muro,m)
    if(!det)continue
    plano(s,t,h-.053,h+.022,d+.029,m==='clay'?0xac775f:pizarra)
    losa(s+.038,t-.038,h+.038,r+.04,d-.051,0x343521)
    const isla=modo==='isla',seto=modo==='seto'||isla,lima=modo==='lima'
    if(seto||lima){
     const H=h+(isla?.587:seto?.865:.536),claro=seto?0x97bb88:0xd9ee89
     const color=seto?0x30472b:0x738735
     const N=Math.ceil((t-s)/.92),ancho=(t-s)/N
     const nucleo=H-(lima?.194:.162)
     caja(s+.036,t-.036,h+.036,nucleo,d-.101,r+.082,color,'solid',5)
     if(isla){
      b.face('clay',[p(t,.114,r),p(t,h,r),p(s,h,r),p(s,.114,r)],muro)
      b.face('solid',[p(t-.036,h,r+.082),p(t-.036,nucleo,r+.082),p(s+.036,nucleo,r+.082),p(s+.036,h,r+.082)],color)
     }
     for(let k=0;k<N;k++){
      const u=s+k*ancho,v=u+ancho,f=(j+3)*17+k+11
      const Y=H+Math.sin(f*1.23)*(lima?.086:.033),borde=d-.047+.028*Math.cos(f)
      mata([p(u-.082,h,borde),p(u-.069,Y,borde-.022),p(v+.095,Y,borde+.011),p(v+.061,h,borde-.016)],f,claro,true)
      if(isla)mata([p(v+.04,h,r+.05),p(v+.061,Y,r+.03),p(u-.035,Y+.013,r+.02),p(u-.061,h,r+.04)],f+3,claro,true)
      if(d-r>.42){
       const M=Math.ceil((d-r)/1.14),prof=(d-r-.061)/M
       for(let m=0;m<M;m++){
        const z=r+.03+m*prof,Z=z+prof
        // En las islas bajas del hotel se ve el seto casi de canto.
        // Usar las hojas del fresno, que mantienen el alfa en ángulos rasantes.
        const tapa=[p(u-.043,Y-.022,Z+.03),p(u-.017,Y-.025,z),p(v+.026,Y-.032,z-.03),p(v+.038,Y-.044,Z+.014)]
        if(isla){
         const a=(f+m)%2?.21:.77,e=1-a,n=[0,1,0]
         b.face('ash',tapa,0x6e9461,[a,.22,a,.78,e,.78,e,.22],[n,n,n,n])
        }else mata(tapa,f+m+1,claro,true)
       }
      }
     }
     if(d-r>.52)for(const l of [s+.015,t-.015]){
      for(let k=0;k<2;k++){
       const f=r+k*(d-r)/2,g=f+(d-r)/2
       mata([p(l,h,f),p(l,H,f),p(l,H+.027,g),p(l,h,g)],k,claro,true)
      }
     }
     continue
    }
    const ramas=Math.max(1,Math.ceil((t-s)/(modo==='espada'?.52:.97)))
    for(let k=0;k<ramas;k++){
     const u=s+(k+.5)*(t-s)/ramas,irregular=Math.sin(k*7+j*13)
     if(modo==='espada'){
      // Espadas rígidas con dobleces. Dos tonos a cada lado de la nervadura.
      for(let f=-2;f<=2;f++){
       const A=(2.4+u+f)*3.12,X=Math.sin(A),Z=Math.cos(A)
       const w=u+f*.049,m=w+f*.108+X*.116,H=h+1.52-.18*Math.abs(f)+irregular*.28
       const l=d-.385+Z*.132,t=d-.457+X*.254
       const a=p(w-.092,h+.037,l),v=p(m,H,t),e=p(w+.092,h+.037,l)
       const c=p(w,h+.061,l+.092)
       b.face('solid',[a,v,c],f%2?0x677751:0x849379)
       b.face('solid',[c,v,e],f%2?0x43563a:0x516f55)
      }
     }else{
      const H=h+(modo==='hierro'?1.273:.554)+irregular*.138,D=d-.285+.026*Math.cos(u)
      mata([p(u-.68,h-.031,D),p(u-.77,H,D+.102),p(u+.732,H+.071,D-.047),p(u+.71,h,D-.012)],k+2*j,modo==='rombo'?k%2?0x9fae74:0xb5be86:0xb1cc8d,true)
      if(modo==='hierro')mata([p(u-.82,h,D-.34),p(u-.93,H+.39,D-.297),p(u+.89,H+.24,D-.376),p(u+.88,h,D-.365)],k+14+j,0x93ab74)
     }
    }
   }
   if(modo==='hierro')reja(a,e,h,h+1.12,d-.047,Math.ceil((e-a)/.19))
   if(modo==='rombo')reja(a,e,h,h+1.56,r+.08,Math.ceil((e-a)/.74),true)
  }
  if(nivel)for(const pieza of patios[id]?.[i]||[])jardin(...pieza)

  // Distribuir vanos sin superponer la placa del edificio a sus accesos.
  function calle(c,m,vanos=[],h=base){
   let s=0
   for(const [a,e,modo,op] of vanos){
    plano(s,a,.1,h,0,c,m)
    if(modo==='puerta'){
     puerta(a,e,op)
     plano(a,e,op.y||2.83,h,0,c,m)
    }else if(modo==='portal'){
     plano(a,e,.1,.728,0,c,m)
     if(det)plano(a,e,3.1,h,0,c,m)
     else plano(a,e,.74,h,0,vidrio)
    }else if(modo==='garaje'){
     garaje(a,e,2.5,op)
     plano(a,e,2.5,h,0,c,m)
    }else{
     const [y,t,n]=op
     const fondo=id===1951756753?.817:id===639406226?.337:id===1070840639?.183:0
     plano(a,e,.1,y,0,c,m)
     plano(a,e,t,h,0,c,m)
     if(fondo){
      lado(a,y,t,0,-fondo,c,m);lado(e,y,t,-fondo,0,c,m)
      losa(a,e,y,-fondo,.02,acero);losa(a,e,t,.016,-fondo,pizarra)
     }
     plano(a,e,y,t,-fondo,0x3f4b55,'glass')
     if(det){
      const ritmo=(e-a)/n
      rayas(a,e,y,t,.055-fondo,ritmo,grafito,true,1)
      for(const x of [a,e])plano(x-.046,x+.046,y,t,.073-fondo,grafito)
      plano(a,e,t-.34,t-.305,.071-fondo,grafito)
      caja(a-.06,e+.06,y-.066,y,.11,0,pizarra,'solid',7)
     }
    }
    s=e
   }
   plano(s,L,.1,h,0,c,m)
  }
  // Los vacíos verticales comparten el vidrio y sus perfiles. Los antepechos
  // proyectan una sombra real, también en los costados de los balcones.
  function plantaAlta(a,e,c,m,columnas,{pil=.63,pecho=.65,canto=.32,balcones=[],vuelta=.26,
    marco=grafito,zocalo=c,zmaterial=m,vuelo=1.03,Y=base,fin=n,baranda='vidrio',travesano=.37,persianas=false,triple=false,techoPlano=false,tono=0x525b5d}={}){
   const w=(e-a)/columnas,borde=Y+paso*fin
   const lleno=balcones.length===columnas
   if(!det){
    const j=6284,l=(fin+1)*512+(m==='clay'?tipoUV:3)*16+1.25
    plano(a,e,Y,borde,0,m==='clay'?color:c,'urbano',[j,l,j,l+fin,j+columnas,l+fin,j+columnas,l])
    for(let i=0;i<columnas;i++)if(balcones.includes(i)){
     const A=a+i*w,E=A+w
     for(let k=0;k<fin;k++)plano(A,E,Y+k*paso,Y+k*paso+1.04,vuelo,0x56616a)
    }
    plano(a,e,borde,borde+.38,vuelta,zocalo,zmaterial)
    return
   }else{
    for(let k=0;k<columnas;k++){
     const A=a+k*w,E=A+w
     plano(A,E,Y,borde,0,tono+(k*13%19)*65536,'glass')
     const xc=(A+E)/2
     // Los tres perfiles comparten el plano de la carpintería del ventanal.
     if(!triple&&w>2.28)plano(A+.5*pil,E-.5*pil,Y,borde,.058,marco,'hierro21',[0,.222,0,.342,1,.342,1,.222])
     if(triple||w>4.83)for(const j of [-1,1]){
      const f=xc+j*(triple?(w-pil)/6:w*.23)
      plano(f-.026,f+.026,Y,borde,.035,marco)
     }
    }
   }
   for(let i=0;i<=columnas;i++){
    const s=a+i*w,A=i?s-pil/2:a,E=i===columnas?e:s+pil/2
    caja(A,E,Y,borde,vuelta,0,c,m,1)
    if((w<=2.28||triple)&&pil>.29){
     if(i)plano(A-.066,A,Y,borde,.061,marco)
     if(i<columnas)plano(E,E+.066,Y,borde,.061,marco)
    }
   }
   for(let f=0;f<fin;f++){
    const y=Y+paso*f,t=y+paso
    caja(a,e,t-canto,t,vuelta+.018,.025,c,m,2)
    if(!lleno&&pecho>.05){
     if(!balcones.length)plano(a,e,y,y+pecho,vuelta+.018,zocalo,zmaterial)
     else for(let k=0;k<columnas;k++)if(!balcones.includes(k)){
      const A=a+k*w,E=A+w
      plano(A,E,y,y+pecho,vuelta+.018,zocalo,zmaterial)
     }
    }
    const h=t-canto-travesano
    plano(a,e,h,h+.04,.049,marco)
    if(persianas)for(let i=0;i<columnas;i++)if((i*5+f*3)%7<3){
     const A=a+i*w+pil*.5+.068,E=A+w-pil-.136,B=t-canto-.38-((i+f)%4)*.32
     plano(A,E,B,t-canto,.019,0xb3b1ab)
     if(f<3)rayas(A,E,B+.033,t-canto-.04,.031,.15,0x898781,false,1)
    }
    for(const k of balcones){
     const margen=id===639406226?.418:.028,A=a+k*w+margen,E=A+w-2*margen
     caja(A,E,y,y+.164,vuelo,0,zocalo,zmaterial,7)
     {
      const d=vuelo-.058
      if(baranda==='horizontal'){
       plano(A,E,y+.164,y+1.098,d,grafito,'hierro21',[0,.4064,0,.7936,1,.7936,1,.4064])
       continue
      }
      if(baranda==='vertical'){reja(A,E,y+.16,y+1.06,d,Math.ceil(w/.25));continue}
      plano(A+.036,E-.036,y+.186,y+1.028,d,0x688087,'portal21')
      lado(A+.029,y+.186,y+1.028,vuelta,d,0x688087,'portal21')
      lado(E-.029,y+.186,y+1.028,d,vuelta,0x688087,'portal21')
      plano(A,E,y+.157,y+1.093,d+.019,marco,'hierro21',[0,.208,0,.3904,1,.3904,1,.208])
     }
    }
   }
   if(!techoPlano)caja(a,e,borde,borde+.38,vuelta+.19,-.012,zocalo,zmaterial,7)
  }
  function accesoUrbano(s,w,numero,tono=arena){
   return [s-w/2,s+w/2,'puerta',{tono,numero}]
  }

  // El tramo termina al comienzo de las baldosas urbanas, 2,57 m antes
  // del sardinel. La cota se invierte aquí para compensar la nivelación
  // de la planta baja que ejecuta ciudad.js después de dibujar el frente.
  const accesos=[]
  function senda(s,w,garaje=false){accesos.push([s-.5*w,s+.5*w,garaje])}
  function acera(){
   const calle=andenes[id]?.[i]
   if(!det||!calle)return
   const [f,g,iz=0,de=0,origen=0]=calle
   const gala=id===1202728658,uan=id===606849547
   const x0=Math.min(0,origen),fin=L
   const cota=(s,t,y)=>{
    const q=p(s,y,t)
    if(!pendiente)pendiente=rasante(ring,pisos)
    const k=(pendiente.medio-altura(q[0],q[2]))/pendiente.planta
    q[1]=.16+(y-.16)/(1+k)
    return q
   }
   const cubre=(s,d,x,D,y,c,m='solid')=>b.face(m,[cota(s,d,y),cota(x,d,y),cota(x,D,y),cota(s,D,y)],c,[s/3,d/3,x/3,d/3,x/3,D/3,s/3,D/3])
   const recta=s=>f+s*(g-f)/L
   const tramos=Math.ceil(Math.max(f,g)/2.21),puntos=[x0,L]
   for(const [a,e] of accesos)puntos.push(a,a+.135,e-.135,e)
   puntos.sort((a,b)=>a-b)
   const solado=uan?'adoquin21':'paving',claro=uan?0xaaaeb0:gala?0xc8bfb4:0xb4b1aa
   // En el último tramo se prolonga un faldón por debajo de la acera
   // general. Así la costura sigue el terreno incluso en las esquinas.
   function pieza(a,e,retro,avan,c,m,N=1){
    for(let k=0;k<=tramos;k++){
     const h=k/tramos,H=Math.min(1,(k+1)/tramos)
     function vertice(s,extra,alto,t){
      const x=s+extra*t
      const d=alto?recta(x)+.083:t*(recta(x)-.218)
      return [cota(x,d,alto?.27:.287),x/3,d/3]
     }
     let A=vertice(a,retro,false,h),D=vertice(a,retro,k===tramos,H)
     for(let j=1;j<=N;j++){
      const u=j/N,s=a+u*(e-a),r=retro+(avan-retro)*u
      const B=vertice(s,r,false,h),C=vertice(s,r,k===tramos,H)
      if(!k&&e===a)b.face(m,[A[0],C[0],D[0]],c,[A[1],A[2],C[1],C[2],D[1],D[2]])
      else b.face(m,[A[0],B[0],C[0],D[0]],c,[A[1],A[2],B[1],B[2],C[1],C[2],D[1],D[2]])
      A=B;D=C
     }
    }
   }
   for(let j=1;j<puntos.length;j++){
    const a=puntos[j-1],e=puntos[j]
    if(e-a<.002)continue
    const pasaje=accesos.find(([p,q])=>p<=a&&e<=q)
    const cenefa=e-a<.14&&pasaje
    const tono=cenefa?pasaje[2]?0x757574:0x936555:pasaje?pasaje[2]?0xabaaa7:0xd6d1c6:claro
    pieza(a,e,0,0,tono,cenefa?'solid':pasaje?.[2]?'adoquin21':solado,Math.ceil((e-a)/2.6))
   }
   if(iz)pieza(x0,x0,-iz,0,claro,solado,Math.ceil(iz/2.57))
   if(de)pieza(fin,fin,0,de,claro,solado,Math.ceil(de/2.57))
   // En la esquina de la 98 el muro gira dos veces y retrocede
   // unos ocho metros. Cubrir ambas gradas de la huella hasta la calle.
   if(gala){
    for(let k=0;k<4;k++){
     const D=-2.02*k
     cubre(-8.39,D-2.02,-4.45,D,.287,claro,solado)
    }
    cubre(-4.45,-.846,0,0,.287,claro,solado)
   }
   // Canaleta transversal, continua al abrir el portón. La rejilla comparte
   // la máscara de lamas y se nivela con el piso por tramos de dos metros.
   for(const [a,e,carro] of accesos)if(carro){
    const N=Math.ceil((e-a)/2.08),w=(e-a-.57)/N
    for(let j=0;j<N;j++){
     const u=a+.285+j*w,v=u+w
     cubre(u,.257,v,.467,.303,0x3c3d3f)
     const x=u+.014,X=v-.014,T=w/.474
     b.face('hierro21',[cota(x,.28,.313),cota(X,.28,.313),cota(X,.446,.313),cota(x,.446,.313)],0x9c9d98,[0,.02,T,.02,T,.046,0,.046])
    }
   }
   // Marco de agregado y tierra vista de las matas de borde censadas.
   const matas=id===246911031&&i===34?[[.241,4.967]]:
    id===929612547&&i===4?[[15.407,4.228],[19.518,4.284],[23.503,4.275]]:[]
   for(const [x,d] of matas){
    cubre(x-.69,d-.49,x+.69,d+.49,.308,0x8a857b)
    cubre(x-.596,d-.395,x+.596,d+.395,.319,0x443928,'old')
   }
  }

  function poste(s,d,y,h,r,c,n=10){
   const q=(i,t)=>p(s+r*Math.sin(i*Math.PI*2/n),t,d+r*Math.cos(i*Math.PI*2/n))
   for(let i=0;i<n;i++)b.face('solid',[q(i,y),q(i,h),q(i+1,h),q(i+1,y)],c)
  }
  function escalera(c,pulido=false){
   const solado=pulido?'granito21':'solid',contraste=pulido?0x1b1b1c:pizarra
   const {s,w,n,r}=escaleras[id],a=s-w/2,e=s+w/2,N=r+n*huella,h=.292+n*contrahuella
   // La rasante cruza la escalera. Dividir transversalmente el descanso
   // y las huellas evita que la interpolación lineal abra grietas en el medio.
   const tramos=det?Math.ceil(w/3.95):1
   for(let j=0;j<tramos;j++)losa(a+w*j/tramos,a+w*(j+1)/tramos,h,0,r,c,solado)
   if(!det){
    b.face('solid',[p(a,h,r),p(e,h,r),p(e,.295,N),p(a,.295,N)],c)
    return
   }
   for(let k=0;k<n;k++){
    const d=N-k*huella,y=.292+k*contrahuella
    for(let j=0;j<tramos;j++){
     const A=a+w*j/tramos,E=a+w*(j+1)/tramos
     plano(A,E,k?y:.117,y+contrahuella,d,pulido?c:acero,solado)
     losa(A,E,y+contrahuella,d-huella,d,c,solado)
     plano(A,E,y+contrahuella-.024,y+contrahuella-.005,d+.013,pulido?0x454646:pizarra)
    }
   }
   for(const l of [-1,1]){
    const u=s+l*(w*.5+.055)
    caja(u-.11,u+.11,.126,h+.08,r,0,contraste,solado,7)
    for(const t of [u-.11,u+.11]){
     const v=[p(t,.1,r),p(t,h+.08,r),p(t,.463,N),p(t,.1,N)]
     b.face(solado,t<u?v:v.reverse(),contraste)
    }
    b.face('solid',[p(u-.11,h+.08,r),p(u+.11,h+.08,r),p(u+.11,.463,N),p(u-.11,.463,N)],acero)
    plano(u-.11,u+.11,.105,.463,N,contraste,solado)
    for(const d of [r*.12,r,N-.06]){
     const y=d<=r?h:.45
     poste(u,d,y,y+.934,.034,acero,6)
    }
    for(const [x,X,y,Y] of [[r*.12,r,h,h],[r,N,h,.45]])for(const t of [.41,.9]){
     b.face('solid',[p(u-.045,y+t,x),p(u+.045,y+t,x),p(u+.045,Y+t,X),p(u-.045,Y+t,X)],acero)
     const v=u+l*.045
     b.face('solid',[p(v,y+t-.059,x),p(v,y+t,x),p(v,Y+t,X),p(v,Y+t-.059,X)],pizarra)
    }
   }
  }
  function marquesina(s,w,h,flecha,d,c){
   const N=18
   const curva=i=>{
    const a=Math.PI*i/N,x=s-.5*w*Math.cos(a),z=Math.sin(a)
    return [x,h+flecha*z,1.16+(d-1.16)*z]
   }
   for(let i=0;i<N;i++){
    const [a,y,t]=curva(i),[e,Y,T]=curva(i+1)
    b.face('steel',[p(a,y,t),p(a,y+.113,t),p(e,Y+.113,T),p(e,Y,T)],c)
    b.face('steel',[p(a,y,t),p(e,Y,T),p(e,Y,.11),p(a,y,.11)],0xb6b9b8)
    if(i%2){
     losa(a-.041,a+.041,y-.046,t,.18,c)
     for(const x of [a-.041,a+.041])lado(x,y-.074,y,x<a?.16:t,x<a?t:.16,c)
    }
   }
  }

  switch(diseno){
   case 'botanika':{
    calle(pizarra,'solid',[
     [.54,9.64,'vidrio',[.48,5.34,6]],
     [10.04,18.34,'puerta',{tono:bronce,numero:3,y:5.18,f:3.48,teca:true}],
     [18.84,31.16,'vidrio',[.47,5.31,7]],
     [33.05,L-.6,'vidrio',[.72,5.31,17]]
    ])
    plantaAlta(0,L,new T.Color(.69,1.18,1.73),'clay',14,{pil:.48,pecho:.49,canto:.47,vuelo:1.29,balcones:[0,1,3,4,6,8,10,12,13]})
    for(let j=0;j<7;j++)caja(j*L/7+.15,j*L/7+.49,.16,base,.19,-.023,bronce,'solid',1)
    break
   }
   case 'botanikaLado':{
    if(i===46)senda(8.53,5.72)
    else senda(12.95,4.5,true)
    const pardo=new T.Color(.69,1.18,1.73)
    calle(0x39373a,'solid',i===46?[[.22,5.05,'vidrio',[.359,5.36,3]],
     [5.67,11.39,'puerta',{tono:pizarra,teca:true,y:4.99,f:3.4,numero:3}],[11.91,L-.21,'vidrio',[.364,5.36,3]]]:
     [[.72,9.46,'vidrio',[.38,5.24,6]],[10.7,15.2,'garaje']])
    for(const s of [.24,5.4,11.63,L-.24])caja(s-.215,s+.215,.123,base,.21,-.085,pizarra,'solid',1)
    plantaAlta(0,5.56,pardo,'clay',1,{pil:.57,pecho:.36,canto:.36,balcones:[0],vuelo:1.41})
    if(det)for(let j=0;j<n;j++){
     const y=planta(j)
     caja(0,6.1,y-.163,y+.186,1.423,1.149,pardo,'clay',3)
     losa(5.55,6.1,y-.163,1.151,0,pardo,'clay')
    }
    plantaAlta(8.63,L,pardo,'clay',2,{pil:.35,pecho:.39,canto:.43,balcones:[1],vuelo:1.15})
    plano(5.56,8.63,base,alto,.038,pardo,'clay')
    if(det)for(let j=0;j<n;j++){
     const y=planta(j)
     plano(6.65,7.21,y+1.01,y+1.58,.121,0x252932,'glass')
     plano(8.94,12.23,y+.974,y+1.026,.057,grafito)
    }
    for(let j=0;j<=n;j++)caja(0,L,planta(j)-.26,planta(j)+.05,.359,.021,pardo,'clay')
    break
   }

   // Casa Chicó. Dos alas separadas por una grieta de luz sobre la 21.
   case 'casaNorte':
   case 'casaSur':
   case 'casaLado':{
    const sur=diseno==='casaSur',norte=diseno==='casaNorte'
    const A=norte?6.24:.73,E=sur?23.94:L-.72
    const vanos=[[A,E,'vidrio',[.74,3.01,Math.round((E-A)/1.08)]]]
    if(norte)vanos.unshift([.64,5.47,'garaje',carbon])
    if(sur)vanos.push(accesoUrbano(28.15,6.62,0,pizarra))
    calle(0xc6b99d,'cement',vanos)
    if(det){
     for(let x=A+.52;x<E-.42;x+=1.09)caja(x-.12,x+.12,.72,3.07,.135,0,0xb1a991,'solid',1)
     if(sur)senda(28.15,5.87)
     if(norte)senda(3.06,5.41,true)
    }
    const tierra=0xffe6ad,marco=0xd0c7b5
    plantaAlta(0,L,tierra,'clay',10,{pil:.62,pecho:.74,canto:.29,balcones:norte?[1,4,6]:[0,3,7,9],
     zocalo:0x948678,zmaterial:'solid',persianas:true})
    for(const s of [.4,L*.5,L-.4])caja(s-.39,s+.39,base-.26,alto+.12,.51,.025,marco,'solid',7)
    for(const t of [base,techo])caja(0,L,t-.31,t+.1,.553,.012,marco,'solid',3)
    break
   }
   // Parque 96. Los dos cuerpos del centro están hundidos entre machones
   // de ladrillo con franjas de barandales horizontales.
   case 'medianera96':{
    const arena=new T.Color(1.36,2.02,2.22),ultimo=planta(n-2)
    plano(0,L,.13,.64,0,pizarra)
    plano(0,L,.64,base,0,arena,'clay')
    if(i===3){
     plantaAlta(0,L,arena,'clay',2,{pil:.89,pecho:1.13,canto:.78,fin:n-2,techoPlano:true})
     plantaAlta(0,L,marfil,'solid',2,{pil:.91,pecho:1.22,canto:.81,Y:ultimo,fin:2})
     if(det)rayas(.66,L-.79,1.27,2.65,.12,.123,grafito)
     plano(.66,L-.79,1.27,2.65,.071,carbon)
    }else{
     plano(0,L,base,ultimo,0,arena,'clay')
     plano(0,L,ultimo,alto,0,marfil)
    }
    break
   }
   case 'parque96':
   case 'parque96Lado':{
    const frente=diseno==='parque96',arena=new T.Color(1.36,2.02,2.22),ultimo=planta(n-2)
    const vanos=frente?[[1.14,6.71,'vidrio',[.91,2.97,4]],[8.86,13.23,'vidrio',[.89,2.96,3]],
      accesoUrbano(16.21,4.37,1,pizarra),
      [19.7,26.95,'garaje',0x202323]]:[[1.84,5.03,'vidrio',[1.14,2.88,2]],[6.61,9.85,'vidrio',[1.14,2.88,2]],[12.26,L-2.13,'vidrio',[1.14,2.88,3]]]
    calle(arena,'clay',vanos)
    if(frente&&det){
     senda(16.21,3.89);senda(23.32,6.95,true)
     for(const x of [.49,7.64,13.61,18.93,L-.588])caja(x-.275,x+.275,.126,base,.376,.013,arena,'clay')
     caja(.061,L-.061,base-.193,base+.124,.647,.01,pizarra,'solid',7)
    }
    if(frente){
     plantaAlta(0,L,arena,'clay',6,{fin:n-2,pil:1.23,pecho:.92,canto:.4,vuelta:.41,
      baranda:'horizontal',balcones:[2,3],vuelo:.94,techoPlano:true})
    }else{
     plantaAlta(0,9.28,arena,'clay',3,{fin:n-2,pil:.91,pecho:.24,canto:.34,techoPlano:true})
     plantaAlta(9.28,L,arena,'clay',3,{fin:n-2,pil:.93,pecho:1.29,canto:.67,techoPlano:true,
      baranda:'horizontal',balcones:[0,2],vuelo:.8})
    }
    plantaAlta(0,L,marfil,'solid',6,{Y:ultimo,fin:2,pil:.86,canto:.41,baranda:'horizontal',balcones:frente?[1,3]:[3,5],vuelo:.8})
    if(frente){
     for(const k of [2,3]){
      const a=k*L/6,e=a+L/6
      for(let j=0;j<n-2;j++){
       const y=planta(j)
       caja(a+.394,e-.394,y-.16,y+.143,.999,.176,0x454440,'solid',7)
      }
     }
     for(const k of [2,3,4]){
      const t=k*L/6
      caja(t-.605,t+.605,base-.06,ultimo,.825,.415,arena,'clay',3)
     }
     caja(8.53,19.82,alto+.74,alto+1.02,.38,-.17,pizarra,'solid',7)
     for(let j=0;j<10;j++){
      const s=8.6+j*1.23
      caja(s-.063,s+.063,alto+.7,alto+.924,.41,-3.25,acero,'solid',7)
      if(!(j%3))caja(s-.074,s+.074,alto-.12,alto+.745,.206,-.07,grafito)
     }
    }
    break
   }
   // Navarra. Antepechos blancos y celosía oliva en la franja de servicios.
   case 'navarra':
   case 'navarraLado':{
    const acceso=diseno==='navarra'
    const vanos=acceso?[[.74,6.93,'vidrio',[.62,2.84,4]],accesoUrbano(10,4.38,4,bronce),[13.1,19.13,'vidrio',[.7,2.84,4]],[20.52,25.47,'garaje']]:
     [[1.53,L-1.1,'vidrio',[.59,2.64,8]]]
    calle(0x6b5546,'solid',vanos)
    const cafe=0xc0a18d,m=L*.5,q=acceso?2.37:1.52
    for(const [a,e] of [[0,m-q],[m+q,L]]){
     plantaAlta(a,e,cafe,'clay',acceso?2:1,{pil:1.36,pecho:.7,travesano:1.48,persianas:true,triple:true,marco:carbon})
    }
    plano(m-q,m+q,base,alto,0,cafe,'clay')
    if(det)for(let j=0;j<n;j++){
     const y=planta(j)
     for(const t of [-1,1]){
      const a=m+t*q*.61
      plano(a-.34,a+.34,y+.86,y+paso-.36,.026,vidrio,'glass')
      plano(a-.34,a+.34,y+1.248,y+1.28,.047,carbon)
     }
    }
    plano(m-.744,m+.744,base,techo,.34,0x727673)
    if(det)rayas(m-.744,m+.744,base+.094,techo,.36,.203,carbon,false,1)
    for(const s of [m-.8,m+.8])caja(s-.061,s+.061,base,techo,.413,.036,0x41463e)
    caja(0,L,base-.43,base+.22,.741,0,marfil,'solid',7)
    if(acceso){cableado(3.71,6.06);senda(10,3.68);senda(22.89,4.64,true)}
    break
   }
   case 'nove':
   case 'noveLado':{
    const lateral=diseno==='noveLado',ladrillo=new T.Color(1.13,1.49,1.63)
    const vanos=lateral?[[.52,5.14,'garaje'],accesoUrbano(15.1,5.38,7,grafito),
     [19.4,L-1.8,'vidrio',[.99,2.85,8]]]:[[.88,L-.92,'vidrio',[.81,2.84,8]]]
    calle(ladrillo,'clay',vanos)
    if(!lateral){
     const a=6.75,e=L-8.14
     plantaAlta(0,a,ladrillo,'clay',2,{pil:.98,pecho:.86,canto:.44,persianas:true})
     // Retranqueo empotrado entre las dos costillas rojas del centro.
     avance=-.61
     plantaAlta(a,e,marfil,'solid',4,{pil:.37,pecho:.62,canto:.53,balcones:[0,3],persianas:true})
     avance=.394
     plantaAlta(e,L,ladrillo,'clay',2,{pil:.56,pecho:.63,canto:.48,persianas:true,vuelta:.412})
     avance=0
     losa(a,e,base,-.61,0,pizarra)
     losa(e,L,base,.394,0,ladrillo,'clay')
     for(const s of [.26,a-.11,e+.11,L-.28])caja(s-.13,s+.13,base-.38,alto+.2,.928,-.62,0xde9472,'clay',7)
     cableado(1.52,6.04,true)
    }else{
     plantaAlta(0,L,ladrillo,'clay',11,{pil:1.07,pecho:1.21,canto:.53,persianas:true})
     for(const s of [8.21,18.91,L-7.45])caja(s-.21,s+.21,base,alto+.06,.5,0,0xde8863,'clay')
    }
    break
   }
   case 'ozum':{
    const s=13.4
    calle(0xe2b79c,'clay',[[.4,4.95,'vidrio',[1.04,2.76,3]],[5.6,10.4,'garaje',0x434e47],
     [s-2.165,s+2.165,'puerta',{numero:9,tono:0x343730,subida:2*contrahuella}],[16.6,19.3,'vidrio',[1.03,2.78,2]]])
    if(det){
     for(let j=0;j<27;j++){
      const t=5.61+j*.18
      plano(t,t+.106,.32,2.52,-.046,0x576054)
      b.face('solid',[p(t,2.49,.03),p(t,2.9,.44),p(t+.108,2.9,.44),p(t+.108,2.49,.03)],0x4b534c)
     }
     escalera(0xc7bba8)
     senda(s,3.58)
     senda(8.03,4.78,true)
    }
    const color=0xe9b694
    plano(0,1.43,base,alto,.234,color,'clay')
    plantaAlta(1.43,8.23,color,'clay',2,{pil:1.445,pecho:1.04,canto:.62})
    plano(8.23,9.58,base,alto,.234,color,'clay')
    plantaAlta(9.58,L,color,'clay',3,{pil:.48,pecho:.56,balcones:[1,2],baranda:'vertical',persianas:true})
    for(const x of [1.05,8.73]){
     caja(x-.64,x+.64,base-.25,alto+.93,.82,.23,color,'clay',7)
     caja(x-.51,x+.51,planta(1),alto+1.34,1.01,.85,color,'clay',7)
     caja(x-.61,x+.61,alto+1.3,alto+1.65,.92,.11,grafito,'solid',3)
     caja(x-.72,x+.72,alto+1.64,alto+1.8,1.13,-.03,0xbaafa2,'solid',7)
    }
    break
   }

   // UAN. Las dos cintas oscuras se interrumpen en los vanos y continúan
   // en sus dos travesaños. El volumen de recepción sobresale hasta cubierta.
   case 'uan':
   case 'uanCorto':{
    const principal=diseno==='uan',gris=new T.Color(.72,.89,1.17)
    const s=escaleras[id].s,TOPE=alto-1.25,pulido=0x15181a
    const juntas=0x46494a,carbonilla=0x304765
    function franja(a,e,N){
     const w=(e-a)/N
     plano(a,e,.117,base,0,pulido,det?'granito21':'solid')
     plano(a,e,base,TOPE,0,0x353c4a,'glass')
     plano(a,e,TOPE,alto,0,gris,'cement')
     for(const y of [base-.435,TOPE-.062])caja(a,e,y,y+.24,.345,.011,carbon,'solid',2)
     const cruces=[base+(TOPE-base)/3,base+2*(TOPE-base)/3]
     for(const y of cruces)plano(a,e,y-.036,y+.036,.063,carbon)
     for(let k=0;k<=N;k++){
      const x=a+k*w,A=Math.max(a,x-.24*w),E=Math.min(x+.24*w,e)
      caja(A,E,base-.22,TOPE-.05,.299,.023,gris,'cement',1)
      for(const y of cruces)plano(A,E,y-.205,y+.205,.336,carbonilla,'clay')
      if(!det)continue
      if(k&&k<N)plano(x-.009,x+.009,base-.16,TOPE-.05,.318,juntas)
      rayas(A,E,base+.19,TOPE-.07,.311,.6,juntas,false,2)
     }
     if(!det)return
     rayas(a+.29,e,TOPE,alto,.015,.6,juntas,true,2)
     plano(a,e,TOPE+.655,TOPE+.673,.017,juntas)
     if(principal){
      rayas(a,e,.41,3.72,.046,1.19,0x414346,true,2)
      for(const y of [1.26,2.43,3.64])plano(a,e,y,y+.021,.051,0x454747)
     }
    }
    if(!principal){franja(0,L,Math.max(2,Math.round(L/2.44)));break}
    const a=s-5.91,e=s+5.91,R=alto+.62
    franja(0,a,10);franja(e,L,4)
    plano(a,e,.115,1.485,.01,pulido,det?'granito21':'solid')
    plano(a,e,1.485,3.988,.027,0x3f4b55,'glass')
    caja(a,e,3.97,R,.796,.001,0xe0ded8,'solid',6)
    for(const u of [a,e-1.16]){
     caja(u,u+1.16,3.76,R+.116,1.126,-.02,marfil,'solid',7)
     plano(u+.562,u+.583,4.08,R,1.162,0xb6b6b4)
    }
    if(!det)break
    const co=0xbdbdb9
    for(const u of [s-3.64,s+3.64]){
     plano(u-.44,u+.44,5.96,R-1.13,.837,0x424448,'glass')
     for(const y of [7.62,9.31])plano(u-.47,u+.47,y,y+.066,.866,grafito)
    }
    rayas(a+1.163,e-1.163,4.75,R-.38,.816,1.198,co,false,2)
    for(const u of [s-2.49,s+2.49])plano(u-.012,u+.012,4.76,R-.07,.818,co)
    for(let j=0;j<=8;j++){
     const x=a+(e-a)*j/8
     plano(x-.051,x+.051,1.46,3.983,.127,acero)
    }
    plano(a,e,2.47,2.5,.128,tiza)
    plano(a,e,3.54,3.63,.131,grafito)
    for(const t of [s-.14,s+.14])caja(t-.031,t+.031,2.25,2.93,.173,.11,acero)
    escalera(pulido,true)
    marquesina(s,10.61,3.878,.312,3.847,0xc6c9ca)
    placa(2,s,5.176,1.84,.44,.962)
    caja(s-1.17,s+1.17,5.081,5.733,.931,.804,grafito,'solid',7)
    break
   }
   case 'loftCostado':{
    calle(0x79655c,'solid')
    plantaAlta(0,L,0x8c7465,'solid',1,{pil:.51,pecho:1.05,canto:.65,marco:acero})
    break
   }
   // Tres grupos de tres ventanas. El cubo central sobresale de las alas.
   case 'loft':{
    const s=escaleras[id].s
    calle(0x7b7168,'solid',[[.76,6.66,'garaje',0x594639],[7.36,11.98,'portal'],
     [14.3,19.72,'vidrio',[.33,3.19,4]],[20.11,24.47,'puerta',{y:2.76,tono:0x8b5747}],
     [24.69,L-.25,'vidrio',[.4,3.19,3]]])
    const w=L/3,champana=new T.Color(1.37,2.01,2.29)
    for(const a of [0,w*2])plantaAlta(a,a+w,0x67564d,'solid',3,{pil:.29,pecho:.7,canto:.44,marco:acero,persianas:true})
    plantaAlta(w,2*w,champana,'clay',3,{pil:.67,pecho:.39,canto:.52,balcones:[1],
     baranda:'horizontal',vuelo:1.34,vuelta:.57,marco:acero,persianas:true})
    for(const t of [w,2*w])caja(t-.24,t+.24,base-.33,alto+.103,1.23,0,champana,'clay',7)
    for(const t of [base,techo])caja(w,2*w,t-.31,t+.09,1.26,.012,champana,'clay',7)
    if(det){
     escalera(0xa3a29c)
     const a=s-2.31,e=s+2.31
     lado(a,.732,3.15,.023,-1.49,pizarra)
     lado(e,.732,3.15,-1.49,.023,pizarra)
     losa(a,e,.733,-1.49,0,0x9e9c96)
     losa(a,e,3.11,.027,-1.49,bronce)
     losa(a+.35,e-.35,3.096,-.65,-.713,tiza,'warm')
     // Tras la escalera, vestíbulo retranqueado de dos hojas con paso
     // libre al centro y revestimiento vertical en la segunda crujía.
     plano(a,e,.737,3.11,-1.48,0x23323c,'portal21')
     plano(a,e,.697,3.11,-4.13,0x443a31)
     plano(a+.06,e-.06,2.86,2.9,-4.11,marfil,'warm')
     rayas(a+.08,s-.88,.776,2.84,-4.083,.157,0x9a7655,true)
     plano(s-.82,s+.7,.76,2.7,-4.08,0x565553)
     plano(s-.086,s-.054,.76,2.69,-4.045,grafito)
     for(const t of [a,e])lado(t,.71,3.11,t===a?-1.49:-4.13,t===a?-4.13:-1.49,0x766b61)
     losa(a,e,.733,-4.13,-1.49,arena)
     losa(a,e,3.11,-1.49,-4.13,bronce)
     losa(s-.93,s+.93,.747,-1.94,-.64,0x464545)
     for(const j of [-1,0,1])plano(s+j*1.46-.035,s+j*1.46+.035,.732,3.11,-1.413,grafito)
     for(const x of [s-.137,s+.137])caja(x-.014,x+.014,1.56,2.18,-1.29,-1.44,acero,'solid',1)
     plano(a,e,1.83,1.87,-1.397,acero)
     caja(6.62,13.74,3.1,base+.12,2.16,.02,grafito,'solid',7)
     poste(6.94,1.04,.115,3.1,.24,0xadada7)
     caja(19.93,24.64,2.957,3.442,.174,0,0xb85f50)
     placa(6,22.28,2.978,2.36,.439,.197)
     senda(3.76,6.43,true)
     senda(s,4.99)
     poste(16.46,4.74,.17,2.93,.044,acero,6)
     if(mats.placas21)plano(16.15,16.77,2.39,3.01,4.82,0xffffff,'placas21',[.739,.001,.739,.172,.607,.172,.607,.001])
    }
    break
   }
   // Foto de febrero de 2025. El cerramiento naranja era temporal.
   case 'nodo':{
    plano(0,L,.1,base,.01,pizarra)
    const beige=new T.Color(1.52,2.24,2.74)
    plantaAlta(0,L,beige,'clay',14,{pil:.38,pecho:.55,canto:.41,marco:pizarra})
    for(let j=0;j<n;j++){
     const y=planta(j)
     const tramos=j%2?[[.26,18.26],[19.28,28.29],[30.45,L-.32]]:[[.26,7.19],[9.23,16.19],[21.12,34.01],[38.95,L-.32]]
     for(const [a,e] of tramos){
      if(det){
       caja(a,e,y-.11,y+.67,.981,.163,beige,'clay',7)
       reja(a+.07,e-.07,y+.69,y+1.076,.914,Math.ceil((e-a)/.162))
      }else plano(a,e,y,y+.82,.91,beige,'clay')
     }
    }
    if(det){
     for(let j=0;j<18;j++){
      const a=L*j/18,e=L*(j+1)/18
      if(j===3||j===4){
       plano(a,e,.12,2.45,.144,acero)
       rayas(a,e,.27,2.33,.174,.128,pizarra,true)
      }else{
       plano(a,e,.237,2.29,.155,j%2?0xdb6526:0xd7591f)
       rayas(a,e,.28,2.27,.167,.327,0xb8532d,true,1)
       plano(a,e,.17,.38,.192,pizarra)
      }
      caja(a-.036,a+.036,.161,2.41,.226,.045,0x907555,'solid',5)
     }
     cableado(3.31,6.46)
    }
    break
   }

   case 'hotel':
   case 'hotelLado':
   case 'hotelEsquina':{
    const cobre=0xffd09b,piedra=0xb4a17e
    if(diseno!=='hotel'){
     const f=diseno==='hotelEsquina'
     calle(cobre,'clay',f?[]:[[1.7,L-1.7,'vidrio',[.76,3.49,12]]])
     if(!f){
      plantaAlta(.88,L-.89,cobre,'clay',8,{pil:1.39,pecho:1.02,canto:.51,persianas:true})
      for(const x of [.29,L-1.17])caja(x,x+.83,base,alto+.12,.452,.012,cobre,'clay',7)
      plano(0,.88,base,alto,0,cobre,'clay')
      plano(L-.89,L,base,alto,0,cobre,'clay')
     }else plano(0,L,base,alto,0,cobre,'clay')
     break
    }
    // El marco de piedra apoya sobre un arco rebajado de dos plantas.
    const s=14.45,a=s-5.57,e=s+5.57,piso=planta(1)
    plano(0,a,.1,alto,0,cobre,'clay')
    plano(e,L,.1,alto,0,cobre,'clay')
    plano(a,e,piso,alto,0,cobre,'clay')
    // Un marco de piedra proyecta su propia sombra sobre los tres vanos.
    const arranque=piso+.27,fin=techo-.32
    plano(8.728,20.172,arranque,fin,.172,0x26282b,det?'tinta21':'solid')
    for(let i=0;i<4;i++){
     const t=s+(i-1.5)*4.09
     caja(i?t-.683:7.94,i===3?20.96:t+.683,arranque,fin,.626,.01,piedra,'solid',1)
    }
    for(let j=0;j<n;j++){
     const y=piso+j*paso+.842
     caja(7.94,20.96,j?y-paso+1.776:arranque,j===n-1?fin:y,.644,.068,piedra,'solid',6)
     if(j===n-1||!det)continue
     for(let f=-1;f<=1;f++){
      const t=s+f*4.09
      plano(t-1.364,t+1.364,y,y+.097,.458,grafito)
      plano(t-.044,t+.044,y,y+1.776,.239,carbon)
      plano(t-1.364,t+1.364,y+1.383,y+1.459,.222,carbon)
      for(const k of [t-1.324,t+1.324])plano(k-.045,k+.045,y,y+1.776,.269,carbon)
     }
    }
    const torre=25.63
    caja(21.27,22.71,.14,techo,.096,.015,carbon)
    caja(22.72,24.04,.14,alto+.17,.353,.012,cobre,'clay',7)
    caja(24.37,26.9,.14,alto+.36,.946,-.026,cobre,'clay',7)
    plano(a,e,3.44,piso,.019,vidrio,'glass')
    puerta(a,e,{tono:grafito,y:3.44,vuelo:.24,f:3.76})
    placa(8,4.64,3.01,5.82,1.24,.077)
    if(!det)break
    for(let k=0;k<10;k++){
     if(!mats.placas21)break
     const X=(4+k*51)/512,Y=22.5-k*1.293
     plano(torre-.753,torre+.753,Y,Y+1.275,.986,0xffffff,'placas21',[X+.082,.206,X+.082,.317,X,.317,X,.206])
    }
    if(mats.placas21){
     plano(torre-1.165,torre+1.165,9.65,10.74,.99,0xffffff,'placas21',[.292,.006,.292,.154,.005,.154,.005,.006])
     plano(torre-1.073,torre+1.073,24.11,26.11,.99,0xffffff,'placas21',[.47,.003,.47,.159,.337,.159,.337,.003])
    }
    for(let j=0;j<6;j++){
     const x=a+.98+j*1.837
     caja(x-.12,x+.12,piso+.352,piso+.579,.838,.644,grafito,'solid',7)
     plano(x-.087,x+.087,piso+.355,piso+.404,.85,marfil,'warm')
    }
    for(let j=1;j<8;j++){
     const x=a+(e-a)*j/8
     plano(x-.037,x+.037,3.47,piso,.136,carbon)
    }
    for(const y of [4.05,5.27,6.34])plano(a,e,y,y+.066,.113,grafito)
    const arco=t=>5.55+1.52*(1-(2*t-1)**2)
    const radio=t=>2.57+1.29*(1-(2*t-1)**2)
    // Costillas de acero en abanico, vidrio de la visera y arco de remate.
    for(let j=0;j<18;j++){
     const A=j/18,E=(j+1)/18,x=a+(e-a)*A,X=a+(e-a)*E
     const Y=arco(A),H=arco(E)
     b.face('clay',[p(x,Y,.202),p(x,piso+.269,.202),p(X,piso+.269,.202),p(X,H,.202)],cobre,[x/3,Y/3,x/3,piso/3,X/3,piso/3,X/3,H/3])
     tira(x,Y,X,H,.219,.17,piedra)
     const d=radio(A),D=radio(E)
     b.face('portal21',[p(x,3.68,d),p(X,3.68,D),p(X,3.68,0),p(x,3.68,0)],0x698292)
     b.face('solid',[p(x,3.589,d),p(x,3.736,d),p(X,3.736,D),p(X,3.589,D)],carbon)
     losa(x-.05,x+.05,3.579,d,.014,carbon)
     for(const l of [x-.048,x+.048])lado(l,3.57,3.694,l<x?.015:d,l<x?d:.015,carbon)
    }
    for(const t of [a+.41,e-.41])poste(t,.73,.133,3.61,.368,0xc6c2ba,14)
    for(let j=0;j<3;j++){
     const x=21.4+2.24*j,m=7.61-Math.abs(j-1)*.43
     poste(x,2.42,.18,m,.047,acero,7)
     const colores=j===1?[0xdeb537,0x264c8b,0xb03a36]:j?[marfil]:[0x2f4f73]
     for(let r=0;r<colores.length;r++)for(let l=0;l<3;l++){
      const q=(k,f)=>p(x+k*.456,m-.16-.921*f-.142*k,2.465+Math.sin(k*1.82)*.139)
      const g=r/colores.length,h=g+1/colores.length
      b.face('solid',[q(l,h),q(l,g),q(l+1,g),q(l+1,h)],colores[r])
     }
    }
    senda(s,10.7)
    break
   }

  }
  acera()
 }
 const guias=frentes[id]
 // Un frente completo puede costar varios ms: en la construcción por
 // turnos de la cuadra, ceder entre un frente y el siguiente.
 function* recorrer(){
  for(let i=id===1070840639?3:0;i<ring.length;){
   const [j,papel]=guias[i]||[i+1]
   frente(i,j,papel)
   i=j
   if(diferir)yield
  }
  for(const [i,j,k] of T.ShapeUtils.triangulateShape(trazado.map(([x,z])=>new T.Vector2(x,z)),[]))
   b.face('solid',[k,j,i].map(a=>[trazado[a][0],alto,trazado[a][1]]),0x817e75)
 }
 if(diferir)return recorrer()
 for(const _ of recorrer());
 return true
}

// Un tramo puede incluir muescas menores de la huella. Las conservamos en
// medianeras y patios, y en los frentes se conservan las esquinas levantadas.
const frentes={
 246911031:{17:[26,'casaLado'],26:[31,'casaSur'],34:[39,'casaNorte'],39:[46,'casaLado']},
 639406226:{0:[1,'parque96Lado'],1:[2,'parque96'],2:[3,'medianera96'],3:[4,'medianera96'],4:[5,'medianera96'],5:[6,'medianera96']},
 606849547:{0:[1,'uanCorto'],1:[2,'uanCorto'],5:[6,'uanCorto'],6:[8,'uan']},
 1070840639:{3:[23,'botanika'],23:[29,'botanikaLado'],46:[50,'botanikaLado']},
 1951756753:{0:[1,'navarra'],3:[4,'navarraLado']},
 1498816433:{2:[3,'nodo']},
 929612547:{2:[3,'loftCostado'],4:[5,'loft'],6:[7,'loftCostado']},
 763003358:{1:[2,'noveLado'],2:[3,'nove']},
 1202728658:{0:[1,'hotel'],5:[6,'hotelLado'],6:[7,'hotelEsquina'],7:[8,'hotelEsquina'],8:[9,'hotelEsquina'],9:[10,'hotelEsquina']},
 335165057:{3:[6,'ozum']}
}

// Retiro al borde posterior de la acera en cada extremo del frente,
// orejas de esquina y, cuando existe, el paso entre dos bloques.
const andenes={
 246911031:{17:[6.53,6.52,0,7.072],26:[7.07,6.99,6.502],
  34:[6.99,6.92,0,6.792,-2.625],39:[6.76,6.62,6.906]},
 639406226:{0:[7.49,7.39,0,4.971,-.79],1:[4.9,4.58,7.356]},
 606849547:{6:[7.57,6.71]},
 1070840639:{23:[3.07,3.11],46:[8.91,8.78]},
 1951756753:{0:[2.86,3.09,3.795],3:[3.72,3.79,0,2.826]},
 1498816433:{2:[3.3,3.48]},
 929612547:{4:[2.87,3.02]},
 1202728658:{0:[7.18,7.83,0,0,-8.39]},
 335165057:{3:[4.03,4.87]}
}
// Inicio, fin, distancia al paño del fondo y del frente, cota y acabado.
const patios={
 246911031:{
  17:[[.61,19.78,.04,1.91,.48,'hierro']],
  26:[[.48,8.72,.08,2.44,.54,'hierro'],[9.16,24.1,.08,2.44,.54,'hierro']],
  34:[[5.96,17.11,.08,2.34,.51,'hierro'],[18.06,31.78,.08,2.34,.51,'hierro']],
  39:[[1.32,25,.18,2.02,.53,'hierro']]},
 639406226:{1:[[1.02,6.86,.02,1.51,.82,'espada'],[8.79,13.48,.02,1.51,.82,'espada']]},
 606849547:{6:[[2.19,24.98,.04,2.04,.65,'hierro'],[36.94,44.1,.04,1.93,.65,'hierro']]},
 1070840639:{3:[[1.07,8.08,.05,1.3,.63,'espada'],[21,29,.07,1.35,.59,'espada']],
  46:[[.31,4.86,.07,1.18,.63,'espada'],[12.2,15.8,.08,1.11,.58,'espada']]},
 1951756753:{0:[[.32,7.36,.07,1.08,.56,'rombo'],[12.62,19.84,.07,1.08,.56,'rombo']],
  3:[[1.33,19.32,.04,1.13,.58,'rombo']]},
 929612547:{4:[[14.46,19.73,.07,1.04,.62,'lima'],[24.69,29.58,.04,1.05,.63,'lima']]},
 763003358:{1:[[5.56,11.62,.05,.53,.51,'lima'],[19.21,35.7,.05,.52,.55,'lima']],
  2:[[1,22.68,.018,.255,.51,'lima']]},
 1202728658:{0:[[.19,8.55,.12,1.96,.64,'seto'],[20.36,29.17,.12,2.01,.65,'seto'],
   [8.82,10.65,2.27,5.14,.563,'isla'],[18.25,20.08,2.27,5.14,.563,'isla']]}
}
const escaleras={
 606849547:{i:6,s:30.95,w:11.44,n:8,r:1.78},
 929612547:{i:4,s:9.67,w:4.61,n:3,r:.78},
 335165057:{i:3,s:13.4,w:3.41,n:2,r:.65}
}
const huella=.346,contrahuella=.146,apoyos=new Map()
function prepararPeldanos(id,ring,pisos,det){
 if(!det){apoyos.delete(id);return}
 const q=escaleras[id],i=q.i,j=frentes[id][i][0]%ring.length
 const [x,z]=ring[i],[a,b]=ring[j],L=Math.hypot(a-x,b-z)
 apoyos.set(id,{...q,x,z,u:(a-x)/L,v:(b-z)/L,...rasante(ring,pisos)})
}
function rasante(ring,pisos){
 const niveles=ring.map(([x,z])=>altura(x,z)),min=Math.min(...niveles),max=Math.max(...niveles)
 return {medio:.5*(max+min),planta:Math.max(3.4,Math.min(pisos*2.9,max-min+1.4))}
}
export function apoyoNoroccidente(x,z){
 for(const q of apoyos.values()){
  const s=(x-q.x)*q.u+(z-q.z)*q.v-q.s,d=(x-q.x)*q.v-(z-q.z)*q.u
  if(Math.abs(s)>q.w/2||d<0||d>q.r+(q.n+.5)*huella)continue
  const y=.292+contrahuella*Math.max(0,Math.min(q.n,q.n+.5-(d-q.r)/huella))
  return Math.max(0,y+(q.medio-altura(x,z))*(y-.16)/q.planta-.29)
 }
 return 0
}
export function obstaculosNoroccidente(agregar,id,ring){
 if(!frentes[id])return
 ring=alineacion(id,ring)
 for(const k in frentes[id]){
  const i=Number(k),j=frentes[id][i][0]%ring.length,[x,z]=ring[i],[a,d]=ring[j]
  const L=Math.hypot(a-x,d-z),u=(a-x)/L,v=(d-z)/L,g=Math.atan2(v,u)
  function pieza(A,E,r,D){
   const s=(A+E)*.5,t=(r+D)*.5
   agregar(x+u*s+v*t,z+v*s-u*t,E-A,D-r,g)
  }
  if(j!==(i+1)%ring.length)pieza(.02,L-.02,-.052,.073)
  if(id===1202728658&&i===0){
   pieza(24.37,26.9,0,.946)
   pieza(22.72,24.04,0,.353)
   for(const t of [9.29,19.61])pieza(t-.32,t+.32,.41,1.05)
   for(const t of [21.4,23.64,25.88])pieza(t-.052,t+.052,2.368,2.472)
  }
  if(id===929612547&&i===4){
   pieza(6.7,7.18,.801,1.28)
   pieza(16.417,16.504,4.697,4.783)
  }
  const dPoste=id===1951756753&&i===0?3.71:id===1498816433&&i===2?3.31:0
  if(dPoste)for(const s of [.82,L-.46])pieza(s-.091,s+.091,dPoste-.1,dPoste+.1)
  for(const tramo of patios[id]?.[i]||[])pieza(...tramo)
  const q=escaleras[id]
  if(q&&i===q.i)for(const l of [-1,1]){
   const s=q.s+l*(q.w/2+.055)
   pieza(s-.099,s+.099,.06,q.r+q.n*huella)
  }
 }
}
