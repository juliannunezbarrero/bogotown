export const medidas = { ancho: 10.0, fondo: 15.3, alto: 8.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe0e3ec, MOLDURA = 0xd2d3d0, JUNTA = 0xa4aab8;
  const AZUL = 0x1d2942, AZUL2 = 0x26344f, NEGRO = 0x15181b;
  const OSCURO = 0x2b3238, PERSIANA = 0xa9b9b6, VID = 0x46535c;
  const F = 2.4;      // white facade plane, behind the glazed front
  const B = 15.15;    // back plane

  // ---------- main volume ----------
  caja(0, 10, 0, 7.95, F, B, 'liso', BLANCO);
  techo(0.15, 9.85, F + 0.2, B - 0.15, 7.965, 'concreto', 0x8f8d88);
  // parapets
  caja(0, 0.15, 7.95, 8.15, F, B, 'liso', BLANCO);
  caja(9.85, 10, 7.95, 8.15, F, B, 'liso', BLANCO);
  caja(0.15, 9.85, 7.95, 8.15, B - 0.15, B, 'liso', BLANCO);
  // stepped front cornice
  caja(0, 10, 7.66, 7.8, F - 0.08, F, 'liso', BLANCO);
  caja(0, 10, 7.8, 8.02, F - 0.18, F, 'liso', MOLDURA);
  caja(0, 10, 8.02, 8.3, F - 0.3, F + 0.2, 'liso', MOLDURA);

  // ---------- upper windows ----------
  const y2a = 3.32, y2b = 5.0, y3a = 6.45, y3b = 7.42;
  const piso2 = [[1.15, 4.05], [6.1, 9.0]];
  const piso3 = [[1.22, 3.22], [4.36, 5.74], [6.84, 8.9]];

  // horizontal grooves, interrupted at the windows
  for (let k = 0; k < 12; k++) {
    const y = 3.5 + k * 0.36;
    if (y > 7.6) break;
    let huecos = [];
    if (y > y2a - 0.12 && y < y2b + 0.14) huecos = piso2;
    else if (y > y3a - 0.14 && y < y3b + 0.04) huecos = piso3;
    let x = 0;
    for (const h of huecos) {
      pano('frente', x, h[0], y, y + 0.025, F - 0.008, 'liso', JUNTA);
      x = h[1];
    }
    pano('frente', x, 10, y, y + 0.025, F - 0.008, 'liso', JUNTA);
  }

  // second floor: large windows with thin security grid
  for (const [a, b] of piso2) {
    const m = (a + b) / 2;
    ventana('frente', a, m, y2a, y2b, F, {vidrio: OSCURO, marco: NEGRO, grosor: 0.06});
    ventana('frente', m, b, y2a, y2b, F, {vidrio: VID, marco: NEGRO, grosor: 0.06});
    for (let i = 1; i < 10; i++) {
      if (i === 5) continue;
      const x = a + (b - a) * i / 10;
      caja(x - 0.009, x + 0.009, y2a, y2b, F - 0.05, F, 'metal', NEGRO);
    }
    for (let j = 1; j < 5; j++) {
      const y = y2a + (y2b - y2a) * j / 5;
      caja(a, b, y - 0.009, y + 0.009, F - 0.05, F, 'metal', NEGRO);
    }
    caja(a - 0.15, b + 0.15, y2b + 0.02, y2b + 0.12, F - 0.15, F, 'liso', MOLDURA);
    caja(a - 0.3, b + 0.2, y2a - 0.12, y2a - 0.01, F - 0.18, F, 'liso', MOLDURA);
  }

  // third floor: sliding windows with blinds
  const hoja = (a, b, c) => ventana('frente', a, b, y3a, y3b, F, {vidrio: c, marco: NEGRO, grosor: 0.05});
  hoja(1.22, 2.22, PERSIANA);
  hoja(2.22, 3.22, PERSIANA);
  hoja(4.36, 4.62, OSCURO);
  hoja(4.62, 4.94, PERSIANA);
  hoja(4.94, 5.54, PERSIANA);
  hoja(5.54, 5.74, OSCURO);
  hoja(6.84, 7.84, OSCURO);
  hoja(7.84, 8.9, PERSIANA);
  for (const [a, b] of [[1.22, 2.22], [2.22, 3.22], [4.62, 4.94], [4.94, 5.54], [7.84, 8.9]]) {
    for (let j = 1; j < 9; j++) {
      const y = y3a + 0.05 + (y3b - y3a - 0.1) * j / 9;
      pano('frente', a + 0.06, b - 0.06, y, y + 0.012, F - 0.03, 'liso', 0x84938f);
    }
  }
  for (const [a, b] of piso3) {
    caja(a - 0.2, b + 0.15, y3a - 0.13, y3a - 0.01, F - 0.18, F, 'liso', MOLDURA);
  }

  // corner blocks between second and third floor
  for (const [a, b] of [[0, 0.62], [9.48, 10]]) {
    caja(a, b, 5.1, 5.62, F - 0.12, F, 'liso', BLANCO);
    caja(a, b, 5.62, 5.7, F - 0.17, F, 'liso', MOLDURA);
  }

  // ---------- glazed ground-floor front ----------
  caja(0.08, 4.2, 0, 3.0, 0, F, 'liso', AZUL);
  caja(5.72, 9.92, 0, 3.0, 0, F, 'liso', AZUL);
  caja(4.2, 5.72, 2.42, 3.0, 0, 0.15, 'liso', AZUL);
  caja(0, 10, 2.98, 3.15, -0.1, F, 'metal', AZUL2);
  // glazed roof with beams
  for (let i = 0; i < 6; i++) {
    const a = 0.12 + i * 1.64;
    techo(a, a + 1.54, 0.1, F - 0.2, 3.162, 'vidrio', 0x6f7f8a);
  }

  // posts and transom beam
  for (const [a, b] of [[0, 0.14], [4.08, 4.24], [5.68, 5.84], [7.67, 7.82], [9.86, 10]]) {
    caja(a, b, 0, 3.0, -0.08, 0.08, 'metal', AZUL2);
  }
  caja(0.14, 9.86, 2.4, 2.5, -0.07, 0, 'metal', AZUL2);

  // glazing bays: main panes, transoms, solid base panels
  const bahias = [[0.14, 2.11, 3], [2.11, 4.08, 3], [5.84, 7.67, 4], [7.82, 9.86, 4]];
  for (const [a, b, n] of bahias) {
    ventana('frente', a, b, 0.8, 2.4, 0, {vidrio: VID, marco: AZUL2, grosor: 0.045, saliente: 0.05, nx: n, ny: 2});
    ventana('frente', a, b, 2.5, 2.98, 0, {vidrio: 0x56636c, marco: AZUL2, grosor: 0.04, saliente: 0.05, nx: n, ny: 1});
    caja(a, b, 0, 0.1, -0.05, 0, 'metal', AZUL2);
    caja(a, b, 0.7, 0.8, -0.05, 0, 'metal', AZUL2);
    const m = (a + b) / 2;
    caja(m - 0.025, m + 0.025, 0.1, 0.7, -0.03, 0, 'metal', AZUL2);
  }
  ventana('frente', 4.24, 5.68, 2.5, 2.98, 0, {vidrio: 0x56636c, marco: AZUL2, grosor: 0.04, saliente: 0.05, nx: 3, ny: 1});

  // sides of the glazed front
  ventana('izq', 0.12, F - 0.05, 0.8, 2.4, 0.08, {vidrio: VID, marco: AZUL2, grosor: 0.05, saliente: 0.05, nx: 4, ny: 2});
  ventana('izq', 0.12, F - 0.05, 2.5, 2.96, 0.08, {vidrio: VID, marco: AZUL2, grosor: 0.05, saliente: 0.05, nx: 4, ny: 1});
  ventana('der', 0.12, F - 0.05, 0.8, 2.4, 9.92, {vidrio: VID, marco: AZUL2, grosor: 0.05, saliente: 0.05, nx: 4, ny: 2});
  ventana('der', 0.12, F - 0.05, 2.5, 2.96, 9.92, {vidrio: VID, marco: AZUL2, grosor: 0.05, saliente: 0.05, nx: 4, ny: 1});

  // ---------- recessed entrance ----------
  caja(4.2, 5.72, 0, 0.05, 0, F, 'concreto', 0x9a9791);
  techo(4.24, 4.5, 0.05, F - 0.1, 0.057, 'liso', 0xe4e4e0);
  techo(4.6, 5.65, 0.75, 1.4, 0.06, 'liso', 0x1c2529);
  ventana('der', 0.2, F - 0.15, 0.8, 2.4, 4.2, {vidrio: VID, marco: AZUL2, grosor: 0.05, saliente: 0.03, nx: 3, ny: 2});
  ventana('izq', 0.2, F - 0.15, 0.8, 2.4, 5.72, {vidrio: VID, marco: AZUL2, grosor: 0.05, saliente: 0.03, nx: 3, ny: 2});
  caja(4.2, 4.72, 0.05, 2.98, F - 0.06, F, 'liso', AZUL2);
  pano('frente', 4.82, 5.62, 0.05, 2.4, F - 0.02, 'vidrio', 0x20262b);
  caja(4.72, 4.82, 0.05, 2.5, F - 0.1, F, 'liso', 0xe6e6e2);
  caja(5.62, 5.72, 0.05, 2.5, F - 0.1, F, 'liso', 0xe6e6e2);
  caja(4.82, 5.62, 2.4, 2.5, F - 0.1, F, 'liso', 0xe6e6e2);

  // secondary glazed door detail and alarm notice
  caja(6.36, 6.4, 1.25, 1.65, -0.1, 0, 'metal', 0x9aa0a4);
  aviso('frente', 5.88, 6.2, 2.03, 2.36, -0.07, 'PROSEGUR', {fondo: 0xe9a51c, tinta: 0x1a1a1a});

  // ---------- round projecting sign ----------
  const cy = 3.0, cz = -0.52, r = 0.38, xa = 5.65, xb = 5.87, N = 20;
  caja(5.73, 5.79, 2.96, 3.04, -0.2, 0, 'metal', NEGRO);
  const pt = (i) => {
    const t = Math.PI * 2 * i / N;
    return [cy + r * Math.sin(t), cz + r * Math.cos(t)];
  };
  for (let i = 0; i < N; i++) {
    const p = pt(i), q = pt(i + 1);
    cuad([xa, p[0], p[1]], [xb, p[0], p[1]], [xb, q[0], q[1]], [xa, q[0], q[1]], 'metal', 0x3a3a3c);
  }
  for (const x of [xa, xb]) {
    for (let i = 0; i < N / 2; i++) {
      const t0 = -Math.PI / 2 + Math.PI * i / (N / 2);
      const t1 = -Math.PI / 2 + Math.PI * (i + 1) / (N / 2);
      const h0 = r * Math.sin(t0), w0 = r * Math.cos(t0);
      const h1 = r * Math.sin(t1), w1 = r * Math.cos(t1);
      cuad([x, cy + h0, cz - w0], [x, cy + h0, cz + w0], [x, cy + h1, cz + w1], [x, cy + h1, cz - w1], 'liso', 0xd0d3d3);
    }
  }
  aviso('izq', cz - 0.26, cz + 0.26, cy - 0.13, cy + 0.13, xa - 0.01, 'TRES', {fondo: 0xd0d3d3, tinta: 0x22282c});
  aviso('der', cz - 0.26, cz + 0.26, cy - 0.13, cy + 0.13, xb + 0.01, 'TRES', {fondo: 0xd0d3d3, tinta: 0x22282c});

  // ---------- back facade (inferred) ----------
  for (const [a, b] of [[1.2, 3.2], [4.3, 5.7], [6.8, 8.8]]) {
    ventana('fondo', a, b, 3.9, 5.1, B, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
    ventana('fondo', a, b, 6.4, 7.4, B, {vidrio: PERSIANA, marco: NEGRO, nx: 2, ny: 1});
    caja(a - 0.1, b + 0.1, 3.8, 3.89, B, B + 0.1, 'liso', MOLDURA);
    caja(a - 0.1, b + 0.1, 6.3, 6.39, B, B + 0.1, 'liso', MOLDURA);
  }
  ventana('fondo', 1.2, 3.2, 1.0, 2.3, B, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
  ventana('fondo', 6.8, 8.8, 1.0, 2.3, B, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
  caja(4.5, 5.5, 0, 2.2, B, B + 0.05, 'metal', AZUL2);
}
