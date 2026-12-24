// Desde la raíz: npm install --no-save --package-lock=false @napi-rs/canvas@1.2.1
// node source/atlas_arbolado.mjs [ruta opcional a @napi-rs/canvas]
// Herramienta de generación. El juego descarga sólo la textura WebP.
import {createRequire} from 'node:module'
import {writeFile} from 'node:fs/promises'
const {createCanvas,loadImage}=createRequire(import.meta.url)(process.argv[2]||'@napi-rs/canvas')
function azar(seed){
 let state=seed>>>0
 return ()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296)
}
// Cada ramita se rasteriza una vez. Sus dos caras usan distintos valores de
// verde y comparten el nervio. El extremo de inserción queda en (48,89).
function ramita(tipo){
 const c=createCanvas(1,1);c.width=c.height=96
 const g=c.getContext('2d'),rnd=azar(14319+tipo)
 const tonos=tipo===0?['#476445','#658153','#89a366']:tipo===1?['#667d4b','#8b9e5c','#b0b976']:['#456c4d','#789274','#a4b3a0']
 g.strokeStyle=tipo===0?'#706748':'#72644c';g.lineWidth=1.7
 g.beginPath();g.moveTo(48,89);g.quadraticCurveTo(43,52,50,7);g.stroke()
 const n=[19,8,3][tipo]
 for(let i=0;i<n;i++)for(const s of [-1,1]){
  const f=(i+(s+1)*.16)/n,x=47+3*f*f,y=84-70*f
  const largo=(13+20*Math.sin(Math.PI*(.18+.73*f)))*(1-.41*f)
  const dx=s*largo*(.78+.22*rnd()),dy=tipo===1?9+21*rnd():-8-14*rnd()
  const ancho=tipo===0?3.2:4.7
  const X=x+dx,Y=y+dy
  if(tipo===2){
   // Lámina palmada del yarumo con lóbulos y envés plateado.
   g.strokeStyle='#9d9478';g.lineWidth=1.25
   g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()
   const r=13+3*rnd(),a=rnd()*.6
   for(let k=0;k<8;k++){
    const d=a+k*.7854,h=d+.393
    g.fillStyle=tonos[(i+k%2)%3]
    g.beginPath();g.moveTo(X,Y);g.lineTo(X+r*Math.cos(d),Y+r*.68*Math.sin(d))
    g.lineTo(X+r*.55*Math.cos(h),Y+r*.38*Math.sin(h))
    g.lineTo(X+r*Math.cos(d+.79),Y+r*.68*Math.sin(d+.79));g.fill()
   }
  }else{
   const m=x+dx*.52,v=y+dy*.44
   g.fillStyle=tonos[(i+(s===1?1:0))%2]
   g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(m,v-ancho,X,Y)
   g.quadraticCurveTo(m,v+ancho,x,y);g.fill()
   g.fillStyle=tonos[1+i%2]
   g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(m,v-ancho,X,Y)
   g.quadraticCurveTo(m,v,x,y);g.fill()
  }
 }
 return c
}
// La oclusión queda en la textura de los brotes interiores. Las sombras
// proyectadas siguen usando el recorte alfa y la posición real del sol.
function broteInterior(hoja){
 const c=createCanvas(1,1);c.width=hoja.width;c.height=hoja.height
 const g=c.getContext('2d');g.drawImage(hoja,0,0)
 g.globalCompositeOperation='source-atop'
 const luz=g.createLinearGradient(0,0,0,c.height)
 luz.addColorStop(0,'rgba(33,61,47,.24)');luz.addColorStop(1,'rgba(21,44,39,.56)')
 g.fillStyle=luz;g.fillRect(0,0,c.width,c.height)
 return c
}
function ramasEspeciales(g){
 for(let t=0;t<3;t++){
  const hoja=ramita(t),interior=broteInterior(hoja),rnd=azar(2791+t),cx=596+166*t
  g.save();g.translate(cx,590)
  g.beginPath();g.rect(-76,-76,152,152);g.clip()
  const n=t===0?25:t===1?25:19,brotes=[]
  for(let j=0;j<n;j++){
   const a=j*2.4,r=47*Math.sqrt((j+.45)/n)
   const x=Math.cos(a)*r,y=Math.sin(a)*r*.90
   const nudo=Math.sin(j%3*2.1)*13
   g.strokeStyle='#675840';g.lineWidth=1.1
   g.beginPath();g.moveTo(-2,65);g.quadraticCurveTo(nudo,37,nudo,22)
   g.quadraticCurveTo(x*.56,13+y*.57,x,y);g.stroke()
   brotes.push([x,y,nudo])
  }
  for(const [x,y,nudo] of brotes){
   for(let j=0;j<3;j++){
    const f=j===0?.58:1,px=nudo+(x-nudo)*f,py=22+(y-22)*f
    const ang=t===1?(x<0?-1:1)*(2.27+.42*rnd()):Math.atan2(x,24-y)
    g.save();g.translate(px,py);g.rotate(ang+(j-1)*.78+(.5-rnd())*.34)
    const w=(t===2?35:40)+rnd()*11
    g.drawImage(j===0||x*.75+y>27?interior:hoja,-w*.48,-w*.90,w,w);g.restore()
   }
  }
  g.restore()
 }
}
function atlas(hojaRoble,hojaFresno){
 const c=createCanvas(1,1)
 c.width=c.height=1024
 const g=c.getContext('2d'),rnd=azar(93877)
 const hojas=[hojaRoble,hojaFresno].map(imagen=>{
  const rama=createCanvas(1,1);rama.width=rama.height=128
  const contexto=rama.getContext('2d')
  contexto.imageSmoothingQuality='high'
  contexto.drawImage(imagen,0,0,128,128)
  return [rama,broteInterior(rama)]
 })
 for(let t=0;t<3;t++){
   g.save()
   g.translate((t%2)*512,Math.floor(t/2)*512)
   g.beginPath();g.rect(10,10,492,492);g.clip()
   // Horquillas visibles entre grupos de hojas, con huecos en el contorno.
   // Se dibujan primero las ramas del fondo. Las tres siluetas comparten
   // el mismo mapa de las señales y las dos texturas locales de hoja.
   g.translate(256,249)
   const n=[17,18,16][t],ramas=[]
   g.lineCap='round'
   for(let j=0;j<n;j++){
     const a=j*2.39996+.36*t,r=(.71+rnd()*.284)*Math.sqrt(1-j/(n+2))
     const x=Math.cos(a)*r*(t===1?165:185),y=Math.sin(a)*r*(t===2?153:181)
     const k=(rnd()-.5)*38
     g.lineWidth=3.1+rnd()*1.9;g.strokeStyle='#554533';g.beginPath()
     g.moveTo(-3,181);g.quadraticCurveTo(k,146,k,105);g.quadraticCurveTo(x*.56,59+y*.43,x,y);g.stroke()
     ramas.push([x,y,a])
   }
   // Los brotes nacen de la misma horquilla y apuntan hacia fuera.
   // Escalonarlos a lo largo de la rama conserva huecos hasta el tronco.
   for(const [x,y,a] of ramas){
     const tex=hojas[rnd()<(t===1?.90:t===2?.13:.35)?1:0]
     for(let k=0;k<6;k++){
       const f=.32+.277*Math.floor(k/2),lateral=k%2?1:-1
       const px=x*f,py=(1-f)*127+y*f
       const dir=Math.atan2(x,97-y)+lateral*(.39+.52*rnd())
       const w=(t===1?71:82)+rnd()*34+14*f
       g.save();g.translate(px,py);g.rotate(dir+.12*Math.sin(a))
       g.drawImage(tex[k<2||x*.46+y>50?1:0],-w*.53,-w*.96,w*1.06,w);g.restore()
     }
   }
   const sombra=g.createRadialGradient(-16,-96,24,5,51,226)
   sombra.addColorStop(0,'rgba(186,194,133,.16)')
   sombra.addColorStop(.47,'rgba(57,76,40,.16)')
   sombra.addColorStop(1,'rgba(29,47,42,.32)')
   g.globalCompositeOperation='source-atop'
   g.fillStyle=sombra;g.fillRect(-247,-239,494,492)
   g.restore()
 }
 ramasEspeciales(g)
 for(let j=0;j<2;j++){
   const x=570+j*108
   g.fillStyle='#202421';g.fillRect(x-52,690,104,291)
   for(let k=0;k<3;k++){
     g.fillStyle=k===j*2?(j?'#43ff97':'#ff3720'):['#4c2722','#49402c','#193a32'][k]
     g.beginPath();g.arc(x,740+95*k,35,0,Math.PI*2);g.fill()
     g.lineWidth=4;g.strokeStyle='#080d0d';g.stroke()
     g.beginPath();g.arc(x,744+95*k,39,Math.PI,2*Math.PI);g.stroke()
   }
 }
 // La columna entre el semáforo y la placa reutiliza el mismo atlas.
 // La sombra del cuello y la hojarasca quedan dentro de la abertura.
 const brotes=azar(1570)
 for(let k=0;k<2;k++){
  g.save()
  if(k){
   // La mitad izquierda de la pieza y su reflejo comparten el centro.
   // Aprovechar la simetría mantiene el paso fino de las ranuras.
   g.beginPath();g.rect(733,774,76,144);g.clip()
   g.translate(805,846);g.scale(2,2)
  }else{
   g.translate(771,724);g.beginPath();g.rect(-38,-38,76,76);g.clip()
  }
  g.fillStyle='#614937';g.fillRect(-38,-38,76,76)
  const tonos=['#644936','#50392b','#8e704f','#836347','#95734e']
  for(let i=0;i<850;i++){
   g.fillStyle=tonos[i%5]
   g.fillRect(brotes()*76-38,brotes()*76-38,.68+brotes()*2.7,.75+brotes()*1.25)
  }
  if(k){
   g.fillStyle='#424746';g.fillRect(-38,-38,76,76)
   for(let j=-7;j<=0;j++){
    const a=j*4.21
    for(const u of [-1,1]){
     g.fillStyle='#101716';g.fillRect(a-1.19,1.03*u,2.38,30.2*u)
     g.fillStyle='#81857a';g.fillRect(a+1.19,1.03*u,.61,30.2*u)
     g.fillStyle='#676d67';g.fillRect(a-1.19,31.25*u,2.38,.58*u)
    }
   }
   const aro=(r,c)=>{g.beginPath();g.arc(0,0,r,0,6.284);g.fillStyle=c;g.fill()}
   aro(23.1,'#242b29');aro(22.5,'#84887d');aro(21.8,'#515954');aro(20.6,'#231a12')
   g.save();g.beginPath();g.arc(0,0,19.7,0,6.284);g.clip()
   g.drawImage(c,737,690,68,68,-31,-31,62,62);g.restore()
   for(const d of [-1,1]){
    g.save();g.translate(-29.3,d*28.7)
    aro(2.31,'#393e3e');aro(1.4,'#1d2121');aro(.88,'#9fa095');g.restore()
   }
  }
  const oscuro=g.createRadialGradient(0,0,4,0,0,k?23:34)
  oscuro.addColorStop(0,'rgba(16,13,10,.96)');oscuro.addColorStop(.52,'rgba(21,18,14,.72)')
  oscuro.addColorStop(1,'rgba(21,18,14,0)');g.fillStyle=oscuro;g.fillRect(-36,-36,72,72)
  for(let i=0;i<(k?7:32);i++){
   const a=brotes()*6.283,r=(k?25:12)+brotes()*(k?8:25)
   g.save();g.translate(r*Math.cos(a),r*Math.sin(a));g.rotate(a+brotes()*3)
   g.fillStyle=['#ac773a','#a49452','#88854a','#945731'][i%4]
   g.beginPath();g.ellipse(0,0,.45+brotes()*.62,1.34+brotes()*1.65,0,0,6.284);g.fill();g.restore()
  }
  g.restore()
 }
 const hojasBajas=azar(2991842917) // Semilla original de las palmas y macollas.
 g.lineWidth=3;g.strokeStyle='#a7bb65'
 g.beginPath();g.moveTo(786,986);g.lineTo(997,986);g.stroke()
 for(let i=0;i<44;i++){
   const x=787+4.39*i,r=7+20*Math.sin(Math.PI*i/44)**.65
   for(const d of [-1,1]){
     g.fillStyle=['#acc673','#95b668','#83a755'][Math.floor(3*hojasBajas())]
     g.beginPath();g.moveTo(x-4,986)
     g.quadraticCurveTo(x,986+d*r*.48,x+13+hojasBajas()*5,986+d*r)
     g.quadraticCurveTo(x+11,986+d*r*.48,x+3,986);g.fill()
   }
 }
 // Dos macollas en la franja que queda libre bajo los semáforos.
 for(let t=0;t<2;t++){
  const x=518+127*t
  for(let j=0;j<69;j++){
   const u=x+22+(j%4)*24+(hojasBajas()-.5)*11,k=(hojasBajas()-.5)*29
   const h=(t?9:13)+hojasBajas()*(t?17:15),l=1017-h
   g.fillStyle=['#acc47b','#c1c991','#97b367','#809e5b','#d1bd85'][Math.floor((t?5:4)*hojasBajas())]
   g.beginPath();g.moveTo(u-2,1017)
   g.quadraticCurveTo(u+k*.15,l+4,u+k,l)
   g.quadraticCurveTo(u+k*.26,l+6,u+2,1017);g.fill()
   if(t&&j%8===0){g.fillStyle='#eccc8c';g.fillRect(u+k-1,l-2,2,3)}
  }
 }
 // Barrotes del Museo del Chicó en la franja vacía entre los avisos del SITP.
 g.clearRect(822,670,172,35)
 g.fillStyle='#fff'
 for(let i=0;i<16;i++)g.fillRect(832+i*10,673,2,30)
 // Cuantizar el alfa de las hojas conserva los huecos en los mipmaps. El
 // nivel que supera la prueba de recorte empieza en el mismo byte (87).
 const datos=g.getImageData(0,0,1024,1024),rgba=datos.data
 for(let y=0;y<1024;y++)for(let x=0;x<1024;x++){
  if(x>=512&&y>666)continue
  const i=4*(y*1024+x)+3,a=rgba[i]
  rgba[i]=a<25?0:a<87?51:a<159?120:a<222?191:255
 }
 g.putImageData(datos,0,0)
 return c
}
const [roble,fresno]=await Promise.all(['oak','ash'].map(k=>loadImage('dist/'+k+'.webp')))
await writeFile('dist/arbolado.webp',await atlas(roble,fresno).encode('webp',34))
