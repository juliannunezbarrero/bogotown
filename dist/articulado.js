import {reflejar} from './metal.js'
import {ruedasArticulado} from './ruedaArticulado.js'
import {rotulosBus,region,marca,tablero,glifo,operador,operadores,blanco,logo,placaBlanca,constructor} from './rotulosArticulado.js'
import {lotesTM,acabadoModerno,señalBus} from './loteTM.js'
import {parche,costado,trompa,zaga,bulto,seccion,TECHO,UNION_TROMPA,UNION_COLA} from './superficieBus.js'
import {carroceriaBus,ventanasBus,interioresBus,solInterior,PISO_BUS,TECHO_BUS} from './interiorArticulado.js'
import {telefono} from './telefono.js'

// Hay dos buses. El articulado tiene un fuelle; el biarticulado, dos: su cuerpo
// del medio y el último comparten medidas, y el último cuelga del medio por otro
// fuelle, PASO_BUS metros atrás del primero.
export const PASO_BUS=7.74
const [frente,cola]=carroceriaBus, radio = .505
const rojo = 0xa90d1b, rojoBajo = 0x8f0b17
const negro = 0x101317, junta = 0x22272c, gris = 0x4b5054
const franja = 0xec9c00, ambar = 0xff9a1a
export const puertasBus=[...frente.puertas,...cola.puertas]
// «B171», «T1057», «N037»: letra del operador y consecutivo.
export const partirNumero=n=>{
  const [,letra,cifras]=/^([A-Z]?)(\d+)$/.exec(String(n).replace(/[^A-Z\d]/g,''))??[,'','0']
  return [letra in operadores?letra:'T',cifras.slice(-4)]
}
// Cuántas divisiones lleva cada curva: enteras, a la mitad en celular, y pocas de lejos.
const fino=telefono ? .5 : 1
const {PI}=Math

