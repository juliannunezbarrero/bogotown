import {volumen,emitirModelo} from './frentes85.js'

const FARMATODO=2051580105,LANCASTER=1378524146,PEPE_SIERRA=15835465
const ladrillo=0x995d4b,marco=0xb8b4ac,vidrio=0x53666a,metal=0x30373a,verde=0x267540,rojo=0xe34238

function costado(b,nivel,ring,i){
 const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length],w=Math.hypot(X-x,Z-z)
 return volumen(b,nivel,x,z,(X-x)/w,(Z-z)/w,w,1)
}
function letrero(T,mats,key,text,{fondo='#f0eee9',tinta='#263238',acento=null,font='bold 56px Arial'}={}){
 if(mats[key]||!T?.CanvasTexture||typeof document==='undefined')return
 const c=document.createElement('canvas');c.width=768;c.height=128
 const g=c.getContext('2d');g.fillStyle=fondo;g.fillRect(0,0,c.width,c.height)
 if(acento){g.fillStyle=acento;g.fillRect(0,0,18,c.height)}
 g.fillStyle=tinta;g.font=font;g.textAlign='center';g.textBaseline='middle';g.fillText(text,394,65)
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
 mats[key]=new T.MeshPhongMaterial({map:tex,specular:0x181818,shininess:12})
}
function placaSigno(f,key,a,e,y,h,color=0xffffff){
 f.placa(a,e,y,h,key==='autoLancaster'?.68:.34,color,key,[1,0,1,1,0,1,0,0])
}
function rotulo(T,mats,key,text,opts){letrero(T,mats,key,text,opts);return key}

// A media distancia conservar la cara visible de los marcos. De lejos
// la modulación la dan los huecos y las franjas de cada piso.
function relieve(f,nivel){
 return nivel===2?f.caja:(a,e,y,h,d,_,c,m)=>f.placa(a,e,y,h,d,c,m)
}
function* farmatodo(T,mats,b,nivel,ring){
 const niveles=2,alto=6.65,base=.18
 letrero(T,mats,'autoFarmatodo','farmatodo',{fondo:'#164fa0',tinta:'#ffffff',acento:'#00aed0',font:'bold 65px Arial'})
 for(let i=0;i<ring.length;i++){
  yield
  const f=costado(b,nivel,ring,i),frente=i===3,detalle=relieve(f,nivel)
  f.placa(0,f.w,base,alto,0,0xd4d0c5,'cement')
  f.placa(0,f.w,base+.3,3.65,.075,vidrio,'glass')
  if(nivel)for(let x=0;x<=f.w;x+=2.65)detalle(x-.045,x+.045,.47,3.6,.13,.07,metal,'steel')
  f.placa(0,f.w,3.69,3.98,.12,rojo)
  f.placa(0,f.w,4.04,6.12,.04,0xedeae2,'cement')
  const count=Math.max(2,Math.floor(f.w/4.3))
  for(let j=0;j<count;j++){
   const x=.38+j*(f.w-.76)/count,w=Math.min(1.42,(f.w-.92)/count)
   f.placa(x,x+w,4.42,5.76,.09,0x88959a,'glass')
   if(nivel)detalle(x-.045,x+w+.045,4.31,4.44,.16,.05,marco,'cement')
  }
  if(frente){
   f.placa(.45,f.w-.45,3.95,4.98,.2,0xf8f6ef)
   if(mats.autoFarmatodo)placaSigno(f,'autoFarmatodo',f.w*.30,f.w*.70,3.93,5.24)
   const d=f.w*.5
   f.acceso(d,3.9,3.24,.21)
   for(const [s,c] of [[d-3.8,verde],[d+3.8,rojo]])f.caja(s-.08,s+.08,.2,3.12,.23,.03,c,'steel')
  }
 }
 b.face('cement',ring.map(([x,z])=>[x,alto,z]).reverse(),0xc7c4bd)
}

