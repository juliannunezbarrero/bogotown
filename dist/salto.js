// Alturas locales sobre el relieve. Sólo las cajas del nivel cercano y del
// barrio fijo participan. No se recorre la escena ni se lanzan rayos por cuadro.
const {abs,cos,sin,min,max,floor,hypot}=Math
const clave=(x,z)=>floor(x/8)*8192+floor(z/8)
export function superficiesSalto(){
 const celdas=new Map()
 function lote(grupo){
  const local=new Map()
  function montar(){
   for(const [k,lista] of local){
    if(!celdas.has(k))celdas.set(k,new Set())
    celdas.get(k).add(lista)
   }
  }
  function retirar(){
   for(const [k,lista] of local){
    const cubo=celdas.get(k)
    if(cubo?.delete(lista)&&!cubo.size)celdas.delete(k)
   }
  }
  if(grupo){
   grupo.addEventListener('added',montar)
   grupo.addEventListener('removed',retirar)
  }
  return (m,x,y,z,w,h,d,a)=>{
   const techo=y+h/2,base=y-h/2,l=max(w,d),ancho=min(w,d)
   if(techo<.52||base>7.5||l<.38||ancho<.034||h<.035||l>100)return
   if(m==='oak'||m==='ash'||m==='grass'||m==='paint'||m==='road')return
   // Conservar travesaños de rejas y respaldos. En altura interesan
   // losas y aleros, no ventanas, cornisas ni rótulos de fachada.
   const losa=ancho>=.46&&l>=.8&&h>=.065
   if(base>1.86&&(!losa||h>1.6))return
   if(ancho<.16&&l<.75)return
   const u=cos(a),v=sin(a),rx=(abs(u)*w+abs(v)*d)/2+.36,rz=(abs(u)*d+abs(v)*w)/2+.36
   const pieza={x,z,u,v,base,techo,w:w/2,d:d/2,losa,
    muro:base<.49&&techo>=.68&&techo<=4.4&&ancho>=.08&&ancho<=2.6&&l>=1.15&&h>=.37}
   for(let i=floor((x-rx)/8);i<=floor((x+rx)/8);i++)
    for(let j=floor((z-rz)/8);j<=floor((z+rz)/8);j++){
     const k=i*8192+j
     if(!local.has(k)){
      const lista=[]
      local.set(k,lista)
      if(!grupo){
       if(!celdas.has(k))celdas.set(k,new Set())
       celdas.get(k).add(lista)
      }
     }
     local.get(k).push(pieza)
    }
  }
 }
 function consultar(x,z,r,pie){
  const listas=celdas.get(clave(x,z))
  if(!listas)return null
  let cima=-Infinity,techo=Infinity,muro=false,distancia=Infinity
  for(const lista of listas)for(const o of lista){
   const dx=x-o.x,dz=z-o.z
   const a=abs(dx*o.u+dz*o.v)-o.w,b=abs(dz*o.u-dx*o.v)-o.d
   if(a>r||b>r||a>0&&b>0&&a*a+b*b>r*r)continue
   if(o.base>pie+cuerpo-.03){
    if(o.losa)techo=min(techo,o.base)
    continue
   }
   cima=max(cima,o.techo)
   if(o.muro){
    muro=true
    distancia=min(distancia,a>0&&b>0?hypot(a,b):max(a,b))
   }
  }
  return cima===-Infinity&&techo===Infinity?null:{cima,techo,muro,distancia}
 }
 return {lote,consultar}
}

