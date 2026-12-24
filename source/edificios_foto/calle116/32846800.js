export const medidas = { ancho: 54.9, fondo: 35, alto: 22 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x96604c, LAD2 = 0x875543, CON = 0xa8a294, COL = 0x8b8071;
  const OSC = 0x1d2023, SOF = 0x6b5147, ROOF = 0x8d8b86, COP = 0xb9b7b2, TINTA = 0x283445;
  const H = 20.5, AZ = 19.7, W = 54.9, D = 35, BASE = 2.6, IN = 0.9;
  const RX = 32, RZ = 30;
  const niveles = [5.2, 8.2, 11.2, 14.2, 17.2];
  const ranuras = niveles.map(y => [y, y + 1.0]);

  // Point and outward normal on the curved facade (t in degrees)
  function curva(t){
    const r = t * Math.PI / 180, c = Math.cos(r), s = Math.sin(r);
    const nx = -c / RX, nz = -s / RZ, l = Math.sqrt(nx * nx + nz * nz);
    return { x: Math.max(0, RX - RX * c), z: Math.max(0, RZ - RZ * s), nx: nx / l, nz: nz / l };
  }
  const pt = (x, z, nx, nz) => ({ x, z, nx, nz });
  const en = (p, y, d) => [p.x - p.nx * d, y, p.z - p.nz * d];
  const mezcla = (p, q, f) => pt(p.x + (q.x - p.x) * f, p.z + (q.z - p.z) * f,
    p.nx + (q.nx - p.nx) * f, p.nz + (q.nz - p.nz) * f);
  function vert(p, q, y0, y1, d, mat, c){
    cuad(en(p, y0, d), en(q, y0, d), en(q, y1, d), en(p, y1, d), mat, c);
  }
  function horiz(p, q, y, d0, d1, mat, c){
    cuad(en(p, y, d0), en(q, y, d0), en(q, y, d1), en(p, y, d1), mat, c);
  }
  function jamba(p, y0, y1, d, mat, c){
    cuad(en(p, y0, 0), en(p, y0, d), en(p, y1, d), en(p, y1, 0), mat, c);
  }

  // One wall section with truly recessed horizontal openings
  function tramo(p, q, ops, jp, jq, hueco, cols){
    let y = hueco ? BASE : 0;
    if (hueco){
      vert(p, q, 0, 2.0, 0.5, 'concreto', CON);
      vert(p, q, 2.0, BASE, 0.5, 'vidrio', OSC);
      horiz(p, q, BASE, 0, 0.5, 'concreto', SOF);
    }
    for (const [a, b] of ops){
      vert(p, q, y, a, 0, 'ladrillo', LAD);
      vert(p, q, a, b, IN, 'vidrio', OSC);
      horiz(p, q, a, 0, IN, 'ladrillo', LAD2);
      horiz(p, q, b, 0, IN, 'concreto', SOF);
      if (jp) jamba(p, a, b, IN, 'ladrillo', LAD2);
      if (jq) jamba(q, a, b, IN, 'ladrillo', LAD2);
      for (const [f0, f1] of cols || [])
        vert(mezcla(p, q, f0), mezcla(p, q, f1), a, b, 0.55, 'concreto', COL);
      y = b;
    }
    vert(p, q, y, H, 0, 'ladrillo', LAD);
    // parapet: coping and inner face
    horiz(p, q, H, 0, 0.3, 'metal', COP);
    vert(p, q, AZ, H, 0.3, 'concreto', COP);
  }

  // ---- Solid cores ----
  caja(14, 38, 0, 19.6, 8, 33.9, 'concreto', COL);
  caja(38, 53.9, 0, 19.6, 1.3, 33.9, 'concreto', COL);

  // ---- Large curved facade ----
  const frente = [];
  const corte = (t0, t1, n, tipo) => {
    for (let i = 0; i < n; i++)
      frente.push({ p: curva(t0 + (t1 - t0) * i / n), q: curva(t0 + (t1 - t0) * (i + 1) / n),
        tipo, i, n });
  };
  corte(0, 4, 1, 'liso');
  corte(4, 5.8, 1, 'cuadro');
  corte(5.8, 11, 2, 'liso');
  corte(11, 73.7, 24, 'ranura');
  corte(73.7, 79.2, 2, 'liso');
  const cuadritos = niveles.slice(1).map(y => [y, y + 1.0]);
  for (const s of frente){
    if (s.tipo === 'liso') tramo(s.p, s.q, [], false, false, true);
    else if (s.tipo === 'cuadro') tramo(s.p, s.q, cuadritos, true, true, true);
    else tramo(s.p, s.q, ranuras, s.i === 0, s.i === s.n - 1, true,
      s.i % 4 === 2 ? [[0.25, 0.75]] : []);
  }
  // almost flat right part of the curve, with its own row of slots
  const t2 = [];
  for (let i = 0; i <= 4; i++) t2.push(curva(79.2 + 10.8 * i / 4));
  t2.push(pt(35.5, 0, 0, -1));
  for (let i = 0; i < 5; i++){
    const cols = i === 1 ? [[0.55, 1]] : (i === 4 ? [[0.7, 0.92]] : []);
    tramo(t2[i], t2[i + 1], ranuras, i === 0, i === 4, true, cols);
    frente.push({ p: t2[i], q: t2[i + 1] });
  }
  const f0 = pt(35.5, 0, 0, -1), f1 = pt(38, 0, 0, -1);
  tramo(f0, f1, [], false, false, true);
  frente.push({ p: f0, q: f1 });
  jamba(f1, 0, H, 1.3, 'ladrillo', LAD2);
  jamba(curva(0), 0, BASE, 0.5, 'ladrillo', LAD2);

  // ---- Roof deck ----
  for (const s of frente)
    cuad([s.p.x, AZ, s.p.z], [s.q.x, AZ, s.q.z], [s.q.x, AZ, D], [s.p.x, AZ, D], 'concreto', ROOF);
  techo(38, W, 1, D, AZ, 'concreto', ROOF);

  // ---- Open bay with concrete parapets ----
  caja(38, 46, 18.7, H, 0, 1.3, 'ladrillo', LAD);
  pano('frente', 38, 46, 2.6, 18.7, 1.22, 'vidrio', OSC);
  caja(38, 46, 0, 2.6, 0.5, 1.3, 'concreto', CON);
  for (const y of niveles){
    caja(38, 46, y - 1.5, y, 0.3, 1.3, 'concreto', 0xaaa79d);
    pano('frente', 38, 46, y - 0.77, y - 0.73, 0.28, 'liso', 0x6f6d67);
    pano('frente', 38, 46, y - 1.5, y - 1.44, 0.28, 'liso', 0x77746d);
    for (let x = 40; x < 46; x += 2)
      pano('frente', x - 0.015, x + 0.015, y - 1.5, y, 0.28, 'liso', 0x7d7a73);
    baranda('frente', 38, 46, y, 0.45, { alto: 0.45, color: 0xa9adaf, cada: 2 });
    caja(41.7, 42.4, y, y + 1.5, 0.85, 1.3, 'concreto', COL);
  }

  // ---- Brick pier and taller stair tower on the right ----
  caja(46, 50, 0, H, 0.5, 12, 'ladrillo', LAD);
  caja(46, 50, H, H + 0.08, 0.5, 0.9, 'metal', COP);
  for (const y of niveles)
    ventana('frente', 48.6, 49.8, y, y + 1.0, 0.5, { vidrio: OSC, marco: 0x5b4439 });
  caja(50, W, 0, 21.9, 0, 12, 'ladrillo', LAD);
  caja(50, W, 21.9, 22, 0, 12, 'concreto', COP);
  ventana('frente', 51.5, 53.4, 0, 2.4, 0, { vidrio: 0x2b3338, marco: 0x4a4c4e, nx: 2 });

  // ---- Right side ----
  const der = z => pt(W, z, 1, 0);
  tramo(der(12), der(14), [], false, false, false);
  tramo(der(14), der(22.5), ranuras, true, true, false, [[0.45, 0.54]]);
  tramo(der(22.5), der(24.5), [], false, false, false);
  tramo(der(24.5), der(33), ranuras, true, true, false, [[0.45, 0.54]]);
  tramo(der(33), der(D), [], false, false, false);

  // ---- Back ----
  const fon = x => pt(x, D, 0, 1);
  const xs = [W, 52, 41, 38, 27, 24, 13, 10, 3, 0];
  for (let i = 0; i < xs.length - 1; i++){
    const abierto = i % 2 === 1;
    tramo(fon(xs[i]), fon(xs[i + 1]), abierto ? ranuras : [], abierto, abierto, false,
      abierto ? [[0.3, 0.37], [0.7, 0.77]] : []);
  }

  // ---- Short blank left side ----
  tramo(pt(0, D, -1, 0), pt(0, RZ, -1, 0), [], false, false, false);

  // ---- Logo and lettering following the curve ----
  const GRADO = 1.85; // degrees per metre of arc
  function trazo(t0, s0, y0, s1, y1, g){
    let ds = s1 - s0, dy = y1 - y0;
    const l = Math.sqrt(ds * ds + dy * dy) || 1;
    ds = ds / l * g / 2; dy = dy / l * g / 2;
    const P = (s, y) => en(curva(t0 + s * GRADO), y, -0.05);
    cuad(P(s0 - ds - dy, y0 - dy + ds), P(s1 + ds - dy, y1 + dy + ds),
      P(s1 + ds + dy, y1 + dy - ds), P(s0 - ds + dy, y0 - dy - ds), 'liso', TINTA);
  }
  for (let k = 0; k < 12; k++){
    const a = k * Math.PI / 6, c = Math.cos(a), s = Math.sin(a);
    trazo(31, c * 0.55, 19.35 + s * 0.55, c * 0.82, 19.35 + s * 0.82, 0.26);
  }
  const letras = {
    F: '0006 0636 0323', u: '0400 0030 3430', n: '0004 0434 3430',
    d: '3036 3404 0400 0030', a: '0434 3430 3000 0002 0232', c: '3404 0400 0030',
    i: '1014 1516', o: '0004 0434 3430 3000', S: '3606 0603 0333 3330 3000',
    t: '1016 0434 1030', e: '3000 0004 0434 3432 3202',
    B: '0006 0626 2623 0333 3330 3000', g: '3606 0602 0232 3630 3000'
  };
  letras['ó'] = letras.o + ' 1526';
  letras['á'] = letras.a + ' 1526';
  function texto(str, t0, base){
    const u = 0.1;
    for (let k = 0; k < str.length; k++){
      const def = letras[str[k]];
      if (!def) continue;
      const baja = str[k] === 'g' ? 2 : 0;
      for (const m of def.split(' ')){
        const [a, b, c, d] = m.split('').map(Number);
        trazo(t0, k * 0.43 + a * u, base + (b - baja) * u, k * 0.43 + c * u, base + (d - baja) * u, 0.085);
      }
    }
  }
  texto('Fundación', 33.8, 19.6);
  texto('Santa Fe de Bogotá', 33.8, 18.7);

  // ---- Sign floodlights on the parapet ----
  for (const t of [31, 41]){
    const p = curva(t), x = p.x - p.nx * 0.15, z = p.z - p.nz * 0.15;
    caja(x - 0.04, x + 0.04, 20.4, 21.2, z - 0.04, z + 0.04, 'metal', 0x4a4c4e);
    caja(x - 0.25, x + 0.25, 21.15, 21.35, z - 0.2, z + 0.2, 'metal', 0x3a3c3e);
  }
}
