export const medidas = { ancho: 10, fondo: 17.2, alto: 6.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x26272b, NEGRO2 = 0x17181b, LADRILLO = 0xa8744f, CONC = 0x96948d;
  const MURO = 0xa9a59b, VID = 0x5d6f73, MARCO = 0x2a2c2e, BANDA = 0xc3c8c4;
  const OXIDO = 0x4a2d24, BRONCE = 0x80623a, BRONCE2 = 0x5f4829, PIEDRA = 0x45443f;

  // ---------- Main body and roof ----------
  caja(0, 10, 0, 5.85, 1.4, 17.2, 'concreto', MURO);
  techo(0.2, 9.8, 1.5, 17.0, 5.87, 'concreto', 0x77766f);
  caja(0, 0.2, 5.85, 6.2, 1.5, 17.2, 'concreto', MURO);
  caja(9.8, 10, 5.85, 6.2, 1.5, 17.2, 'concreto', MURO);
  caja(0.2, 9.8, 5.85, 6.2, 17.0, 17.2, 'concreto', MURO);
  // Skylights and roof equipment
  for (let i = 0; i < 3; i++) {
    const z = 5 + i * 3.4;
    caja(3.4, 6.6, 5.85, 6.08, z, z + 1.5, 'metal', 0x5b5e60);
    techo(3.5, 6.5, z + 0.1, z + 1.4, 6.1, 'vidrio', 0x7d9298);
  }
  caja(7.8, 8.8, 5.85, 6.5, 13.2, 14.1, 'metal', 0xb0b2b0);

  // ---------- Left bay: black cladding over tall shop window ----------
  caja(0, 3.3, 4.15, 6.2, 0.15, 1.5, 'liso', NEGRO);
  caja(0, 0.35, 0, 4.15, 0.15, 1.4, 'liso', NEGRO);
  caja(0.35, 3.3, 0, 4.15, 0.32, 1.4, 'liso', NEGRO2);
  for (const y of [4.55, 4.96, 5.37, 5.78]) {
    caja(0, 3.3, y, y + 0.025, 0.13, 0.16, 'liso', 0x0f1012);
  }
  caja(0, 3.3, 6.12, 6.2, 0.1, 0.2, 'metal', NEGRO2);
  ventana('frente', 0.35, 3.3, 0.2, 2.45, 0.32, {vidrio: VID, marco: MARCO, grosor: 0.05, nx: 3, ny: 1});
  caja(0.35, 3.3, 2.45, 2.65, 0.26, 0.34, 'liso', BANDA);
  ventana('frente', 0.35, 3.3, 2.65, 4.15, 0.32, {vidrio: VID, marco: MARCO, grosor: 0.05, nx: 3, ny: 1});

  // ---------- Brick portal: wide pier and lintel over the entrance ----------
  caja(3.3, 4.6, 0, 5.95, 0, 1.4, 'ladrillo', LADRILLO);
  caja(4.6, 5.75, 4.5, 5.95, 0, 1.4, 'ladrillo', LADRILLO);
  caja(3.25, 5.75, 5.95, 6.2, -0.05, 1.5, 'liso', NEGRO);

  // ---------- Recessed entrance ----------
  caja(4.6, 5.75, 0, 0.05, 0.05, 1.4, 'concreto', 0x8b8880);
  ventana('frente', 4.6, 5.75, 2.5, 4.5, 1.4, {vidrio: VID, marco: MARCO, grosor: 0.06});
  ventana('frente', 4.6, 5.75, 0.05, 2.45, 1.4, {vidrio: 0x7f9698, marco: 0x1b1c1e, grosor: 0.1});
  caja(4.8, 4.84, 0.9, 1.5, 1.27, 1.41, 'metal', 0xb8babb);
  aviso('frente', 5.02, 5.36, 1.5, 1.66, 1.32, 'ABIERTO', {fondo: 0x2f6187, tinta: 0xffffff});

  // ---------- Exposed concrete fin, taller than the roofline ----------
  caja(5.75, 6.3, 0, 6.6, -0.35, 1.5, 'concreto', CONC);

  // ---------- Right bay: sign panel, shop window and brick pier ----------
  caja(6.3, 10, 4.45, 6.2, -0.05, 1.5, 'liso', NEGRO);
  for (const x of [7.53, 8.76]) {
    caja(x, x + 0.02, 4.45, 6.2, -0.06, -0.04, 'liso', 0x141517);
  }
  caja(6.3, 10, 6.13, 6.2, -0.09, 0.05, 'metal', NEGRO2);
  caja(6.3, 9.0, 0, 4.45, 0.35, 1.4, 'liso', NEGRO2);
  caja(9.0, 10, 0, 4.45, 0, 1.4, 'ladrillo', LADRILLO);
  ventana('frente', 6.3, 9.0, 0.2, 2.6, 0.35, {vidrio: VID, marco: MARCO, grosor: 0.05, nx: 2, ny: 1});
  caja(6.3, 9.0, 2.6, 2.8, 0.29, 0.37, 'liso', BANDA);
  ventana('frente', 6.3, 9.0, 2.8, 4.45, 0.35, {vidrio: VID, marco: MARCO, grosor: 0.05, nx: 2, ny: 1});

  // Logo
  aviso('frente', 7.35, 9.15, 5.68, 6.0, -0.075, 'GALERÍA', {fondo: NEGRO, tinta: 0xe9e9e6});
  aviso('frente', 6.8, 9.4, 4.96, 5.68, -0.075, 'rattan', {fondo: NEGRO, tinta: 0xffffff});
  aviso('frente', 7.6, 8.7, 4.7, 4.95, -0.075, 'desde 1979', {fondo: NEGRO, tinta: 0xd8d8d4});

  // ---------- Hanging blade banner on the brick pier ----------
  caja(4.28, 4.32, 5.0, 5.04, -0.72, 0.02, 'metal', 0x1a1a1a);
  caja(4.28, 4.32, 3.08, 3.12, -0.72, 0.02, 'metal', 0x1a1a1a);
  caja(4.285, 4.315, 3.1, 5.02, -0.68, -0.14, 'liso', 0x1d1d20);
  const letras = 'GALERIA RATTAN';
  for (let i = 0; i < letras.length; i++) {
    if (letras[i] === ' ') continue;
    const y = 4.84 - i * 0.123;
    aviso('izq', -0.51, -0.31, y - 0.06, y + 0.06, 4.27, letras[i], {fondo: 0x1d1d20, tinta: 0xe2e0d8});
    aviso('der', -0.51, -0.31, y - 0.06, y + 0.06, 4.33, letras[i], {fondo: 0x1d1d20, tinta: 0xe2e0d8});
  }

  // ---------- Seated Buddha on the black cladding ----------
  const N = 10;
  const anillos = (cx, cz, perfil, color) => {
    // perfil: [y, radiusX, radiusZ]
    for (let k = 0; k < perfil.length - 1; k++) {
      const [ya, ra, sa] = perfil[k], [yb, rb, sb] = perfil[k + 1];
      for (let i = 0; i < N; i++) {
        const t0 = i * 2 * Math.PI / N, t1 = (i + 1) * 2 * Math.PI / N;
        cuad(
          [cx + ra * Math.cos(t0), ya, cz + sa * Math.sin(t0)],
          [cx + ra * Math.cos(t1), ya, cz + sa * Math.sin(t1)],
          [cx + rb * Math.cos(t1), yb, cz + sb * Math.sin(t1)],
          [cx + rb * Math.cos(t0), yb, cz + sb * Math.sin(t0)],
          'liso', color);
      }
    }
  };
  const bx = 2.05, bz = -0.12;
  caja(bx - 0.35, bx + 0.35, 4.24, 4.34, -0.35, 0.16, 'liso', BRONCE2);
  caja(bx - 0.12, bx + 0.12, 4.3, 5.4, -0.1, 0.16, 'liso', BRONCE2);
  anillos(bx, bz, [[4.24, 0.38, 0.24], [4.32, 0.52, 0.3], [4.42, 0.5, 0.29], [4.52, 0.36, 0.24], [4.72, 0.42, 0.26]], BRONCE2);
  anillos(bx, bz, [[4.66, 0.4, 0.26], [4.76, 0.6, 0.34], [4.88, 0.56, 0.32], [4.97, 0.3, 0.2]], BRONCE);
  anillos(bx, bz, [[4.9, 0.27, 0.18], [5.15, 0.26, 0.18], [5.4, 0.33, 0.19], [5.52, 0.24, 0.15], [5.57, 0.09, 0.09]], BRONCE);
  anillos(bx, bz, [[5.54, 0.09, 0.09], [5.62, 0.14, 0.14], [5.75, 0.155, 0.15], [5.86, 0.11, 0.11], [5.9, 0.06, 0.06], [5.97, 0.04, 0.04], [6.0, 0.005, 0.005]], BRONCE2);
  // Extended knee, arms and hands
  anillos(bx + 0.48, bz, [[4.7, 0.12, 0.14], [4.78, 0.27, 0.2], [4.88, 0.24, 0.18], [4.94, 0.04, 0.04]], BRONCE);
  for (const s of [-1, 1]) {
    anillos(bx + s * 0.33, bz - 0.02, [[4.84, 0.08, 0.1], [5.1, 0.11, 0.12], [5.38, 0.1, 0.11], [5.47, 0.03, 0.04]], BRONCE);
  }
  caja(bx - 0.27, bx + 0.27, 4.9, 5.0, bz - 0.27, bz, 'liso', BRONCE);

  // ---------- Low steel planters with stones and plants ----------
  const jardinera = (a, b) => {
    caja(a, b, 0, 0.2, -0.5, -0.45, 'metal', OXIDO);
    caja(a, a + 0.05, 0, 0.2, -0.45, 0.35, 'metal', OXIDO);
    caja(b - 0.05, b, 0, 0.2, -0.45, 0, 'metal', OXIDO);
    const n = Math.floor((b - a - 0.3) / 0.3);
    for (let i = 0; i < n; i++) {
      const x = a + 0.12 + i * 0.3, h = 0.2 + ((i * 7) % 5) * 0.03;
      const z = -0.4 + ((i * 3) % 4) * 0.05;
      if (i % 3 === 1) {
        for (let k = 0; k < 4; k++) {
          const dx = (k - 1.5) * 0.09;
          cuad([x + 0.08, 0.1, z + 0.1], [x + 0.14, 0.1, z + 0.12],
            [x + 0.13 + dx, 0.42 + (k % 2) * 0.1, z + 0.08], [x + 0.1 + dx, 0.42 + (k % 2) * 0.1, z + 0.06],
            'liso', k % 2 ? 0x56693a : 0x6f7f45);
        }
      } else {
        caja(x, x + 0.21, 0.08, h + 0.02, z, z + 0.2, 'concreto', i % 2 ? 0x9b8e78 : 0x7c7568);
      }
    }
  };
  caja(0.35, 3.3, 0, 0.14, -0.45, 0.33, 'liso', 0x4b4033);
  caja(3.3, 4.0, 0, 0.14, -0.45, 0.02, 'liso', 0x4b4033);
  jardinera(0.35, 4.05);
  caja(6.8, 9.0, 0, 0.14, -0.45, 0.36, 'liso', 0x4b4033);
  caja(9.0, 9.85, 0, 0.14, -0.45, 0.02, 'liso', 0x4b4033);
  jardinera(6.8, 9.9);

  // ---------- Stone guardian lions beside the entrance ----------
  const leon = (x, zf) => {
    caja(x, x + 0.4, 0, 0.12, -0.6, zf, 'concreto', PIEDRA);
    caja(x + 0.07, x + 0.33, 0.12, 0.38, -0.36, -0.06, 'concreto', PIEDRA);
    caja(x + 0.09, x + 0.31, 0.3, 0.52, -0.44, -0.16, 'concreto', PIEDRA);
    caja(x + 0.08, x + 0.15, 0.12, 0.38, -0.52, -0.42, 'concreto', PIEDRA);
    caja(x + 0.25, x + 0.32, 0.12, 0.38, -0.52, -0.42, 'concreto', PIEDRA);
    caja(x + 0.08, x + 0.32, 0.36, 0.42, -0.52, -0.3, 'concreto', PIEDRA);
    caja(x + 0.06, x + 0.34, 0.42, 0.68, -0.56, -0.28, 'concreto', 0x4d4c46);
    caja(x + 0.12, x + 0.28, 0.45, 0.55, -0.62, -0.55, 'concreto', PIEDRA);
  };
  leon(4.12, 0.02);
  leon(6.32, 0.36);

  // ---------- Back facade (inferred) ----------
  rejilla(0.6, 9.4, 3.3, 5.1, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 17.2 - 0.07, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }, {margenX: 0.3, margenY: 0.1});
  ventana('fondo', 0.9, 3.7, 0.9, 2.4, 17.13, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  ventana('fondo', 6.3, 9.1, 0.9, 2.4, 17.13, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  pano('fondo', 4.5, 5.5, 0, 2.2, 17.195, 'metal', 0x4a4d4f);
}
