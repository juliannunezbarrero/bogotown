import {volumen} from './frentes85.js'
import {T,mats} from './render.js'

// Las cuatro huellas pertenecen a la manzana de la Carrera 15 al norte del
// parque. Las fachadas se levantan desde el anillo original de d[1], ya en m.
const TANGELO=633211797,FRANJAS=1065386530,B3=1292958281,LOCAL=2091745001
export const reemplazosEsquinas=new Set([TANGELO,FRANJAS,B3,LOCAL])

const colores={
 [TANGELO]:{muro:0xd9d9d4,base:0x565b5c,vidrio:0x455b65,metal:0x7e8989,techo:0x9a9b97},
 [FRANJAS]:{muro:0x272c31,base:0x353b3d,vidrio:0x252f34,metal:0x171d20,techo:0x747775},
 [B3]:{muro:0xcac9c1,base:0x5c554d,vidrio:0x53605d,metal:0x7d806f,techo:0x999990},
 [LOCAL]:{muro:0xd1cec5,base:0x625447,vidrio:0x48575a,metal:0x454747,techo:0x89877f}
}

function rótulo(id,texto,fondo,tinta){
 const key='rotuloVirrey'+id
 if(mats[key]||typeof document==='undefined'||!T?.CanvasTexture)return key
 const c=document.createElement('canvas');c.width=768;c.height=144
 const g=c.getContext('2d');g.fillStyle=fondo;g.fillRect(0,0,c.width,c.height)
 g.fillStyle=tinta;g.textAlign='center';g.textBaseline='middle'
 g.font='700 91px Arial';g.fillText(texto,384,73)
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
 mats[key]=new T.MeshBasicMaterial({map:tex,side:T.DoubleSide})
 return key
}

