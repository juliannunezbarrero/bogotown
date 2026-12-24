// node source/prueba_eje_actividad.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {espacioActividad,frenteActividad} from '../dist/frenteActividad.js'

const [catastro]=JSON.parse(await readFile(new URL('../dist/barrio.json',import.meta.url),'utf8'))
const ids=JSON.parse(await readFile(new URL('../dist/ciudad/nucleo.json',import.meta.url),'utf8'))
const os=JSON.parse(gunzipSync(await readFile(new URL('../dist/ciudad/1_0.bin',import.meta.url))))
assert.ok(os[6].some(([x,z,,,,nombre])=>nombre==='Coral Calle 93'&&x===1534&&z===-1541))
assert.ok(!os[1].some(([id])=>[638965221,971796357].includes(id)))
assert.ok(os[0].some(([, ,n,p])=>n==='Calle 93A'&&p.some(([x,z])=>x===1891&&z===-1392)))

function medir(mobile){
 let triangulos=0
 const activos=new Set(),rotulos=[],pavimentos=[],materas=[],reja=[],frente1437=[]
 function puntos(p){
  for(const [x,y,z] of p){
   assert.ok([x,y,z].every(Number.isFinite))
   assert.ok(x>109&&x<180&&y>=.11&&y<24)
   assert.ok(z>-155&&z< -110,'La geometría debe quedarse en la 93A')
   assert.ok(z< -143||z> -134.84,'La geometría debe quedar fuera de la calzada')
  }
 }
 function cara(mat,p){
  puntos(p)
  const [a,b,c]=p
  const u=b.map((v,i)=>v-a[i]),v=c.map((v,i)=>v-a[i])
  const area=Math.hypot(u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0])
  assert.ok(area>1e-8,'Cara degenerada')
  triangulos+=p.length-2
 }
 const b={face:cara,rod(m,c,a,d,r,R,n){puntos([a,d]);assert.ok(r>0&&R>0);triangulos+=2*n}}
 for(const [id,lo,hi,r] of catastro){
  if(!ids.includes(id))continue
  for(let i=0;i<r.length;i++){
   const [x,z]=r[i],[X,Z]=r[(i+1)%r.length],L=Math.hypot(X-x,Z-z)
   if(L<.06)continue
   const u=(X-x)/L,v=(Z-z)/L,ang=Math.atan2(v,u),midX=(x+X)/2,midZ=(z+Z)/2
   const Y=f=>f?f*(id===17001?3.25:3.01)+.9:.11
   const P=(s,y,o)=>[x+u*s+v*o,y,z+v*s-u*o]
   const previo=triangulos
   const activa=frenteActividad({id,lo,hi,L,ang,midX,midZ,Y,P,b,mobile,
    face(mat,c,s,y,w,h,o){
     assert.ok(w>0&&h>0)
     cara(mat,[P(s,y,o),P(s,y+h,o),P(s+w,y+h,o),P(s+w,y,o)])
     if(id===17001&&midX<127)frente1437.push({mat,c,x:P(s+w/2,y,o)[0],y,w,h,z:P(s+w/2,y,o)[2]})
    },
    box(c,s,y,o,w,h,d){
     assert.ok(w>0&&h>0&&d>0)
     puntos([P(s-w/2,y-h/2,o+d/2),P(s+w/2,y+h/2,o-d/2)])
     triangulos+=12
    },
    sign(t,bg,fg,x,y,z,w,h,a){
     puntos([[x,y,z]])
     assert.ok(w>0&&h>0&&Math.abs(a-ang-Math.PI)<1e-8)
     rotulos.push({id,t,fg,x,y,z})
    }
   })
   if(!activa){assert.equal(triangulos,previo);continue}
   assert.ok(triangulos>previo)
   assert.ok(id===17001?u>.95&&midZ> -122&&midZ<-110:u<-.95&&midZ> -155&&midZ< -149)
   activos.add(id)
  }
 }
 espacioActividad({b,mobile,
  pad(mat,c,x,z,w,d,h){
   assert.ok(w>0&&d>0)
   puntos([[x-w/2,h,z-d/2],[x+w/2,h,z+d/2]])
   if(mat==='losa93a')pavimentos.push([x,z])
   triangulos+=2
  },
  circle(x,z,r){
   if(r===.25){assert.ok(x>164&&x<178.7&&z===-148.59);reja.push(x);return}
   assert.ok(r===.38&&z> -134.6&&z< -133.9)
   materas.push(x)
  }
 })
 assert.deepEqual([...activos].sort(),[16001,16002,16003,17001])
 assert.deepEqual(rotulos.map(({id,t})=>[id,t]).sort(),[[16002,'EL CORRAL'],[16002,'POSTRES'],[17001,'14-37'],[17001,'Scotiabank COLPATRIA']])
 const local=rotulos.find(({t})=>t==='EL CORRAL')
 assert.ok(Math.abs(local.x-154.4)<1&&local.z> -151.6&&local.z< -151.4)
 const acceso=rotulos.find(({t})=>t==='14-37')
 assert.ok(acceso.x>121&&acceso.x<123&&acceso.y>3&&acceso.z< -120&&acceso.fg==='#f0efea')
 const ventanal=frente1437.filter(({mat,x,z})=>mat==='glass'&&Math.abs(x-acceso.x)<.2&&z< -118)
 assert.equal(ventanal.length,4)
 const puerta=ventanal.find(({y})=>y<1)
 assert.ok(puerta.w>4&&puerta.z-acceso.z>.9&&puerta.z-acceso.z<1.2)
 const paños=ventanal.filter(({y})=>y>4).sort((a,b)=>a.y-b.y)
 assert.equal(paños.length,3)
 assert.ok(paños.every(({w,z},i)=>w<2&&Math.abs(z-acceso.z)<.1&&(!i||paños[i-1].y+paños[i-1].h<paños[i].y)))
 const valla=frente1437.find(({c,x})=>c===0x264d83&&Math.abs(x-acceso.x)<.2)
 assert.ok(valla.y>paños.at(-1).y+paños.at(-1).h&&valla.w>5)
 const comercio=frente1437.filter(({mat,x,w,z})=>mat==='glass'&&x<117&&w>6&&z> -113)
 assert.equal(comercio.length,3)
 assert.equal(comercio.filter(({y})=>y>4).length,2)
 assert.equal(pavimentos.length,3)
 assert.equal(materas.length,54)
 assert.equal(reja.length,32)
 return triangulos
}
const movil=medir(true),escritorio=medir(false)
assert.ok(movil<3000&&escritorio<4200&&movil<escritorio*.8, `${movil} móvil / ${escritorio} escritorio`)
console.log(`93A verificada sobre Catastro y OSM: ${movil} triángulos en móvil y ${escritorio} en escritorio antes del teselado del pavimento.`)
