import {reflejar} from './metal.js'
import {ruedasArticulado} from './ruedaArticulado.js'
import {rotulosBus,region,marca,tablero} from './rotulosArticulado.js'
import {lotesTM,acabadoBus} from './loteTM.js'
import {carroceriaBus,ventanasBus,interioresBus,solInterior,PISO_BUS,TECHO_BUS,ANCHO_BUS as ancho} from './interiorArticulado.js'

const [frente,cola]=carroceriaBus, radio = .505
const rojo = 0xbc1024, rojoClaro = 0xda1225, rojoBajo = 0x9d1422
const negro = 0x1b2028, junta = 0x272d34, gris = 0x4b5054, marfil = 0xe1dbce
const dorado = 0xffba48
export const puertasBus=[...frente.puertas,...cola.puertas]

export function fabricaBus(T,mats={}) {
  const lote=lotesTM(T),color=new T.Color()
  const fachada = new T.MeshPhongMaterial({vertexColors:true, specular:0x23252b, shininess:38})
  // Misma sonda de los autos. Lejos solo se usa el acabado opaco.
  const ambiente={vertexColors:true,envMap:mats.env??null,combine:T.MixOperation}
  const barniz=reflejar(new T.MeshPhongMaterial({...ambiente,specular:0x2a2d30,
    shininess:152,reflectivity:.014}),mats.sonda,true,true)
  const cristal=reflejar(new T.MeshPhongMaterial({...ambiente,specular:0x343942,
    shininess:103,reflectivity:.235,transparent:true,opacity:.36,depthWrite:false}),mats.sonda,false,true)
  const señal = new T.MeshBasicMaterial({vertexColors:true, map:rotulosBus(T),alphaTest:.45,toneMapped:false})
  // El fuelle se ve por ambas caras; por dentro no recibe sol directo.
  const fuelleMat = solInterior(T,new T.MeshLambertMaterial({vertexColors:true, side:T.DoubleSide}))
  const salon = interioresBus(T,lote)

  function lateral(l,x,z0,z1,y0,y1,bajo,alto=bajo) {
    l.cara([[x,y0,z0],[x,y0,z1],[x,y1,z1],[x,y1,z0]],
      [bajo,bajo,alto,alto],[Math.sign(x),0,0])
  }

  function calca(l,x,y,z,ux,uz,w,h,uv,tinte=0xffffff){
    const a=ux*w*.5,b=uz*w*.5
    l.cara([[x-a,y-h*.5,z-b],[x+a,y-h*.5,z+b],
      [x+a,y+h*.5,z+b],[x-a,y+h*.5,z-b]],[tinte],[-uz,0,ux],uv)
  }
  // Solo las UV de los tres dígitos de la placa cambian entre coches.
  // Se comparte la posición, el color y el índice de ambas carrocerías.
  function matricular(base,numero){
    const g=new T.BufferGeometry()
    g.setIndex(base.index)
    for(const [k,v] of Object.entries(base.attributes))g.setAttribute(k,v)
    g.boundingSphere=base.boundingSphere
    const uv=base.attributes.uv.clone()
    const digitos=String(numero).replace(/\D/g,'').padStart(3,'0').slice(-3)
    for(let i=0;i<3;i++){
      const x=31+Number(digitos[i])*50,[a,b,c,d]=region(x-23,418,x+23,483)
      const k=uv.count-12+i*4
      uv.setXY(k,a,b);uv.setXY(k+1,c,b);uv.setXY(k+2,c,d);uv.setXY(k+3,a,d)
    }
    return g.setAttribute('uv',uv)
  }
  function identificacion(numero,destino){
    const placas=lote(true),etiqueta=String(numero).replace(/\D/g,'').slice(-6)||'0'
    const uv=tablero(destino)
    calca(placas,0,2.755,-10.655,-1,0,1.752,.29,uv)
    // En la hoja alta de la ventana: más abajo tapaba la cara del conductor.
    for(const l of [-1,1])calca(placas,l*1.309,2.706,-9.665,0,-l,1.224,.217,uv)
    for(let i=0;i<etiqueta.length;i++){
      const x=31+Number(etiqueta[i])*50,glifo=region(x-23,418,x+23,483)
      const k=i-(etiqueta.length-1)/2
      for(const l of [-1,1])calca(placas,l*1.312,1.317,-9.907-l*k*.112,0,-l,.114,.183,glifo)
    }
    return placas.terminar()
  }

  function extremos(f,d,r,esFrente,z,vidrio,cerca) {
    const sentido=esFrente?-1:1
    const plano=(x0,x1,y0,y1,prof,c0,c1=c0,l=f)=>
      l.cara([[x0,y0,z+prof*sentido],[x1,y0,z+prof*sentido],
        [x1,y1,z+prof*sentido],[x0,y1,z+prof*sentido]],
        [c0,c0,c1,c1],[0,0,sentido])
    // Fondo de la máscara y remate del techo, también vistos en escorzo.
    if(cerca&&esFrente){
      f.caja(negro,0,1.148,z+.199,2.246,1.03,.431)
    }else if(cerca)f.caja(negro,0,1.24,z-.126,2.246,1.21,.264)
    else f.caja(negro,0,1.833,z-sentido*.126,2.246,2.397,.264)
    f.caja(rojo,0,3.036,z-sentido*.126,2.246,.111,.264)
    plano(-1.13,1.13,.498,.631,.018,negro,junta)
    plano(-1.06,1.06,.568,.596,.021,gris)
    plano(-1.13,1.13,.63,1.01,.025,negro,gris)
    plano(-1.13,1.13,.96,1.52,.027,rojoBajo,rojoClaro)
    if(cerca&&esFrente){
      for(const l of [-1,1])plano(l*1.029,l*1.13,1.52,2.98,.018,negro)
      plano(-1.03,1.03,2.61,2.98,.018,negro)
      plano(-1.03,1.03,1.60,2.61,.04,0x12232e,0x456177,vidrio)
    }else if(cerca){
      // La luneta también es vidrio: desde el fondo del salón se ve la vía.
      for(const l of [-1,1])plano(l*1.03,l*1.13,1.52,2.98,.018,negro)
      plano(-1.03,1.03,1.52,1.89,.018,negro);plano(-1.03,1.03,2.92,2.98,.018,negro)
      plano(-1.03,1.03,1.89,2.92,.04,0x12212d,0x3d5869,vidrio)
    }else{
      plano(-1.13,1.13,1.52,2.98,.018,negro)
      plano(-1.03,1.03,esFrente?1.60:1.89,2.92,.04,0x12212d,0x3d5869)
    }
    plano(-1.12,1.12,2.97,3.09,.012,rojo,rojoClaro)
    plano(-1.096,1.096,.961,.993,.041,0xe9ab36)
    plano(-.61,.61,.708,.914,.043,negro)
    plano(-.222,.222,.755,.888,.057,marfil)
    calca(r,0,.821,z+sentido*.062,sentido,0,.411,.15,region(527,167,753,263))
    for(const l of [-1,1]){
      const x=.9*l
      plano(x-.212,x+.212,.98,1.27,.043,negro)
      calca(r,x,1.165,z+sentido*.053,sentido,0,.395,.167,esFrente?region(528,322,838,410):region(849,274,925,344))
      plano(x-.161,x+.161,1.02,1.075,.053,dorado,dorado,r)
      plano(x-.104,x+.104,.745,.802,.045,0xa2b8bc)
      plano(x-.062,x+.062,2.977,3.028,.04,dorado,dorado,r)
      for(let i=0;i<4;i++)plano(l*.265,l*.573,.743+i*.04,.761+i*.04,.051,gris)
    }
    if(esFrente){
      plano(-.89,.89,2.61,2.91,.048,0x191d28)
      plano(-.023,.023,1.60,2.61,.046,negro)
      plano(-1.04,1.04,1.57,1.683,.046,negro)
      for(const lado of [-1,1]){
        // Brazos y escobillas en dos planos sobre el parabrisas.
        d.caja(negro,lado*.495,1.793,z-.054,.69,.025,.011,0,0,lado*.337)
        d.caja(negro,lado*.704,1.923,z-.06,.416,.022,.012,0,0,lado*.854)
      }
      calca(r,0,1.348,z-.045,-1,0,1.29,.202,marca)
      calca(r,0,1.119,z-.048,-1,0,1.284,.144,region(526,6,1014,154))
    }else{
      plano(-1.039,1.039,1.478,1.908,.042,negro)
      calca(r,0,1.701,z+.049,1,0,1.43,.253,marca)
      // Ventanilla con desempañador, tercer stop y máscara del motor.
      for(let i=0;i<8;i++)plano(-.817,.817,2.03+i*.091,2.047+i*.091,.054,0x33434a,0x445563,d)
      plano(-.423,.423,2.695,2.920,.057,negro)
      calca(r,0,2.807,z+.073,1,0,.81,.205,region(74,487,178,511))
      plano(-.27,.27,2.935,2.97,.048,0xee2825,0xff6961,r)
      for(const lado of [-1,1]){
        const t=lado*.727
        plano(t-.071,t+.071,1.31,1.35,.052,0xe7dec0)
        plano(t-.063,t+.063,1.317,1.335,.057,gris)
        for(let i=0;i<3;i++){
          const x=lado*(.25+i*.223)
          plano(x-.103,x+.103,.936,.966,.057,i%2?0xe7262b:0xf0eede,0xffdfbc,r)
        }
      }
      calca(r,0,1.241,z+.055,1,0,1.18,.385,region(526,6,1014,154))
      calca(r,.568,2.215,z+.071,1,0,.506,.205,region(765,167,1014,263))
      for(const lado of [-1,1])calca(r,lado*.962,1.91,z+.063,1,0,.192,.646,region(849,274,925,499))
    }
  }

  function carroceria({inicio,fin,ejes,puertas}, esFrente, cerca) {
    // Los detalles sólidos viajan con el casco. El segundo pase cercano
    // queda libre para el vidrio, sin sumar otra llamada de dibujo.
    const f=lote(), d=cerca?f:lote(), r=lote(true), vidrio=lote()
    const real=esFrente?inicio:fin, conector=esFrente?fin:inicio
    const zMedio=(inicio+fin)*.5,largo=fin-inicio
    const ini=inicio+(esFrente?.21:.014), ult=fin-(esFrente?.014:.21)
    f.caja(negro,0,.77,zMedio,2.28,.28,largo-.18)
    if(cerca){
      // Marco abierto hacia el fuelle, y techo solo por fuera: por dentro lo
      // cierra una lámina que mira hacia abajo y que además da la sombra.
      for(const l of [-1,1])f.caja(gris,l*.935,1.89,conector,.53,2.34,.07)
      f.caja(junta,0,.89,conector,1.34,.34,.07);f.caja(gris,0,2.985,conector,1.34,.15,.07)
      const tapa=(x,y0,y1,desde)=>{
        for(const l of [-1,1]){
          lateral(f,l*x,ini,ult,y0,y1,y0<3?rojo:rojoClaro)
          const z=l<0?ini:ult
          f.cara([[-x,y0,z],[x,y0,z],[x,y1,z],[-x,y1,z]],[y0<3?rojo:rojoClaro],[0,0,l])
        }
        for(const l of [-1,1])f.cara([[l*desde,y1,ini],[l*x,y1,ini],[l*x,y1,ult],[l*desde,y1,ult]],[y0<3?rojo:rojoClaro],[0,1,0])
      }
      tapa(1.28,2.9055,3.0325,1.185);tapa(1.185,3.0005,3.1275,0)
      f.cara([[-1.2,TECHO_BUS+.012,ini],[1.2,TECHO_BUS+.012,ini],[1.2,TECHO_BUS+.012,ult],[-1.2,TECHO_BUS+.012,ult]],[gris],[0,-1,0])
    }else{
      f.caja(junta,0,1.26,conector,2.36,1.08,.07)
      f.caja(gris,0,2.45,conector,2.39,1.23,.074)
      f.caja(rojo,0,2.969,(ini+ult)*.5,2.56,.127,ult-ini)
      f.caja(rojoClaro,0,3.064,(ini+ult)*.5,2.37,.127,ult-ini)
    }
    d.caja(0x6a7071,0,3.161,zMedio,1.46,.113,2.41)
    d.caja(0x959592,0,3.222,zMedio,1.31,.029,2.22)
    for(let i=0;i<7;i++){
      const z=zMedio+.48+i*.061
      d.cara([[-.435,3.24,z],[.435,3.24,z],[.435,3.24,z+.025],[-.435,3.24,z+.025]],[gris],[0,1,0])
    }
    extremos(f,d,r,esFrente,real,vidrio,cerca)
    for(const lado of [-1,1]){
      const x=lado*ancho
      const extremo=real+(esFrente?.21:-.21)
      const esquina=(y0,y1,c0,c1=c0)=>{
        const x2=lado*1.12,remate=real+(esFrente?-.018:.018)
        let u=x,v=extremo
        const n=cerca?4:1
        for(let i=1;i<=n;i++){
          const t=i/n,a=x+(x2-x)*t*t,b=remate+(extremo-remate)*(1-t)**2
          f.cara([[u,y0,v],[u,y1,v],[a,y1,b],[a,y0,b]],
            [c0,c1,c1,c0],[lado,0,esFrente?-1:1])
          u=a;v=b
        }
      }
      esquina(.498,.63,negro,junta);esquina(.63,1.02,negro,gris);esquina(1.02,1.54,rojoBajo,rojoClaro)
      esquina(1.54,2.97,negro,0x34444f);esquina(2.97,3.093,rojo,rojoClaro)
      const huecos=ejes.map(z=>[z-.575,z+.575])
      if(lado<0)huecos.push(...puertas.map(z=>[z-.57,z+.57]))
      huecos.sort((a,b)=>a[0]-b[0])
      function panel(a,b){
        lateral(f,x,a,b,.669,1.56,rojoBajo,rojoClaro)
        lateral(f,x,a,b,.545,.67,0x5d141e,rojoBajo)
        lateral(f,x,a,b,.498,.546,negro,gris)
      }
      let z=ini
      for(const [p,q] of huecos){
        if(p>z)panel(z,p)
        z=Math.max(z,q)
      }
      if(ult>z)panel(z,ult)
      for(const eje of ejes){
        for(const ladoArco of [-1,1]){
          const a=eje+ladoArco*.575
          lateral(f,x+lado*.004,a,a-ladoArco*.04,.498,.692,junta)
        }
        let z0=eje-.575,y0=.67
        for(let i=1;i<=10;i++){
          const z1=eje-.575+i*.115,y1=.57+.54*Math.sqrt(Math.max(0,1-((z1-eje)/.58)**2))
          f.cara([[x,y0,z0],[x,y1,z1],[x,1.56,z1],[x,1.56,z0]],
            [rojoBajo,rojoBajo,rojoClaro,rojoClaro],[lado,0,0])
          f.cara([[x+lado*.004,y0,z0],[x+lado*.004,y1,z1],[x+lado*.004,y1+.043,z1],[x+lado*.004,y0+.043,z0]],
            [junta],[lado,0,0])
          z0=z1;y0=y1
        }
      }
      // Paso de rueda y fondo del salón. Las barras y sillas quedan a
      // diferentes distancias del vidrio para dar paralaje al pasar.
      lateral(f,lado*.91,ini,ult,.525,cerca?PISO_BUS-.03:1.558,0x0d1014)
      if(lado<0)for(const z of puertas){
        lateral(f,x,z-.57,z+.57,.498,.842,negro,gris)
        lateral(f,x-.01,z-.57,z+.57,.78,.819,0xcd9128,0xffcb38)
      }
      for(const {desde,hasta,vidrios} of ventanasBus(esFrente?0:1,lado)){
        if(cerca){
          lateral(f,x,desde,hasta,1.55,1.69,negro)
          lateral(f,x,desde,hasta,2.84,2.96,negro)
        }else lateral(f,x,desde,hasta,1.55,2.96,negro)
        lateral(f,x+lado*.006,desde,hasta,1.505,1.551,marfil)
        for(const [i,[z0,z1]] of vidrios.entries()){
          if(cerca){
            lateral(f,x,z0-.041,z0,1.69,2.84,negro)
            lateral(f,x,z1,z1+.041,1.69,2.84,negro)
            lateral(vidrio,x+lado*.006,z0,z1,1.69,2.84,0x11202e,0x3b566b)
            if(z1-z0>.24){
              lateral(f,x+lado*.012,z0,z1,2.526,2.567,0x0b111a,gris)
              lateral(f,x+lado*.012,z0,z1,1.685,1.71,0x546272,0x121922)
              const centro=(z0+z1)/2
              lateral(f,x+lado*.013,centro-.014,centro+.014,2.566,2.84,negro)
              if(i%3===1)calca(r,x+lado*.018,2.444,centro,0,-lado,.395,.053,region(528,274,838,310))
            }
          }else lateral(f,x+lado*.006,z0,z1,1.69,2.84,0x172533,0x425e6d)
        }
      }
      if(lado<0)for(const z of puertas){
        if(cerca){
          // Vano abierto al salón: estribo, dintel y canto del piso.
          f.caja(0x505158,-1.17,.862,z,.24,.101,1.13)
          lateral(f,-1.286,z-.57,z+.57,.91,PISO_BUS,junta)
          lateral(f,-1.294,z-.545,z+.545,.89,.928,0xeab342)
          f.caja(junta,-1.275,2.866,z,.047,.125,1.173)
        }else{
          // De lejos el nicho va cerrado por detrás y en las jambas para que
          // al abrir las hojas no se vea la calle opuesta a través del casco.
          lateral(f,-1.051,z-.575,z+.575,.815,2.805,0x242a33)
          lateral(d,-1.066,z-.55,z+.55,1.571,2.488,0x25323e,0x516672)
          lateral(d,-1.07,z-.55,z+.55,1.446,1.519,gris)
          lateral(d,-1.067,z-.53,z+.53,2.539,2.58,marfil)
          for(const signo of [-1,1]){
            const a=z+signo*.564
            f.cara([[-1.048,.802,a],[-1.284,.802,a],[-1.284,2.785,a],[-1.048,2.785,a]],
              [gris],[0,0,-signo])
            lateral(d,-1.157,a-signo*.168,a-signo*.13,.912,2.647,0xdbac42)
          }
          f.caja(0x505158,-1.17,.862,z,.24,.101,1.13)
          lateral(f,-1.294,z-.545,z+.545,.89,.928,0xeab342)
          f.caja(junta,-1.275,2.827,z,.047,.203,1.173)
        }
        for(const signo of [-1,1])lateral(f,-1.308,z+signo*.562,z+signo*.626,.847,2.887,junta)
      }
      const tz=esFrente?(lado<0?-8.252:-5.916):(lado<0?1.554:2.78)
      const w=lado<0?(esFrente?1.795:1.417):(esFrente?3.44:2.58)
      calca(r,x+lado*.018,1.273,tz,0,-lado,w,Math.min(.315,w*.158),marca)
      if(esFrente)calca(r,x+lado*.019,1.281,-9.421,0,-lado,.217,.217,region(940,282,1016,358))
      // Reflectivos de la carrocería, juntas de servicio y tapas de rueda.
      lateral(f,x+lado*.006,ini,ult,2.923,2.963,rojoClaro)
      for(let z=ini+.12;z<ult-.23;z+=.45){
        if(lado<0&&puertas.some(p=>Math.abs(z+.093-p)<.69))continue
        lateral(d,x+lado*.009,z,z+.185,1.453,1.487,0xe5e0d9)
      }
      for(const z of ejes)for(const s of [-1,1]){
        lateral(d,x+lado*.008,z+s*.595,z+s*.595+.015,.704,1.427,rojoBajo)
      }
      for(const z of [ini+.65,ult-.39]){
        r.caja(dorado,x+lado*.014,1.03,z,.022,.055,.13)
      }
      if(esFrente){
        d.caja(junta,lado*1.373,2.392,-10.213,.211,.053,.078)
        d.caja(junta,lado*1.46,2.266,-10.154,.048,.269,.049,-.428)
        d.caja(negro,lado*1.465,2.03,-10.044,.144,.346,.148)
        d.caja(0x7f949b,lado*1.465,2.03,-9.966,.11,.281,.012)
      }else if(lado>0){
        calca(r,x+.021,1.026,6.112,0,-lado,.944,.428,region(526,6,1014,154))
      }
    }
    // Estas tres calcas cierran siempre el lote para matricular().
    const sentido=esFrente?-1:1
    for(let i=0;i<3;i++)calca(r,sentido*(.045+.051*i),.833,real+sentido*.069,
      sentido,0,.056,.082,region(8,418,54,483),0x151a1f)
    let casco=f.terminar(),vistas
    if(cerca){
      // El salón mínimo y la silueta del conductor van fundidos al final del
      // casco. Cada vista usa los mismos atributos con otro índice:
      // vistas[1 si se dibuja el salón completo][1 si va la silueta].
      const n=casco.index.count
      casco=fundir(casco,salon.minimo(esFrente?0:1))
      const m=casco.index.count
      if(esFrente)casco=fundir(casco,salon.silueta())
      acabadoBus(T,casco)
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
    barniz.map=fachada.map=acabadoBus(T,casco)
    return {casco,vistas,detalle,rotulos:r.terminar()}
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

  const modelos=[frente,cola].map((config,i)=>({
    ...carroceria(config,i===0,true),lejano:carroceria(config,i===0,false).casco
  }))
  // De cerca la hoja lleva el vidrio calado y su cara interior.
  const [hojaGeo,hojaLejos]=[true,false].map(cerca=>{
    const hoja=lote()
    const marco=(x,c)=>{
      for(const [a,b,y,Y] of [[-.276,.276,.875,1.555],[-.276,.276,2.686,2.805],[-.276,-.211,1.555,2.686],[.211,.276,1.555,2.686]])
        hoja.cara([[x,y,a],[x,y,b],[x,Y,b],[x,Y,a]],[c],[x<-1.32?-1:1,0,0])
    }
    if(cerca){
      marco(-1.323,negro);marco(-1.316,0x2c3236)
      hoja.cara([[-1.312,.90,-.236],[-1.312,.90,.236],[-1.312,1.50,.236],[-1.312,1.50,-.236]],[0x8f9699],[1,0,0])
      for(const z of [-.211,.211])hoja.cara([[-1.323,1.555,z],[-1.316,1.555,z],[-1.316,2.686,z],[-1.323,2.686,z]],[negro],[0,0,-z])
      hoja.caja(0xf0b400,-1.29,1.98,-.17,.022,.95,.022)
      for(const y of [1.52,2.44])hoja.caja(0xf0b400,-1.303,y,-.17,.03,.022,.022)
    }else{
      lateral(hoja,-1.323,-.276,.276,.875,2.805,negro)
      lateral(hoja,-1.337,-.215,.215,1.544,2.704,0x4a626e)
      lateral(hoja,-1.339,-.211,.211,1.555,2.686,0x253643,0x536c79)
    }
    lateral(hoja,-1.337,-.244,.244,.884,1.366,rojoBajo,rojoClaro)
    lateral(hoja,-1.34,-.211,.211,1.994,2.026,0xf1c36c)
    lateral(hoja,-1.34,-.211,.211,2.029,2.06,0x1d2529)
    lateral(hoja,-1.34,-.236,.236,.888,.924,0xdaac49)
    lateral(hoja,-1.343,-.238,.238,2.707,2.759,0xffc343)
    lateral(hoja,-1.344,-.251,-.237,.921,2.756,0x59636d)
    lateral(hoja,-1.344,.237,.251,.921,2.756,0x626f75)
    lateral(hoja,-1.345,-.067,.067,2.11,2.232,0x96202b,0xe52f39)
    lateral(hoja,-1.347,-.049,.049,2.163,2.182,0xf1f1e9)
    lateral(hoja,-1.34,-.093,.093,1.42,1.463,0x889296)
    const g=hoja.terminar()
    acabadoBus(T,g)
    return g
  })
  const {material:interior,niveles:ruedas}=ruedasArticulado(T,lote)

  const seccion=[
    [-.99,.798],[-1.219,.921],[-1.268,1.199],[-1.268,2.709],[-1.154,2.956],[-.98,3.02],
    [.98,3.02],[1.154,2.956],[1.268,2.709],[1.268,1.199],[1.219,.921],[.99,.798]
  ]
  const pliegues=20
  const puntosFuelle=new Float32Array((pliegues+1)*seccion.length*3)
  const coloresFuelle=[], indicesFuelle=[]
  for(let i=0;i<=pliegues;i++){
    color.setHex(i%2?0x3d434c:0x778087)
    for(let j=0;j<seccion.length;j++){
      coloresFuelle.push(color.r,color.g,color.b)
      if(i===pliegues)continue
      const k=i*seccion.length+j,l=i*seccion.length+(j+1)%seccion.length
      indicesFuelle.push(k,l,k+seccion.length,l,l+seccion.length,k+seccion.length)
    }
  }
  const tintesFuelle=new T.Float32BufferAttribute(coloresFuelle,3), carasFuelle=new T.BufferAttribute(new Uint16Array(indicesFuelle),1)
  function actualizarFuelle(g,angulo){
    const p=g.attributes.position.array
    const xf=.708*Math.sin(angulo),zf=.708*Math.cos(angulo)
    for(let i=0,k=0;i<=pliegues;i++){
      const t=i/pliegues,a=t*angulo
      const sen=Math.sin(a),cos=Math.cos(a),cx=xf*t,cz=-.708+(zf+.708)*t
      const h=i%2?.957:1
      for(const [x,y] of seccion){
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

  function crear(numero=0,destino) {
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
    let giro=0,anguloAnterior=Infinity,pAnterior=Infinity,cercaAnterior=null
    const partes=[grupo,articulacion].map((nodo,i)=>{
      const config=i?cola:frente, {casco,vistas,detalle,rotulos,lejano}=modelos[i]
      const carro=malla(nodo,casco,barniz)
      // Su sombra va cuadro a cuadro en sombraBus.js, no en el mapa de la ciudad.
      carro.receiveShadow=true
      const detalleMalla=malla(nodo,detalle,cristal)
      malla(nodo,matricular(rotulos,numero),señal)
      const hojas=new T.InstancedMesh(hojaGeo,fachada,config.puertas.length*2)
      hojas.instanceMatrix.setUsage(T.DynamicDrawUsage)
      // Incluye la excursión máxima de las hojas, aun abiertas.
      hojas.boundingSphere=new T.Sphere(new T.Vector3(-1.33,1.84,(config.puertas[0]+config.puertas.at(-1))/2),
        (config.puertas.at(-1)-config.puertas[0])/2+1.5)
      nodo.add(hojas)
      const llantas=config.ejes.map(z=>malla(nodo,ruedas[1],interior,0,radio,z))
      return {nodo,config,carro,vistas,lejano,detalleMalla,hojas,llantas,salon:null}
    })
    // Nivel del salón: 1, el mínimo fundido en el casco (sin llamadas extra);
    // 2, el completo (tres llamadas: dos cuerpos y tablero). Solo cuenta de
    // cerca: con cerca=false en animar() queda siempre el casco lejano.
    let nivel=1,tablero=null,silueta=1
    function vestir(){
      const completo=nivel===2&&cercaAnterior!==false
      for(const [i,parte] of partes.entries()){
        if(completo&&!parte.salon)parte.salon=malla(parte.nodo,salon.completo(i),salon.material)
        if(parte.salon)parte.salon.visible=completo
        parte.carro.geometry=cercaAnterior===false?parte.lejano:parte.vistas[completo?1:0][silueta]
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
    function animar(dt,velocidad,angulo=0,puertas=0,cerca=true){
      giro=(giro-velocidad*dt/radio)%(Math.PI*2)
      if(Math.abs(angulo-anguloAnterior)>.001){
        articulacion.rotation.y=angulo
        actualizarFuelle(g,angulo);anguloAnterior=angulo
      }
      const apertura=Math.max(0,Math.min(1,puertas)), cambioNivel=cerca!==cercaAnterior
      if(cambioNivel)placa.visible=cerca
      for(const {config,carro,detalleMalla,hojas,llantas} of partes){
        if(cambioNivel){
          carro.material=cerca?barniz:fachada
          hojas.material=carro.material
          hojas.geometry=cerca?hojaGeo:hojaLejos
          detalleMalla.visible=cerca
          for(const llanta of llantas)llanta.geometry=ruedas[cerca?1:0]
        }
        for(const llanta of llantas)llanta.rotation.x=giro
        if(apertura!==pAnterior){
          let i=0
          for(const centro of config.puertas)for(const signo of [-1,1]){
            transformar.makeTranslation(apertura*-.037,0,centro+signo*(.282+.482*apertura))
            hojas.setMatrixAt(i++,transformar)
          }
          hojas.instanceMatrix.needsUpdate=true
        }
      }
      cercaAnterior=cerca;pAnterior=apertura
      if(cambioNivel)vestir()
    }
    animar(0,0)
    return {grupo,animar,interior:elegirInterior,conductor,cuerpos:partes.map(p=>p.carro)}
  }
  crear.materiales=[barniz,cristal,fachada,interior,señal,fuelleMat,salon.material]
  // Las hojas de las puertas van por instancias, con la lámina que llega con el primer bus.
  crear.porLotes=()=>[barniz,fachada].map(m=>{
    const c=m.clone()
    c.map=m.map??new T.Texture()
    c.onBeforeCompile=m.onBeforeCompile;c.customProgramCacheKey=m.customProgramCacheKey
    return c
  })
  // Adelanta la geometría del salón completo (unos milisegundos) sin mostrarla.
  crear.prepararInterior=()=>{salon.completo(0);salon.completo(1);salon.geometriaLetrero()}
  return crear
}
