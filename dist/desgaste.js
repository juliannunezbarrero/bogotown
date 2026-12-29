import {cars, traffic} from './cars.js'

const marcas = 4, capacidad = 64
const {abs, cos, sin, sqrt, hypot, min, max, exp} = Math
const limitar = (v, a, b) => max(a, min(v, b))

// Secciones locales del sedán, camioneta, taxi y cupé. La parte alta
// se estrecha hacia el techo y sigue la pendiente de los dos parabrisas.
const perfiles = [
  [.91, .90, 1.451, -1.02, -.16, 1.83, .93],
  [.96, 1.06, 1.708, -1.03, -.27, 2.065, 1.493],
  [.91, .885, 1.563, -1.25, -.294, 2.093, 1.485],
  [1.02, .84, 1.29, -.86, -.20, 1.77, .77]
]
function secciones([ancho, cintura, alto, frente, techoFrente, atras, techoAtras]) {
  const h = alto - cintura, lado = ancho * .22 / h
  const entrada = (techoFrente - frente) / h, salida = (atras - techoAtras) / h
  return [
    [[1, 0, 0, ancho], [-1, 0, 0, ancho], [0, 1, 0, cintura], [0, -1, 0, -.15],
      [0, 0, -1, 2.29], [0, 0, 1, 2.25], [.55, .66, -.28, .55 * ancho + .66 * cintura + .28 * 1.58],
      [-.55, .66, -.28, .55 * ancho + .66 * cintura + .28 * 1.58]],
    [[1, lado, 0, ancho + lado * cintura], [-1, lado, 0, ancho + lado * cintura],
      [0, 1, 0, alto], [0, -1, 0, -cintura], [0, entrada, -1, -frente + entrada * cintura],
      [0, salida, 1, atras + salida * cintura]]
  ]
}
const volumenes = perfiles.map(secciones)

const parametros = `
  varying vec3 desgastePos;
  uniform vec4 desgastePunto[${marcas}];
  uniform vec4 desgasteNormal[${marcas}];
`
const hundir = `
  desgastePos = position;
  for (int i = 0; i < ${marcas}; i++) {
    vec4 marca = desgastePunto[i];
    if (marca.w == 0.) continue;
    vec4 plano = desgasteNormal[i];
    vec3 d = position - marca.xyz;
    float h = dot(d, plano.xyz);
    float radio = length(d + plano.xyz * h * .85) / marca.w;
    float forma = max(0., 1. - radio * radio);
    transformed -= plano.xyz * plano.w * forma * forma;
  }
`
const pintar = `
  for (int i = 0; i < ${marcas}; i++) {
    vec4 marca = desgastePunto[i];
    if (marca.w == 0.) continue;
    vec4 plano = desgasteNormal[i];
    vec3 d = (desgastePos - marca.xyz) / marca.w;
    float h = dot(d, plano.xyz);
    if (dot(d, d) > 1.65 || abs(h) > .62) continue;
    vec3 u = normalize(cross(plano.xyz, abs(plano.y) < .86 ? vec3(0, 1, 0) : vec3(0, 0, 1)));
    vec2 q = vec2(dot(d, u), dot(d, cross(plano.xyz, u)));
    float r = length(q);
    float borde = (1. - smoothstep(.42, 1.16, r)) * (1. - smoothstep(.18, .62, abs(h)));
    float fuerza = clamp(plano.w * 7.5, .19, 1.);
    float a = atan(q.y, q.x);
    #ifdef DESGASTE_LUNA
      float rama = abs(sin(3.5 * a + 2. * r + sin(8. * a + 13. * r) * .34)) * r;
      float arco = abs(r - .56 - .09 * sin(8. * a) - .041 * sin(16. * a));
      float linea = min(rama, arco + .012);
      float grieta = (1. - smoothstep(.012, .031, linea)) * borde;
      float centro = 1. - smoothstep(.015, .12 + .08 * fuerza, r);
      float opaco = (1. - smoothstep(.08, .56, r)) * fuerza;
      outgoingLight = mix(outgoingLight, vec3(.34, .48, .53), min(.9, .73 * grieta + .46 * centro + .29 * opaco));
      diffuseColor.a = max(diffuseColor.a, min(.94, .9 * grieta + .78 * centro + .64 * opaco));
    #else
      q.y += .22 * q.x;
      float tejido = sin(13. * q.x + 11. * q.y) * sin(39. * q.y - 6. * q.x);
      float metal = (1. - smoothstep(.035, .18, abs(q.y + .062 * sin(12. * q.x)))) * (.45 + .55 * tejido);
      float desconchado = smoothstep(.10, .44, metal) * borde;
      float surco = (1. - smoothstep(.03, .21, abs(q.y + .16))) * (1. - smoothstep(.08, .94, abs(q.x)));
      // Rayón oscuro/negro sobre pintura clara o de color, y claro/blanco sobre pintura negra.
      float claro = smoothstep(.04, .12, dot(diffuseColor.rgb, vec3(.299, .587, .114)));
      vec3 oscuro = mix(vec3(.012, .012, .014), vec3(.065, .062, .060), smoothstep(.32, .80, metal));
      vec3 blanco = mix(vec3(.55, .58, .62), vec3(.92, .93, .96), smoothstep(.25, .75, metal));
      vec3 chapa = mix(blanco, oscuro, claro);
      float marcaFuerza = clamp(borde * fuerza * .82 * surco + desconchado * .72, 0., .94);
      outgoingLight *= 1. - borde * (.32 + fuerza * .24) * (.35 + .65 * claro);
      outgoingLight = mix(outgoingLight, chapa, marcaFuerza);
    #endif
  }
  float foco = 1. - smoothstep(.08, .9, distance(desgastePos, desgasteBrillo.xyz));
  outgoingLight += vec3(1.15, .63, .31) * foco * desgasteBrillo.w;
`

