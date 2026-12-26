// Ciudad y arbolado más allá de las cuadras cargadas: cajas y copas instanciadas con un solo programa.
//
// Cada edificio y cada árbol de lejos sabe si su cuadra ya se dibuja. Mientras no, está a la vista, a la
// distancia que sea: una cuadra tarde se ve simple, nunca vacía. Cuando la cuadra llega, la caja queda medio
// metro por delante del edificio real y se deshace en tramado durante SEGUNDOS, de modo que lo que cambia es
// el detalle y no la presencia. Los materiales de la cuadra no se tocan.
//
// Un bloque de 2 km es un solo juego de búferes. De cerca se dibuja por teselas de 512 m (mallas que leen
// un tramo del mismo búfer), así la cámara descarta lo que no ve; desde los cerros, de una vez.
export const SEGUNDOS=.45
export const CAPA_LEJANA=4
export const TESELA=512
import {radioCopas} from './nivelGrafico.js'
import {ortoGLSL} from './ortoAerea.js'
const cuantos=8,tonos=20
const velocidad=(1/SEGUNDOS).toFixed(3),ritmo=Math.fround(velocidad)
// Sólo para edificios: las copas también dependen de la distancia a cada cámara.
// Si todos se retiran, recordar el último hasta que cambie el búfer compartido.
export function quedanCasas(m,ahora){
 const g=m.geometry,{data,offset}=g.attributes.cambio,u=m.userData
 if(u.versionCambio!==data.version){
  let ultimo=0
  for(let i=offset,fin=i+g.instanceCount;i<fin;i++){
   const t=data.array[i]
   if(t>=0){ultimo=Infinity;break}
   ultimo=Math.max(ultimo,-t)
  }
  u.ultimoRetiro=ultimo;u.versionCambio=data.version
 }
 // El shader recibe flotantes de 32 bits y usa la velocidad redondeada a tres decimales.
 return Math.fround(Math.fround(ahora)-u.ultimoRetiro)*ritmo<=1
}
export function material(T,{sombraNubesGLSL,aireSimpleGLSL,uniformes,arbol=0,radioArbol=476}){
 return new T.ShaderMaterial({uniforms:{...uniformes,arbol:{value:arbol},radioCopas},
  vertexShader:sombraNubesGLSL+`
   uniform float radioCopas;
   attribute vec4 lugar,talla,muroE,muroO,muroS,muroN,techo;
   attribute float cambio;
   uniform vec3 solAire,cieloAire,rumboSol;
   uniform float alcance,franja,ahora,arbol,ortoHay;
   varying vec3 tono,luzV,baseV;
   varying vec4 forma;
   varying float distancia,planta,oficina,modulo,fundido;
   varying vec4 lugarV;
   void main(){
    distancia=length(lugar.xz-cameraPosition.xz);
    // cambio>0: a la vista desde ese instante. cambio<0: retirándose desde ese instante.
    float t=clamp((ahora-abs(cambio))*${velocidad},0.,1.);
    fundido=cambio>0.?t:1.-t;
    float atras=cambio<0.?1.:0.;
    // La copa cercana se deshace con el mismo patrón entre ${radioArbol-48} y ${radioArbol} m (render.js):
    // la lejana ocupa justo los píxeles que aquélla suelta.
    if(arbol>.5)fundido=max(fundido,smoothstep(radioCopas-48.,radioCopas,distancia));
    // En la ladera el terreno ya trae pintado su bosque: allí las copas terminan donde terminaban.
    if(arbol>.5)fundido*=1.-smoothstep(20.,59.,lugar.y)*smoothstep(476.,640.,distancia);
    if(fundido<=0.||distancia>alcance){gl_Position=vec4(2.,2.,2.,1.);return;}
    // En el límite se hunden en el terreno: fundirlos con un color de
    // cielo dejaba bloques pastel delante de los cerros.
    float hundido=smoothstep(alcance-franja,alcance-10.,distancia);
    vec3 p,n;
    forma=vec4(0.);baseV=vec3(0.);oficina=-1.;planta=modulo=0.;
    if(arbol>.5){
     vec2 haciaOjo=normalize(cameraPosition.xz-lugar.xz+1e-4);
     vec3 derecha=vec3(haciaOjo.y,0.,-haciaOjo.x);
     p=lugar.xyz+derecha*position.x*2.1*talla.x;
     p.y+=(position.y+.5)*talla.y*(1.-hundido);
     n=vec3(0.,1.,0.);
     float centro=(talla.z+talla.y)*.5,alto=(talla.y-talla.z)*.54;
     forma=vec4(position.x*2.1,((position.y+.5)*talla.y-centro)/alto,talla.w,talla.x);
     tono=muroE.rgb*muroE.rgb;baseV=techo.rgb*techo.rgb;
     planta=pasoSolar(p)*solCerros(p);
     luzV=vec3(smoothstep(20.,59.,p.y),haciaOjo);
    }else{
     float c=cos(lugar.w),s=sin(lugar.w);
     vec3 q=position*talla.xyz;
     p=vec3(c*q.x-s*q.z,q.y+talla.y*(.5-hundido),s*q.x+c*q.z)+lugar.xyz;
     n=vec3(c*normal.x-s*normal.z,normal.y,s*normal.x+c*normal.z);
     float sol=max(dot(n,rumboSol),0.);
     if(sol>0.)sol*=pasoSolar(p)*solCerros(p);
     // Las calles angostas tapan parte del cielo hacia la base.
     float abierto=n.y>.5?1.:mix(.42,.74,position.y+.5);
     luzV=(solAire*sol+cieloAire*abierto)*.3183;
     vec4 muro=normal.x>.5?muroE:normal.x<-.5?muroO:normal.z>.5?muroS:muroN;
     tono=n.y>.5?techo.rgb*techo.rgb:muro.rgb*muro.rgb;
     // Desde el aire, la pared en sombra recibe también la calle y el edificio de enfrente:
     // con sólo cielo tira a morado.
     if(n.y<.5&&ortoHay>0.){
      vec3 gris=vec3(dot(cieloAire,vec3(.2126,.7152,.0722)));
      luzV=mix(luzV,(solAire*sol+mix(cieloAire,gris,.55)*abierto*.92)*.3183+solAire*vec3(.060,.048,.034)*(1.-sol)*(.8-.4*position.y),ortoHay);
     }
     bool medido=talla.w>1.5;
     // De lejos se mezclan ventanas, balcones y mugre: menos croma. Junto a las
     // cuadras cargadas conserva el suyo, que es el que tendrá al detallarse.
     tono*=mix(vec3(1.),n.y>.5?vec3(1.):vec3(.93,.82,.72),ortoHay);
     tono=mix(tono,vec3(dot(tono,vec3(.2126,.7152,.0722))),mix(medido?.18:.38,medido?.08:.16,ortoHay)*smoothstep(450.,1700.,distancia));
     planta=(position.y-.5)*talla.y*.314;
     oficina=n.y>.5?-1.:medido?2.+muro.a:talla.w;
     modulo=abs(normal.z)>.5?position.x*talla.x:position.z*talla.z;
     modulo=modulo*.3+.327;
    }
    // La foto aérea se inclina con la altura: en las torres el techo queda corrido.
    lugarV=vec4(p.xz,lugar.x*.013+lugar.z*.029,1.-smoothstep(28.,52.,talla.y));
    vec4 vista=viewMatrix*vec4(p,1.);
    // Al retirarse, por delante de la fachada real y en el mismo píxel.
    vista.xyz*=1.-atras*min(.012,4./max(1.,-vista.z));
    gl_Position=projectionMatrix*vista;
   }`,
  fragmentShader:aireSimpleGLSL+ortoGLSL+`
   varying vec4 lugarV;
   varying vec3 tono,luzV,baseV;
   varying vec4 forma;
   varying float distancia,planta,oficina,modulo,fundido;
   uniform float visible,arbol,noche;
   void main(){
    float f=fundido*visible;
    if(f<1.&&fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))>=f)discard;
    vec3 color;
    if(arbol>.5){
     vec2 e=forma.xy;
     float r=dot(e,e),fase=forma.z*6.283;
     // Racimos: dos ondas cruzadas, distintas en cada árbol, muerden el borde y sombrean el interior.
     float hoja=.5+.25*sin(e.x*5.1+fase)*sin(e.y*4.3+fase*2.7)+.25*sin(e.x*9.7-e.y*3.1+fase*1.9)*sin(e.y*8.9+e.x*2.3+fase*.7);
     bool copa=r<1.12-.62*hoja;
     if(!copa&&(e.y>-.2||abs(e.x)*forma.w>.16))discard;
     if(copa){
      vec3 ojo=vec3(luzV.y,0.,luzV.z),derecha=vec3(ojo.z,0.,-ojo.x);
      vec3 n=normalize(derecha*e.x*.72+vec3(0.,.83+.43*e.y,0.)+ojo*.35*sqrt(max(0.,1.-r)));
      color=mix(baseV,tono,smoothstep(-.45,.1,e.y))*vec3(.154,.260,.065)*(.62+.62*hoja);
      color*=(solAire*max(dot(n,rumboSol),0.)*planta+cieloAire*(.55+.45*n.y))*.3183;
     }else color=vec3(.060,.045,.030)*(solAire*.25*planta+cieloAire*.6)*.3183;
    }else{
     color=tono*luzV;
     if(oficina<0.){
      vec4 o=ortoEn(lugarV.xy);
      color=mix(color,o.rgb*luzV,o.a*lugarV.w*.94);
     }
     float huella=fwidth(planta),huellaX=fwidth(modulo);
     if(oficina>=0.){
      float bandas=smoothstep(.17,.29,abs(fract(planta)-.5));
      float ventana=mix(bandas,.54,smoothstep(.12,.85,huella));
      float hueco=1.-smoothstep(.22,.38,abs(fract(modulo)-.5));
      hueco=mix(hueco,.6,smoothstep(.16,.9,huellaX));
      // El vidrio lejano devuelve sobre todo cielo.
      if(ortoHay>0.){
       // Desde el aire: vanos marcados hasta más lejos, cada uno con su reflejo, y losas entre pisos.
       ventana=mix(bandas,.54,smoothstep(.34,1.25,huella));
       hueco=mix(1.-smoothstep(.22,.38,abs(fract(modulo)-.5)),.6,smoothstep(.34,1.25,huellaX));
       float azar=fract(sin(dot(floor(vec2(modulo,planta))+lugarV.z,vec2(12.9898,78.233)))*43758.5453);
       azar=mix(azar,.45,smoothstep(.3,1.1,max(huella,huellaX)));
       vec3 vidrio=mix(vec3(.02)*luzV+cieloAire*.012,vec3(.09)*luzV+cieloAire*.10,azar*azar*azar);
       color*=1.+.16*smoothstep(.40,.47,abs(fract(planta)-.5))*(1.-smoothstep(.2,.7,huella));
       float g=oficina-2.;
       color=mix(color,vidrio,oficina<1.5?ventana*mix(hueco*.95,.88,oficina):min(.92,ventana*hueco*(.7+g)));
      }else if(oficina<1.5)color=mix(color,vec3(.03)*luzV+cieloAire*.085,ventana*mix(hueco*.77,.83,oficina));
      else{
       // El mismo dibujo de vanos, con la parte de vidrio que tiene el modelo.
       float g=oficina-2.,q=ventana*hueco;
       color=mix(color,vec3(.03)*luzV+cieloAire*.28,g<.32?q*g*3.1:1.-(1.-q)*(1.-g)*1.47);
      }
     }
    }
    gl_FragColor=vec4(aireSimple(color,distancia),1.);
    // El mismo oscurecido de las copas de ladera que lleva la cercana (render.js).
    if(arbol>.5)gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(vec3(.098,.165,.135),vec3(.041,.049,.069),noche),smoothstep(140.,365.,distancia)*luzV.x*(1.-ortoHay));
   }`})
}
// Reunir en búferes las piezas de un bloque. `teselas` son [desde, cuántas, caja] sobre el orden ya dado.
export function lote(T,{nombre,geometria,material,materialTeselas=material,forma,tono,cambio,caja,teselas,capa=0}){
 const n=cambio.length,F=new T.InstancedInterleavedBuffer(forma,cuantos),C=new T.InstancedInterleavedBuffer(tono,tonos)
 const E=new T.InstancedInterleavedBuffer(cambio,1).setUsage(T.DynamicDrawUsage)
 function malla(desde,cantidad,limites,nombre,material){
  const g=new T.InstancedBufferGeometry()
  g.setIndex(geometria.index)
  for(const k of ['position','normal'])g.setAttribute(k,geometria.attributes[k])
  g.setAttribute('lugar',new T.InterleavedBufferAttribute(F,4,desde*cuantos))
  g.setAttribute('talla',new T.InterleavedBufferAttribute(F,4,desde*cuantos+4))
  ;['muroE','muroO','muroS','muroN','techo'].forEach((k,e)=>g.setAttribute(k,new T.InterleavedBufferAttribute(C,4,desde*tonos+e*4,true)))
  g.setAttribute('cambio',new T.InterleavedBufferAttribute(E,1,desde))
  g.instanceCount=cantidad
  g.boundingBox=limites
  g.boundingSphere=limites.getBoundingSphere(new T.Sphere())
  const m=new T.Mesh(g,material)
  m.name=nombre;m.renderOrder=8;m.matrixAutoUpdate=false
  if(capa)m.layers.set(capa)
  return m
 }
 const entero=caja?malla(0,n,caja,nombre,material):null
 const partes=teselas?teselas.map(([desde,cantidad,limites])=>malla(desde,cantidad,limites,nombre+' · tesela',materialTeselas)):[]
 return {n,cambio,entero,partes,mallas:entero?[entero,...partes]:partes,
  // Un solo tramo pendiente por búfer: hasta el próximo dibujo sólo crece.
  marcar(i,cantidad=1){
   const r=E.updateRanges[0]
   if(r){const a=Math.min(r.start,i);r.count=Math.max(r.start+r.count,i+cantidad)-a;r.start=a}
   else E.addUpdateRange(i,cantidad)
   E.needsUpdate=true
  },
  soltar(){for(const m of this.mallas){m.removeFromParent();m.geometry.dispose()}}}
}
// Orden por teselas de 512 m de un bloque con esquina en (x0,z0): cuenta y reparte, sin comparar.
export function repartir(n,x0,z0,xz,lado=4){
 const cuenta=new Uint32Array(lado*lado+1),de=new Uint8Array(n),orden=new Uint32Array(n)
 const celda=v=>Math.max(0,Math.min(lado-1,Math.floor(v/TESELA)))
 for(let i=0;i<n;i++){const [x,z]=xz(i);de[i]=celda(z-z0)*lado+celda(x-x0);cuenta[de[i]+1]++}
 for(let k=0;k<lado*lado;k++)cuenta[k+1]+=cuenta[k]
 const cursor=cuenta.slice()
 for(let i=0;i<n;i++)orden[cursor[de[i]]++]=i
 return {orden,inicios:cuenta}
}
// Bloque de dist/ciudad/arboles (ver source/lejania/arboles.mjs).
export function* copas(T,b,a,j,altura,geometria,material){
 const d=new DataView(b),n=(b.byteLength-128)/11,x0=a*2048-384,z0=j*2048-499
 const forma=new Float32Array(n*cuantos),tono=new Uint8Array(n*tonos),cambio=new Float32Array(n).fill(.001)
 const celdas=new Map(),teselas=[]
 const raiz=(v,m)=>{const s=v/m,l=s<=.04045?s/12.92:((s+.055)/1.055)**2.4;return Math.round(Math.sqrt(l)*255)}
 for(let k=0,i=0;k<64;k++){
  const cantidad=d.getUint16(k*2,true),t=k>>2
  celdas.set((a*8+(t&3)*2+(k&1))+'_'+(j*8+(t>>2)*2+(k>>1&1)),[i,cantidad])
  if(!(k&3))teselas.push([i,0,new T.Box3()])
  const tesela=teselas[t]
  for(const fin=i+cantidad;i<fin;i++){
   const q=128+i*11,x=x0+d.getUint16(q,true)*.1,z=z0+d.getUint16(q+2,true)*.1,y=altura(x,z)-.2,h=d.getUint8(q+4)*.1,r=d.getUint8(q+6)*.1,p=i*cuantos
   forma[p]=x;forma[p+1]=y;forma[p+2]=z
   forma[p+4]=r;forma[p+5]=h;forma[p+6]=d.getUint8(q+5)*.1;forma[p+7]=(x*7.31+z*3.17)%1
   for(let e=0;e<2;e++){
    const c=d.getUint16(q+7+e*2,true),o=i*tonos+e*16
    tono[o]=raiz(c>>11,31);tono[o+1]=raiz(c>>5&63,63);tono[o+2]=raiz(c&31,31)
   }
   const caja=tesela[2];tesela[1]++
   if(x-r<caja.min.x)caja.min.x=x-r;if(x+r>caja.max.x)caja.max.x=x+r
   if(z-r<caja.min.z)caja.min.z=z-r;if(z+r>caja.max.z)caja.max.z=z+r
   if(y<caja.min.y)caja.min.y=y;if(y+h>caja.max.y)caja.max.y=y+h
   if(i%640===639)yield
  }
 }
 const l=lote(T,{nombre:'Copas lejanas',geometria,material,forma,tono,cambio,teselas:teselas.filter(t=>t[1]),capa:CAPA_LEJANA})
 l.celdas=celdas
 return l
}
