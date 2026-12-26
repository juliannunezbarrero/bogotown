// node source/prueba_busesTerminal.mjs
// Patio del Terminal como parqueadero: los buses se toman, arrancan pesados, cruzan el patio y salen por la
// portería con el control y el choque del juego. Con el patio viejo (buses pintados que sólo chocaban) falla
// en la primera comprobación.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {montar,celdasPatio} from './salitre/patio.mjs'
const {sin,cos,hypot,abs,atan2,min,max}=Math
const e=await montar(celdasPatio.filter(id=>!/_24$|_19$/.test(id))),{parqueo,control,espacio,motor,cupos,patio,datos}=e,p=control.actor
try{
 const de=k=>patio.filter(c=>c.clase===k)
 assert.ok(de('b').length>=85&&de('m').length>=15&&de('t').length>=30,`vehículos tomables en el patio: ${de('b').length} buses, ${de('m').length} microbuses y ${de('t').length} taxis`)
 // Ni dos encima, ni sobre una vía. Rectángulos separados por alguno de sus cuatro ejes.
 const medida={b:[2.56,12.8],m:[2,6.95],t:[1.6,3.65]}
 const esquinas=(c,x=c.x,z=c.z,a=c.a,[w,l]=medida[c.clase])=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>[x+cos(a)*i*w/2+sin(a)*j*l/2,z+sin(a)*i*w/2-cos(a)*j*l/2])
 const encima=(A,B)=>[A,B].every(q=>[0,1].every(i=>{const nx=q[i+1][1]-q[i][1],nz=q[i][0]-q[i+1][0],r=P=>{const v=P.map(([x,z])=>x*nx+z*nz);return [min(...v),max(...v)]},[a,b]=r(A),[c,d]=r(B);return b>c+.01&&d>a+.01}))
 const cajas=patio.map(c=>esquinas(c))
 for(let i=0;i<cajas.length;i++){
  for(let j=0;j<i;j++)if(abs(patio[i].x-patio[j].x)<14&&abs(patio[i].z-patio[j].z)<14)assert.ok(!encima(cajas[i],cajas[j]),`superpuestos en ${patio[i].x},${patio[i].z}`)
  for(const [x,z] of cajas[i])assert.ok(espacio.calleCercana(x,z)[0]>0,`vehículo sobre calzada en ${x.toFixed(1)},${z.toFixed(1)}`)
 }
 // De lejos son volúmenes sobre el terreno (el lote les suma la cota), y el piso no deja asomar pasto ni losas.
 const buses=await e.importar('salitreDBuses'),{bordillos}=await e.importar('salitreDPatio');let caras0=0
 for(const n of [0,1])for(const id of ['-20_22','-18_22'])for(const _ of buses.dibujarBuses({face(m,p){caras0++;for(const [,y] of p)assert.ok(y>-.2&&y<4.2,'volumen a '+y.toFixed(1)+' m del suelo')}},{id},n,e.relieve.altura,e.gfx.T,{}));
 assert.ok(caras0>1500)
 // El patio lleno pesa por la malla de los quietos: liviana, y sólo los de al lado se vuelven vehículos completos.
 for(const [k,t] of [['intermunicipal',520],['sprinter',460]])assert.ok(e.autosReales.datosAuto(k).tris[1]<=t,`${k} de lejos: ${e.autosReales.datosAuto(k).tris[1]} triángulos, tope ${t}`)
 const suelo=datos.map(d=>d[0]).find(v=>v.asfalto);assert.ok(suelo,'el módulo dice dónde hay asfalto')
 for(const c of patio)assert.ok(suelo.asfalto(c.x,c.z),'bajo los vehículos hay asfalto')
 const reja=JSON.parse(await readFile(new URL('predios/cerramientos/salitreD-terminal.json',import.meta.url))).tramos
 for(const [x,z] of [[-4775,5740.9],[-4762,5745.3],[-4750,5749.3],[-4775,5733],[-4760,5738],[-4750,5741.5]]){
  assert.ok(suelo.asfalto(x,z)&&!espacio.bloqueo(x,z,2.2,null,false),`calzada del peaje libre en ${x},${z}`)
  for(const t of reja)for(let i=1;i<t.puntos.length;i++){const [a,b]=[t.puntos[i-1],t.puntos[i]],u=b[0]-a[0],v=b[1]-a[1],k=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v)));assert.ok(hypot(x-a[0]-k*u,z-a[1]-k*v)>3,'malla sobre la calzada del peaje')}
 }
 assert.ok(Object.values(bordillos).flat().length>200)
 // El índice corresponde a la malla empacada, y la cabina se mira desde los ojos del conductor.
 const ficha=e.autosReales.datosAuto('intermunicipal'),raizAutos=new URL('../dist/autos/',import.meta.url)
 assert.equal(gunzipSync(await readFile(new URL('intermunicipal.bin',raizAutos))).readUInt32LE(4),max(...Object.values(ficha.cerca).map(([d,v,i])=>Math.ceil((d+v*16+i*2)/4)*4)),'falta source/autos/juntar.py')
 assert.ok(ficha.bus.ojo[1]>ficha.bus.puesto[1]+.6&&/import\('\.\/cabinaBus\.js'\)/.test(await readFile(new URL('../dist/juego.js',import.meta.url),'utf8')),'la cabina se ve al manejar')
 const ir=(x,z,a=0)=>Object.assign(p,{x,z,a,v:0,aim:0,steer:0,seat:null})
 const recorridos=JSON.parse(await readFile(new URL('salitre/datos/salidas_terminal.json',import.meta.url)))
 const dt=1/60,salidas=[]
 for(const r of recorridos){
  parqueo.limpiar()
  const c=patio.find(c=>hypot(c.x-r.x,c.z-r.z)<.02);assert.ok(c,'el recorrido guardado ya no corresponde a un cajón: correr salidas_terminal.mjs --guardar')
  assert.equal(espacio.bloqueo(c.x,c.z,.3,null,false),1,'el bus quieto es sólido')
  // A pie, junto a la puerta delantera.
  ir(c.x+4.4*sin(c.a)+1.4*cos(c.a),c.z-4.4*cos(c.a)+1.4*sin(c.a),c.a-1.5);parqueo.actualizar(p,1,datos)
  const completos=patio.filter(c=>c.auto)
  assert.ok(completos.length&&completos.length<=5&&completos.every(c=>hypot(c.x-p.x,c.z-p.z)<31),'a detalle completo: '+completos.length)
  assert.ok(c.auto?.real==='intermunicipal'&&c.fuera,'el de al lado es de verdad')
  const q=control.closest(0);assert.ok(q===c.auto,'se ofrece el bus que está al lado')
  assert.equal(control.enter(null),'');assert.ok(p.seat===q)
  assert.ok(q.bus.servicio==='intermunicipal'&&q.bus.destino&&q.semilargo>6.3&&q.pintura.color.r>=2,'trae destino, largo y dos tonos')
  // Se maneja por el recorrido: mira unos metros adelante y dobla con el volante del juego.
  let i=0,t=0,vmax=0,golpes=0,ultimo=[p.x,p.z],metros=0
  const pasos=r.pasos
  while(i<pasos.length-1&&t<330){
   const sentido=pasos[i+1][3]
   let fin=i+1;while(fin+1<pasos.length&&pasos[fin+1][3]===sentido)fin++
   // Avanzar por el tramo hasta el punto más próximo.
   while(i<fin&&(hypot(pasos[i+1][0]-p.x,pasos[i+1][1]-p.z)<=hypot(pasos[i][0]-p.x,pasos[i][1]-p.z)))i++
   const [fx,fz,fa]=pasos[fin],falta=((fx-p.x)*sin(fa)-(fz-p.z)*cos(fa))*sentido
   if(i>=fin-1&&falta<.35){
    if(fin===pasos.length-1)break
    if(abs(p.v)>.05){control.step(dt,0,0,true,false,null);t+=dt;continue}
    i=fin;continue
   }
   const L=3.4
   let j=i,X,Z;while(j<fin&&hypot(pasos[j][0]-p.x,pasos[j][1]-p.z)<L)j++
   ;[X,Z]=pasos[j]
   if(j===fin&&hypot(X-p.x,Z-p.z)<L){const d=L-hypot(X-p.x,Z-p.z);X+=sentido*d*sin(fa);Z-=sentido*d*cos(fa)}
   const dx=X-p.x,dz=Z-p.z,lado=dx*cos(p.a)+dz*sin(p.a),k=2*lado/(dx*dx+dz*dz)
   const volante=max(-1,min(1,k*6.5/.69)),meta=min(sentido>0?abs(volante)>.45?2.8:5.5:1.8,.5+max(0,falta)*.7)
   const v=p.v*sentido,f=v<meta?sentido*min(1,(meta-v)*2):0
   if(control.step(dt,f,volante,v>meta+.6,false,null))golpes++
   t+=dt;vmax=max(vmax,abs(p.v))
   if((Math.round(t*60)%26)===0){parqueo.actualizar(p,.44,datos);metros+=hypot(p.x-ultimo[0],p.z-ultimo[1]);ultimo=[p.x,p.z]}
  }
  assert.equal(golpes,0,`el bus de ${c.x},${c.z} toca algo cerca de ${p.x.toFixed(1)},${p.z.toFixed(1)}`)
  assert.ok(hypot(p.x-pasos.at(-1)[0],p.z-pasos.at(-1)[1])<3,`llega a la calle: quedó en ${p.x.toFixed(1)},${p.z.toFixed(1)}`)
  assert.ok(p.seat===q)
  // El cajón queda vacío mientras se le vea y se llena de nuevo al volver después.
  assert.ok(c.fuera&&espacio.bloqueo(c.x,c.z,.3,null,true)===0,'el cajón queda vacío')
  p.v=0;assert.equal(control.enter(null),'','se puede bajar en la calle')
  motor.ubicarAuto(q,c.x+900,c.z,0);ir(c.x+600,c.z);parqueo.actualizar(p,1,datos);parqueo.actualizar(p,1,datos)
  assert.ok(!c.vacio&&!c.fuera&&espacio.bloqueo(c.x,c.z,.3,null,false)===1,'al volver hay otro bus')
  salidas.push({cajon:[c.x,c.z],metros:Math.round(metros),segundos:Math.round(t)})
 }
 // Pesado: en la Carrera 68D, de cero a 30 km/h demora más de 3 s. Y dos en fila se tocan de punta a punta,
 // aunque sus centros queden a casi 13 m.
 {
  const [c,d]=de('b'),a=atan2(-38,-167);parqueo.limpiar()
  const vestir=c=>{ir(c.x+1.4*cos(c.a),c.z+1.4*sin(c.a));parqueo.actualizar(p,1,datos);const q=c.auto;assert.ok(q);q.desplazado=true;return q}
  const q=vestir(c),o=vestir(d),x=-4602,z=5403
  motor.ubicarAuto(q,x,z,a);motor.ubicarAuto(o,x+90*sin(a),z-90*cos(a),a);q.obj.visible=o.obj.visible=true
  Object.assign(p,{seat:q,x,z,a,v:0,steer:0,aim:0})
  let t=0;while(p.v<30/3.6&&t<12){control.step(dt,1,0,false,false,null);t+=dt}
  assert.ok(t>3&&t<9,'de 0 a 30 km/h en '+t.toFixed(1)+' s');salidas.push({de0a30:+t.toFixed(1)})
  const antes=[o.x,o.z];for(let n=0;n<900&&!hypot(o.x-antes[0],o.z-antes[1])&&p.v>.2;n++)control.step(dt,1,0,false,false,null)
  const entre=hypot(p.x-antes[0],p.z-antes[1]);assert.ok(entre>12.4&&entre<13.4,'choca al llegar a la cola del otro, no dentro: '+entre.toFixed(1)+' m entre centros')
  p.seat=null
 }
 console.log({buses:de('b').length,microbuses:de('m').length,taxis:de('t').length});console.table(salidas)
}finally{await e.cerrar()}
process.exit(0)
