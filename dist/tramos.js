import {asentar} from './relieve.js'
import {T,scene,PI,Batch,renderer} from './render.js'
import {obstacles,sign} from './barrio.js'
import indice from './calle/indice.js'
const lista=indice.map(([id,x,z,items])=>({id,x,z,items}))
const negro=0x292e32,acero=0x84878a,rojo=0xba2825,ambar=0xe3af32,marfil=0xeee5cd
// Las franjas de una bandera comparten fase en sus costuras. El extremo
// del asta permanece fijo. Sólo el material visible actualiza el tiempo.
let tela
const viento={value:0}
export function materialTela(){
 if(tela)return tela
 tela=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 tela.onBeforeRender=()=>{viento.value=performance.now()*.001}
 tela.onBeforeCompile=s=>{
  s.uniforms.telaTiempo=viento
  s.vertexShader='uniform float telaTiempo;\n'+s.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   float tramo=uv.x;
   float fase=position.x*.41+position.z*.13-tramo*7.1+telaTiempo*3.8;
   float amplitud=tramo*(.12+.057*sin(.87*telaTiempo+position.z*.1));
   transformed.z+=amplitud*(sin(fase)+.32*sin(fase*1.7+uv.y*.86));
   transformed.y+=tramo*.053*sin(fase+.56+uv.y*.41);
  `)
 }
 return tela
}
function* montar(tramo,items){
 let lienzos
 const grupo=new T.Group(),b=new Batch(grupo,false),limites=[]
 grupo.name=tramo.id;grupo.userData.calleFija=true
 for(const [tipo,x,z,q=0,v=0] of items){
  const a=q*PI/2,u=Math.cos(a),r=Math.sin(a)
  const p=(s,y,o)=>[x+s*u-o*r,y,z+s*r+o*u]
  const caja=(c,s,y,o,w,h,d,m='solid')=>b.box(m,c,...p(s,y,o),w,h,d,a)
  const tubo=(c,f,t,w,d=w,n=6)=>b.rod('solid',c,p(...f),p(...t),w,d,n)
  const punto=(s,o,R)=>{const [X,,Z]=p(s,0,o);limites.push([X,Z,R])}
  const cartel=(txt,s,y,o,w,h,bg='#272c2e',fg='#fff5df')=>grupo.add(sign(txt,bg,fg,...p(s,y,o),w,h,a))
  const hoja=(s,y,o,h,radio=.55)=>{
   for(let i=0;i<6;i++){
    let t=i*2.4,dx=Math.cos(t)*radio,dz=Math.sin(t)*radio
    b.face('ash',[p(s-dx,y,o-dz),p(s+dx,y,o+dz),p(s+dx*.65,y+h,o+dz*.65),p(s-dx*.65,y+h,o-dz*.65)],i%2?0x89a051:0xa5bd72)
   }
  }
  if(tipo==='bolardos'){
   for(let i=0;i<v;i++){
    let s=(i-v/2)*1.66
    tubo(0x485253,[s,.18,0],[s,1.08,0],.083,.059)
    tubo(0xe1daba,[s,.94,0],[s,.98,0],.073);punto(s,0,.08)
   }
  }else if(tipo==='matera'){
   for(let j=0;j<v;j++){
    const m=(j-v*.5)*1.31
    tubo(0x574b40,[m,.24,0],[m,.86,0],.28,.392,10)
    caja(0x433a2b,m,.82,0,.54,.04,.56)
    hoja(m,.76,0,.84);punto(m,0,.34)
   }
  }else if(tipo==='cipres'){
   tubo(0x574535,[0,.17,0],[0,4.63,0],.092,.038);punto(0,0,.12)
   for(let j=0;j<9;j++)hoja(0,.84+j*.48,0,1.2,.91*Math.sqrt(1-j/9))
  }else if(tipo==='hidrante'){
   tubo(rojo,[0,.23,0],[0,1.07,0],.108,.102,9)
   tubo(rojo,[-.22,.75,0],[.22,.75,0],.072)
   for(let y of [.36,.92,1.045])tubo(0x902324,[0,y,0],[0,y+.052,0],.138,.138,10)
   tubo(rojo,[0,1.097,0],[0,1.18,0],.127,.038,10);punto(0,0,.16)
  }else if(tipo==='tablero'){
   for(let i of [-1,1])tubo(0x6f4730,[0,1.48,0],[0,.24,i*.33],.042)
   caja(0x67442b,0,.94,0,.8,1.09,.135)
   if(x> -35&&x< -33){
    cartel('Gringo',0,1.18,.074,.7,.47,'#963b21','#fff4de')
    cartel('TAQUERÍA',0,.83,.075,.7,.25,'#fff4de','#963b21')
   }else{
    for(const s of [-1,1]){
     caja(0x222827,0,.955,.069*s,.751,.969,.01)
     for(let j=0;j<5;j++)caja(0xc7ba99,-.065,1.23-.14*j,.078*s,.3+.05*(j%3),.014,.007)
    }
   }
   punto(0,0,.27)
  }else if(tipo==='puesto'){
   let col=[0x2854b4,0xd3312b,0xde6b39,0x63558b][v]
   punto(0,0,.66)
   for(let k of [-1,1])for(let d of [-1,1]){
    tubo(negro,[k*.5,.48,d*.28],[k*.5,.48,d*.4],.212,.212,10)
    tubo(acero,[k*.5,.48,d*.26],[k*.5,.48,d*.41],.097)
   }
   caja(col,0,.844,0,1.36,.54,.79)
   caja(acero,0,1.133,0,1.51,.084,.88)
   cartel(['TINTOS','FRUTAS','JUGOS','CAFÉ'][v],0,.875,.405,1.18,.36,v===0?'#1f3e76':'#a93224')
   tubo(acero,[0,.92,-.26],[0,2.84,-.26],.031)
   for(let j=0;j<6;j++){
    let s=-.56+.212*j,c=[marfil,0x4b8150,ambar,rojo][j%4],h=1.43+(j%2)*.11
    tubo(c,[s,1.17,.15],[s,h,.15],.074,.065,8)
    tubo(negro,[s,h,.15],[s,h+.056,.15],.055)
    tubo(marfil,[s,1.27,.15],[s,1.35,.15],.075)
   }
   const pt=(k,R,y)=>p(Math.cos(k*PI/6)*R,y,-.26+Math.sin(k*PI/6)*R)
   for(let j=0;j<12;j++){
    const c=j%3===2?0xe6decc:col
    b.face('solid',[pt(j,.001,2.87),pt(j,.72,2.69),pt(j+1,.72,2.69)],c)
    b.face('solid',[pt(j,.72,2.69),pt(j,1.29,2.4),pt(j+1,1.29,2.4),pt(j+1,.72,2.69)],c)
    b.face('solid',[pt(j,1.29,2.4),pt(j,1.29,2.29),pt(j+1,1.29,2.29),pt(j+1,1.29,2.4)],c)
    b.rod('solid',negro,pt(j,.001,2.74),pt(j,1.28,2.37),.009)
   }
  }else if(tipo==='semaforo'){
   punto(0,0,.13)
   // Cuatro franjas negras de 25 cm desde el andén y placa de contraste.
   tubo(ambar,[0,.12,0],[0,5.38,0],.098,.073)
   for(let k=0;k<4;k++)tubo(negro,[0,.2+k*.5,0],[0,.45+k*.5,0],.103-.0024*k)
   caja(negro,.18,2.53,-.2,.2,.94,.36)
   tubo(ambar,[0,5.38,0],[.93,6.27,0],.073)
   tubo(ambar,[.93,6.27,0],[6.11,6.27,0],.073,.055)
   for(const [s,y] of [[6,6.15],[0,3.19]]){
    caja(0x1d2322,s,y,.13,.44,1.17,.22)
    caja(negro,s,y,.1,.88,1.61,.02)
    for(let k=-1;k<=1;k++){
     tubo(0x332a20,[s,y+.36*k,.24],[s,y+.36*k,.278],.129,.129,10)
     caja(negro,s,y+.36*k+.146,.31,.32,.039,.21)
    }
   }
  }else if(tipo==='reja'||tipo==='mural'){
   const mural=tipo==='mural',color=mural?0x242731:0x285aa6
   caja(color,0,.54,0,v,.58,.14)
   if(mural){
    caja(color,0,2.01,0,v,2.81,.15)
    for(let i=0;i<v;i++)for(let j=0;j<4;j++){
     let s=i-v/2,y=1.92+.81*Math.sin(i*.7+j*.57)
     b.face('solid',[p(s,y,-.101-j*.012),p(s+.26,y+.39,-.101-j*.012),p(s+1,2.01+.78*Math.sin(i*.7+j*.57+.7),-.101-j*.012)],[marfil,0x349c8c,rojo,ambar][j])
    }
   }else for(let s=-v/2;s<v/2;s+=.182)caja(color,s,1.52,0,.046,2.22,.046)
   caja(color,0,2.57,0,v,.078,.07)
   for(let i=-v/2;i<v/2;i+=.6)punto(i,0,.28)
  }else if(tipo==='bandera'){
   tubo(acero,[0,.17,0],[0,5.28,0],.039);punto(0,0,.08)
   // Sin compactar: materialTela mueve la bandera leyendo uv, que «solid» ya no guarda.
   lienzos??=new Batch(grupo,false,false)
   for(let i=0;i<8;i++)for(let [k,c] of [0xf3c73b,0x25449b,rojo].entries()){
    const f=(i,h)=>p(i*.212,5.17-h-i*.031+.056*Math.sin(i*.84),.116*Math.sin(i*.82))
    const top=[0,.52,.78][k],bottom=[.52,.78,1.04][k]
    lienzos.face('solid',[f(i,top),f(i+1,top),f(i+1,bottom),f(i,bottom)],v===2?[0x515391,marfil,0x965651][k]:v?0xf3f2e9:c,
      [i/8,top,(i+1)/8,top,(i+1)/8,bottom,i/8,bottom])
   }
  }else if(tipo==='bici'){
   const estacion=v>=5,paso=estacion?.965:1.12
   if(estacion)caja(0x4c5454,0,.347,0,paso*v,.052,.33)
   for(let k=0;k<v;k++){
    let s=(k-(v-1)*.5)*paso
    caja(0x626864,s,.77,0,.18,1.08,.245);punto(s,0,.44)
    caja(0x236499,s,1.32,0,.19,.091,.26)
    if(estacion){
     caja(0x343b3d,s,1.21,.125,.152,.168,.018)
     caja(0x7cbd57,s+.026,1.26,.137,.045,.018,.008)
     caja(0x4b504e,s+.19,.91,.59,.27,.19,.29)
     caja(0x282a26,s+.19,1.02,.59,.275,.04,.3)
     caja(0x272b2b,s+.19,.929,-.39,.15,.077,.54)
     caja(k%2?0x252e33:0xd57629,s+.19,.745,-.4,.132,.265,.157)
    }
    if(v>=5&&k===v-1){
     caja(0x676762,s+.56,1.37,0,.39,2.15,.28)
     caja(0x124578,s+.56,2.04,0,.415,.65,.314)
     cartel('BICI',s+.56,2.17,.166,.39,.19,'#174e8a')
    }
    for(let h of [-.41,.68]){
     const rim=t=>[s+.19,.642+.324*Math.sin(t*PI/8),h+.324*Math.cos(t*PI/8)]
     for(let j=0;j<16;j++){
      tubo(negro,rim(j),rim(j+1),.027,.027,4)
      if(j%2)tubo(acero,rim(j),[s+.19,.642,h],.005,.005,3)
     }
    }
    const pts=[[-.41,.642],[.13,.626],[.32,1.06],[.68,.642],[.14,1.25],[-.29,1.06]]
    for(let [j,h] of [[0,1],[1,2],[2,3],[0,5],[1,5],[5,2],[2,4]]){
     const pt=i=>[s+.19,pts[i][1],pts[i][0]]
     tubo(estacion?[0xbc6629,0x202d3e,0xe58837,0x1c283b,0x294b61][k%5]:k%3?0xe07b27:0x157d98,pt(j),pt(h),.035)
    }
    caja(negro,s+.19,1.1,-.29,.19,.084,.26)
    caja(negro,s+.19,1.29,.14,.65,.048,.07)
   }
  }else if(tipo==='terraza'){
   // El toldo de la 93B cae desde el borde del local y deja a la vista las cerchas.
   const pub=x<0, fondo=pub?-.84:-1.56, altura=o=>pub?3.34-.393*o:3.172-.22*o
   const toldo=(s,o)=>p(s,altura(o),o)
   const tramos=22
   for(let k=0;k<tramos;k++){
    const iz=(k/tramos-.5)*v,der=((k+1)/tramos-.5)*v
    b.face('solid',[toldo(iz,fondo),toldo(iz,1.31),toldo(der,1.31),toldo(der,fondo)],k%2?0x393a38:0x323331)
    if(k%2===0)tubo(negro,[iz,altura(fondo)-.04,fondo],[iz,altura(1.32)-.04,1.32],.022)
   }
   for(let lado of [-1,1]){
    const s=lado*(v*.5-.05)
    for(let d of [0,-.14])tubo(negro,[s,altura(fondo)+d,fondo],[s,altura(1.32)+d,1.32],.042)
    tubo(negro,[s,altura(fondo)-.135,fondo],[s,2.81,1.32],.032)
    tubo(negro,[s,altura(fondo)-.135,fondo],[s,3.7,1.17],.033)
    tubo(negro,[s,3.7,1.17],[s,2.81,1.17],.033)
    if(pub)tubo(negro,[s,2.18,1.14],[s,altura(.54)-.031,.54],.038)
   }
   if(pub)tubo(negro,[-v*.5,3.7,1.17],[v*.5,3.7,1.17],.038)
   const hilo=t=>[v*(t-.5),2.87-.43*Math.abs(Math.sin(2*Math.PI*t)),1.37-.14*Math.cos(4*Math.PI*t)]
   for(let k=0;k<28;k++){
    const a=hilo(k/28),d=hilo((k+1)/28),m=hilo((k+.5)/28)
    tubo(negro,a,d,.007,.007,3)
    b.face('solid',[p(...a),p(m[0]+.043,m[1]-.21,m[2]+.06),p(...d)],[0xdca46f,0x438363,0xe7d6ab,0x418472][k%4])
   }
   caja(negro,0,2.815,1.26,v,.132,.14)
   for(let i=-1;i<=1;i++){
    // El apoyo de BBC arranca en la jardinera occidental. Su colisión
    // ya está cubierta por la primera matera, dejando libre el acceso.
    const enJardinera=pub&&i===0,s=enJardinera?-v*.117:i*v*.47
    tubo(negro,[s,enJardinera?1.257:.26,1.14],[s,3.09,1.14],.06)
    tubo(negro,[s,2.83,1.14],[s,3.5,-1.96],.045)
    if(!enJardinera)punto(s,1.14,.095)
   }
   for(let side of [-1,1]){
    caja(0x39393a,side*v*.29,.566,1.11,v*.38,.52,.594)
    caja(0x5b3d30,side*v*.29,1.04,1.11,v*.38,.48,.59)
    for(let i=0;i<25;i++)caja(0x735141,side*v*(.11+i*.015),1.04,1.412,v*.013,.48,.035)
    for(let y of [.81,1.275])caja(0x543b32,side*v*.29,y,1.109,v*.385,.039,.624)
    for(let k=0;k<9;k++){
     const s=side*v*(.117+k*.043)
     hoja(s,1.165,1.11,.51+.06*Math.sin(4*k),.48);punto(s,1.11,.33)
     if(pub){
      const o=1.32+.073*Math.sin(k*7)
      for(let n=0;n<4;n++){
       const h=1.51+.068*Math.sin(k+n*3.38),dx=.044*Math.sin(n*1.57),dz=.044*Math.cos(n*1.57)
       b.face('solid',[p(s+dx-.041,h-.031,o+dz),p(s+dx+.039,h-.028,o+dz),p(s+dx+.028,h+.047,o+dz),p(s+dx-.036,h+.029,o+dz)],[0xc34e4d,0xe79185,0xeeccae][(k+n)%3])
      }
     }
    }
    if(pub){
     caja(0x37383a,side*v*.471,.58,.178,.38,.54,1.33)
     caja(0x5e473a,side*v*.471,1.04,.178,.38,.45,1.33)
     for(let j=0;j<4;j++){
      const o=-.286+j*.337
      hoja(side*v*.471,1.15,o,.47,.36);punto(side*v*.471,o,.196)
     }
    }
    for(let k=0;k<2;k++){
     const s=side*(1.39+2.09*k)
     caja(0x935e37,s,1.14,-.59,1.28,.063,.81)
     tubo(negro,[s,.22,-.59],[s,1.12,-.59],.071)
     for(let h of [-1,1]){
      caja(0x8a5835,s+h*.71,.74,-.59,.39,.063,.44)
      tubo(negro,[s+h*.71,.3,-.59],[s+h*.71,.74,-.59],.044)
     }
    }
   }
   if(pub){
    for(const s of [-.54,.54])caja(negro,s,3.625,1.183,.041,.174,.045)
    caja(0x262525,0,3.25,1.213,1.43,.67,.095)
    cartel('BBC',0,3.32,1.272,1.38,.484,'#191919','#f7f4eb')
    cartel('BODEGA CERVECERA',0,3.003,1.273,1.08,.144,'#f7f4eb','#191919')
   }else cartel('CAFÉ',0,2.81,1.39,2.36,.78)
  }
  yield
 }
 yield* b.terminar()
 for(const mesh of grupo.children)if(mesh.material?.vertexColors)mesh.castShadow=true
 if(lienzos){
  const inicio=grupo.children.length
  yield* lienzos.terminar()
  for(let i=inicio;i<grupo.children.length;i++){
   const m=grupo.children[i]
   m.material=materialTela()
  }
 }
 for(const mesh of grupo.children){
  asentar(mesh)
  if(tela&&mesh.material===tela){
   mesh.geometry.computeBoundingSphere()
   mesh.geometry.boundingSphere.radius+=.25
  }
  yield
 }
 scene.add(grupo);obstacles.push(...limites);renderer.shadowMap.needsUpdate=true
 return ()=>{
  scene.remove(grupo);grupo.traverse(m=>m.geometry?.dispose())
  for(const v of limites){const i=obstacles.indexOf(v);if(i>=0)obstacles.splice(i,1)}
  renderer.shadowMap.needsUpdate=true
 }
}
// El índice ya incluye las once listas. Construir una a la vez y
// publicar la geometría y sus obstáculos únicamente al quedar completa.
let proximo=0,cola=[]
export function actualizarTramos(p,now){
 if(now>=proximo){
  proximo=now+180
  const x=p.x+Math.sin(p.a)*p.v*1.55,z=p.z-Math.cos(p.a)*p.v*1.55
  cola=[]
  for(const t of lista){
   const d=Math.min(Math.hypot(t.x-p.x,t.z-p.z),Math.hypot(t.x-x,t.z-z))
   if(d>100){
    if(t.quitar){
     t.quitar();t.quitar=null
     if(p.movilidad)p.movilidad.postes&=~(t.id==='93e'?1:t.id==='93be'?2:0)
    }
    t.pasos=null
   }else if(!t.quitar&&(d<76||t.pasos)){
    t.d=d;cola.push(t)
   }
  }
  cola.sort((a,b)=>a.d-b.d)
 }
 if(!cola.length)return
 const t=cola[0],fin=performance.now()+.65
 t.pasos??=montar(t,t.items)
 do{
  const r=t.pasos.next()
  if(r.done){
   t.quitar=r.value;t.pasos=null;cola.shift()
   if(p.movilidad)p.movilidad.postes|=t.id==='93e'?1:t.id==='93be'?2:0
   return
  }
 }while(performance.now()<fin)
}
