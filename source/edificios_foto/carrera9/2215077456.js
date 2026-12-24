export const medidas = { ancho: 10.9, fondo: 8.5, alto: 10.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xb8a57f, BASE = 0xa8977a, MARCO = 0x1d1f22, VID = 0x46525e;
  const LOSA = 2.75, AZOTEA = 8.6, PRETIL = 9.4;

  // ---------- helpers ----------
  const curva = (a, c, b, n) => {
    const r = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n, s = 1 - t;
      r.push([s * s * a[0] + 2 * s * t * c[0] + t * t * b[0],
              s * s * a[1] + 2 * s * t * c[1] + t * t * b[1]]);
    }
    return r;
  };
  const muros = (poli, y0, y1, mat, col) => {
    for (let i = 0; i < poli.length; i++) {
      const a = poli[i], b = poli[(i + 1) % poli.length];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
  };
  const tapa = (poli, y, mat, col) => {
    const o = poli[0];
    for (let i = 1; i + 2 < poli.length; i += 2) {
      const a = poli[i], b = poli[i + 1], c = poli[i + 2];
      cuad([o[0], y, o[1]], [a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], mat, col);
    }
  };

  // ---------- ground floor, set back under the overhang ----------
  const arcoPB = curva([0.6, 2.6], [0.6, 0.6], [1.9, 0.6], 8);
  muros([...arcoPB, [10.63, 0.6], [10.9, 6.2], [6.6, 6.1], [6.6, 8.5], [0.7, 8.42]],
    0, LOSA, 'concreto', BASE);
  caja(2.0, 10.5, 0, 8.5, 0.9, 6.0, 'concreto', BASE);

  // ---------- upper storeys with the rounded corner ----------
  const arco = curva([0.08, 2.2], [0, 0], [1.5, 0], 8);
  const planta = [...arco, [10.6, 0], [10.9, 6.2], [6.6, 6.1], [6.6, 8.5], [0.3, 8.4]];
  const partA = [...arco, [10.6, 0], [10.9, 6.2], [0.22, 6.1]];
  const partB = [[0.22, 6.1], [6.6, 6.1], [6.6, 8.5], [0.3, 8.4]];
  muros(planta, LOSA, PRETIL, 'concreto', MURO);
  tapa(partA, LOSA, 'concreto', 0x9a8d74);
  tapa(partB, LOSA, 'concreto', 0x9a8d74);
  tapa(partA, AZOTEA, 'concreto', 0x8d8a82);
  tapa(partB, AZOTEA, 'concreto', 0x8d8a82);

  // parapet: coping and inner face
  const dentro = planta.map(p => [p[0] + (5 - p[0]) * 0.03, p[1] + (4 - p[1]) * 0.035]);
  muros(dentro, AZOTEA, PRETIL, 'concreto', 0xa39273);
  for (let i = 0; i < planta.length; i++) {
    const j = (i + 1) % planta.length;
    const a = planta[i], b = planta[j], c = dentro[j], d = dentro[i];
    cuad([a[0], PRETIL, a[1]], [b[0], PRETIL, b[1]], [c[0], PRETIL, c[1]], [d[0], PRETIL, d[1]],
      'concreto', 0x9c8460);
  }

  // ---------- partial fourth storey, flush with the main facade ----------
  const px = 5.95, yF = 10.7, yB = 10.25, zB = 6.1;
  cuad([px, PRETIL, 0], [10.6, PRETIL, 0], [10.6, yF, 0], [px, yF, 0], 'concreto', MURO);
  cuad([px, AZOTEA, zB], [px, AZOTEA, 0], [px, yF, 0], [px, yB, zB], 'concreto', MURO);
  cuad([10.6, PRETIL, 0], [10.89, PRETIL, zB], [10.89, yB, zB], [10.6, yF, 0], 'concreto', MURO);
  cuad([10.89, AZOTEA, zB], [px, AZOTEA, zB], [px, yB, zB], [10.89, yB, zB], 'concreto', MURO);
  // light metal roof sloping to the back, with its fascia
  const rx = px - 0.18, rz = -0.1;
  cuad([rx, yF + 0.08, rz], [10.65, yF + 0.08, rz], [10.9, yB + 0.08, 6.2], [rx, yB + 0.08, 6.2],
    'metal', 0xb9c3cb);
  cuad([rx, yF, rz], [10.65, yF, rz], [10.9, yB, 6.2], [rx, yB, 6.2], 'metal', 0x9aa0a3);
  cuad([rx, yF - 0.04, rz], [rx, yF + 0.08, rz], [rx, yB + 0.08, 6.2], [rx, yB - 0.04, 6.2],
    'liso', 0xd5d8d8);
  cuad([rx, yF, rz], [10.65, yF, rz], [10.65, yF + 0.08, rz], [rx, yF + 0.08, rz],
    'liso', 0x8f8c84);
  ventana('izq', 1.3, 2.9, 9.55, 10.2, px, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});

  // ---------- main facade windows ----------
  const cols = [[1.45, 2.9], [3.85, 5.25], [6.35, 7.75], [8.85, 10.2]];
  // unpainted cement patch around the second window of the third storey
  pano('frente', 3.7, 5.4, 6.24, 7.96, -0.012, 'concreto', 0x969082);
  for (let i = 0; i < 4; i++) {
    const c = cols[i];
    const o = {vidrio: i === 0 ? 0x5d7186 : VID, marco: MARCO, nx: i === 0 ? 4 : 3, ny: 1, grosor: 0.06};
    ventana('frente', c[0], c[1], 3.85, 5.2, -0.015, o);
    ventana('frente', c[0], c[1], 6.4, 7.8, -0.015, o);
    if (i > 1) ventana('frente', c[0], c[1], 9.05, 10.25, -0.015, o);
    // sills
    caja(c[0] - 0.05, c[1] + 0.05, 3.77, 3.85, -0.07, 0.02, 'concreto', 0x9d8c6b);
    caja(c[0] - 0.05, c[1] + 0.05, 6.32, 6.4, -0.07, 0.02, 'concreto', 0x9d8c6b);
  }

  // ---------- left facade windows ----------
  const xi = z => 0.08 + (z - 2.2) * 0.22 / 6.2;
  const vi = (a, b, y0, y1, nx, ny) =>
    ventana('izq', a, b, y0, y1, xi(a) - 0.012, {vidrio: VID, marco: MARCO, nx, ny, grosor: 0.06});
  vi(2.6, 4.2, 6.35, 7.85, 2, 2);
  vi(6.1, 7.4, 6.35, 7.75, 2, 1);
  vi(2.6, 4.2, 3.8, 5.25, 3, 1);
  vi(6.1, 7.4, 3.95, 5.1, 2, 1);

  // ---------- back windows (inferred) ----------
  for (const y of [3.95, 6.5]) {
    for (const a of [1.4, 4.2]) {
      const b = a + 1.2;
      ventana('fondo', a, b, y, y + 1.15, 8.4 + 0.1 * (b - 0.3) / 6.3 + 0.004,
        {vidrio: VID, marco: MARCO, nx: 2, ny: 1, saliente: 0.02});
    }
    ventana('fondo', 8.1, 9.3, y, y + 1.15, 6.175, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }

  // ---------- ground floor openings ----------
  const cortina = (cara, a0, a1, p) => {
    pano(cara, a0, a1, 0.02, 2.4, p - 0.02, 'metal', 0x4a4d50);
    for (let k = 1; k < 10; k++) {
      pano(cara, a0, a1, k * 0.24, k * 0.24 + 0.03, p - 0.03, 'metal', 0x2f3235);
    }
    if (cara === 'frente') caja(a0 - 0.05, a1 + 0.05, 2.4, 2.6, p - 0.1, p + 0.02, 'metal', 0x35383b);
    else caja(p - 0.1, p + 0.08, 2.4, 2.6, a0 - 0.05, a1 + 0.05, 'metal', 0x35383b);
  };
  ventana('frente', 2.1, 4.4, 0.4, 2.45, 0.59, {vidrio: 0x39424a, marco: MARCO, nx: 3, ny: 1});
  ventana('frente', 4.8, 5.7, 0.03, 2.35, 0.59, {vidrio: 0x2f363c, marco: MARCO, nx: 1, ny: 2});
  cortina('frente', 6.1, 8.1, 0.6);
  cortina('frente', 8.45, 10.3, 0.6);
  cortina('izq', 3.1, 5.4, 0.6);
  ventana('izq', 6.2, 7.2, 0.03, 2.35, 0.65, {vidrio: 0x2f363c, marco: MARCO, nx: 1, ny: 2});

  // ---------- round "Rich's" signs ----------
  const logo = (cara, c, y, p) => {
    const punto = (u, v, q) => cara === 'frente' ? [c + u, y + v, q] : [q, y + v, c + u];
    const gajo = (r, g0, g1, n, q, col) => {
      for (let i = 0; i < n; i++) {
        const a = (g0 + (g1 - g0) * i / n) * Math.PI / 180;
        const b = (g0 + (g1 - g0) * (i + 1) / n) * Math.PI / 180;
        const ca = Math.max(0.01, Math.cos(a)) * r, cb = Math.max(0.01, Math.cos(b)) * r;
        cuad(punto(-ca, Math.sin(a) * r, q), punto(ca, Math.sin(a) * r, q),
             punto(cb, Math.sin(b) * r, q), punto(-cb, Math.sin(b) * r, q), 'liso', col);
      }
    };
    gajo(0.56, -90, 90, 12, p, 0x15151a);
    gajo(0.5, 12, 90, 6, p - 0.015, 0xf0a52a);
    gajo(0.5, -90, -52, 4, p - 0.015, 0xf0a52a);
    aviso(cara, c - 0.44, c + 0.44, y - 0.16, y + 0.17, p - 0.025, "Rich's", {fondo: 0x15151a, tinta: 0xffffff});
    aviso(cara, c - 0.32, c + 0.32, y - 0.34, y - 0.19, p - 0.025, 'BURGERS', {fondo: 0x15151a, tinta: 0xf0a52a});
  };
  logo('frente', 3.4, 3.35, -0.03);
  logo('izq', 1.9, 3.35, 0.05);

  // ---------- water tank on its brick base ----------
  caja(0.9, 2.5, AZOTEA, 9.75, 6.0, 7.6, 'ladrillo', 0x96604a);
  caja(0.82, 2.58, 9.75, 9.85, 5.92, 7.68, 'concreto', 0x8f8a80);
  const aro = (r) => {
    const q = [];
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;
      q.push([1.7 + r * Math.cos(a), 6.8 + r * Math.sin(a)]);
    }
    return q;
  };
  muros(aro(0.5), 9.85, 10.65, 'liso', 0x1c1e20);
  muros(aro(0.57), 10.65, 10.78, 'liso', 0x25282a);
  tapa(aro(0.57), 10.65, 'liso', 0x25282a);
  tapa(aro(0.57), 10.78, 'liso', 0x25282a);
  muros(aro(0.25), 10.78, 10.88, 'liso', 0x1c1e20);
  tapa(aro(0.25), 10.88, 'liso', 0x25282a);
}