// El pie viaja en coordenadas del mundo, incluso si cambia el piso que
// queda debajo. El apoyo y el vuelo se comunican por separado al esqueleto.
const gravedad=9.81,impulso=3.94,alcance=1.68,cuerpo=1.72
export function movimiento(p={x:0,z:0},altura=()=>0,piso){
 let y=0,v=0,buffer=0,base=0,apoyo=0,vuelo=false,origen=0,trepa=0,objetivo=0
 let margen=0,impacto=0,recuperacion=0
 const velocidad={x:0,z:0}
 // Acotar el cambio del vector completo conserva la inercia en diagonales.
 // El control aéreo sólo corrige el impulso inicial, incluso al soltar Shift.
 function desplazar(dt,x,z,agua=0){
  const dx=x-velocidad.x,dz=z-velocidad.z,d=hypot(dx,dz)
  const frenar=x*dx+z*dz<=0||velocidad.x*x+velocidad.z*z<0
  const aceleracion=vuelo?(x||z?3.6:.65):(frenar?24:16)*(1-.21*agua)*(1-.54*recuperacion)
  // Al saltar desde parado con dirección, el último apoyo impulsa hacia
  // delante. En el aire sigue rigiendo el límite de corrección normal.
  const arranque=buffer>0&&!vuelo&&hypot(velocidad.x,velocidad.z)<.25?2.4:0
  const t=d?min(1,(arranque+aceleracion*dt)/d):1
  velocidad.x+=dx*t;velocidad.z+=dz*t
  return velocidad
 }
 function chocar(hx,hz){
  // Durante el apoyo de la mano se conserva el impulso hasta que los
  // pies despejan el borde. El barrido sigue impidiendo cruzarlo antes.
  if(vuelo&&gesto&&!gesto.trepar&&v>0&&tiempo<.38)return
  if(hx)velocidad.x=0
  if(hz)velocidad.z=0
 }
 let previo=null,puedeTrepar=false,borde=0,gesto=null
 let tiempo=0,conApoyo=false
 let duracion=.23,proximo=0,ultimoU=0,ultimoW=0,ultimoRadio=0,cruce=null
 const suelo=()=>piso?altura(p.x,p.z)+piso.offset+piso.apoyo():0
 function perfil(x,z,r,pie=y){
  return piso?.perfilSalto?.(x,z,r,pie-altura(x,z))
 }
 // Buscar una sola arista en el sentido real de marcha. El ancla se
 // conserva en el mundo para que las manos no se deslicen con el torso.
 function buscarBorde(dx,dz,dt){
  const paso=hypot(dx,dz)
  if(!paso||!piso?.perfilSalto||conApoyo||!puedeTrepar||v< -2.4)return
  const u=dx/paso,w=dz/paso
  const distancia=min(1.27,.52+.15*paso/dt)
  // El barrido anticipa más de 0,15 s de marcha. No repetirlo en cada
  // subpaso de física en una calle despejada. Girar o correr lo reactiva.
  if(tiempo<proximo&&u*ultimoU+w*ultimoW>.995&&distancia<=ultimoRadio+.05)return
  proximo=tiempo+.04;ultimoU=u;ultimoW=w;ultimoRadio=distancia
  for(let d=.24;d<=distancia;d+=.095){
   const x=p.x+u*d,z=p.z+w*d,h=altura(x,z)
   const q=piso.perfilSalto(x,z,.055,origen-h)
   if(!q||!Number.isFinite(q.cima))continue
   const alto=h+q.cima,desnivel=alto-origen
   if(desnivel<.52)continue
   if(desnivel>alcance||q.techo-q.cima<cuerpo||piso.libre(x,z,.12,{salvar:true}))return
   // El agarre doble requiere apoyo a ambos lados. Evitar postes y
   // remates estrechos que sólo coinciden con el centro del barrido.
   const trepar=desnivel>1.045
   const sobre=(X,Z)=>{
    const suelo=altura(X,Z)
    const tapa=piso.perfilSalto(X,Z,.085,origen-suelo)
    return tapa&&abs(tapa.cima+suelo-alto)<.115
   }
   const izq=sobre(x+w*.225,z-u*.225),der=sobre(x-w*.225,z+u*.225)
   if(trepar?!(izq&&der):!(izq||der))return
   conApoyo=true
   // La defensa de la Autonorte sobresale 55 cm. Basta el impulso corto
   // sin doblar el torso ni buscar el borde con la mano.
   if(tiempo<.12){
    // En el despegue asistido ajustar la altura al borde sin variar la gravedad.
    const pico=min(1.09,desnivel+(desnivel<.72?.235:.155))
    v=Math.sqrt(max(0,2*gravedad*(origen+pico-y)))
   }
   if(desnivel<.72)return
   // Situar las palmas sobre el centro de una baranda o sobre los
   // primeros centímetros de una losa ancha, no sobre el radio de colisión.
   let entrada=0,fin=0,delgado=false
   for(let s=-.04;s<=.48;s+=.04){
    const X=x+u*s,Z=z+w*s,h=altura(X,Z)
    const tapa=piso.perfilSalto(X,Z,.006,origen-h)
    if(tapa&&abs(tapa.cima+h-alto)<.06){
     if(!fin)entrada=s
     fin=s+.02
    }else if(fin){
     delgado=fin-entrada<=.36
     break
    }
   }
   const centro=fin?(entrada+min(fin,entrada+.32))/2:.05
   gesto={trepar,x:x+centro*u,z:z+centro*w,y:alto,u,w,lado:izq?1:-1,
    distancia:d+centro,t:0,fase:0,salida:0,fondo:delgado?fin-centro:0}
   return
  }
 }
 // Comprobar el espacio de llegada una vez al coronar el borde. El paso
 // normal sigue verificando ambos ejes, incluso si aparece un obstáculo.
 function iniciarCruce(o){
  const hasta=o.fondo+.40
  const x=o.x+o.u*hasta,z=o.z+o.w*hasta,h=altura(x,z)
  const q=piso.perfilSalto(x,z,.29,origen-h)
  if(piso.libre(x,z,.29)||q&&(q.cima+h>origen+.23||q.techo+h<o.y+cuerpo))return
  cruce=o
  o.hasta=hasta
  o.restante=o.distancia+hasta
 }
 function iniciar(dt,dx=0,dz=0){
  base=suelo()
  if(previo==null)y=base
  if(dt<=0)return
  margen=max(0,margen-dt)
  recuperacion=max(0,recuperacion-dt*3.6)
  if(buffer>0&&(!vuelo||margen>0)){
   const carrera=min(1,hypot(dx,dz)/(dt*5.25))
   origen=y;v=impulso+.16*carrera;buffer=margen=0;vuelo=true;puedeTrepar=true
   tiempo=proximo=0;gesto=null;conApoyo=false
  }
  buffer=max(0,buffer-dt)
  if(gesto){
   gesto.t+=dt
   if(gesto.salida>0)gesto.salida+=dt
   if(gesto.salida>.28)gesto=null
  }
  if(vuelo){
   if(!trepa)buscarBorde(dx,dz,dt)
   tiempo+=dt
   if(trepa>0){
    const antes=trepa
    trepa=max(0,trepa-dt)
    const t=1-trepa/duracion
    const peso=k=>k*k*(3-2*k)
    const inicio=peso(1-antes/duracion)
    const subida=(objetivo-y)*(peso(t)-inicio)/max(1e-9,1-inicio)
    v=subida/dt
    y+=subida
    if(gesto)gesto.fase=t
    if(!trepa)v=0
   }else{
    y+=dt*(v-gravedad*.5*dt);v-=gravedad*dt
   }
   if(v>0){
    const q=perfil(p.x,p.z,.19,previo??base)
    if(q&&Number.isFinite(q.techo)){
     const limite=altura(p.x,p.z)+q.techo-cuerpo
     if(y>limite){y=max(previo??base,limite);v=trepa=0;puedeTrepar=false}
    }
   }
   if(gesto?.fondo&&!gesto.salida&&!trepa&&gesto.distancia<.55&&y>=gesto.y-.015){
    iniciarCruce(gesto)
    gesto.fondo=0
   }
   if(cruce){
    const avance=dx*cruce.u+dz*cruce.w
    // Soltar la tecla conserva la inercia. Retroceder cancela la ayuda.
    if(avance< -1e-6)cruce=null
    else{
     // Perder velocidad progresivamente durante la caída sin frenar
     // a quien continúa caminando o corriendo.
     const paso=min(cruce.restante,min(2.45,6.5*cruce.restante)*dt)
     if(avance<paso){
      cruce.paso=paso
      return cruce
     }
    }
   }
  }
 }
 function libre(x,z,r){
  if(x===p.x&&z===p.z)return 0
  const h=altura(x,z),pie=y-h
  const q=piso.perfilSalto(x,z,r,pie)
  let salvar=false
  // Al salir, los pies ya no tocan la superficie pero el radio de los
  // hombros todavía la solapa. Permitir despejar ese borde sin reentrar.
  if(borde&&q&&q.cima<=borde+.025){
   const centro=perfil(x,z,.135)
   if(!centro||centro.cima<=pie+.025)salvar=true
  }
  if(q&&Number.isFinite(q.cima)){
   const diferencia=q.cima-pie
   salvar||=diferencia<=(vuelo?.018:.10)&&(vuelo||apoyo>.07)
   // Una pieza recién cargada puede solapar el punto de llegada.
   // Conservar la salida, sin anular los obstáculos originales del mapa.
   if(!salvar&&!vuelo&&!apoyo&&q.muro&&Number.isFinite(q.distancia)){
    // Al caer pegado a una pared, permitir salir o caminar paralelo.
    // El mero solape de los hombros no autoriza volver a entrar.
    const actual=perfil(p.x,p.z,r)
    if(actual?.muro&&q.distancia>=actual.distancia-1e-7)return piso.libre(x,z,r)
   }
   if(!salvar&&(q.muro||vuelo||apoyo>.07)){
    // Sólo iniciar la trepa al empujar contra el borde cerca del punto más alto.
    // Nunca se acumulan impulsos en el aire ni se atraviesa un techo.
    const meta=h+q.cima
    if(puedeTrepar&&v> -2.4&&!trepa&&y-origen>(gesto?.trepar?.56:.75)&&meta-origen>1.045&&meta-origen<=alcance&&
       q.techo-q.cima>=cuerpo&&hypot(x-p.x,z-p.z)>.00001&&
       !piso.libre(x,z,r,{salvar:true})){
     objetivo=meta+(gesto?.trepar ? .045 : .085)
     duracion=gesto?.trepar ? .305 : .23
     trepa=duracion;puedeTrepar=false
    }
    if(diferencia>.018)return 1
   }
  }
  // La baranda virtual de la pasarela mide 99 cm. Al recoger las
  // rodillas se ganan 30 cm sobre la trayectoria de la pelvis.
  return piso.libre(x,z,r,{salvar,salir:vuelo&&puedeTrepar&&y-base+.30>.99})
 }
 function terminar(){
  if(vuelo&&v<0&&previo!=null)piso?.recibirSalto?.(previo,y)
  const nuevo=suelo()
  if(borde||vuelo||apoyo>.07){
   const q=perfil(p.x,p.z,.29)
   if(!q||!Number.isFinite(q.cima))borde=0
   else if(q.cima+altura(p.x,p.z)<=y+.025)borde=q.cima
  }
  let destino=nuevo
  if(vuelo||apoyo>.07){
   const q=perfil(p.x,p.z,.135)
   if(q){
    const alto=altura(p.x,p.z)+q.cima
    if(alto<=max(y,previo??y)+(vuelo?.025:.11))destino=max(destino,alto)
   }
  }
  if(cruce){
   const falta=cruce.hasta+cruce.u*(cruce.x-p.x)+cruce.w*(cruce.z-p.z)
   if(falta<.01||falta>=cruce.restante-1e-7)cruce=null
   else cruce.restante=falta
   if(cruce&&abs(destino-cruce.y)<.075){
    // La arista sostiene las manos, no es un piso para ponerse de pie
    // ni para volver a saltar. Al despejarla continúa la caída libre.
    y=max(y,destino)
    v=max(0,v)
    destino=nuevo
   }
  }
  if(!vuelo&&y-destino>.23){
   vuelo=true;v=0;puedeTrepar=false;margen=.095;tiempo=0
  }
  if(!vuelo||y<=destino&&v<=0){
   if(vuelo&&v<0){
    // Descontar el tramo integrado por debajo del piso en este subpaso.
    const golpe=Math.sqrt(max(0,v*v-2*gravedad*max(0,destino-y)))
    impacto=max(impacto,golpe)
    recuperacion=min(1,max(0,(golpe-3)/6))
    const conservar=1-.42*recuperacion
    velocidad.x*=conservar;velocidad.z*=conservar
   }
   margen=0;y=destino;cruce=null;v=trepa=0;vuelo=puedeTrepar=false
  }
  if(gesto){
   const dx=gesto.x-p.x,dz=gesto.z-p.z
   gesto.distancia=gesto.u*dx+gesto.w*dz
   const fuera=abs(dx*gesto.w-dz*gesto.u)>.32||gesto.distancia>1.4
   if(!gesto.salida&&(!vuelo||fuera||gesto.distancia<-.28||
     gesto.t>1.12||gesto.t>.42&&gesto.distancia>.65))gesto.salida=.001
  }
  base=nuevo
  apoyo=max(0,min(destino,y)-base)
  previo=y
 }
 return {
  iniciar,libre,terminar,desplazar,chocar,
  aterrizar(){const valor=impacto;impacto=0;return valor},
  pedir(){if(!vuelo||margen>0||v< -2.5)buffer=.15},
  paso(dt){iniciar(dt);terminar()},
  // Lo que sube o baja el vehículo que lleva al jugador no es una caída.
  llevar(h){if(previo!=null){y+=h;previo+=h;base+=h}},
  get salto(){return max(0,y-base)},get vertical(){return v},
  get apoyo(){return apoyo},get aire(){return max(0,y-base-apoyo)},
  get gesto(){return gesto},get trepando(){return trepa>0},get enVuelo(){return vuelo},
  reiniciar(){velocidad.x=velocidad.z=impacto=recuperacion=margen=y=v=buffer=base=apoyo=trepa=borde=0;previo=gesto=cruce=null;vuelo=puedeTrepar=conApoyo=false}
 }
}

// Mantener el pie remoto continuo al pasar del tablero al aire.
export function alturaRemota(anterior,nivel,apoyo,aire,k){
 const objetivo=nivel+apoyo+aire
 return anterior==null?objetivo:anterior+(objetivo-anterior)*k
}