function* modelar(b,n,p){
 const id=p[0],ring=p[3],fronts=new Set(p[4]||[]),paleta=colores[id]
 if(!ring||ring.length<3)return
 const pisos=id===FRANJAS?4:Math.max(4,Math.min(12,Math.round(p[1]||6)))
 const planta=3.05,base=3.55,alto=base+(pisos-1)*planta+.42
 const cx=ring.reduce((s,q)=>s+q[0],0)/ring.length,cz=ring.reduce((s,q)=>s+q[1],0)/ring.length
 const caras=[]
 for(let i=0;i<ring.length;i++){
  const a=ring[i],e=ring[(i+1)%ring.length],dx=e[0]-a[0],dz=e[1]-a[1],l=Math.hypot(dx,dz)
  if(l<.4)continue
  const u=dx/l,v=dz/l,mx=(a[0]+e[0])*.5,mz=(a[1]+e[1])*.5
  let nx=v,nz=-u
  if((cx-mx)*nx+(cz-mz)*nz>0){nx=-nx;nz=-nz}
  const punto=(s,y,d=0)=>[a[0]+u*s+nx*d,y,a[1]+v*s+nz*d]
  caras.push({i,l,punto,nx,nz,perfil:volumen(b,n,...a,u,v,l)})
 }

 // Piel base, incluida la planta baja. Los paños posteriores quedan ciegos;
 // los vidrios y relieves tienen una separación pequeña para evitar z-fighting.
 for(const f of caras){
  yield
  b.face('solid',[f.punto(0,0),f.punto(0,alto),f.punto(f.l,alto),f.punto(f.l,0)],paleta.muro)
  b.face('solid',[f.punto(0,0,.018),f.punto(f.l,0,.018),f.punto(f.l,base,.018),f.punto(0,base,.018)],paleta.base)
 }
 const tris=T.ShapeUtils.triangulateShape(ring.map(([x,z])=>new T.Vector2(x,z)),[])
 for(const tri of tris){
  const points=tri.map(i=>[ring[i][0],alto,ring[i][1]])
  b.face('solid',points.reverse(),paleta.techo)
 }

 // Fachada de lectura lejana: una retícula sobria y los rasgos que distinguen
 // cada frente se conservan en los tres niveles de detalle.
 if(n===0){
  for(const f of caras){
   for(let k=1;k<pisos;k++){
    const y=base+(k-1)*planta
    b.face('solid',[f.punto(0,y),f.punto(0,y+.10),f.punto(f.l,y+.10),f.punto(f.l,y)],paleta.metal)
   }
  }
  return
 }

 for(const f of caras){
  const acceso=fronts.has(f.i),panos=Math.max(1,Math.ceil(f.l/(n===2?2.35:4.1)))
  if(f.l>3.8){
   const {vidrio,caja,placa}=f.perfil
   const franja=id===FRANJAS,hotel=id===B3
   const v=Math.ceil(f.l/1.25)
   vidrio(.14,f.l-.14,.36,2.78,.091,v,true)
   caja(.02,f.l-.02,.19,.39,.24,.04,0x8b817b)
   caja(-.06,f.l+.06,2.74,3.33,hotel?.83:.42,0,franja?0x202226:hotel?0x704838:0x394540)
   for(let k=0;k<=v;k+=3){
    const a=.05+(f.l-.27)*k/v
    caja(a,a+.19,.28,2.79,.30,-.04,hotel?0xa66948:0xcccac1)
   }
   if(hotel||franja){
    for(let a=.4;a<f.l-2.9;a+=4.2)placa(a,a+2.55,2.3,2.58,.145,hotel?0x4b473d:0x3a4043)
   }
   yield
  }
  // Zócalo y puerta respetan el borde de acceso publicado por el catastro.
  if(acceso&&f.l>3.4){
   const g=f.perfil
   g.acceso(f.l/2,Math.min(f.l*.4,3.45),2.54,.48)
   if(id===FRANJAS){
    const key=rótulo('lettus','lettus    +','#252a2f','#edece6')
    g.placa(f.l*.37,f.l*.63,2.79,3.36,.45,0xffffff,key,[1,0,1,1,0,1,0,0])
   }

   const w=Math.min(1.55,f.l*.18),s=f.l*.5
   b.face('glass',[f.punto(s-w/2,.22,.055),f.punto(s-w/2,2.55,.055),f.punto(s+w/2,2.55,.055),f.punto(s+w/2,.22,.055)],paleta.vidrio)
   for(const q of [-1,1])b.face('steel',[f.punto(s+q*w*.58,.18,.09),f.punto(s+q*w*.58,2.65,.09),f.punto(s+q*w*.58+.055,2.65,.09),f.punto(s+q*w*.58+.055,.18,.09)],paleta.metal)
   b.face('solid',[f.punto(s-w*.72,2.57,.11),f.punto(s-w*.72,2.76,.11),f.punto(s+w*.72,2.76,.11),f.punto(s+w*.72,2.57,.11)],paleta.metal)
   b.face('solid',[f.punto(s-w*.8-.75,.12,.08),f.punto(s-w*.8-.75,.23,.08),f.punto(s+w*.8+.75,.23,.08),f.punto(s+w*.8+.75,.12,.08)],0xa5a39a)
  }
  if(n===1){
   for(let j=0;j<pisos-1;j++){
    const y=base+j*planta
    if(f.l>1){
     for(let k=0;k<panos;k++){
      const x0=f.l*k/panos+.12,x1=f.l*(k+1)/panos-.12
      if(x1<=x0)continue
      b.face('glass',[f.punto(x0,y+.47,.04),f.punto(x0,y+2.43,.04),f.punto(x1,y+2.43,.04),f.punto(x1,y+.47,.04)],paleta.vidrio)
     }
    }
    b.face('solid',[f.punto(0,y+2.76,.045),f.punto(0,y+2.89,.045),f.punto(f.l,y+2.89,.045),f.punto(f.l,y+2.76,.045)],paleta.metal)
   }
   continue
  }
  for(let j=0;j<pisos-1;j++){
   yield
   const y=base+j*planta,cols=Math.max(1,Math.ceil(f.l/2.12)),gap=f.l/cols
   const vidrio=id===FRANJAS?0x354249:paleta.vidrio
   const antepecho=id===FRANJAS?0x252b2d:paleta.muro
   for(let k=0;k<cols;k++){
    const s=k*gap+.048,e=(k+1)*gap-.048
    if(e<=s)continue
    const lo=y+.53,hi=y+2.36
    b.face('glass',[f.punto(s,lo,.052),f.punto(s,hi,.052),f.punto(e,hi,.052),f.punto(e,lo,.052)],vidrio)
    // Antepecho y dintel proyectan sombra; las jambas se apoyan en sus bordes.
    b.face('solid',[f.punto(s,y+.35,.084),f.punto(s,y+.50,.084),f.punto(e,y+.50,.084),f.punto(e,y+.35,.084)],antepecho)
    b.face('solid',[f.punto(s,y+2.38,.084),f.punto(s,y+2.51,.084),f.punto(e,y+2.51,.084),f.punto(e,y+2.38,.084)],paleta.metal)
    b.face('steel',[f.punto(s,y+.49,.105),f.punto(s,y+2.39,.105),f.punto(s+.045,y+2.39,.105),f.punto(s+.045,y+.49,.105)],paleta.metal)
    if(id===TANGELO||id===B3||id===FRANJAS){
     const m=(s+e)/2
     b.face('steel',[f.punto(m-.022,lo,.106),f.punto(m-.022,hi,.106),f.punto(m+.022,hi,.106),f.punto(m+.022,lo,.106)],paleta.metal)
    }
   }
   if(id===FRANJAS){
    // Banda oscura corrida en cada antepecho, rasgo dominante del costado.
    b.face('solid',[f.punto(0,y-.46,.115),f.punto(0,y+.51,.115),f.punto(f.l,y+.51,.115),f.punto(f.l,y-.46,.115)],0x171d20)
   }else{
    b.face('solid',[f.punto(0,y+2.66,.085),f.punto(0,y+2.82,.085),f.punto(f.l,y+2.82,.085),f.punto(f.l,y+2.66,.085)],paleta.metal)
   }
   if(id===FRANJAS)for(let s=1.1;s<f.l;s+=4.8){
    b.face('solid',[f.punto(s,y+.46,.16),f.punto(s,y+2.62,.16),f.punto(s+.075,y+2.62,.16),f.punto(s+.075,y+.46,.16)],0x111719)
   }
   if(id===B3&&j===pisos-2&&f.i===7){
    const key=rótulo('B3','B3','#f0eee7','#8b302e'),s=Math.max(.4,f.l*.42),w=Math.min(5.3,f.l*.42)
    b.face(key,[f.punto(s,alto-2.15,.22),f.punto(s,alto-1.18,.22),f.punto(s+w,alto-1.18,.22),f.punto(s+w,alto-2.15,.22)],0xffffff,[1,0,1,1,0,1,0,0])
   }
  }
  if(id===TANGELO&&acceso){
   f.perfil.placa(0,f.l,3.39,alto+.25,.195,0xe4e5e6)
   for(let x=1;x<f.l;x+=3.25)f.perfil.placa(x,x+.026,3.4,alto,.209,0xbbbdbe)

   const key=rótulo('Tangelo','Tangelo','#e5e6e1','#354c46'),w=Math.min(8.4,f.l*.52),s=(f.l-w)/2
   b.face(key,[f.punto(s,alto-1.96,.25),f.punto(s,alto-.59,.25),f.punto(s+w,alto-.59,.25),f.punto(s+w,alto-1.96,.25)],0xffffff,[1,0,1,1,0,1,0,0])
  }
 }

 // Una cornisa fina sigue el perímetro real de cada lote.
 for(const f of caras){
  b.face('solid',[f.punto(0,alto-.18,.06),f.punto(0,alto,.06),f.punto(f.l,alto,.06),f.punto(f.l,alto-.18,.06)],paleta.metal)
 }
}

export function* esquinasVirrey(b,t,n,d){
 if(t?.id!=='0_2'||!d?.[1])return
 for(const p of d[1])if(reemplazosEsquinas.has(p[0]))yield* modelar(b,n,p)
}