function materialHerido(original, luna, estado) {
  const material = original.clone()
  // Three no copia los defines: sin USE_UV el vidrio no compila y desaparece.
  if (original.defines) material.defines = {...material.defines, ...original.defines}
  const clave = original.customProgramCacheKey()
  material.customProgramCacheKey = () => `${clave}-desgaste-${luna ? 'luna' : 'chapa'}`
  material.onBeforeCompile = function (shader, renderer) {
    original.onBeforeCompile.call(this, shader, renderer)
    shader.uniforms.desgastePunto = estado.puntos
    shader.uniforms.desgasteNormal = estado.normales
    shader.uniforms.desgasteBrillo = estado.brillo
    shader.vertexShader = parametros + shader.vertexShader.replace('#include <begin_vertex>',
      `#include <begin_vertex>\n${hundir}`)
    shader.fragmentShader = (luna ? '#define DESGASTE_LUNA\n' : '') + parametros +
      'uniform vec4 desgasteBrillo;\n' + shader.fragmentShader.replace('#include <opaque_fragment>',
        `${pintar}\n#include <opaque_fragment>`)
  }
  return material
}

// También lo usa restosChoque.js para el polvo de los golpes.
export function humoCompartido(T, scene) {
  const posiciones = new Float32Array(capacidad * 3), nubes = new Float32Array(capacidad * 4)
  const centro = new T.InstancedBufferAttribute(posiciones, 3).setUsage(T.DynamicDrawUsage)
  const nube = new T.InstancedBufferAttribute(nubes, 4).setUsage(T.DynamicDrawUsage)
  const geo = new T.InstancedBufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute([-1,-1,0, 1,-1,0, 1,1,0, -1,1,0], 3))
  geo.setAttribute('centro', centro)
  geo.setAttribute('nube', nube)
  geo.setIndex([0, 1, 2, 0, 2, 3])
  geo.instanceCount = 0
  const material = new T.ShaderMaterial({
    transparent: true, depthWrite: false,
    vertexShader: `
      attribute vec3 centro;
      attribute vec4 nube;
      varying vec2 forma;
      varying vec2 aspecto;
      void main() {
        forma = position.xy;
        aspecto = nube.zw;
        vec4 p = modelViewMatrix * vec4(centro, 1.);
        p.xy += (mat2(nube.x, nube.y, -nube.y, nube.x) * position.xy) * vec2(1., .87);
        gl_Position = projectionMatrix * p;
      }
    `,
    fragmentShader: `
      varying vec2 forma;
      varying vec2 aspecto;
      void main() {
        float r = dot(forma, forma);
        float masa = 1. - smoothstep(.04, .99, r);
        float grano = sin(forma.x * 12. + 3. * forma.y) * sin(forma.y * 9. - 3. * forma.x);
        float nucleo = exp(-6. * dot(forma + vec2(.32, -.13), forma + vec2(.32, -.13)));
        float tono = mix(.39, .074, aspecto.y) * (.62 + .35 * nucleo + .10 * grano);
        gl_FragColor = vec4(tono * vec3(1.02, 1.03, 1.07), aspecto.x * masa * masa * (.84 + .16 * grano));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `
  })
  const mesh = new T.Mesh(geo, material)
  mesh.name = 'Humo de avería'
  mesh.frustumCulled = false
  mesh.renderOrder = 4
  mesh.visible = false
  scene.add(mesh)
  const particulas = Array.from({length: capacidad}, () => ({origen: new T.Vector3(), dueño: null}))
  const orden = []
  let cursor = 0
  return {
    mesh,
    emitir(c, punto, intensidad, semilla) {
      const n = particulas[cursor++ % capacidad]
      n.dueño = c
      n.origen.copy(punto)
      n.edad = 0
      n.vida = 1.2 + intensidad * .95 + .35 * sin(semilla)
      n.giro = 6.28 * sin(semilla * .41)
      n.dx = .24 + .29 * sin(semilla * 2.4)
      n.dz = .11 + .31 * cos(semilla * 2.4)
      n.intensidad = intensidad
    },
    quitar(c) {
      for (const n of particulas) if (n.dueño === c) n.dueño = null
    },
    animar(dt, p) {
      orden.length = 0
      for (const n of particulas) {
        if (!n.dueño) continue
        n.edad += dt
        if (n.edad >= n.vida) { n.dueño = null; continue }
        const d2 = (n.origen.x - p.x) ** 2 + (n.origen.z - p.z) ** 2
        if (d2 > 74 ** 2) continue
        n.d2 = d2
        orden.push(n)
      }
      geo.instanceCount = orden.length
      mesh.visible = orden.length > 0
      if (!mesh.visible) return
      orden.sort((a, b) => b.d2 - a.d2)
      for (let i = 0; i < orden.length; i++) {
        const {origen, edad, vida, intensidad, giro, dx, dz, d2} = orden[i]
        const t = edad / vida, r = .22 + t * (.61 + .48 * intensidad)
        const opacidad = min(1, t * 8) * (1 - t) ** 1.35 * (.38 + .38 * intensidad)
        const a = giro + edad * .57
        centro.setXYZ(i, origen.x + edad * dx, origen.y + edad * (.61 + .53 * intensidad), origen.z + edad * dz)
        nube.setXYZW(i, r * cos(a), r * sin(a), opacidad * limitar((74 - sqrt(d2)) / 16, 0, 1), intensidad)
      }
      for (const atributo of [centro, nube]) {
        atributo.clearUpdateRanges()
        atributo.addUpdateRange(0, orden.length * atributo.itemSize)
        atributo.needsUpdate = true
      }
    },
    limpiar() {
      scene.remove(mesh)
      geo.dispose()
      material.dispose()
    }
  }
}