function* lancaster(T,mats,b,nivel,ring){
 const floors=7,h=3.02,base=.18,alto=base+floors*h
 letrero(T,mats,'autoLancaster','LANCASTER HOUSE',{fondo:'#15191b',tinta:'#efe9df',acento:'#a34f36',font:'bold 52px Georgia'})
 letrero(T,mats,'autoBistro','BISTRO 106',{fondo:'#b94b2c',tinta:'#fff6e9',acento:'#e3a24a',font:'bold 54px Arial'})
 for(let i=0;i<ring.length;i++){
  yield
  const f=costado(b,nivel,ring,i),frente=i===3,detalle=relieve(f,nivel)
  f.placa(0,f.w,base,alto,0,ladrillo,'brick')
  // Ritmo de ventanas verticales con alféizares y dinteles claros.
  const n=Math.max(3,Math.floor(f.w/3.6))
  for(let floor=0;floor<floors;floor++){
   if(floor%2===0)yield
   const y=base+floor*h
   if(floor===0){
    f.placa(.08,f.w-.08,y+.25,y+2.63,.14,0x344147,'glass')
    if(nivel)for(let j=0;j<=n;j++){
     const x=j*f.w/n
     detalle(x-.045,x+.045,y+.2,y+2.68,.21,.04,metal,'steel')
    }
   }else{
    for(let j=0;j<n;j++){
     const x=.27+j*(f.w-.54)/n,w=Math.max(1.05,(f.w-.82)/n)
     f.placa(x,x+w,y+.48,y+2.15,.11,0x647177,'glass')
     if(nivel)detalle(x-.11,x+w+.11,y+.36,y+.51,.16,.03,marco,'cement')
     if(nivel)detalle(x-.11,x+w+.11,y+2.13,y+2.29,.16,.03,marco,'cement')
    }
   }
   f.placa(0,f.w,y+2.69,y+2.91,.08,0x6f493f)
  }
  if(frente){
   const center=f.w*.52
   f.caja(center-4.7,center+4.7,3.15,3.55,.55,-.03,metal,'steel')
   f.placa(center-4.4,center+4.4,3.2,3.48,.63,0x171b1c)
   if(mats.autoLancaster)placaSigno(f,'autoLancaster',center-4.2,center+4.2,3.14,3.83)
   f.acceso(center,5.7,2.98,.2)
   // Marquesina oscura y toldo menor del restaurante, sin alterar el rótulo
   // de hotel que ocupa el paño principal.
   f.caja(center-3.2,center+3.2,2.74,2.91,.88,.18,metal,'steel')
   f.placa(1.1,Math.min(f.w-1.1,5.9),3.12,3.72,.31,0xb94b2c)
   if(mats.autoBistro)placaSigno(f,'autoBistro',1.1,Math.min(f.w-1.1,5.9),3.17,3.67)
   for(const x of [1.5,4.1,6.8,9.5])f.caja(x,x+.14,.18,.57,.72,.42,0x615148,'cement')
  }
 }
 b.face('cement',ring.map(([x,z])=>[x,alto,z]).reverse(),0x8a8378)
}

function* pepeSierra(T,mats,b,nivel,ring){
 const floors=8,h=3.0,base=.18,alto=base+floors*h
 letrero(T,mats,'autoOxxo','OXXO',{fondo:'#fff8ec',tinta:'#d1262c',acento:'#176b50',font:'bold 66px Arial'})
 letrero(T,mats,'autoLocatel','LOCATEL',{fondo:'#fff',tinta:'#1985a5',acento:'#73bf44',font:'bold 58px Arial'})
 letrero(T,mats,'autoOma','OMA',{fondo:'#f5f2e9',tinta:'#3d332d',acento:'#b38b42',font:'italic bold 68px Georgia'})
 for(let i=0;i<ring.length;i++){
  yield
  const f=costado(b,nivel,ring,i),frente=i===3,detalle=relieve(f,nivel)
  f.placa(0,f.w,base,alto,0,0xa89584,'brick')
  const n=Math.max(4,Math.floor(f.w/4.2))
  for(let floor=0;floor<floors;floor++){
   if(floor%2===0)yield
   const y=base+floor*h
   if(floor===0){
    f.placa(.08,f.w-.08,y+.25,y+2.62,.16,0x39464b,'glass')
    if(nivel)for(let j=0;j<=n;j++){
     const x=j*f.w/n
     detalle(x-.045,x+.045,y+.2,y+2.65,.2,.04,metal,'steel')
    }
   }else{
    f.placa(.1,f.w-.1,y+.45,y+2.24,.08,0x717e81,'glass')
    if(nivel)for(let j=0;j<=n;j++){
     const x=j*f.w/n
     detalle(x-.045,x+.045,y+.34,y+2.39,.13,.03,0x77746e,'cement')
    }
   }
   f.placa(0,f.w,y+2.72,y+2.91,.07,0x77736f)
  }
  if(frente){
   // Las direcciones #114-42/#114-44 y #114-78 sitúan dos locales juntos
   // y otro hacia el extremo del frente; el reparto de ancho es aproximado.
   const slots=[[.03,.29,'autoOma'],[.29,.57,'autoOxxo'],[.57,.96,'autoLocatel']]
   for(const [a,d,key] of slots){
    const x=f.w*a,X=f.w*d
    f.placa(x,X,3.32,4.08,.27,key==='autoOxxo'?0xf5eee1:0xf2f0e9)
    if(mats[key])placaSigno(f,key,x+(X-x)*.28,X-(X-x)*.28,3.31,4.34)
    f.placa(x,X,.28,3.28,.18,0x48565b,'glass')
    if(nivel)for(let s=x+1.4;s<X;s+=2.3)detalle(s-.035,s+.035,.3,3.22,.24,.03,metal,'steel')
   }
  }
 }
 b.face('cement',ring.map(([x,z])=>[x,alto,z]).reverse(),0x88837c)
}

export function autoCentro(T,mats,b,id,nivel,ring,diferir=false){
 if(!ring||ring.length<4)return false
 const modelo=id===FARMATODO?farmatodo:id===LANCASTER?lancaster:id===PEPE_SIERRA?pepeSierra:null
 if(!modelo)return false
 return emitirModelo(modelo(T,mats,b,nivel,ring),diferir)
}
