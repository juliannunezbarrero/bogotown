import {paraderoSitp} from './arborizacion.js'
import {parqueo93} from './parqueo93.js'
import {jardines14a} from './jardines14a.js'
import {explanada93} from './explanada93.js'
import {frente93Amarilla} from './frente93Amarilla.js'
import {frenteActividad,espacioActividad} from './frenteActividad.js'
import {detalleSur} from './detalleSur.js'
import {aceraSur,aceraSurReemplaza} from './aceraSur.js'
import {esquinaSur} from './esquinaSur.js'
import {sur17,espacioSur17,vado17} from './sur17.js'
import {dieciseis,andenes16,vado16} from './dieciseis.js'
import {avenida,espacioAvenida} from './avenida.js'
import {occidente,espacioOccidente} from './occidente.js'
import {norte,espacioNorte} from './norte.js'
import {frente} from './frentes.js'
import {T,scene,mobile,Batch,V,rnd,semillaArbolado,rand,pick,col,tone,mats,PI,clamp} from './render.js'
let b=new Batch(),solid=(...a)=>b.box('solid',...a),rod=(...a)=>b.rod('solid',...a)
export const obstacles=[],walls=[],parked=[]
const dark=0x272b2a,trim=0x403e37,stone=0xafa89a,chrome=0x787b75
function circle(x,z,r,bajo=false){obstacles.push([x,z,r,bajo])}
let labels={}
export function sign(t,bg,fg,x,y,z,w,h,a=0,style='bold',size=.55){
 let k=t+bg+fg+w+h
 if(!labels[k]){
   let c=document.createElement('canvas');c.width=w<2?192:w<5?320:512;c.height=Math.max(24,Math.round(c.width*h/w))
   let g=c.getContext('2d',{willReadFrequently:true});g.fillStyle=bg;g.fillRect(0,0,c.width,c.height)
   g.strokeStyle=fg;g.lineWidth=c.height*.018;g.strokeRect(c.height*.056,c.height*.056,c.width-c.height*.112,c.height*.888)
   g.fillStyle=fg;g.font=style+' '+Math.floor(size*c.height)+'px Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(t,c.width/2,c.height*.54,c.width*.88)
   let tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
   labels[k]=new T.MeshPhongMaterial({map:tex,side:T.FrontSide,emissiveMap:tex,emissive:0x515151,specular:0x111111})
 }
 let m=new T.Mesh(new T.PlaneGeometry(w,h),labels[k]);m.position.set(x,y,z);m.rotation.y=-a;m.receiveShadow=true;scene.add(m);return m
}
const types={12026:3,12024:4,13024:1,13010:0,13009:2,13025:4,12019:5,12001:3,13004:3,12025:1,12007:0,12002:0,11001:0,12011:3,12023:4,17001:4,12020:1,12022:0,12021:1}
const numbers={12026:'93A - 43',12019:'93 - 99',12021:'93 - 65',13005:'93 - 38',13010:'93A - 16',13009:'93 - 92',13025:'93 - 86',12024:'93A - 95',12020:'93 - 81',12022:'93 - 41',12001:'93 - 11',13004:'93 - 08'}
function building([id,lo,hi,ring]){
 let tall=id===12026,typ=types[id]??((id*473+Math.floor(id/21))%7),office=typ===2||typ===4,modern=typ===3||typ===5
 let m=office||modern?'cement':typ===1?'clay':'brick',c=[0xd0b6a5,0xe6bda3,0x888f93,0xf4f2ed,0xd9dbd9,0x757573,0xffecd7][typ]
 let Y=l=>l?l*(office?3.25:3.01)+.9:.11
 let pt=ring.map(p=>new T.Vector2(...p))
 for(let f of T.ShapeUtils.triangulateShape(pt,[]))b.face('solid',f.reverse().map(i=>[ring[i][0],Y(hi),ring[i][1]]),0x625d57)
 for(let i=0;i<ring.length;i++){
  let [x,z]=ring[i],[x1,z1]=ring[(i+1)%ring.length],L=Math.hypot(x1-x,z1-z)
  if(L<.06)continue
  let u=(x1-x)/L,v=(z1-z)/L,ang=Math.atan2(v,u),midX=(x+x1)/2,midZ=(z+z1)/2
  if(!lo)walls.push([x,z,x1,z1,L])
  let P=(s,y,o)=>[x+u*s+v*o,y,z+v*s-u*o]
  let face=(mat,color,s,a,w,h,o,rep=1)=>{
   let pb=P(s,a,o),pw=P(s+w,a,o)
   // Reservar una banda UV para los ventanales, sin incluir antepechos
   // de balcón ni marquesinas. Dividir los paños largos en módulos.
   const sala=mat==='glass'&&h>=1.21&&h<=3.45&&w>=.72
   const n=sala?Math.max(1,Math.round(w/3.7)):1
   const uv=sala?[0,-1024,0,-1023,n,-1023,n,-1024]:[s/rep,a/rep,s/rep,(a+h)/rep,(s+w)/rep,(a+h)/rep,a/rep]
   b.face(mat,[pb,P(s,a+h,o),P(s+w,a+h,o),pw],color,uv)
  }
  let box=(color,s,y,o,w,h,d,mat='solid')=>b.box(mat,color,...P(s,y,o),w,h,d,ang)
  let dist=Math.min(...[-89.5,0,95].map(ax=>Math.abs(midX+v*12-ax)+Math.abs(u)*20),...[-229,0].map(az=>Math.abs(midZ-u*12-az)+Math.abs(v)*20))
  let near=dist<10&&midX>-125&&midX<131&&midZ>-266&&midZ<40, vis=dist<29&&Math.abs(midX)<165&&midZ>-305&&midZ<78
  let wallC=tone(c,(near?1.12:.88)*(.85+(id%11)/36)),bottom=tone(wallC,.59)
  if(tall&&v>.94){
   // El frente especializado incluye el vestíbulo, las jardineras y los balcones.
   face('cement',0x656767,0,Y(lo),L,Y(hi)-Y(lo),-7,4.2)
   for(let side of [0,L])box(0x929594,side+(side?-.5:.5),(Y(lo)+Y(hi))/2,-3.6,lo?.6:1.15,Y(hi)-Y(lo),7.2)
   if(!lo)for(let [cx,w] of [[6.7,5.3],[-2.45,9.1],[13.53,3.42],[-13.89,3.25]]){
    const z=-142.65-cx
    for(let x=-8.7;x< -5.1;x+=.5)walls.push([x,z-w/2,x,z+w/2,w])
   }
   if(lo)face('cement',0x8a9294,0,36.45,L,Y(hi)-36.45,-2.45,4.2)
   continue
  }
  const ctx={id,lo,hi,L,ang,midX,midZ,Y,P,box,face,b,sign,mobile}
  if(frente93Amarilla(ctx))continue
  // El receso del garaje de Pasandú incorpora su propio plano de fondo.
  if(!(id===13010&&!lo&&v<-.94&&midX<12))face(m,[lo?wallC:bottom,wallC,wallC,lo?wallC:bottom],0,Y(lo),L,Y(hi)-Y(lo),0,m==='brick'?4.05:m==='clay'?1.93:4.2)
  if((id===14014||id===14008)&&u>.98&&midZ>9&&midZ<13)continue
  if(detalleSur(ctx,rnd,walls))continue
  if(sur17(ctx)||norte(ctx)||frenteActividad(ctx)||avenida(ctx)||occidente(ctx)||dieciseis(ctx))continue
  if(L<1.45)continue
  if(near&&id!==13015)box(0x62615c,L*.5,Y(hi),.042,L+.05,.17,.2)
  if(!vis&&dist>65)continue
  if(near&&frente({id,lo,hi,L,ang,midX,midZ,Y,P,box,face,b,sign,mobile}))continue
  let bays=Math.max(1,Math.round(L/(office?3.15:tall?5:3.85))),step=L/bays
  let count=near||vis?bays:1
  if(!lo&&near&&L>6){
    let door=L*(tall?.5:.32)
    {
    face('cement',0x676661,0,.11,L,3.75,.034,2.8)
    box(dark,door,1.79,.10,Math.min(6,L*.58),3.34,.12)
    for(let j=-1;j<2;j++){
     let s=door+j*1.31;face('glass',j===0?0x34434a:0x515852,s-.619,.25,1.24,2.94,.18)
     box(trim,s+.63,1.74,.21,.065,3,.1)
    }
    box(0xaaa491,door+.4,1.53,.26,.038,.76,.048,'steel')
    box(0x474642,door,3.18,.97,5.35,.24,2.14);box(0xb9af9b,door,3.32,.97,5.4,.07,2.2)
    for(let j=0;j<2;j++)box(0x8f8980,door,.19+.085*j,.5,5.2,.095,1.44-.43*j)
    if(L>12){
      let garage=door>L*.45?L*.18:L*.78,gw=Math.min(5.1,L*.32)
      face('solid',0x262624,garage-gw/2,.14,gw,2.74,.12)
      for(let k=0;k<20;k++)box(0x42423f,garage,.24+k*.132,.134,gw,.085,.048)
      box(dark,garage,2.96,.2,gw+.3,.23,.49)
      box(0xa8a599,garage-gw/2-.12,1.63,.1,.21,3,.25)
    }
    let s=door+2.58
    if(numbers[id]&&Math.abs(midX)<16&&Math.abs(v)>.9&&midX*v<0)sign(numbers[id],'#292928','#eeeae1',...P(s,1.86,.23),1.1,.36,ang+PI)
    if(L>=14){
     // Glazing and mullions at the lobby
     let ga=door>L*.45?L*.18:L*.78;
     for(let j=.96;j<L-.82;j+=1.4){
      if(Math.abs(j-ga)<3.3||Math.abs(j-door)<3.2)continue
      face('glass',pick([0x887d6d,0x494e48,0x5c6664]),j-.64,.39,1.28,2.38,.065)
      box(dark,j,2.33,.086,1.29,.05,.05)
     }
     const start=door<L*.4?door+3.3:door-4.9
     for(let j=0;j<2;j++){
      let at=start+j*1.28
      face('glass',0x655746,at-.6,.46,1.2,2.4,.117)
      box(dark,at,2.71,.14,1.2,.04,.09)
     }
    }
    for(let k of [.5,L-.48]){
     box(0x302d27,k,1.91,.12,.2,.43,.14)
     box(0xf1d29a,k,1.97,.197,.12,.21,.05)
    }
  }
  }
  for(let floor=lo;floor<hi;floor++){
   if(!floor&&near&&L>6)continue
   if(id===13009&&v<-.85){
    const h=Y(floor)
    for(let j=0;j<2;j++){
     let at=L*(j+.5)*.5
     box(0xc8c4b9,at,h+.16,.42,L*.47,.29,.93)
     box(0x384046,at,h+1.65,.56,L*.437,2.86,.4)
     for(let k=-2;k<3;k++){
      face('glass',pick([0x35444d,0x454947,0x39414c]),at+k*.951-.44,h+.41,.88,2.35,.79)
      box(dark,at+k*.951,h+2.24,.825,.925,.054,.072)
     }
     box(0xc9b57c,at,h+.36,.77,L*.441,.11,.1)
     for(let k of [-1,1])box(0xd4d1c8,at+k*L*.226,h+1.57,.61,.215,3.21,.6)
    }
    continue
   }
   if(id===13025&&v<-.89){
     for(let j=0;j<14;j++){
       let w=L/14,h=Y(floor),a=j*w
       if((j+floor)%2===0)box(0xe0ddd2,a+w/2,h+1.62,.18,w,3.26,.41)
       else{face('glass',0x313945,a,h+.09,w,3.09,.23);box(0x555456,a+w/2,h+2.49,.28,w,.055,.1)}
     }continue
   }
   let y=Y(floor),ht=Y(floor+1)-y
   let balcony=near&&L>6&&modern&&floor>0&&Math.abs(v)>.89
   if(near&&(office||modern))box(typ===5?dark:0xb4b1a6,L*.5,y+.04,.089,L,.24,.24)
   for(let j=0;j<count;j++){
    let w=(L/count)*(office?.966:modern?.9:typ===0?.65:.76),s=(j+.5)*L/count-w/2
    let base=y+(modern?.24:office?.31:.79),h=ht-(modern?.53:office?.72:1.17)
    let color=pick([0x2a353a,0x252c2f,0x636866,0x535859,0x313b40,0x4c5557,0x8e8e83,0x28302f,0x7d5940,0x324248])
    if(near)face('solid',0x212429,s-.085,base-.075,w+.17,h+.165,.036)
    face('glass',color,s,base,w,h,near?.063:.045)
    if(!near)continue
    let divs=Math.ceil(w/1.43)
    for(let k=1;k<divs;k++)box(dark,s+w*k/divs,base+h/2,.083,.049,h,.075)
    if(!office&&j%3!==0)box(dark,s+w/2,base+h*.78,.087,w,.047,.05)
    if(!modern&&!office)box(0x9f9182,s+w/2,base-.06,.105,w+.26,.106,.22)
    if(office&&j%3===1)box(0x5f6664,s+.21,base+h*.55,.13,.37,h+.2,.27)
    if(!balcony)continue
    let d=tall?1.18:.81
    box(typ===5?0x545556:0xaba69c,s+w/2,y+.14,d*.5,w+.31,.2,d)
    box(dark,s+w/2,y+1.18,d,w+.31,.05,.05)
    face('glass',0x465859,s-.12,y+.29,w+.24,.84,d-.01)
    for(let k=0;k<=divs;k++)box(chrome,s-.13+(w+.26)*k/divs,y+.72,d,.035,.92,.045)
    for(let k of [s-.13,s+w+.13])box(dark,k,y+1.18,d/2,.044,.05,d)
   }
  }
 }
}
function pad(m,c,x,z,w,d,h,rep=1,a=0){
 let u=Math.cos(a),v=Math.sin(a),p=(i,j)=>[x+(i*w*u-j*d*v)/2,h,z+(i*w*v+j*d*u)/2]
 b.face(m,[p(-1,1),p(1,1),p(1,-1),p(-1,-1)],c,[0,0,w/rep,0,w/rep,d/rep,0,d/rep])
}
function shadow(x,z,w,d){pad('old',0x4b463e,x,z,w,d,.158,1.8)}
const arbolesFondo=[]
function tree(x,z,h,kind){
 kind??=''
 const portones=Math.abs(x+4.21)<.01&&Math.abs(z+75.3)<.01
 const H=portones?7.54:clamp(h,1.1,21),yar=kind.includes('Yarumo'),palma=kind.includes('Palma')
 const bal=yar&&Math.abs(x+4.25)<.1&&z<-135&&z>-147
 const frente17=x>-84&&x< -80&&z< -140&&z> -153
 const conf=kind.includes('Pino')||kind.includes('Araucaria'),est=kind.includes('Liquidambar')
 const bajo=H<4,alto=H>6,porteria=frente17&&x> -81
 arbolesFondo.push([x,z,H,conf?4:yar?5:3])
 // El radio de colisión y el consumo de la semilla compartida siguen el
 // trazado original. La ramificación tiene su propia secuencia por árbol.
 const antes=clamp(h,2.2,21)*(frente17?1.12:1),R=clamp(antes*.018,.06,.38)*(bal?.64:1)
 const roble=yar||rnd()>.51
 let cx=x+rand(-.42,.42),cz=z+rand(-.5,.5),semilla=(rnd()*4294967296)>>>0
 // Dos muestras por grupo y siete por ramita en la distribución anterior.
 const llamadas=(antes<4?10:yar?25:21)*(2+7*(antes>6?26:15))
 for(let i=0;i<llamadas;i++)rnd()
 const r=()=>((semilla=Math.imul(semilla,1664525)+1013904223>>>0)/4294967296)
 const entre=(a,b)=>a+(b-a)*r()
 circle(x,z,R);pad('old',0xb3a585,x,z,1.12,1.44,.163,1.4)
 if(bal){cx=x-.06;cz=z+.04}
 if(portones){cx=x-.22;cz=z+.085}
 if(porteria)cx=x-.47
 if(bajo){cx=x+(cx-x)*.39;cz=z+(cz-z)*.4}
 const fase=r()*PI*2,radio=R*(bajo?.72:1)
 const corteza=portones?tone(0xe5f7d2,1.78):yar?0xdddeda:est?0xe2d4b9:0xd1c6ae
 const piel=palma?3:conf?2:yar?1:0
 const tronco=(a,d,r1,r2,n=5,tinte=corteza)=>b.rod('trunk',tinte,a,d,r1,r2,n,piel)
 const unir=(a,d,f)=>[a[0]+(d[0]-a[0])*f,a[1]+(d[1]-a[1])*f,a[2]+(d[2]-a[2])*f]
 const pie=[x,.115,z],eje=[cx,H*(palma?.692:bal?.505:bajo?.31:entre(.286,.386)),cz]
 const raiz=unir(pie,eje,.135)
 tronco(pie,raiz,radio*1.45,radio*1.01,8,0xa49b83)
 if(bajo)tronco(raiz,eje,radio*1.035,radio*.79,6)
 else{
  // Cambio suave de dirección en el fuste. La base y la primera cruz
  // quedan fijas aunque varíe la orientación de la corteza.
  const codo=unir(raiz,eje,.49)
  codo[0]+=radio*.53*Math.cos(fase)
  codo[2]+=radio*.59*Math.sin(fase)
  tronco(raiz,codo,radio*1.035,radio*.913,8)
  tronco(codo,eje,radio*.941,radio*.79,8)
 }
 if(palma){
  // Dos rosetas laterales en la yuca de la esquina. Las hojas viejas
  // cuelgan por fuera y los brotes del centro apuntan hacia arriba.
  const yuca=kind.includes('yuca')
  function penacho(origen,escala,n){
   const alto=H*escala
   for(let i=0;i<n;i++){
    const a=fase+i*2.39996+entre(-.22,.22),u=Math.cos(a),v=Math.sin(a),t=(i+.5)/n
    const l=alto*(.325-.284*t*t)*entre(.82,1.11),w=alto*(yuca?entre(.012,.021):entre(.036,.059))
    const caida=entre(.629,.736)-.483*t,roll=entre(-.91,.91)
    const hoja=(f,j)=>{
     const b=j*w*(.77+.38*Math.sin(f*PI)-.74*f*f)
     const y=Math.min(H,origen[1]+alto*f*(.448+.042*t-f*caida)+roll*b)
     return [origen[0]+l*f*u-b*v,y,origen[2]+l*f*v+b*u]
    }
    const c=i%3?0x557233:0x748e3d,punta=t>.6?0xa3b45a:0x7c9253
    for(let s=0;s<3;s++){
     const a=s/3,d=(s+1)/3,q=[hoja(a,-1),hoja(a,1),hoja(d,1),hoja(d,-1)]
     if(yuca){
      b.face('solid',q,s===2?[c,c,punta,punta]:c)
      b.face('solid',q.slice().reverse(),s?0x667f43:0x495c2e)
     }else b.face('ash',q,0xc0d399,[0,a,1,a,1,d,0,d])
    }
   }
  }
  penacho(eje,1,yuca?34:21)
  if(yuca)for(const j of [-1,1]){
   const brote=[cx+j*.078*H,H*(.57+j*.04),cz+j*.065*H]
   tronco(unir(raiz,eje,.61),brote,.049,.037)
   penacho(brote,.647,17)
  }
  return
 }
 const copa=[cx+entre(-.13,.13),H*.858,cz+entre(-.15,.15)]
 const medio=unir(eje,copa,.58)
 medio[0]+=entre(-.085,.085);medio[2]+=entre(-.096,.096)
 tronco(eje,medio,radio*.81,radio*.44,7)
 tronco(medio,copa,radio*.463,radio*.147,5)
 // Sobre el andén las ramas bajas se abren hacia la calle, sin cortar
 // las marquesinas. Se respeta la altura de cada registro del inventario.
 const X=u=>porteria&&u>x?x+.176*Math.tanh((u-x)*5.682):u
 const despeje=bal?H*.47:bajo?H*.243:Math.min(2.26,H*.424)
 const tono=portones?0x98b495:yar?(bajo?0xb0c4ba:0xd2e6d6):conf?0x9fb69a:est?0xc8d39f:roble?0xbbce97:0xcbd6ba
 const base=clamp(H*(conf?.119:est?.176:yar?.182:.196),.59,2.64)*(frente17?.83:bal?.78:1)
 const grupo=(p,tam,n,f)=>{
  // Cada ramita se abre desde una horquilla. El ancho, la inclinación
  // lateral y la orientación de la hoja son independientes del tronco.
  const a0=r()*PI*2
  const alternar=r()<.23&&(!kind||bal||frente17||est)
  const mat=roble!==alternar?'oak':'ash'
  const tinte=est&&r()<.092?0xe2b473:tono
  for(let i=0;i<n;i++){
   const a=a0+i*2.39996+entre(-.32,.32),u=Math.cos(a),v=Math.sin(a)
   const al=conf?entre(-.4,.38):entre(-.456,.916)
   const largo=tam*entre(.745,1.146),l=largo*Math.sqrt(1-al*al)
   const ancho=tam*entre(.497,.755),giro=entre(-1.045,1.045)
   const w=ancho*Math.cos(giro),m=ancho*Math.sin(giro),dx=-v*w-u*al*m,dz=u*w-v*al*m
   const ox=p[0]+entre(-.108,.108)*tam,oz=p[2]+entre(-.108,.108)*tam,oy=p[1]+entre(-.08,.08)*tam
   const dy=m*Math.sqrt(1-al*al)
   const punto=(d,t,arco=0)=>{
    let y=Math.max(despeje,oy+al*largo*d+t*dy+arco)
    if(y>H*.9)y=H-H*.1*Math.max(0,5.5-5*y/H)**2
    return [X(ox+u*l*d+t*dx),y,oz+v*l*d+t*dz]
   }
   const luz=(.837+.61*f)*entre(.76,1.30)*(mat==='ash'?1.12:1)
   const claro=tone(tinte,luz),osc=tone(claro,.61+.129*f)
   const baseN=[u*.43,.90,v*.43],izq=[u*.69+v*.27,.67,u*-.27+v*.69],der=[u*.69-v*.27,.67,u*.27+v*.69]
   const A=punto(0,-.87),B=punto(0,.87),C=punto(1,1),D=punto(1,-1)
   if(i%4===1&&!bajo){
    // En las ramas largas la ramita se arquea. Se comparte el borde
    // de textura para que no queden dobles hojas en la transición.
    const E=punto(.54,-.94,largo*.156),F=punto(.54,.94,largo*.156)
    const m=tone(claro,.91),n=[u*.58,.815,v*.58]
    b.face(mat,[A,B,F,E],[osc,osc,m,m],[0,0,1,0,1,.54,0,.54],[baseN,baseN,n,n])
    b.face(mat,[E,F,C,D],[m,m,claro,claro],[0,.54,1,.54,1,1,0,1],[n,n,der,izq])
   }else b.face(mat,[A,B,C,D],[osc,osc,claro,claro],undefined,[baseN,baseN,der,izq])
  }
 }
 if(portones){
  // Árbol de varios fustes frente a los dos portones de la 16. Los dos
  // exteriores coinciden con las horquillas del alcorque original.
  const fustes=[[-.42,-1.12,3.51],[-.42,1.12,3.51],[.68,-.37,3.22],[.59,.46,3.61]]
  const horquillas=fustes.map(([u,v,y])=>{
   const d=[x+u,y,z+v],q=[x+u*.64,y*.57,z+v*.367]
   tronco(raiz,q,.106,.092,7)
   tronco(q,d,.095,.074,6)
   return d
  })
  for(const [i,u,v,y] of [[0,-.63,-3.18,4.15],[0,-1.08,-1.64,5.67],[1,-.31,3.32,4.48],[1,-1.17,1.91,5.73],[2,.87,-2.35,4.57],[2,.31,-.92,6.08],[3,.74,2.36,4.89],[3,.17,1.18,6.07]]){
   const origen=horquillas[i],p=[x+u,y,z+v]
   const q=unir(origen,p,.48)
   q[0]+=entre(-.24,.24);q[1]-=.17
   tronco(origen,q,.069,.047)
   tronco(q,p,.051,.022,4)
   grupo(p,base*(y>6?.863:1),17,y/H)
   for(let j of [-1,1]){
    const d=[q[0]+j*entre(.29,.679),q[1]+entre(.512,1.21),q[2]+j*entre(.17,.71)]
    tronco(q,d,.034,.014,4)
    grupo(d,base*entre(.76,.963),12,y/H)
   }
  }
  grupo(copa,base*.786,23,1)
  return
 }
 if(conf){
  for(let i=0;i<5;i++){
   const f=i/5,p=f<.46?unir(eje,medio,(.12+f)/.58):unir(medio,copa,(f-.46)/.42)
   for(let j=0;j<6;j++){
    const a=fase+i*1.2+j*PI/3,l=H*(.248-.179*f)*entre(.83,1.17)
    const q=[p[0]+Math.cos(a)*l,p[1]+H*entre(.012,.074),p[2]+Math.sin(a)*l]
    tronco(p,q,radio*.298,.013,4)
    grupo(q,base*(1-.33*f),7,f)
   }
  }
  grupo(copa,base,13,1)
  return
 }
 const ramas=bajo?4:alto?8:6
 const amplitud=H*(est?.263:yar?.304:entre(.263,.324))*(frente17?.72:bal?.667:1)
 const sesgo=entre(.74,1.126)
 for(let i=0;i<ramas;i++){
  const f=(i+.29)/ramas,a=fase+i*2.39996+entre(-.247,.247),u=Math.cos(a),v=Math.sin(a)
  const dist=amplitud*(est?1.12-.74*f:1-.519*f*f)*entre(.796,1.113)
  const arranque=f<.54?unir(eje,medio,f*1.226):unir(medio,copa,(f-.54)*1.04)
  const y=H*(bal?.663+.175*f:yar?.605+.226*f:.495+.333*f)+H*entre(-.035,.03)
  const sesgoY=Math.max(y,arranque[1]+H*.063)
  const curvatura=dist*entre(-.18,.18),lateral=bal?.52:0
  const q=[X(arranque[0]+u*dist*.483+v*curvatura+lateral*.48),arranque[1]*.367+sesgoY*.633,arranque[2]+v*dist*.483*sesgo-u*curvatura]
  const d=[X(arranque[0]+u*dist+lateral),sesgoY,arranque[2]+v*dist*sesgo]
  const grosor=radio*(.499-.193*f)
  tronco(arranque,q,grosor,grosor*.62)
  tronco(q,d,grosor*.672,grosor*.26,4)
  const tam=base*entre(.874,1.13)
  grupo(d,tam,bajo?10:alto?16:13,f)
  for(let j=0;j<(bajo?1:2);j++){
   const t=unir(q,d,j?.63:.16),direccion=a+(j?-1:1)*entre(.784,1.48)
   const ext=tam*entre(.58,.823)
   const extremo=[X(t[0]+ext*Math.cos(direccion)),Math.min(H*.921,t[1]+tam*entre(.124,.563)),t[2]+ext*Math.sin(direccion)]
   tronco(t,extremo,grosor*.445,grosor*.136,4)
   grupo(extremo,tam*entre(.738,.974),alto?13:9,f)
  }
 }
 grupo(copa,base*.893,alto?19:12,1)
}
function garden(x,z,d,axis=false){
 let w=axis?d:1.12,l=axis?1.12:d
 solid(0x716c61,x,.35,z,w,.43,l)
 pad('grass',0x9fa776,x,z,w,l,.58,1.2)
 for(let j=0;j<d*4;j++){
  let m=rand(-d/2,d/2),px=x+(axis?m:rand(-.31,.31)),pz=z+(axis?rand(-.34,.34):m)
  for(let k=0;k<4;k++){
   let a=k*1.95,cs=Math.cos(a)*.54,sn=Math.sin(a)*.54,h=rand(1.12,1.65)
   b.face('ash',[[px-cs,.43,pz-sn],[px+cs,.43,pz+sn],[px+cs-sn*.52,h,pz+sn+cs*.52],[px-cs-sn*.52,h,pz-sn+cs*.52]],pick([0x9fba7a,0x96a97e,0xffdb8d]))
  }
 }
 for(let s=-d/2+.29;s<=d/2;s+=.68)circle(x+(axis?s:0),z+(axis?0:s),.5,true)
}
function lamp(x,z,dir){
 circle(x,z,.135)
 rod(0x88857b,[x,.15,z],[x,7.8,z],.139,.073,10)
 for(let y of [.44,.6,2.1,7.5])rod(0x474842,[x,y,z],[x,y+.055,z],y<3?.15:.09)
 rod(0x646762,[x,7.63,z],[x+dir*1.31,8.23,z],.065,.057)
 rod(chrome,[x+dir*1.31,8.23,z],[x+dir*2.27,8.37,z],.056,.05)
 solid(0x3a3e3c,x+dir*2.38,8.39,z,1.01,.15,.35)
 solid(0xffedde,x+dir*2.4,8.3,z,.79,.046,.27)
}
function circular(x,z,angle,type='30'){
 circle(x,z,.06);rod(0x7a7973,[x,.14,z],[x,2.65,z],.047)
 let c=document.createElement('canvas');c.width=c.height=256
 let g=c.getContext('2d'),stop=type==='PARE'
 g.beginPath()
 for(let i=0;i<(stop?8:60);i++){let a=(i+.5)*2*PI/(stop?8:60);g.lineTo(128+124*Math.cos(a),128+124*Math.sin(a))}
 g.closePath();g.fillStyle='#bf241f';g.fill();g.strokeStyle='white';g.lineWidth=7;g.stroke()
 if(!stop){
  g.beginPath();g.arc(128,128,97,0,2*PI);g.fillStyle='#fbf9ef';g.fill()
 }
 g.fillStyle=stop?'white':'#111';g.textAlign='center';g.textBaseline='middle';g.font=stop?'bold 66px Arial':'bold 138px Arial';g.fillText(type,128,137)
 if(type==='P'){g.strokeStyle='#bd251c';g.lineWidth=19;g.beginPath();g.moveTo(54,55);g.lineTo(200,201);g.stroke()}
 let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace
 let o=new T.Mesh(new T.PlaneGeometry(.76,.76),new T.MeshPhongMaterial({map:t,side:T.FrontSide,alphaTest:.45}))
 o.rotation.y=angle;o.position.set(x+.053*Math.sin(angle),2.54,z+.053*Math.cos(angle));o.receiveShadow=true;scene.add(o)
 const back=new T.Mesh(new T.CircleGeometry(.38,stop?8:32),new T.MeshPhongMaterial({color:0x818786,side:T.BackSide}))
 back.rotation.y=angle;back.position.copy(o.position);back.position.z-=.008*Math.cos(angle);scene.add(back)
}
function drain(x,z){
 // Rejilla de fundición a ras de calle. Sólo sus caras superiores son visibles.
 pad('solid',0x41403b,x,z,.508,.846,.195)
 pad('solid',0x1f2021,x,z,.444,.774,.198)
 for(let j=-4;j<=4;j++)pad('solid',j%2?0x4e4c46:0x53524d,x,z+j*.084,.45,.032,.203)
 pad('solid',0x4b4a46,x,z,.031,.782,.206)
}
const axes=[[-89.52,-.013,3.66],[-.175,.00155,3.53],[94.79,-.006,5.54]]
export const streetX=(i,z)=>axes[i][0]+(z+115)*axes[i][1]
export function nearRoad(x,z){
 let list=[...axes.map(([a,v,w],i)=>[Math.abs(x-streetX(i,z))-w,['Carrera 17','Carrera 16','Carrera 15'][i]]),[Math.abs(z-x*.0105)-3.72,'Calle 93'],[Math.abs(z+229.24-x*.004)-3.8,'Calle 93B']]
 return list.sort((a,b)=>a[0]-b[0])[0]
}
function roads(){
 let cream=0xd8d5bd,yellow=0xe9b545
 pad('paving',0xafa99f,0,-115,254,276,.134,2.6)
 for(let [cx,cz,w,d] of [[-45,-114,82,221],[46.6,-114,85,221],[-157,-114,126,221],[163,-114,123,221],[0,67,520,125],[0,-303,520,138]]){
  let color=w<90?0xdacabb:0xc2bfb8
  if(w<90){
   pad('paving',0xc4d2e0,cx,cz,w,d,.142,6)
   pad('paving',color,cx,cz,w-4.38,d-4.4,.147,3.35)
  }
 }
 // Road is level zero. Sidewalk crown extends only up to kerbs.
 for(let i=0;i<3;i++){
  let [cx,s,w]=axes[i],a=-Math.atan(s),X=z=>streetX(i,z)
  let start=i===2?-238:-232.8,end=i===2?9:4.2
  pad('road',0xbab9bc,X((start+end)*.5),(start+end)*.5,w*2,end-start,.178,5.9,a)
  for(let k of [-1,1]){
   for(let z=-221;z<-8;z+=2.4){
    if(i===2&&k===1&&Math.abs(z+138.62)<4.8)continue
    let x=X(z)+k*(w+.095)
    const piedra=pick([0x968e80,0xb7aca0,0xb9b4a8])
    if(i===2&&k===1&&Math.abs(z+132.2)<.1){rnd();continue}
    if(i===1&&(vado16(k,z)||k<0&&Math.abs(z+132.2)<3))continue
    if(i===0&&(vado17(k,z)||k===1&&z> -164.6&&z< -157.4)){rnd();continue}
    b.box('solid',piedra,x,.224,z,.222,.216,2.388,a)
    pad('paving',0xd3e2f1,x+k*1.5,z,2.79,2.4,.301,2.8,a)
    if(i!==1&&rnd()<.12)drain(x-k*.41,z)
   }
   if(i!==1||k===1)for(let z=-214;z<-10;z+=32){
    const base=z+6*k
    const poste=i===0&&base===-144?-165.15:i===1&&base===-144?-161.52:i===1&&base===-80?-83.36:i===2&&base===-208?-199.1:
      i===1&&vado16(k,base)?-108.2:i===0&&vado17(k,base)?-54.24:base
    lamp(X(poste)+k*(w+.65),poste,-k)
   }
   for(let z=-214;z<-16;z+=4.2){
    if(i===1||i!==2&&rnd()>.34)continue
    pad('paint',0xaca493,X(z)+k*(w-.28),z,.085,4.16,.185,1,a)
   }
  }
  for(let z=start+13;z<end-9;z+=6.6){
   if(i===2&&Math.abs(z+138.62)>4){for(let k of [-1,1])pad('paint',cream,X(z)+k*1.77,z,.119,3.5,.19,1,a)}

  }
  for(let z of [-229.24,0]){
   let dir=z===0?-1:1,x=X(z)
   if(i!==1)for(let q=-w+.55;q<w;q+=.91)pad('paint',cream,x+q,z+dir*6.61,.41,2.42,.192)
   if(i!==1)pad('paint',cream,x,z+dir*8.59,w*1.92,.265,.19)
   if(i===1&&z===0)continue
   let px=x+dir*(w+.63),pz=z+dir*8.9
   if(i===0)circular(px,pz,dir===1?0:PI,'PARE')
   let ax=x-w-.55,az=z+dir*5.09
   if(i===2&&z===0){ax=87.02;az=-12.35}
   // Las dos placas perpendiculares se apoyan sobre el tubo. La espiga
   // entre ellas es más delgada que la caja, sin atravesar ninguna leyenda.
   rod(dark,[ax,.15,az],[ax,2.602,az],.049);circle(ax,az,.07)
   rod(0x555e59,[ax,2.553,az],[ax,2.619,az],.069,.069,8)
   solid(0x263c33,ax,3.033,az,.033,.875,.033)
   solid(0x71857a,ax,3.25,az,1.475,.386,.041)
   solid(0x71857a,ax,2.82,az,.041,.386,1.465)
   const carrera=['KR 17','KR 16','AK 15'][i],calle=z===0?'CL 93':'CL 93 B'
   sign(carrera,'#164837','#f7f7f0',ax,3.25,az+.024,1.48,.4,0)
   sign(carrera,'#164837','#f7f7f0',ax,3.25,az-.024,1.48,.4,PI)
   sign(calle,'#164837','#f7f7f0',ax-.024,2.82,az,1.47,.4,PI/2)
   sign(calle,'#164837','#f7f7f0',ax+.024,2.82,az,1.47,.4,-PI/2)
   for(let k of [-1,1])for(let j=0;j<4;j++){
    let x0=x+k*(w+.46+j*1.54),z0=z+dir*4.32
    rod(0x53544f,[x0,.1,z0],[x0,.91,z0],.08,.064)
    rod(0xd0b047,[x0,.79,z0],[x0,.84,z0],.07)
    circle(x0,z0,.086)
   }
  }
 }
 for(let [Z,s] of [[0,.0105],[-229.24,.004]]){
  pad('road',0xb6b6bb,1,Z,209,7.68,.182,6.4,s)
  for(let x=-97;x<103;x+=2.5){
   if(axes.some(([c])=>Math.abs(x-c)<(c>50?7.5:5.3)))continue
   let z=Z+x*s
   for(let k of [-1,1]){
     if(Z===0&&aceraSurReemplaza(k,x))continue
     if(Z<0&&k===1&&x>=-29.5&&x<=-17)continue
     b.box('solid',0xaba298,x,.22,z+k*3.91,2.49,.22,.22,s)
     pad('paving',0xcadbed,x,z+k*5.53,2.51,3,.296,2.6,s)
   }
   if(x%5<2&&Z<0)pad('paint',cream,x,z,1.9,.113,.19,1,s)
  }
 }
 pad('road',0xb4b4b3,136,-138.62,84,7.3,.195,5.9)
 for(let z of [-142.43,-134.8]){
   // Las rampas del cruce occidental ocupan x=103.38–105.88.
   b.box('solid',0xb7b1a2,141.19,.214,z,70.62,.212,.23)
   pad('paving',0xcadbed,141.19,z+(z<-138?-1.5:1.5),70.62,2.88,.308,3.4)
 }
 for(let s=-3;s<3.5;s+=.89)pad('paint',0xd2cbbb,104.63,-138.62+s,2.45,.39,.205)
 pad('road',0xb4b4b3,-36.67,10,6.4,20,.18,5.9)
 for(let [x,z,a,t] of [[-85.24,-87.34,0,'P'],[-94,-130,0,'P']])circular(x,z,a,t)
 for(let [x,z] of [[.17,-128.4],[-2.72,-61],[.09,-102.45],[2.43,-144.8],[1.7,-207],[-87,-48],[95,-45],[46,1],[23,-231]]){
  for(let j=0;j<2;j++){
    let r=j?.3:.35,c=j?0x53514a:0x303234
    for(let i=0;i<24;i++){
     let p=t=>[x+Math.sin(t*PI/12)*r,.195+j*.004,z+Math.cos(t*PI/12)*r]
     b.face('solid',[[x,.195+j*.004,z],p(i),p(i+1)],c)
    }
  }
  for(let i=-2;i<=2;i++)pad('solid',0x383733,x+i*.089,z,.037,.33,.205)
 }
 for(let i=0;i<650;i++){
  let k=rnd()<.5?1:-1,z=rand(-220,-9),x=streetX(1,z)+k*rand(2.9,5.51)
  pad('solid',pick([0x78653a,0x8a8021,0x725237,0xa08c37]),x,z,rand(.025,.055),rand(.05,.114),Math.abs(x) > 3.56?.313:.199,1,rnd()*4)
 }
}
export function build([data,inventory]){
 // El recorte fino del móvil permite agrupar la misma superficie sin
 // multiplicar las llamadas de dibujo por cada cuadrícula de 64 metros.
 b.apoyoSalto=scene.userData.saltos?.lote()
 b.porMaterial=mobile
 // Al activar el detalle de todo el barrio, los opacos pueden compartir
 // dibujo e índice espacial. Conservar la ordenación de los transparentes.
 b.agruparOpacos=!mobile
 roads()
 for(let [id,lo,hi,r] of data){
   // Desplazamiento de los dos zócalos según la plazoleta y el andén observados.
   if(id===14014)r=r.map(([x,z])=>[Math.min(1.67,x),z])
   if(id===14010&&!lo)r=r.map(([x,z])=>[x,z<9?z+2.86:z])
   if(id===12021&&lo)hi=4
   if(id===11005)r=r.map(([x,z])=>[x,z-1.75])
   if(id===13023)r=r.map(([x,z])=>[81.5+(x-81.5)*.703,z-5.34])
   // La pared del fondo se ve detrás del cerramiento del lote contiguo a las oficinas.
   if(id===16005)r=r.map(([x,z])=>[x<114?x+13:x,z])
   building([id,lo,hi,r])
 }
 parqueo93({b,pad,circle,sign})
 b.finish()
 const inicioMobiliario=scene.children.length
 semillaArbolado()
 for(let [x,z,h,n] of inventory){
  if((Math.abs(x)<12&&z<0&&z>-229)||h<=.5||z>27||z< -260||Math.abs(x)>128)continue
  for(let i=0;i<3;i++){let dx=x-streetX(i,z),w=axes[i][2];if(Math.abs(dx)<w+.45)x=streetX(i,z)+Math.sign(dx)*(w+.62)}
  if(Math.abs(z)<4.2)z=Math.sign(z)*4.32
  if(Math.abs(z+229.24)<4.2)z=-229.24+Math.sign(z+229.24)*4.32
  if(Math.abs(x+14.82)<.18&&Math.abs(z-6)<.26)continue
  tree(x,z,h,n)
 }
 for(let [x,z,h,n] of [[-4.22,-137.44,8.2,'Yarumo'],[-4.26,-144.91,9.1,'Yarumo'],[-4.11,-115.2,9.2],[-4.18,-161.3,6.1],[-4,-168.5,7.1],[-4.1,-173.5,7.6],[-4.21,-75.3,6.35],[-4.34,-57,11.2],[-6.3,-61,11.2],[-4.64,-38.5,5.7],[-4.14,-21.7,5],[-5.74,-13.1,3.18],[-5,-92.8,4.76]]){
  tree(x,z,h,n)
 }
 for(let [x,z,len] of [[-7.5,-24,6],[8.3,-203,19],[8.6,-175.6,10.1],[8.6,-51,6.4]])garden(x,z,len)
 for(const [x,z,h] of [[85.3,-39.4,10],[88,-57,9],[88,-91,11],[88,-116,8],[88,-151,8],[89,-188,7],[87.5,-219,6],[102,-28,11],[102,-49,10],[103,-56,11],[102,-106,9],[102,-156,7],[103,-186,9],[-71,5,9],[-41,5,10],[-23,5.4,9],[-25.8,6,11],[32,-4.8,8],[48,-6,9],[-96,-104,8],[-80.07,-147.04,9.2],[-44,-223,7],[53,-223,8],[77,-223,6],[5,-55,6],[5,-186,8]])tree(x,z,h,'Roble')
 tree(-4.77,-125.61,8,'Roble')
 for(const s of [-1,1])rod(0x524138,[-4.21,.51,-75.3],[-4.63,3.51,-75.3+s*1.12],.09,.04)
 streetDetails()
 accesoBalcony()
 b.finish()
 for(const m of scene.children.slice(inicioMobiliario)){
  if(m.material===mats.vidrioSitp||m.material===mats.senalSitp)m.castShadow=false
 }
 // Forecourts and pedestrian fencing
 for(let [x,z,l] of [[-7.7,-52,15]]){
  // El travesaño es más bajo que las puntas de los barrotes.
  b.apoyoSalto?.('solid',x,1.05,z,.30,1.78,l,0)
  for(let y of [.45,1.62])solid(0x43463e,x,y,z,.071,.065,l)
  for(let k=-l/2;k<l/2;k+=.185)solid(dark,x,1.05,z+k,.035,1.78,.039)
  for(let k=-l/2;k<l/2;k+=.45)circle(x,z+k,.15,true)
 }
 const espacio={b,sign,circle,pad,tree,garden,streetX}
 espacioAvenida(espacio)
 explanada93(espacio)
 jardines14a(espacio)
 espacioActividad({...espacio,mobile})
 andenes16(espacio)
 espacioNorte(espacio)
 espacioOccidente(espacio)
 espacioSur17(espacio)
 esquinaSur({b,solid,rod,pad,sign,circle})
 aceraSur({b,solid,rod,pad,sign,circle})
 tree(-21,-5.6,9,'Roble')
 b.finish()
 b.agruparOpacos=false
 return {arbolesFondo,mobiliario:new Set(scene.children.slice(inicioMobiliario))}
}
export function bancaFija(lote,x,z,sx){
 const solid=(...a)=>lote.box('solid',...a)
 // Los dos apoyos fijos sobresalen del asiento. Cubrir su radio de
 // colisión al saltar, sin cambiar el volumen que bloquea a los carros.
 for(const lado of [-1,1])lote.apoyoSalto?.('solid',x,.68,z+lado*.58,.72,.075,.72,0)
 for(let j=-2;j<3;j++)solid(0x805b3b,x+j*.104,.68,z,.092,.075,1.9)
 for(let y of [.845,.99,1.135])solid(0x896245,x+sx*.25,y,z,.055,.125,1.9)
 for(let s of [-1,1]){solid(0x3e433f,x,.48,z+s*.71,.42,.4,.11);circle(x,z+s*.58,.36,true)}
}
function streetDetails(){
 // Rebuild the pavement of each front lot independently.
 for(let [start,end,w,m,c] of [[-218,-162.6,6.93,'paving',0xb5b4b5],[-162.6,-143.1,6.05,'paving',0xc2cfdf],[-143.1,-126.33,5.93,'paving',0x93959a],[-126.33,-82.74,9.56,'paving',0xb3ae9c],[-82.74,-62.45,7.6,'old',0xbcb5a8],[-62.45,-8.88,7.1,'paving',0xd8d4cd]]){
  const recorte=start>=-162.6&&end<=-82.74?1.35:0
  pad(m,c,3.58+(w+recorte)/2,(start+end)/2,w-recorte,end-start,.318,3.75)
 }
 for(let [x,z,dir] of [[-4.03,-10,1],[-4.1,-46,1],[-4.26,-85.51,1],[-4.5,-123.7,1],[-4.52,-158.44,1],[-4.33,-192.5,1],[-4.5,-222,1]]){
  lamp(x,z,dir)
  for(let h of [5.67,6.06,6.31])rod(0x555555,[x,h,z],[x+.28,h,z+.19],.041)
  if(z<-10)for(let k=0;k<2;k++)for(let j=0;j<10;j++){
   let pt=t=>[x+.13*k,6.15+k*.22-.39*Math.sin(t*.1*PI),z+3.61*t]
   rod(0x363731,pt(j),pt(j+1),.014,.014,4)
  }
 }
 for(let z of [-197.1,-186,-110.3,-98.05,-44,-25.4])drain(-3.05,z)
 // Base permanente de los andenes y retrocesos.
 for(const [x,z,w,d] of [[86,-115,6,216],[105,-185,8,74],[105,-65,8,116],[8,-148,4,110],[-7,-167,4,112],[-82,-145,5,134],[-97,-113,4,213]]){
   pad('paving',0xcbd7e6,x,z,w,d,.292,3.3)
 }
 for(const [x,z,w,d] of [[8,-148,4,29],[58,-237,45,5],[-62,-219,35,5],[72,9,21,4],[-36,-7,44,3]]){
   pad('paving',0xc4d2e0,x,z,w,d,.302,3.3)
 }
 for(let s of [-1,1])for(let z=-220;z<-10;z+=2){
    if(s>0&&Math.abs(z+138.62)<5.1)continue
    const x=streetX(2,z)+s*8.2
    pad('paving',0xf4d477,x,z,.36,1.99,.316,1.4,.006)
    for(let j=-1;j<=1;j++)pad('solid',0xceab62,x+j*.1,z,.04,1.96,.323,1,.006)
 }
 for(let [x,z,d] of [[105.8,-56,7],[106,-101,7],[-7,-36,5],[-9,-202,6]])garden(x,z,d)
 for(let [x,z,d] of [[-62,-218.6,17],[-25.28,8.23,7]])garden(x,z,d,true)
 // Riel de la fachada de la 15 y la esquina junto a la 93B.
 solid(0x898988,73.8,10.19,-198.52,15.1,12.95,30.7)
 // Public paving inlays, access covers and utility boxes
 for(let z of [-124.2,-87,-60.8,-156.7,-171.18,-211,-19.2]){
  for(let m=0;m<2;m++){
   let x=4.21+rand(0,.67)
   pad('solid',0x65625c,x,z+m*.69,.56,.668,.329)
   pad('old',0xbcb8ac,x,z+m*.69,.503,.61,.331,1.45)
   for(let s of [-1,1])pad('solid',0x393a34,x+.13*s,z+m*.69,.03,.096,.334)
  }
 }
 for(let [x,z] of [[-4.12,-161.12],[-4.2,-126.1],[-4.65,-114.3],[-4.21,-75]]){
  pad('grass',0xcccea7,x,z,1.15,1.49,.323,1.86)
 }
 for(let [x,z] of [[100.92,-122.18],[83.36,-38.25],[99.21,-165.7],[102.23,-22.22],[82.94,-129.45]]){
  let sx=x<95?-1:1;x=x>95?Math.max(101.48,x):x
  bancaFija(b,x,z,sx)
 }
 for(const z of [-181.54,-199.72,-80.59,-92.69]){
  const x=102.28
  paraderoSitp(b,x,z,1,0,{
   via:'Carrera 15',base:.32,cubierta:0,ancho:4.24,vuelo:1.12,poste:[-2.58,-.24]
  })
  for(const lado of [-1,1])circle(x,z+lado*1.78,.16)
  circle(x-.24,z+2.58,.10)
 }
 for(let [x,z] of [[101.46,-18.87],[88.28,-12.74],[77.11,-109.29],[101.55,-153.99],[84.32,-218.11]]){
  rod(0x485552,[x,.31,z],[x,1.07,z],.222,.255,12);solid(dark,x,1.1,z,.55,.084,.51);circle(x,z,.265,true)
 }
 // White pavement arrows on 93B and eastbound turn lane
 for(let x of [-66,-25,50,78])for(let z of [-227.66,-230.85]){
  pad('paint',0xe7dbc8,x,z,3.69,.143,.204)
  for(let s of [-1,1])pad('paint',0xe7dbc8,x+1.61,z+s*.29,1.27,.21,.204,1,-s*.51)
 }
}

