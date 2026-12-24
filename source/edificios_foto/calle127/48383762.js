export const medidas = { ancho: 6.5, fondo: 26.3, alto: 6.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 6.5;
  const NEGRO = 0x24262a, PIEDRA = 0x5b4a43, JUNTA = 0x3f332e;
  const BLANCO = 0xe6e7e5, COSTURA = 0xc3c6c6, GRIS = 0x8f9192;
  const MURO = 0xc9c6bf, VIDRIO = 0x4c5a62, CUBIERTA = 0x9a9c9b;

  // ---------- Showroom body ----------
  caja(0, W, 0, 3.95, 0.2, 9.9, 'liso', 0x3a3b3e);
  // side party walls
  pano('izq', 0.6, 9.9, 0, 3.95, -0.0, 'concreto', MURO);
  pano('der', 0.6, 9.9, 0, 3.95, W, 'concreto', MURO);

  // ---------- Facade: stone pier and plinth ----------
  caja(0, 0.62, 0, 3.6, 0, 0.25, 'liso', PIEDRA);
  caja(0, 0.62, 3.6, 3.9, 0.04, 0.25, 'metal', NEGRO);
  caja(0.62, W, 0, 0.68, 0, 0.25, 'liso', PIEDRA);
  caja(0.62, W, 0.68, 0.74, -0.03, 0.25, 'liso', 0x463933);
  // stone cladding joints
  for (let y = 0.6; y < 3.5; y += 0.6) {
    pano('frente', 0, 0.62, y - 0.008, y + 0.008, -0.006, 'liso', JUNTA);
  }
  for (let x = 1.22; x < 6.4; x += 0.6) {
    pano('frente', x - 0.008, x + 0.008, 0, 0.68, -0.006, 'liso', JUNTA);
  }

  // ---------- Dark steel posts and transom ----------
  const postes = [0.62, 3.42, 6.36];
  for (const x of postes) {
    caja(x, x + 0.14, 0.74, 3.9, 0.02, 0.25, 'metal', NEGRO);
  }
  caja(0.62, W, 3.0, 3.1, 0.03, 0.25, 'metal', NEGRO);

  // ---------- Display windows ----------
  const vanos = [[0.76, 3.42], [3.56, 6.36]];
  for (const [a, b] of vanos) {
    ventana('frente', a, b, 0.74, 3.0, 0.19, {
      vidrio: VIDRIO, marco: NEGRO, grosor: 0.05, saliente: 0.05, nx: 2, ny: 1
    });
    // clerestory behind vertical bars
    pano('frente', a, b, 3.1, 3.9, 0.18, 'vidrio', 0x9aa7ae);
    const n = 13;
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      caja(x - 0.02, x + 0.02, 3.1, 3.9, 0.07, 0.11, 'metal', NEGRO);
    }
    caja(a, b, 3.68, 3.73, 0.06, 0.12, 'metal', NEGRO);
  }

  // ---------- Eave: soffit and dark fascia beam ----------
  caja(0, W, 3.88, 3.98, -0.9, 0.3, 'metal', 0x4a4c4f);
  caja(0, W, 3.8, 4.1, -0.98, -0.84, 'metal', NEGRO);
  for (const x of [0.02, 1.7, 3.44, 5.0, 6.38]) {
    caja(x, x + 0.08, 3.78, 3.9, -0.86, 0.2, 'metal', NEGRO);
  }

  // ---------- Curved white metal roof (axis parallel to the street) ----------
  const zA = -0.9, zB = 9.9, zc = 4.5, r = 5.4, N = 16;
  const alt = z => 4.08 + 1.5 * (1 - Math.pow((z - zc) / r, 2));
  for (let i = 0; i < N; i++) {
    const z0 = zA + (zB - zA) * i / N;
    const z1 = zA + (zB - zA) * (i + 1) / N;
    const y0 = alt(z0), y1 = alt(z1);
    inclinado(0, 2.7, y0, z0, y1, z1, 'metal', BLANCO);
    inclinado(2.7, 3.5, y0, z0, y1, z1, 'metal', GRIS);
    inclinado(3.5, W, y0, z0, y1, z1, 'metal', BLANCO);
    // standing seams
    for (let k = 1; k < 13; k++) {
      const x = k * 0.5;
      inclinado(x - 0.018, x + 0.018, y0 + 0.02, z0, y1 + 0.02, z1, 'metal',
        (x > 2.7 && x < 3.5) ? 0x7b7d7e : COSTURA);
    }
    // gable ends and dark edge trim
    for (const x of [0, W]) {
      cuad([x, 3.9, z0], [x, 3.9, z1], [x, y1, z1], [x, y0, z0], 'liso', 0xb9bab8);
      const xt = x === 0 ? 0.004 : W - 0.004;
      const xi = x === 0 ? 0.08 : W - 0.08;
      cuad([xt, y0 + 0.025, z0], [xt, y1 + 0.025, z1],
           [xi, y1 + 0.025, z1], [xi, y0 + 0.025, z0], 'metal', 0x6a6c6e);
    }
  }

  // ---------- AUTOREAL sign rising behind the vault crest ----------
  caja(3.1, W, 5.2, 6.38, 5.0, 5.3, 'liso', 0x2b2c30);
  caja(3.1, W, 6.32, 6.4, 4.96, 5.34, 'metal', 0x3d3f43);
  aviso('frente', 4.0, 6.42, 5.68, 6.28, 4.98, 'AUTOREAL', { fondo: 0x2b2c30, tinta: 0xdcdedf });
  // angular silver emblem
  cuad([3.28, 5.74, 4.97], [3.42, 5.74, 4.97], [3.66, 6.2, 4.97], [3.54, 6.2, 4.97], 'metal', 0xdcdedf);
  cuad([3.54, 6.2, 4.97], [3.66, 6.2, 4.97], [3.92, 5.74, 4.97], [3.78, 5.74, 4.97], 'metal', 0xdcdedf);
  // rear braces of the sign
  for (const x of [3.3, 4.8, 6.2]) {
    cuad([x, 6.2, 5.3], [x + 0.08, 6.2, 5.3],
         [x + 0.08, alt(6.3), 6.3], [x, alt(6.3), 6.3], 'metal', NEGRO);
  }

  // ---------- Rear volumes following the lot, with side light well ----------
  const H = 4.1;
  caja(0, W, 0, H, 9.9, 17.3, 'concreto', MURO);
  caja(3.0, W, 0, H, 17.3, 20.9, 'concreto', MURO);
  caja(0.12, W, 0, H, 20.9, 26.2, 'concreto', MURO);
  techo(0.15, W - 0.15, 10.05, 17.15, H + 0.015, 'liso', CUBIERTA);
  techo(3.15, W - 0.15, 17.15, 21.05, H + 0.015, 'liso', CUBIERTA);
  techo(0.27, W - 0.15, 21.05, 26.05, H + 0.015, 'liso', CUBIERTA);

  // parapets
  const P = H + 0.3, CP = 0xb8b5ae;
  caja(0, 0.15, H, P, 9.9, 17.3, 'concreto', CP);
  caja(W - 0.15, W, H, P, 9.9, 26.2, 'concreto', CP);
  caja(0.15, 3.15, H, P, 17.15, 17.3, 'concreto', CP);
  caja(3.0, 3.15, H, P, 17.3, 20.9, 'concreto', CP);
  caja(0.12, 3.15, H, P, 20.9, 21.05, 'concreto', CP);
  caja(0.12, 0.27, H, P, 21.05, 26.2, 'concreto', CP);
  caja(0.27, W - 0.15, H, P, 26.05, 26.2, 'concreto', CP);

  // skylights on the rear roof
  for (const z of [12.0, 14.6, 22.8]) {
    caja(2.4, 4.1, H, H + 0.2, z, z + 1.1, 'metal', 0x77797a);
    techo(2.5, 4.0, z + 0.1, z + 1.0, H + 0.215, 'vidrio', 0x8fa0a8);
  }

  // light well openings
  ventana('fondo', 0.5, 2.5, 1.0, 2.6, 17.3, { vidrio: VIDRIO, marco: NEGRO, nx: 3 });
  ventana('izq', 18.1, 20.1, 1.0, 2.6, 3.0, { vidrio: VIDRIO, marco: NEGRO, nx: 3 });

  // back facade
  rejilla(0.5, 4.4, 1.0, 2.7, 2, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 26.2, { vidrio: VIDRIO, marco: NEGRO, nx: 2 });
  }, { margenX: 0.2, margenY: 0 });
  caja(4.9, 5.9, 0, 2.3, 26.18, 26.25, 'metal', 0x3a3c40);
  caja(0.12, W, 3.0, 3.12, 26.18, 26.26, 'concreto', CP);
}