const UMBRAL_CHOQUE = 3.8, PAUSA_CHOQUE = .32

// otros: vehículos que reciben daño pero nadie conduce (las patrullas).
export function desgaste(T, scene, otros = []) {
  const propios = [cars, traffic], autos = [...propios, otros]
  const heridos = new Map()
  const inversa = new T.Matrix4(), origen = new T.Vector3(), tramo = new T.Vector3()
  const punto = new T.Vector3(), normal = new T.Vector3(), escalaInversa = new T.Vector3()
  const rayos = new T.Raycaster()
  const cruces = []
  let humo, sonda, serie = 0, reloj = 0

  function llevarALocal(c, x, y, z, tx, ty, tz) {
    c.obj.updateWorldMatrix(true, false)
    inversa.copy(c.obj.matrixWorld).invert()
    origen.set(x, y, z).applyMatrix4(inversa)
    tramo.set(tx, ty, tz).applyMatrix4(inversa).sub(origen)
    const m = inversa.elements
    escalaInversa.set(hypot(m[0], m[4], m[8]), hypot(m[1], m[5], m[9]), hypot(m[2], m[6], m[10]))
  }

  function cortar(planos, radio) {
    let cerca = 0, lejos = 1, plano = null
    for (const p of planos) {
      const [a, b, c, limite] = p
      const d = a * origen.x + b * origen.y + c * origen.z - limite -
        radio * hypot(a * escalaInversa.x, b * escalaInversa.y, c * escalaInversa.z)
      const v = a * tramo.x + b * tramo.y + c * tramo.z
      if (abs(v) < 1e-7) { if (d > 0) return Infinity; continue }
      const t = -d / v
      if (v < 0 && t > cerca) { cerca = t; plano = p }
      else if (v > 0) lejos = min(lejos, t)
      if (cerca > lejos) return Infinity
    }
    if (plano) normal.set(plano[0], plano[1], plano[2]).normalize()
    else if (tramo.lengthSq() > 1e-10) normal.copy(tramo).normalize().negate()
    else normal.set(0, 1, 0)
    return cerca
  }

  function acercar(c, posicion, exterior, radio) {
    // La silueta exterior de baja resolución tiene las mismas superficies
    // de carrocería y vidrio, incluso cuando sus mallas están invisibles.
    const mallas = c.sport ? [c.silueta] : c.lejos || []
    if (!mallas.length) return
    const alcance = .38 + radio * max(escalaInversa.x, escalaInversa.y, escalaInversa.z)
    rayos.ray.origin.copy(posicion).addScaledVector(exterior, .34)
    rayos.ray.direction.copy(exterior).negate()
    rayos.far = .34 + alcance
    let mejor
    for (const m of mallas) {
      if (!m?.geometry?.attributes.position) continue
      sonda ??= new T.Mesh(m.geometry, m.material)
      sonda.geometry = m.geometry
      sonda.material = m.material
      sonda.raycast(rayos, cruces)
      for (const cruce of cruces) if (!mejor || cruce.distance < mejor.distance) mejor = cruce
      cruces.length = 0
    }
    if (!mejor) return
    posicion.copy(mejor.point)
    if (mejor.face.normal.dot(exterior) > .22) exterior.copy(mejor.face.normal)
  }

  function montar(c, estado) {
    for (const m of estado.mallas.keys()) {
      if (m.parent === c.obj) continue
      soltarMalla(estado, m)
    }
    for (const m of c.obj.children) {
      if (!m.isMesh || estado.mallas.has(m)) continue
      const hex = c.sport && m.material.color?.getHex()
      const luna = m.name === 'luna' || hex === 0x0f1618
      const chapa = m === c.lejos?.[0] || m.name === 'chapa' || m === c.silueta || hex === 0xb01005
      if (!luna && !chapa) continue
      const original = m.material
      let sustituto = estado.materiales.get(original)
      if (!sustituto) {
        sustituto = {material: materialHerido(original, luna, estado), usos: 0}
        estado.materiales.set(original, sustituto)
      }
      sustituto.usos++
      estado.mallas.set(m, original)
      m.material = sustituto.material
    }
  }

  function soltarMalla(estado, m) {
    const original = estado.mallas.get(m), sustituto = estado.materiales.get(original)
    m.material = original
    estado.mallas.delete(m)
    if (--sustituto.usos) return
    sustituto.material.dispose()
    estado.materiales.delete(original)
  }

  function retirar(c, estado) {
    for (const m of estado.mallas.keys()) soltarMalla(estado, m)
    humo?.quitar(c)
    heridos.delete(c)
    c.salud = 100
  }

  function golpear(c, posicion, exterior, daño) {
    if (!Number.isFinite(daño) || daño <= 0) return
    let estado = heridos.get(c)
    if (estado && c.salud >= 100) { retirar(c, estado); estado = undefined }
    const salud = c.salud ?? 100
    c.salud = max(0, salud - daño)
    if (salud > 0 && c.salud === 0) {
      c.desplazado = true
      c.marcha = 0
    }
    if (!estado) {
      estado = {
        puntos: {value: Array.from({length: marcas}, () => new T.Vector4(0, 0, 0, 0))},
        normales: {value: Array.from({length: marcas}, () => new T.Vector4(0, 1, 0, 0))},
        brillo: {value: new T.Vector4(0, 0, 0, 0)}, cuenta: 0, destello: 0, espera: 0,
        ultimoChoque: -1, mallas: new Map(), materiales: new Map(), x: c.x, z: c.z, hijos: -1, primero: null
      }
      heridos.set(c, estado)
    }
    const {puntos, normales, brillo} = estado
    let i = puntos.value.findIndex(({x,y,z,w}) => w > 0 && (x-posicion.x)**2 + (y-posicion.y)**2 + (z-posicion.z)**2 < .20**2)
    if (i < 0) i = estado.cuenta++ % marcas
    const prev = puntos.value[i], n = normales.value[i]
    const potencia = min(1, daño / 35), averia = 1 - c.salud / 100
    const cerca = prev.w > 0 && hypot(prev.x-posicion.x, prev.y-posicion.y, prev.z-posicion.z) < .20
    const radio = min(1.09, .21 + .37 * potencia + .40 * averia + (cerca ? prev.w * .25 : 0))
    const dentado = min(.22, .022 + .055 * potencia + .075 * averia + (cerca ? n.w * .61 : 0))
    prev.set(posicion.x, posicion.y, posicion.z, radio)
    n.set(exterior.x, exterior.y, exterior.z, dentado)
    brillo.value.set(posicion.x, posicion.y, posicion.z, .55 + potencia * .4)
    estado.destello = brillo.value.w
    montar(c, estado)
    estado.hijos = c.obj.children.length
    estado.primero = c.obj.children[0]
  }

  // Impacto por colisión (contra otro carro o contra un obstáculo fijo).
  // (nx, nz) es la normal exterior en la zona golpeada del carro `c`; `fuerza` va en m/s.
  function chocar(c, x, y, z, nx, nz, fuerza) {
    if (!c || c.ride || c.tm || c.avion || !c.obj || !Number.isFinite(fuerza) || fuerza < UMBRAL_CHOQUE) return 0
    if (![x, y, z, nx, nz].every(Number.isFinite)) return 0
    const previo = heridos.get(c)
    if (previo && c.salud < 100 && reloj - previo.ultimoChoque < PAUSA_CHOQUE) return 0
    const l = hypot(nx, nz)
    if (!(l > 1e-6)) return 0
    nx /= l; nz /= l
    const daño = min(55, (fuerza - 3.5) * 2.2)
    llevarALocal(c, x, y, z, x + nx, y, z + nz)
    punto.copy(origen)
    if (tramo.lengthSq() < 1e-10) return 0
    normal.copy(tramo).normalize()
    acercar(c, punto, normal, .45)
    golpear(c, punto, normal, daño)
    const estado = heridos.get(c)
    if (estado) estado.ultimoChoque = reloj
    return daño
  }

  function tocarAuto(x, y, z, tx, ty, tz, radio = 0, ignorar, listas = autos) {
    if (![x,y,z,tx,ty,tz,radio].every(Number.isFinite)) return null
    radio = max(0, radio)
    let t = Infinity, auto, posicion, exterior
    const margen = 3.05 + radio
    const x0 = min(x, tx) - margen, x1 = max(x, tx) + margen
    const z0 = min(z, tz) - margen, z1 = max(z, tz) + margen
    for (const lista of listas) for (const c of lista) {
      if (c === ignorar || !c.obj.visible || c.x < x0 || c.x > x1 || c.z < z0 || c.z > z1) continue
      llevarALocal(c, x, y, z, tx, ty, tz)
      for (const planos of volumenes[c.sport ? 3 : c.id ?? 0]) {
        const f = cortar(planos, radio)
        if (f >= t) continue
        t = f
        auto = c
        posicion ??= new T.Vector3()
        exterior ??= new T.Vector3()
        posicion.copy(origen).addScaledVector(tramo, t)
        exterior.copy(normal)
      }
    }
    if (!auto) return null
    return {t, auto, golpe(daño) {
      llevarALocal(auto, x, y, z, tx, ty, tz)
      acercar(auto, posicion, exterior, radio)
      golpear(auto, posicion, exterior, daño)
    }}
  }

  function actualizar(dt, p) {
    dt = max(0, dt || 0)
    reloj += dt
    for (const [c, e] of heridos) {
      if (c.salud >= 100 || c.reincorporar || !autos.some(lista => lista.includes(c)) ||
          hypot(c.x - e.x, c.z - e.z) > 20) { retirar(c, e); continue }
      e.x = c.x; e.z = c.z
      e.destello *= exp(-dt * 23)
      e.brillo.value.w = e.destello < .016 ? 0 : e.destello
      if (e.hijos !== c.obj.children.length || e.primero !== c.obj.children[0]) {
        montar(c, e)
        e.hijos = c.obj.children.length
        e.primero = c.obj.children[0]
      }
      if (c.salud >= 46 || (!c.obj.visible && p.seat !== c) || (c.x-p.x)**2 + (c.z-p.z)**2 > 64**2 || !dt) continue
      e.espera -= dt
      if (e.espera > 0) continue
      const intensidad = 1 - c.salud / 46
      humo ??= humoCompartido(T, scene)
      const variacion = ++serie * 2.39996
      punto.set(.19 * sin(variacion), c.suv ? 1.02 : .87, -1.48 + .15 * cos(variacion))
      c.obj.localToWorld(punto)
      humo.emitir(c, punto, intensidad, variacion)
      e.espera = .37 - intensidad * .24
    }
    if (!heridos.size && humo) {
      humo.limpiar()
      humo = undefined
    } else humo?.animar(dt, p)
  }

  function limpiar() {
    for (const [c, e] of heridos) retirar(c, e)
    humo?.limpiar()
    humo = undefined
    sonda = undefined
    serie = 0
    reloj = 0
  }

  // Taller: deja el carro como nuevo.
  function reparar(c) {
    const estado = heridos.get(c)
    if (estado) retirar(c, estado)
    else c.salud = 100
  }

  return {propios, tocarAuto, chocar, actualizar, limpiar, reparar}
}
