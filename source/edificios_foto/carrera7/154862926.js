export const medidas = { ancho: 57.8, fondo: 27.6, alto: 35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd8d6d2, JUNTA = 0x8b8a87, VID = 0x2a3038, PERFIL = 0x15181b;
  const LAD = 0x70402f, SOF = 0x8d867b, OSC = 0x1b1a1a, TECHO = 0x8a8780;
  const Y0 = 3.2, HB = 1.85, HP = 3.15; // underside of first band, band height, storey height
  const base = i => Y0 + i * HP;

  // ---- plan helpers: outlines run left to right along the street, then round the back
  function redondear(vs){
    const out = [], n = vs.length;
    for (let i = 0; i < n; i++){
      const v = vs[i], r = v[2] || 0;
      if (!r){ out.push([v[0], v[1]]); continue; }
      const a = vs[(i + n - 1) % n], b = vs[(i + 1) % n];
      const la = Math.hypot(a[0] - v[0], a[1] - v[1]), lb = Math.hypot(b[0] - v[0], b[1] - v[1]);
      const p = [v[0] + (a[0] - v[0]) / la * r, v[1] + (a[1] - v[1]) / la * r];
      const q = [v[0] + (b[0] - v[0]) / lb * r, v[1] + (b[1] - v[1]) / lb * r];
      const k = v[3] || 3;
      for (let j = 0; j <= k; j++){
        const t = j / k, u = 1 - t;
        out.push([u * u * p[0] + 2 * u * t * v[0] + t * t * q[0], u * u * p[1] + 2 * u * t * v[1] + t * t * q[1]]);
      }
    }
    return out;
  }
  function normal(a, b){ // inward
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
    return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l];
  }
  function meter(pts, d){
    const n = pts.length;
    return pts.map((p, i) => {
      const n1 = normal(pts[(i + n - 1) % n], p), n2 = normal(p, pts[(i + 1) % n]);
      const k = d / Math.max(0.5, 1 + n1[0] * n2[0] + n1[1] * n2[1]); // limited miter, no spikes
      return [p[0] + (n1[0] + n2[0]) * k, p[1] + (n1[1] + n2[1]) * k];
    });
  }
  function tipo(a, b){ // 'm' party wall, 'f' back, 'v' visible
    const n = normal(a, b);
    if (n[0] > 0.9 && (a[0] + b[0]) / 2 < 3) return 'm';
    if (n[1] < -0.3) return 'f';
    return 'v';
  }
  function muro(a, b, y0, y1, mat, col){
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
  }
  function anillo(a, b, c, d, y, col){
    cuad([a[0], y, a[1]], [b[0], y, b[1]], [d[0], y, d[1]], [c[0], y, c[1]], 'liso', col);
  }
  // rectangle on the line A-B, s in metres from A, off = distance outwards
  function enLinea(A, B, s0, s1, y0, y1, off, mat, col){
    const l = Math.hypot(B[0] - A[0], B[1] - A[1]);
    const dx = (B[0] - A[0]) / l, dz = (B[1] - A[1]) / l;
    const ox = dz * off, oz = -dx * off;
    muro([A[0] + dx * s0 + ox, A[1] + dz * s0 + oz], [A[0] + dx * s1 + ox, A[1] + dz * s1 + oz], y0, y1, mat, col);
  }
  function marcar(pts, paso, fn){
    let resto = paso / 2;
    for (let i = 0; i < pts.length; i++){
      const a = pts[i], b = pts[(i + 1) % pts.length];
      if (tipo(a, b) !== 'v') continue;
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
      let s = resto;
      while (s < l){
        if (s > 0.04 && s < l - 0.04) fn(a, b, s);
        s += paso;
      }
      resto = s - l;
    }
  }
  function tapa(pts, c, y, mat, col){
    const n = pts.length, P = p => [p[0], y, p[1]];
    let i = 0;
    while (i < n){
      const a = pts[i], b = pts[(i + 1) % n];
      if (i + 2 <= n){
        cuad(P(c), P(a), P(b), P(pts[(i + 2) % n]), mat, col);
        i += 2;
      } else {
        cuad(P(c), P(a), P([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]), P(b), mat, col);
        i++;
      }
    }
  }

  // ---- outlines
  const atras = [[54.3, 18.5, 1.5, 2], [47.5, 20.4, 2, 2], [36.2, 26.4, 2, 2]];
  const curva = [26.16, 15.45, 5, 6], quiebre = [47.1, 2.45, 4, 5], esquina = [54.3, 2.6, 1.8, 4];
  const cola = [[26.6, 26.0], [26.2, 24.3], [1.95, 27.35]];
  // the two corner radii must add up to less than the 3.15 m between the corners
  const punta1 = [13.2, 0.25, 1.7, 3], punta2 = [16.0, 1.7, 1.3, 3];
  const bajo = redondear([[0.3, 1.5], punta1, punta2, curva, quiebre, esquina, ...atras, ...cola]);
  const retiro = redondear([[0.55, 4.9], [17.3, 3.46, 2.2, 4], curva, quiebre, esquina, ...atras, ...cola]);
  const torre = redondear([[31, 12.45, 3, 4], quiebre, esquina, ...atras, [30.5, 26.1, 1.5, 2]]);
  const contorno = i => i <= 4 ? bajo : i === 5 ? retiro : torre;

  // ---- white bands and ribbon windows
  for (let i = 0; i < 10; i++){
    const pts = contorno(i), ins = meter(pts, 0.35), n = pts.length;
    const yb = base(i), yt = yb + HB;
    for (let j = 0; j < n; j++){
      const k = (j + 1) % n;
      muro(pts[j], pts[k], yb, yt, 'liso', BLANCO);
      if (i > 0) anillo(pts[j], pts[k], ins[j], ins[k], yb, SOF);
    }
    marcar(pts, 1.05, (a, b, s) => enLinea(a, b, s - 0.02, s + 0.02, yb, yt, 0.015, 'liso', JUNTA));
    if (i === 9) continue;
    const pv = contorno(i + 1), gv = meter(pv, 0.35), m = pv.length;
    const y1 = base(i + 1);
    for (let j = 0; j < m; j++){
      const k = (j + 1) % m, t = tipo(pv[j], pv[k]);
      if (t === 'm'){ muro(pv[j], pv[k], yt - 0.15, y1, 'liso', BLANCO); continue; }
      muro(gv[j], gv[k], yt - 0.15, y1, 'vidrio', VID);
      if (t === 'v') anillo(pv[j], pv[k], gv[j], gv[k], yt, BLANCO);
    }
    marcar(gv, 2.1, (a, b, s) => enLinea(a, b, s - 0.03, s + 0.03, yt, y1, 0.02, 'metal', PERFIL));
  }

  // ---- slabs: first soffit, terrace, wing roof, tower roof
  const cAla = [22, 20.5], cTorre = [42, 14];
  const cierre = [[34, 10.6], [34, 24.2], [26.2, 24.3], [1.95, 27.35]];
  const arcoC = redondear([[16.0, 1.7], curva, [47.1, 2.45]]).slice(1, 8);
  const frenteBajo = redondear([[0.3, 1.5], punta1, punta2, [26.16, 15.45]]).slice(0, 9);
  const frenteRet = redondear([[0.55, 4.9], [17.3, 3.46, 2.2, 4], [26.16, 15.45]]).slice(0, 6);
  const alaBaja = [...frenteBajo, ...arcoC, ...cierre];
  const alaRet = [...frenteRet, ...arcoC, ...cierre];
  const torreRecta = redondear([[31, 12.45], quiebre, esquina, ...atras, [30.5, 26.1]]);
  tapa(alaBaja, cAla, Y0, 'liso', SOF);
  tapa(torreRecta, cTorre, Y0, 'liso', SOF);
  tapa(alaBaja, cAla, base(4) + HB - 0.1, 'concreto', TECHO);
  tapa(alaRet, cAla, base(5) + HB - 0.25, 'concreto', TECHO);
  techo(26.6, 31, 24, 25.95, base(5) + HB - 0.25, 'concreto', TECHO);
  const yTop = base(9) + HB;
  tapa(torre, cTorre, yTop - 0.3, 'concreto', TECHO);
  caja(38, 45, yTop - 0.35, 34.95, 12.5, 18.5, 'concreto', 0xb9b6b0);

  // planting along the tower parapet
  marcar(meter(torre, 0.2), 1.1, (a, b, s) => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const P = (q, y) => [a[0] + (b[0] - a[0]) * q / l, y, a[1] + (b[1] - a[1]) * q / l];
    const h = 0.35 + 0.2 * Math.abs(Math.sin(s * 5 + a[0]));
    cuad(P(Math.max(0, s - 0.4), yTop - 0.32), P(Math.min(l, s + 0.4), yTop - 0.32), P(Math.min(l, s + 0.15), yTop + h), P(Math.max(0, s - 0.1), yTop + h * 0.8), 'liso', 0x59683c);
  });

  // light railings on the terrace and the wing roof
  function reja(pts, y){
    for (let j = 0; j < pts.length - 1; j++){
      const a = pts[j], b = pts[j + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]);
      muro(a, b, y + 0.66, y + 0.71, 'metal', 0xc9ccce);
      const n = Math.max(1, Math.round(l / 1.6));
      for (let q = 0; q < n; q++) enLinea(a, b, l * q / n, l * q / n + 0.04, y - 0.02, y + 0.7, 0, 'metal', 0xc9ccce);
    }
  }
  reja(frenteBajo, base(4) + HB);
  reja([...frenteRet, ...arcoC], base(5) + HB);

  // ---- brick ground floor, recessed under the first band
  const planta = redondear([[0.5, 2.0], [13.1, 0.8, 1.5, 3], [15.6, 2.2, 1.2, 3], [25.9, 16.4, 4, 5], [46.2, 3.75, 0.4, 2],
    [51.2, 3.75], [51.2, 9], [54.1, 9], [54.1, 18.2], [47.4, 19.9], [36, 25.9], [26.8, 25.7], [26.4, 24.1], [2.1, 27.0]]);
  for (let j = 0; j < planta.length; j++) muro(planta[j], planta[(j + 1) % planta.length], 0, Y0, 'ladrillo', LAD);

  // block letters for signs on oblique walls
  const TR = { a: [0, 4.2, 3, 5], g: [0, 2.1, 3, 2.9], d: [0, 0, 3, 0.8], f: [0, 2.1, 0.8, 5], b: [2.2, 2.1, 3, 5],
    c: [2.2, 0, 3, 2.9], L: [0, 0, 0.8, 5], R: [2.2, 0, 3, 5], i: [1.1, 0, 1.9, 5], r: [1.5, 0, 2.3, 2.2], q: [2.2, 0.7, 3, 4.3] };
  const LET = { S: 'afgcd', C: 'aLd', O: 'aLdR', T: 'ai', M: 'LRai', R: 'Labgr', L: 'Ld', A: 'LRag', I: 'i', P: 'Labg', N: 'LRa', D: 'Ladq', E: 'Lagd' };
  function letras(A, B, s, y, alto, texto, col){
    const u = alto / 5;
    for (const ch of texto){
      if (LET[ch]) for (const t of LET[ch]){
        const r = TR[t];
        enLinea(A, B, s + r[0] * u, s + r[2] * u, y + r[1] * u, y + r[3] * u, 0.1, 'liso', col);
      }
      s += 4 * u;
    }
  }
  function local(A, B, s0, s1, hojas, zocalo){
    enLinea(A, B, s0, s1, 0, Y0, 0.03, 'liso', OSC);
    if (zocalo) enLinea(A, B, s0, s1, 0, zocalo, 0.06, 'ladrillo', LAD);
    const w = (s1 - s0) / hojas;
    for (let h = 0; h < hojas; h++)
      enLinea(A, B, s0 + h * w + 0.06, s0 + (h + 1) * w - 0.06, zocalo + 0.06, 2.4, 0.06, 'vidrio', 0x30373d);
  }

  // wing, plaza side: bicycle shop
  const PA = [15.6, 2.2], PB = [25.9, 16.4];
  local(PA, PB, 2.6, 8.4, 3, 0.35);
  enLinea(PA, PB, 4.6, 6.4, 0, 2.4, 0.08, 'vidrio', 0x15181b);
  enLinea(PA, PB, 5.47, 5.53, 0, 2.4, 0.1, 'metal', 0x77797a);
  enLinea(PA, PB, 2.75, 4.45, 1.95, 2.35, 0.09, 'liso', 0x4d7f9c);
  enLinea(PA, PB, 6.6, 8.25, 1.95, 2.35, 0.09, 'liso', 0x4d7f9c);
  letras(PA, PB, 3.1, 2.62, 0.38, 'SCOTT', 0xe4e4e4);
  enLinea(PA, PB, 11.6, 13.2, 0, 2.7, 0.04, 'liso', OSC);

  // tower, diagonal side: shops between brick piers
  const DA = [25.9, 16.4], DB = [46.2, 3.75];
  local(DA, DB, 4.6, 9.0, 3, 0.4);
  letras(DA, DB, 5.2, 2.64, 0.36, 'MR CLASSIC', 0xcfc7b4);
  local(DA, DB, 9.6, 14.2, 3, 0.7);
  enLinea(DA, DB, 9.6, 14.2, 2.45, 3.12, 0.08, 'liso', 0x34302d);
  letras(DA, DB, 10.1, 2.62, 0.34, 'PANADERIA', 0xf0eee8);
  enLinea(DA, DB, 12.7, 14.0, 0, 2.3, 0.08, 'liso', 0x100f0f);
  local(DA, DB, 15.8, 18.6, 2, 0);
  local(DA, DB, 19.7, 22.8, 2, 0.5);

  // wing, street side
  const SA = [0.5, 2.0], SB = [13.1, 0.8];
  local(SA, SB, 1.2, 3.6, 2, 0);
  local(SA, SB, 4.6, 7.0, 2, 0.4);
  local(SA, SB, 7.9, 10.4, 2, 0.4);

  // gallery on the street front
  pano('frente', 46.7, 50.3, 0.5, Y0, 3.72, 'liso', OSC);
  ventana('frente', 46.75, 50.25, 0.55, 2.45, 3.71, { vidrio: 0x343b40, marco: 0x2a2624, nx: 3, ny: 1 });
  aviso('frente', 46.75, 50.25, 2.55, 3.1, 3.69, 'GALERÍA CASA CUADRADA', { fondo: 0x241f1e, tinta: 0xd9d2c4 });
  aviso('frente', 50.45, 50.95, 2.1, 2.45, 3.71, 'Carrera 7', { fondo: 0x161616, tinta: 0xe0e0e0 });

  // ---- garage entrance and low podium on the right
  caja(54.1, 57.6, 0, Y0, 9, 17.6, 'concreto', 0xc4beb2);
  caja(56.9, 57.6, 0, Y0, 3.4, 9, 'concreto', 0xcfcabf);
  pano('der', 3.76, 9, 0, Y0, 51.23, 'concreto', 0xcfcabf);
  pano('frente', 51.2, 56.9, 0, 1.75, 8.95, 'metal', 0x1d1c1c);
  for (let i = 1; i < 8; i++) pano('frente', 51.2 + i * 0.71, 51.24 + i * 0.71, 0, 1.75, 8.93, 'metal', 0x3a3938);
  caja(51.2, 56.9, 1.75, 2.5, 8.5, 9, 'liso', 0xcdc7ba);
  ventana('frente', 51.25, 56.85, 2.5, 3.18, 8.9, { vidrio: 0x23282d, marco: 0x1a1a1a, nx: 3, ny: 1 });

  const podio = redondear([[54.0, 3.1], [57.65, 3.1, 1.2, 4], [57.65, 17.6], [54.0, 17.6]]);
  for (let j = 0; j < podio.length - 1; j++) muro(podio[j], podio[j + 1], Y0, Y0 + HB, 'liso', BLANCO);
  tapa(podio, [55.5, 10], Y0, 'liso', SOF);
  tapa(podio, [55.5, 10], Y0 + HB - 0.05, 'concreto', TECHO);
  for (let i = 0; i < 3; i++) pano('frente', 54.95 + i * 0.75, 54.99 + i * 0.75, Y0, Y0 + HB, 3.08, 'liso', JUNTA);
  for (let i = 0; i < 12; i++) pano('der', 5 + i * 1.05, 5.04 + i * 1.05, Y0, Y0 + HB, 57.67, 'liso', JUNTA);
  baranda('frente', 54.4, 56.9, Y0 + HB - 0.05, 3.5, { alto: 1.5, color: 0x1c1c1c, cada: 0.25 });
  baranda('der', 4.2, 17.3, Y0 + HB - 0.05, 57.4, { alto: 1.5, color: 0x1c1c1c, cada: 0.3 });

  // white downpipe on the tower's right side
  caja(54.28, 54.42, Y0 + HB - 0.05, yTop, 12.5, 12.64, 'metal', 0xe2e1de);
}