// Receso, vado vehicular y mobiliario en el antejardín de la 16.
function accesoBalcony(){
 const gris=0x7d8586,acero=0xbec2c2,hierro=0x282e33
 const disco=(x,y,z,r,c)=>rod(c,[x,y,z],[x,y+.001,z],r,.0002,20)
 for(const [x,z,r,y,c] of [[-5.24,-141.46,.304,.323,0x599593],[-4.73,-143.55,.326,.323,0x747572],[-2.21,-140.93,.34,.192,0x586e71],[-1.66,-139.2,.33,.192,0x637979]]){
  disco(x,y,z,r,0x333a3a);disco(x,y+.006,z,r-.024,c)
  for(const s of [-1,1])disco(x,y+.011,z+s*r*.68,.017,hierro)
 }
 drain(-3.39,-141.75)
 // Los dos bordes del rebaje ascienden a la altura de la acera.
 const junta=(z,h,Z,H,c)=>{
  b.face('paving',[[-5,.316,Z],[-3.69,H,Z],[-3.69,h,z],[-5,.316,z]],c,[0,0,.55,0,.55,(Z-z)/2.5,0,(Z-z)/2.5])
  b.face('solid',[[-3.69,.17,Z],[-3.69,.17,z],[-3.69,h,z],[-3.69,H,Z]],0x7c7e7b)
 }
 junta(-135.8,.331,-134.65,.199,0xc7c3bf);junta(-134.65,.199,-129.35,.199,0xb7b5b4);junta(-129.35,.199,-128.6,.331,0xc7c3bf)
 for(let z=-134.52;z< -129.35;z+=.36){
  b.face('solid',[[-5,.321,z+.017],[-3.69,.204,z+.017],[-3.69,.204,z],[-5,.321,z]],0x898c8a)
 }
 pad('paving',0xc3c2bf,-6.93,-132.2,3.86,7.2,.315,2.59)
 pad('paving',0x9e9a99,-10.45,-131.97,7.14,5.07,.321,2.4)
 pad('paving',0xe6e6e6,-5.14,-142.8,2.38,13.99,.315,2.28)
 pad('paving',0xa19b93,-8.67,-145.8,5.19,1.99,.316,2.28)
 for(const z of [-129.34,-149.89]){
  for(const sign of [-1,1])solid(0x232831,-7.51,2.42,z+sign*.346,.116,3.7,.093)
  solid(0x252831,-7.51,4.254,z,.124,.1,.78)
  solid(0xbfc1b7,-7.51,4.188,z,.081,.032,.53)
 }
 // Dos recipientes de acero perforado con aro interior y tapa curva.
 for(const s of [-1,1]){
  const x=-4.28,z=-139.42+s*.224
  rod(acero,[x,.5,z],[x,1.18,z],.196,.196,16)
  rod(s===1?0xe3e0d7:hierro,[x,.939,z],[x,1.073,z],.201,.201,16)
  disco(x,1.18,z,.191,hierro)
  rod(gris,[x,1.276,z],[x,1.325,z],.222,.105,16);disco(x,1.325,z,.105,acero)
  sign(s===1?'RECICLABLE':'NO RECICLABLE',s===1?'#e2e0db':'#252830',s===1?'#313332':'#f2f2ec',x+.204,1.01,z,.378,.114,-PI/2,'bold',.465)
 }
 for(let j=-1;j<=1;j++)rod(gris,[-4.28,.299,-139.42+j*.449],[-4.28,1.28,-139.42+j*.449],.021)
 rod(gris,[-4.28,.496,-139.9],[-4.28,.496,-138.94],.024)
 circle(-4.28,-139.42,.467)
 for(let j=0;j<3;j++){
  const x=-4.57,z=-145.91-.39*j
  for(const s of [-1,1])rod(hierro,[x+s*.488,.288,z],[x+s*.488,.81,z],.026)
  for(let t=0;t<8;t++){
   const pt=i=>[x+.488*Math.cos(i*PI/8),.81+.19*Math.sin(i*PI/8),z]
   rod(hierro,pt(t),pt(t+1),.026)
  }
  circle(x,z,.404)
 }
 for(const [x,z] of [[-4.22,-137.44],[-4.26,-144.91]]){
  pad('solid',0x373c27,x,z,.87,1.19,.32)
  for(let j=0;j<77;j++){
   const X=x+Math.sin(j*1.85)*.34,Z=z+Math.sin(j*5.42)*.5,f=.43+.065*Math.cos(j*2)
   const u=Math.sin(j)*.088,v=Math.cos(j)*.088
   b.face('solid',[[X-u,.34,Z-v],[X-v,f,Z+u],[X+u,.34,Z+v],[X+v,f+.11,Z-u]],[0x374f2f,0x465a3c,0x485e31,0x5b7336][j%4])
  }
 }
}