export function fabricaBus(T,mats={}) {
  const lote=lotesTM(T),color=new T.Color()
  const fachada = new T.MeshPhongMaterial({vertexColors:true, specular:0x23252b, shininess:38})
  // Misma sonda de los autos. Lejos solo se usa el acabado opaco.
  const ambiente={vertexColors:true,envMap:mats.env??null,combine:T.MixOperation}
  const barniz=reflejar(new T.MeshPhongMaterial({...ambiente,specular:0x3c3e42,
    shininess:170,reflectivity:.062}),mats.sonda,true,true)
  const cristal=reflejar(new T.MeshPhongMaterial({...ambiente,specular:0x4a5058,
    shininess:140,reflectivity:.27,transparent:true,opacity:.46,depthWrite:false}),mats.sonda,false,true)
  // Calcomanías y luces en una sola malla. La pintura recibe la luz del día; lo
  // que pasa de 1 en el color del vértice es luz propia y alimenta el resplandor.
  const señal = señalBus(T,rotulosBus(T))
  const encender=(g,k)=>{const c=g.attributes.color;for(let i=0;i<c.array.length;i++)c.array[i]*=k;return g}
  // El fuelle se ve por ambas caras; por dentro no recibe sol directo.
  const fuelleMat = solInterior(T,new T.MeshLambertMaterial({vertexColors:true, side:T.DoubleSide}))
  const salon = interioresBus(T,lote)
  const capsulas=[bulto(T,telefono?6:10,5),bulto(T,4,4)]
  const lados=[-1,1],COSTADO={[-1]:costado(-1),1:costado(1)}

  function lateral(l,x,z0,z1,y0,y1,bajo,alto=bajo) {
    l.cara([[x,y0,z0],[x,y0,z1],[x,y1,z1],[x,y1,z0]],
      [bajo,bajo,alto,alto],[Math.sign(x),0,0])
  }
  // Rectángulo sobre una superficie curva. Para rótulos, a es la izquierda de quien lee.
  const paño=(l,sup,a,b,y0,y1,color,opciones)=>parche(l,sup,color,[[a,y0],[b,y0],[b,y1],[a,y1]],opciones)
  const rotulo=(l,sup,centro,sentido,y,w,h,uv,tinte=0xffffff,fuera=.006,n=4)=>
    paño(l,sup,centro-sentido*w/2,centro+sentido*w/2,y-h/2,y+h/2,tinte,{n,fuera,region:uv})
  // Ancho y alto de la placa.
  const PLACA=[.38,.1614]
  // En la trompa se lee hacia −x y en la cola hacia +x; en los costados, hacia ∓z.
  const LEE={trompa:-1,zaga:1}

  // Solo las UV de los tres dígitos de la placa cambian entre coches.
  // Se comparte la posición, el color y el índice de ambas carrocerías.
  function matricular(base,numero){
    const g=new T.BufferGeometry()
    g.setIndex(base.index)
    for(const [k,v] of Object.entries(base.attributes))g.setAttribute(k,v)
    g.boundingSphere=base.boundingSphere
    const uv=base.attributes.uv.clone()
    const digitos=partirNumero(numero)[1].padStart(3,'0').slice(-3)
    for(let i=0;i<3;i++){
      const [a,b,c,d]=glifo(digitos[i])
      const k=uv.count-12+i*4
      uv.setXY(k,a,b);uv.setXY(k+1,c,b);uv.setXY(k+2,a,d);uv.setXY(k+3,c,d)
    }
    return g.setAttribute('uv',uv)
  }
  // Tableros de ruta (luz) y número interno (pintura): subrayado y con el nombre
  // del operador debajo, sobre lo negro que baja al lado de la cabina.
  // Paños de cada tablero: el del frente se curva con la trompa.
  const TABLEROS=[10,1,1]
  function identificacion(numero,destino){
    const luz=lote(true),pintura=lote(true),[letra,cifras]=partirNumero(numero)
    const uv=tablero(destino),glifos=[letra,...cifras].map(glifo),n=glifos.length
    rotulo(luz,trompa,0,-1,2.752,1.70,.262,uv,0xffffff,.012,TABLEROS[0])
    lados.forEach((l,i)=>rotulo(luz,COSTADO[l],-9.32,-l,2.70,1.12,.19,uv,0xffffff,.014,TABLEROS[i+1]))
    glifos.forEach((uv,i)=>{
      const k=i-(n-1)/2
      for(const l of lados)rotulo(pintura,COSTADO[l],-9.52-l*k*.138,-l,1.405,.131,.266,uv,0xffffff,.010,1)
      // En la trompa, sobre el parachoques, al lado del conductor.
      rotulo(pintura,trompa,.62-k*.058,-1,.775,.056,.114,uv,0xffffff,.010,1)
    })
    for(const l of lados){
      rotulo(pintura,COSTADO[l],-9.52,-l,1.262,n*.138,.020,blanco,0xffffff,.010,1)
      rotulo(pintura,COSTADO[l],-9.52,-l,1.205,.56,.086,operador(letra),0xffffff,.010,1)
    }
    rotulo(pintura,trompa,.62,-1,.712,n*.058,.010,blanco,0xffffff,.010,1)
    return fundir(encender(luz.terminar(),2.1),pintura.terminar())
  }
  // El frente y los dos costados son las tres primeras calcas de identificacion().
  function cambiarDestino(g,destino){
    const {uv}=g.attributes,[a,b,c,d]=tablero(destino)
    let k=0
    for(const n of TABLEROS)for(const v of [b,d])for(let i=0;i<=n;i++)uv.setXY(k++,a+(c-a)*(i/n),v)
    uv.needsUpdate=true
  }

  // Trompa: parabrisas panorámico, ceja negra que sube al techo, chevrones y
  // ópticas de LED que trepan por la esquina.
  function frontal(f,d,r,c,doble,placa,vidrio,cerca){
    const L=trompa.largo,k=cerca?fino:.3,n=x=>Math.max(1,Math.round(x*k))
    const en=(l,a,b,y0,y1,color,o={})=>paño(l,trompa,a,b,y0,y1,color,{m:1,...o,n:n(o.n??8)})
    en(f,-L,L,.34,1.40,[rojoBajo,rojo],{n:40,niveles:cerca?[.34,.42,.5,.62,.76,.9,1.03,1.15,1.28,1.40]:[.34,.62,1.40]})
    en(f,-1.24,1.24,1.40,1.52,negro,{n:26,m:2})
    for(const l of lados){
      en(f,l*1.24,l*L,1.40,2.60,rojo,{n:12,m:n(8)})
      en(f,l*1.17,l*1.24,1.52,2.60,negro,{n:2,m:n(8)})
      en(f,l*1.24,l*L,2.60,3.24,rojo,{n:12,niveles:cerca?[2.60,2.75,...TECHO]:[2.60,2.95,3.12,3.24]})
    }
    en(f,-1.24,1.24,2.60,3.24,negro,{n:26,niveles:cerca?[2.60,2.75,...TECHO]:[2.60,2.95,3.12,3.24]})
    if(cerca)en(vidrio,-1.17,1.17,1.52,2.60,[0x16242c,0x2c414c],{n:26,m:8})
    else en(f,-1.17,1.17,1.52,2.60,[0x12181d,0x4a5f6b],{n:26})
    // Chevrones amarillos en V: solo los lleva el biarticulado.
    for(const l of lados)for(let i=0;i<3;i++){
      const a=.20+i*.205,w=.105,s=.17
      parche(doble,trompa,franja,[[l*a,.97],[l*(a+w),.97],[l*(a+w+s),1.345],[l*(a+s),1.345]],{n:1,m:cerca?4:1,fuera:.005})
    }
    // Ópticas: carcasa oscura y, encima, el dibujo de los lentes y la luz diurna.
    for(const l of lados){
      parche(f,trompa,negro,[[l*.72,.865],[l*1.36,.845],[l*1.585,1.475],[l*1.39,1.475]],{n:n(8),m:n(6),fuera:.004})
      parche(r,trompa,0xffffff,[[l*.76,.885],[l*1.335,.867],[l*1.555,1.445],[l*1.405,1.445]],{n:n(8),m:n(6),fuera:.009,region:region(528,322,838,410)})
      en(f,l*1.02,l*1.30,.53,.66,negro,{n:4,fuera:.004})
      en(r,l*1.07,l*1.25,.565,.625,0xcfd8dc,{n:3,fuera:.008})
    }
    en(f,-.66,.66,.42,.625,negro,{n:12,fuera:.004})
    if(cerca)for(let i=0;i<4;i++)en(d,-.62,.62,.445+i*.042,.460+i*.042,gris,{n:12,fuera:.012})
    rotulo(placa,trompa,0,-1,.775,...PLACA,placaBlanca,0xffffff,.010,3)
    if(!cerca)return
    rotulo(c,trompa,0,-1,1.462,.62,.081,constructor,0xc9d0d4,.006,6)
    en(f,-.010,.010,1.52,2.60,negro,{n:1,m:8,fuera:.006})
    // Limpiabrisas de dos brazos y espejos colgantes.
    for(const l of lados){
      parche(d,trompa,negro,[[l*.30,1.50],[l*.335,1.50],[l*.80,2.20],[l*.785,2.20]],{n:1,m:8,fuera:.035})
      parche(d,trompa,0x050607,[[l*.60,1.62],[l*.622,1.62],[l*.86,2.36],[l*.845,2.36]],{n:1,m:8,fuera:.022})
      d.caja(negro,l*1.36,2.72,-10.24,.36,.06,.09,0,l*.55,-l*.30)
      d.pieza(capsulas[0],negro,l*1.515,2.28,-10.33,.15,.62,.24)
      d.caja(0x8fa3ad,l*1.515,2.36,-10.212,.115,.33,.006)
      d.caja(0x8fa3ad,l*1.515,2.095,-10.214,.10,.12,.006)
    }
  }
  function trasera(f,d,r,c,placa,vidrio,cerca){
    const L=zaga.largo,k=cerca?fino:.3,n=x=>Math.max(1,Math.round(x*k))
    const en=(l,a,b,y0,y1,color,o={})=>paño(l,zaga,a,b,y0,y1,color,{m:1,...o,n:n(o.n??8)})
    en(f,-L,L,.34,1.86,[rojoBajo,rojo],{n:32,niveles:cerca?[.34,.42,.5,.65,.9,1.2,1.55,1.86]:[.34,.8,1.86]})
    en(f,-L,L,2.94,3.24,rojo,{n:32,niveles:cerca?[2.94,2.98,3.05,3.10,3.14,3.17,3.20,3.225,3.24]:[2.94,3.12,3.24]})
    for(const l of lados){
      en(f,l*1.14,l*L,1.86,2.94,rojo,{n:10,m:n(6)})
      en(f,l*.98,l*1.14,1.86,2.94,negro,{n:3,m:n(6)})
      en(f,l*.86,l*1.25,.98,1.80,negro,{n:6,m:n(4),fuera:.004})
      paño(r,zaga,l*.90,l*1.21,1.02,1.76,0xffffff,{n:n(6),m:1,fuera:.009,region:region(849,274,925,499)})
      en(r,l*.98,l*1.12,.60,.65,0xb01018,{n:2,fuera:.008})
    }
    en(f,-.98,.98,1.86,1.94,negro,{n:12});en(f,-.98,.98,2.86,2.94,negro,{n:12})
    if(cerca)en(vidrio,-.98,.98,1.94,2.86,[0x101c24,0x2c414c],{n:14,m:4})
    else en(f,-.98,.98,1.94,2.86,[0x10161b,0x3d515d],{n:10})
    en(f,-L,L,.34,.56,negro,{n:32,fuera:.006,niveles:[.34,.42,.56]})
    en(f,-.80,.80,1.00,1.52,negro,{n:8,fuera:.004})
    rotulo(c,zaga,0,1,1.26,1.52,.46,region(526,6,1014,154),0xffffff,.008,n(8))
    rotulo(c,zaga,0,1,1.69,1.36,.184,marca,0xffffff,.006,n(8))
    rotulo(placa,zaga,0,1,.775,...PLACA,placaBlanca,0xffffff,.010,3)
    en(c,-.84,.84,.885,.925,franja,{n:10,fuera:.005})
    en(r,-.30,.30,2.955,2.985,0xff2a22,{n:4,fuera:.010})
    if(cerca)rotulo(c,zaga,.60,1,2.06,.50,.20,region(765,167,1014,263),0xffffff,.010,3)
  }

  // Resta huecos [a,b] a un tramo y entrega lo que queda.
  function libres(a,b,huecos){
    const r=[]
    for(const [p,q] of [...huecos].sort((x,y)=>x[0]-y[0])){if(p>a+.02)r.push([a,Math.min(p,b)]);a=Math.max(a,q);if(a>=b)return r}
    if(b>a+.02)r.push([a,b])
    return r
  }
  function toma(f,d,cerca,z,largo,ancho=1.92,alto=.30){
    // Equipo de aire bajo un carenado del color del bus.
    const g=capsulas[cerca?0:1]
    f.pieza(g,rojo,0,3.235,z,ancho,alto,largo)
    if(!cerca)return
    d.caja(junta,0,3.235+alto/2-.004,z,ancho*.52,.014,largo*.56)
    for(let i=0;i<7;i++)d.caja(gris,0,3.246+alto/2,z+largo*(-.24+i*.08),ancho*.48,.012,.035)
  }

  function carroceria({inicio,fin,ejes,puertas},indice,cerca) {
    // Los detalles sólidos viajan con el casco. El segundo pase cercano
    // queda libre para el vidrio, sin sumar otra llamada de dibujo.
    const f=lote(), d=cerca?f:lote(), r=lote(true), c=lote(true), doble=lote(true), placa=lote(true), vidrio=lote()
    const esFrente=indice===0,esCola=indice===2,cuerpo=esFrente?0:1
    const conectores=[...esFrente?[]:[inicio],...esCola?[]:[fin]]
    const zMedio=(inicio+fin)*.5,largo=fin-inicio
    const ini=esFrente?UNION_TROMPA:inicio+.014, ult=esCola?UNION_COLA:fin-.014
    f.caja(negro,0,.72,zMedio,2.16,.38,largo-.3)
    for(const conector of conectores){
      // Mesa de giro bajo el fuelle: tapa la calle entre los dos cuerpos.
      const s=conector===fin?1:-1
      f.caja(0x0c0e10,0,.60,conector+s*.33,1.70,.34,.72)
      // Testera: cierra el canto del casco contra el fuelle, menos el paso.
      const z=conector-s*.016,alto=cerca?[2.90,3.02,3.10,3.17,3.21,3.236]:[2.90,3.10,3.21]
      for(let i=1;i<alto.length;i++){
        const [y,Y]=[alto[i-1],alto[i]],[w,W]=[seccion(y),seccion(Y)]
        f.cara([[-w,y,z],[w,y,z],[W,Y,z],[-W,Y,z]],[junta],[0,0,s])
      }
      for(const l of lados)f.cara([[l*.95,.42,z],[l*seccion(.42),.42,z],[l*seccion(1),1,z],[l*seccion(2.9),2.9,z],[l*.95,2.9,z]],[junta],[0,0,s])
      if(cerca){
        // Marco abierto hacia el fuelle, y techo solo por fuera: por dentro lo
        // cierra una lámina que mira hacia abajo y que además da la sombra.
        for(const l of lados)f.caja(junta,l*.945,1.86,conector,.55,2.24,.07)
        f.caja(junta,0,.89,conector,1.34,.34,.07);f.caja(junta,0,3.0,conector,1.90,.18,.07)
      }else{
        f.caja(junta,0,1.26,conector,2.36,1.08,.07)
        f.caja(junta,0,2.40,conector,2.39,1.33,.074)
      }
    }
    if(cerca)f.cara([[-1.15,TECHO_BUS+.012,ini],[1.15,TECHO_BUS+.012,ini],[1.15,TECHO_BUS+.012,ult],[-1.15,TECHO_BUS+.012,ult]],[gris],[0,-1,0])
    if(esFrente){toma(f,d,cerca,-7.35,3.3);toma(f,d,cerca,-3.1,2.5,1.7,.24)}
    else{toma(f,d,cerca,3.55,3.1)}
    if(esFrente)frontal(f,d,r,c,doble,placa,vidrio,cerca)
    if(esCola)trasera(f,d,r,c,placa,vidrio,cerca)
    const tramosEje=ejes.map(z=>[z-.60,z+.60])
    for(const lado of lados){
      const sup=COSTADO[lado],x=lado*1.29,vanos=lado<0?puertas.map(z=>[z-.57,z+.57]):[]
      const en=(l,a,b,y0,y1,color,o)=>paño(l,sup,a,b,y0,y1,color,o)
      const faldon=cerca?[.34,.42,.60,1,1.56]:[.34,.60,1.56]
      for(const [a,b] of libres(ini,ult,[...tramosEje,...vanos]))
        en(f,a,b,.34,1.56,[rojoBajo,rojo],{niveles:faldon})
      for(const [a,b] of vanos)en(f,a,b,.34,.86,rojoBajo,{niveles:[.34,.42,.60,.86]})
      // Hombro y techo de una sola curva, hasta el eje del bus.
      en(f,ini,ult,2.92,3.24,rojo,{niveles:cerca?TECHO:[2.92,3.05,3.14,3.20,3.24]})
      for(const eje of ejes){
        // Arco redondo, con labio de caucho y la caja de la rueda hacia adentro.
        for(const s of lados)en(f,...[eje+s*.560,eje+s*.625].sort((p,q)=>p-q),.36,.505,negro,{fuera:.010})
        const N=cerca?Math.round(22*fino):8,punto=(i,R)=>{const a=PI*i/N;return [eje-R*Math.cos(a),.505+R*Math.sin(a)]}
        for(let i=0;i<N;i++){
          const p=punto(i,.60),q=punto(i+1,.60)
          parche(f,sup,rojo,[p,q,[q[0],1.56],[p[0],1.56]],{m:cerca?3:1})
          parche(f,sup,negro,[punto(i,.560),punto(i+1,.560),punto(i+1,.625),punto(i,.625)],{fuera:.010})
          if(cerca){
            const [z0,y0]=punto(i,.572),[z1,y1]=punto(i+1,.572),m=PI*(i+.5)/N
            f.cara([[lado*.90,y0,z0],[lado*.90,y1,z1],[lado*1.295,y1,z1],[lado*1.295,y0,z0]],[0x0c0e10],[0,-Math.sin(m),Math.cos(m)])
          }
        }
      }
      // Franjas amarillas corridas, cortadas por puertas y ruedas.
      const cortes=vanos.map(([a,b])=>[a-.07,b+.07]),desde=ini+(esFrente?1.12:.10),hasta=ult-.10
      // La de abajo la llevan todos; la de arriba, solo el biarticulado.
      const sinRuedas=[...cortes,...ejes.map(z=>[z-.68,z+.68])]
      for(const [a,b] of libres(desde,hasta,sinRuedas))en(c,a,b,.895,.985,franja,{fuera:.005})
      for(const [a,b] of libres(desde+(esFrente?.5:0),hasta,sinRuedas))en(doble,a,b,1.085,1.165,franja,{fuera:.005})
      // Fondo oscuro detrás de las ruedas y bajo el piso.
      lateral(f,lado*.91,ini,ult,.525,cerca?PISO_BUS-.002:1.558,0x0d1014)
      // Banda de vidrio corrida: marcos negros a ras y paño continuo.
      const banda=(a,b)=>en(f,a,b,1.55,2.93,negro,{m:3})
      if(ult-UNION_COLA>.02&&!esFrente)banda(UNION_COLA,ult)
      for(const {desde,hasta,vidrios} of ventanasBus(cuerpo,lado)){
        if(!cerca)banda(desde,hasta)
        else{en(f,desde,hasta,1.55,1.69,negro);en(f,desde,hasta,2.84,2.93,negro)}
        for(const [i,[z0,z1]] of vidrios.entries()){
          if(cerca){
            en(f,z0-.041,z0,1.69,2.84,negro,{m:2});en(f,z1,z1+.041,1.69,2.84,negro,{m:2})
            en(vidrio,z0-.02,z1+.02,1.67,2.86,[0x101b22,0x2a3d48],{m:3,fuera:.005})
            if(z1-z0>.5){
              // Ventanilla corrediza arriba, con su riel y su paral.
              const centro=(z0+z1)/2
              en(f,z0,z1,2.485,2.512,junta,{fuera:.008})
              en(f,centro-.012,centro+.012,2.512,2.84,junta,{fuera:.008})
              if(i%3===1)rotulo(c,sup,centro,-lado,1.80,.36,.048,region(528,274,838,310),0xffffff,.012,1)
            }
          }else en(f,z0,z1,1.69,2.84,[0x11181d,0x3a4c57],{fuera:.005})
        }
      }
      if(esFrente){
        // Lo negro de la cabina baja junto a la nariz y sube en curva hasta el vidrio.
        const N=cerca?8:4,z=i=>ini+1.75*i/N,y=i=>1.05+.51*(i/N)**1.25
        for(let i=0;i<N;i++)parche(f,sup,negro,[[z(i),y(i)],[z(i+1),y(i+1)],[z(i+1),1.56],[z(i),1.56]],{fuera:.004,m:2})
        // Rejilla del radiador, del mismo rojo, delante de la primera rueda.
        if(cerca&&lado<0)for(let i=0;i<7;i++)en(f,ini+.10,-9.02,.475+i*.066,.497+i*.066,0x35060b,{fuera:.006})
      }
      if(lado<0)for(const z of puertas){
        if(cerca){
          // Vano abierto al salón: estribo, dintel y canto del piso.
          f.caja(0x505158,-1.17,.862,z,.24,.101,1.13)
          lateral(f,-1.286,z-.57,z+.57,.91,PISO_BUS,junta)
          lateral(f,-1.294,z-.545,z+.545,.89,.928,0xeab342)
        }else{
          // De lejos el nicho va cerrado por detrás y en las jambas para que
          // al abrir las hojas no se vea la calle opuesta a través del casco.
          lateral(f,-1.051,z-.575,z+.575,.815,2.93,0x242a33)
          lateral(d,-1.066,z-.55,z+.55,1.571,2.488,0x25323e,0x516672)
          for(const signo of lados){
            const a=z+signo*.564
            f.cara([[-1.048,.802,a],[-1.284,.802,a],[-1.284,2.785,a],[-1.048,2.785,a]],
              [gris],[0,0,-signo])
          }
          f.caja(0x505158,-1.17,.862,z,.24,.101,1.13)
        }
        f.caja(negro,-1.262,2.875,z,.075,.125,1.21)
        for(const signo of lados)lateral(f,-1.304,z+signo*.560,z+signo*.612,.86,2.93,negro)
      }
      // Nombre del sistema, y luces de posición a lo largo del costado.
      const w=lado<0?(esFrente?1.74:1.50):2.20,tz=lado<0?(esFrente?-8.17:4.38):(esFrente?-6.30:2.75)
      rotulo(c,sup,tz,-lado,1.335,w,w*68/505,marca,0xffffff,.007,1)
      if(esFrente)rotulo(c,sup,lado<0?-5.52:-4.55,-lado,1.34,.20,.20,region(940,282,1016,358),0xffffff,.007,1)
      // Emblema junto al fuelle.
      rotulo(c,sup,esFrente?-.93:lado<0?1.55:.98,-lado,1.33,.34,.34,logo,0xffffff,.007,1)
      for(const [a,b] of libres(ini+(esFrente?1.1:.4),ult-.2,[...cortes,...ejes.map(z=>[z-.7,z+.7])]))
        paño(r,sup,(a+b)/2-.055,(a+b)/2+.055,.745,.785,ambar,{fuera:.010})
    }
    // Estas tres calcas cierran siempre el lote para matricular().
    if(indice!==1){
      const sup=esFrente?trompa:zaga,s=esFrente?LEE.trompa:LEE.zaga
      for(let i=0;i<3;i++)rotulo(c,sup,s*(.042+.0415*i),s,.7885,.0402,.0816,glifo(0),0x151a1f,.014,1)
    }
    let casco=f.terminar(),vistas
    if(cerca){
      // El salón mínimo y la silueta del conductor van fundidos al final del
      // casco. Cada vista usa los mismos atributos con otro índice:
      // vistas[1 si se dibuja el salón completo][1 si va la silueta].
      const n=casco.index.count
      casco=fundir(casco,salon.minimo(cuerpo))
      const m=casco.index.count
      if(esFrente)casco=fundir(casco,salon.silueta())
      acabadoModerno(T,casco)
      const todo=Array.from(casco.index.array),vista=indice=>{
        const g=new T.BufferGeometry()
        for(const [k,v] of Object.entries(casco.attributes))g.setAttribute(k,v)
        g.setIndex(indice);g.boundingSphere=casco.boundingSphere
        return g
      }
      const desnudo=vista(todo.slice(0,n))
      vistas=esFrente?[[vista(todo.slice(0,m)),casco],[desnudo,vista([...todo.slice(0,n),...todo.slice(m)])]]:[[casco,casco],[desnudo,desnudo]]
    }
    const detalle=vidrio.terminar()
    barniz.map=fachada.map=acabadoModerno(T,casco)
    // Con `c` siempre al final, matricular() encuentra la placa en los dos buses.
    // La placa devuelve la luz: algo de brillo propio la deja blanca a la sombra y de noche.
    const focos=encender(r.terminar(),2.6),calcas=c.terminar()
    const luces=indice===1?focos:fundir(focos,encender(placa.terminar(),1.22))
    return {casco,vistas,detalle,rotulos:[fundir(luces,calcas),fundir(fundir(luces,doble.terminar()),calcas)]}
  }
  function fundir(a,b){
    const g=new T.BufferGeometry(),n=a.attributes.position.count
    for(const [k,{array,itemSize}] of Object.entries(a.attributes)){
      const junto=new Float32Array(array.length+b.attributes[k].array.length)
      junto.set(array);junto.set(b.attributes[k].array,array.length)
      g.setAttribute(k,new T.BufferAttribute(junto,itemSize))
    }
    g.setIndex([...a.index.array,...Array.from(b.index.array,i=>i+n)])
    g.computeBoundingSphere()
    return g
  }

  const modelos=[frente,cola,cola].map((config,i)=>({
    ...carroceria(config,i,true),lejano:carroceria(config,i,false).casco
  }))
  // De cerca la hoja lleva el vidrio calado y su cara interior.
  const [hojaGeo,hojaLejos]=[true,false].map(cerca=>{
    const hoja=lote()
    // Hoja casi toda de vidrio, con marco negro delgado, como las de plataforma.
    const marco=(x,c)=>{
      for(const [a,b,y,Y] of [[-.276,.276,.875,.955],[-.276,.276,1.505,1.555],[-.276,.276,2.72,2.85],[-.276,-.226,.955,2.72],[.226,.276,.955,2.72]])
        hoja.cara([[x,y,a],[x,y,b],[x,Y,b],[x,Y,a]],[c],[x<-1.32?-1:1,0,0])
    }
    if(cerca){
      marco(-1.323,negro);marco(-1.316,0x2c3236)
      hoja.cara([[-1.312,.90,-.236],[-1.312,.90,.236],[-1.312,1.50,.236],[-1.312,1.50,-.236]],[0x5a6265],[1,0,0])
      for(const z of [-.226,.226])hoja.cara([[-1.323,1.555,z],[-1.316,1.555,z],[-1.316,2.72,z],[-1.323,2.72,z]],[negro],[0,0,-z])
      hoja.caja(0xf0b400,-1.29,1.98,-.17,.022,.95,.022)
      for(const y of [1.52,2.44])hoja.caja(0xf0b400,-1.303,y,-.17,.03,.022,.022)
    }else{
      lateral(hoja,-1.323,-.276,.276,.875,2.85,negro)
      lateral(hoja,-1.339,-.226,.226,1.555,2.72,0x141c21,0x43555f)
    }
    lateral(hoja,-1.325,-.226,.226,.955,1.505,0x141a1e,0x222d34)
    lateral(hoja,-1.334,-.262,.262,.882,.905,0xd89a10)
    lateral(hoja,-1.334,-.276,-.262,.90,2.83,0x2b3034)
    lateral(hoja,-1.334,.262,.276,.90,2.83,0x2b3034)
    if(cerca)hoja.caja(0x9aa1a4,-1.334,2.02,.19,.018,.52,.020)
    const g=hoja.terminar()
    acabadoModerno(T,g)
    return g
  })
  const {material:interior,niveles:ruedas}=ruedasArticulado(T,lote)

  // Fuelle gris claro que sigue la silueta del casco.
  const perfilFuelle=[
    [-.99,.62],[-1.205,.74],[-1.262,1.05],[-1.258,2.76],[-1.17,3.03],[-.95,3.14],
    [.95,3.14],[1.17,3.03],[1.258,2.76],[1.262,1.05],[1.205,.74],[.99,.62]
  ]
  const pliegues=26
  const puntosFuelle=new Float32Array((pliegues+1)*perfilFuelle.length*3)
  const coloresFuelle=[], indicesFuelle=[]
  for(let i=0;i<=pliegues;i++){
    color.setHex(i%2?0x2c3033:0x7f8486)
    for(let j=0;j<perfilFuelle.length;j++){
      coloresFuelle.push(color.r,color.g,color.b)
      if(i===pliegues)continue
      const k=i*perfilFuelle.length+j,l=i*perfilFuelle.length+(j+1)%perfilFuelle.length
      indicesFuelle.push(k,l,k+perfilFuelle.length,l,l+perfilFuelle.length,k+perfilFuelle.length)
    }
  }
  const tintesFuelle=new T.Float32BufferAttribute(coloresFuelle,3), carasFuelle=new T.BufferAttribute(new Uint16Array(indicesFuelle),1)
  function actualizarFuelle(g,angulo){
    const p=g.attributes.position.array
    const xf=.708*Math.sin(angulo),zf=.708*Math.cos(angulo)
    for(let i=0,k=0;i<=pliegues;i++){
      const t=i/pliegues,a=t*angulo
      const sen=Math.sin(a),cos=Math.cos(a),cx=xf*t,cz=-.708+(zf+.708)*t
      const h=i%2?.935:1
      for(const [x,y] of perfilFuelle){
        p[k++]=cx+x*cos*h
        p[k++]=1.85+(y-1.85)*h
        p[k++]=cz-x*sen*h
      }
    }
    g.attributes.position.needsUpdate=true
    g.computeVertexNormals()
  }

  function malla(g,geo,mat,x=0,y=0,z=0){
    const m=new T.Mesh(geo,mat)
    m.position.set(x,y,z);g.add(m)
    return m
  }
  const transformar=new T.Matrix4()

  // `bi`: con segundo fuelle y tercer cuerpo. Sin él, el de la cola va de último.
  function crear(numero=0,destino,bi=true) {
    const grupo=new T.Group(), articulacion=new T.Group()
    grupo.name='TransMilenio '+numero
    grupo.add(articulacion)
    const placa=malla(grupo,identificacion(numero,destino),señal)
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.BufferAttribute(puntosFuelle.slice(),3).setUsage(T.DynamicDrawUsage))
    g.setAttribute('color',tintesFuelle)
    g.setIndex(carasFuelle)
    g.boundingSphere=new T.Sphere(new T.Vector3(0,1.91,0),2.18)
    malla(grupo,g,fuelleMat)
    // Segundo fuelle y último cuerpo: cuelgan del cuerpo del medio.
    const g2=g.clone(),remolque=new T.Group()
    g2.setIndex(carasFuelle);g2.setAttribute('color',tintesFuelle)
    g2.boundingSphere=new T.Sphere(new T.Vector3(0,1.91,0),2.18)
    remolque.position.z=PASO_BUS
    const fuelle2=new T.Mesh(g2,fuelleMat);fuelle2.position.z=PASO_BUS
    let angulo2Anterior=Infinity
    let giro=0,anguloAnterior=Infinity,pAnterior=Infinity,cercaAnterior=null
    const partes=(bi?[grupo,articulacion,remolque]:[grupo,articulacion]).map((nodo,i)=>{
      const m=!bi&&i?2:i,config=i?cola:frente, {casco,vistas,detalle,rotulos,lejano}=modelos[m],calcas=rotulos[bi?1:0]
      const carro=malla(nodo,casco,barniz)
      // Su sombra va cuadro a cuadro en sombraBus.js, no en el mapa de la ciudad.
      carro.receiveShadow=true
      const detalleMalla=malla(nodo,detalle,cristal)
      malla(nodo,m===1?calcas:matricular(calcas,numero),señal)
      const hojas=new T.InstancedMesh(hojaGeo,fachada,config.puertas.length*2)
      hojas.instanceMatrix.setUsage(T.DynamicDrawUsage)
      // Incluye la excursión máxima de las hojas, aun abiertas.
      hojas.boundingSphere=new T.Sphere(new T.Vector3(-1.33,1.84,(config.puertas[0]+config.puertas.at(-1))/2),
        (config.puertas.at(-1)-config.puertas[0])/2+1.5)
      nodo.add(hojas)
      const llantas=config.ejes.map(z=>malla(nodo,ruedas[1],interior,0,radio,z))
      return {nodo,config,carro,vistas,lejano,detalleMalla,hojas,llantas,salon:null}
    })
    if(bi)articulacion.add(fuelle2,remolque)
    // Nivel del salón: 1, el mínimo fundido en el casco (sin llamadas extra);
    // 2, el completo (tres llamadas: dos cuerpos y tablero). Solo cuenta de
    // cerca: con cerca=false en animar() queda siempre el casco lejano.
    let nivel=1,tablero=null,silueta=1
    function vestir(){
      const completo=nivel===2&&cercaAnterior!==false
      for(const [i,parte] of partes.entries()){
        // Al último cuerpo no se entra: le basta siempre el salón mínimo.
        const entero=completo&&i<2
        if(entero&&!parte.salon)parte.salon=malla(parte.nodo,salon.completo(i),salon.material)
        if(parte.salon)parte.salon.visible=completo
        parte.carro.geometry=cercaAnterior===false?parte.lejano:parte.vistas[entero?1:0][silueta]
      }
      if(completo&&!tablero)tablero=malla(grupo,salon.geometriaLetrero(),salon.letrero(destino))
      if(tablero)tablero.visible=completo
    }
    function elegirInterior(n,texto){
      n=n===2?2:1
      if(n!==nivel){nivel=n;vestir()}
      if(tablero&&nivel===2&&texto!==undefined)tablero.material=salon.letrero(texto)
      return nivel
    }
    // 1: silueta en la cabina. 0: el puesto queda libre para la persona que
    // dibuja figurasTM.js, o vacío cuando maneja el jugador.
    function conductor(n){
      n=n?1:0
      if(n!==silueta){silueta=n;vestir()}
    }
    // angulo2 y cabeceo son del último cuerpo respecto al del medio.
    function animar(dt,velocidad,angulo=0,puertas=0,cerca=true,angulo2=0,cabeceo=0){
      giro=(giro-velocidad*dt/radio)%(Math.PI*2)
      if(Math.abs(angulo-anguloAnterior)>.001){
        articulacion.rotation.y=angulo
        actualizarFuelle(g,angulo);anguloAnterior=angulo
      }
      if(bi&&Math.abs(angulo2-angulo2Anterior)>.001){
        remolque.rotation.y=angulo2
        actualizarFuelle(g2,angulo2);angulo2Anterior=angulo2
      }
      remolque.rotation.x=cabeceo
      const apertura=Math.max(0,Math.min(1,puertas)), cambioNivel=cerca!==cercaAnterior
      if(cambioNivel)placa.visible=cerca
      for(const {nodo,config,carro,detalleMalla,hojas,llantas} of partes){
        if(cambioNivel){
          carro.material=cerca?barniz:fachada
          hojas.material=carro.material
          hojas.geometry=cerca?hojaGeo:hojaLejos
          detalleMalla.visible=cerca
          for(const llanta of llantas)llanta.geometry=ruedas[cerca?1:0]
        }
        for(const llanta of llantas)llanta.rotation.x=giro
        // Las puertas del último cuerpo no abren: por ahí no sube nadie.
        if(apertura!==pAnterior&&(nodo!==remolque||pAnterior===Infinity)){
          let i=0
          for(const centro of config.puertas)for(const signo of [-1,1]){
            const p=nodo===remolque?0:apertura
            transformar.makeTranslation(p*-.037,0,centro+signo*(.282+.482*p))
            hojas.setMatrixAt(i++,transformar)
          }
          hojas.instanceMatrix.needsUpdate=true
        }
      }
      cercaAnterior=cerca;pAnterior=apertura
      if(cambioNivel)vestir()
    }
    // En la terminal el mismo bus sigue por otra ruta.
    function rotular(texto){
      destino=texto;cambiarDestino(placa.geometry,texto)
      if(tablero&&nivel===2)tablero.material=salon.letrero(texto)
    }
    animar(0,0)
    return {grupo,animar,rotular,interior:elegirInterior,conductor,cuerpos:partes.map(p=>p.carro)}
  }
  crear.materiales=[barniz,cristal,fachada,interior,señal,fuelleMat,salon.material]
  // Adelanta la geometría del salón completo (unos milisegundos) sin mostrarla.
  crear.prepararInterior=()=>{salon.completo(0);salon.completo(1);salon.geometriaLetrero()}
  return crear
}
