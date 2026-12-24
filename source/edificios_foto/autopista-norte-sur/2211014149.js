export const medidas = { ancho: 46.5, fondo: 5.5, alto: 5.48 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 46.5;
  const x0 = 0.2, x1 = 46.3, zb = 5.1;
  const BEIGE = 0xa3957f, BEIGE2 = 0x978973, BLANCO = 0xd3d4cf, ZOCALO = 0x85817a;
  const TECHO = 0xc3c6c2, JUNTA = 0xa9ada9, VIDRIO = 0x6f6a5e, OSCURO = 0x5b554b;
  const yAl = 3.8, yC = 5.4, zF = -0.45, zC = 2.525, zT = 5.5;

  // Long, low shed body
  caja(x0, x1, 0, 3.7, 0, zb, 'liso', BEIGE);

  // Plinth on all four sides
  caja(x0 - 0.05, x1 + 0.05, 0, 0.9, -0.06, 0, 'concreto', ZOCALO);
  caja(x0 - 0.05, x1 + 0.05, 0, 0.9, zb, zb + 0.06, 'concreto', ZOCALO);
  caja(x0 - 0.06, x0, 0, 0.9, 0, zb, 'concreto', ZOCALO);
  caja(x1, x1 + 0.06, 0, 0.9, 0, zb, 'concreto', ZOCALO);

  // Eaves slab and pale fascia / gutter
  caja(0, W, 3.66, yAl, zF, zT, 'liso', BLANCO);
  caja(0, W, 3.6, 3.86, zF - 0.1, zF, 'metal', 0xdadcd8);

  // Gabled metal roof
  inclinado(0, W, yAl, zF, yC, zC, 'metal', TECHO);
  inclinado(0, W, yAl, zT, yC, zC, 'metal', TECHO);
  for (const x of [0, W]) {
    cuad([x, yAl, zF], [x, yC, zC], [x, yAl, zT], [x, yAl, zC], 'liso', BEIGE2);
  }
  // Sheet seams
  const nJ = 42;
  for (let i = 1; i < nJ; i++) {
    const x = i * W / nJ;
    inclinado(x - 0.035, x + 0.035, yAl + 0.025, zF, yC + 0.025, zC, 'metal', JUNTA);
    inclinado(x - 0.035, x + 0.035, yAl + 0.025, zT, yC + 0.025, zC, 'metal', JUNTA);
  }
  // Ridge cap
  caja(0, W, yC - 0.08, yC + 0.08, zC - 0.16, zC + 0.16, 'metal', 0xd2d4d0);

  // Seven structural bays with pale posts
  const n = 7, paso = (x1 - x0) / n;
  for (let i = 0; i <= n; i++) {
    const c = Math.min(x1 - 0.11, Math.max(x0 + 0.11, x0 + i * paso));
    caja(c - 0.11, c + 0.11, 0, 3.68, -0.16, 0, 'liso', BLANCO);
    caja(c - 0.11, c + 0.11, 0, 3.68, zb, zb + 0.16, 'liso', BLANCO);
  }

  const puerta = 3;
  for (let i = 0; i < n; i++) {
    const a = x0 + i * paso + 0.2, b = x0 + (i + 1) * paso - 0.2;
    // Shadow line below the eaves
    pano('frente', a, b, 3.42, 3.64, -0.015, 'liso', OSCURO);
    // Continuous high glazing
    ventana('frente', a, b, 2.45, 3.4, 0, {vidrio: VIDRIO, marco: 0xb9b5a9, grosor: 0.06, nx: 6, ny: 1});
    ventana('fondo', a, b, 2.45, 3.4, zb, {vidrio: VIDRIO, marco: 0xb9b5a9, grosor: 0.06, nx: 4, ny: 1});

    if (i === puerta) {
      // Double metal service door
      const m = (a + b) / 2;
      caja(m - 1.6, m + 1.6, 0, 2.38, -0.1, 0, 'metal', 0xb7b8b2);
      pano('frente', m - 1.48, m - 0.03, 0.06, 2.28, -0.115, 'metal', 0x8d8f89);
      pano('frente', m + 0.03, m + 1.48, 0.06, 2.28, -0.115, 'metal', 0x8d8f89);
      caja(m - 0.2, m - 0.12, 0.95, 1.25, -0.17, -0.1, 'metal', 0x3d3d3b);
      caja(m + 0.12, m + 0.2, 0.95, 1.25, -0.17, -0.1, 'metal', 0x3d3d3b);
      pano('frente', a, m - 1.65, 0.95, 2.36, -0.012, 'liso', BEIGE2);
      pano('frente', m + 1.65, b, 0.95, 2.36, -0.012, 'liso', BEIGE2);
    } else {
      // Beige cladding with vertical joints
      pano('frente', a, b, 0.95, 2.36, -0.012, 'liso', i % 2 ? BEIGE2 : 0xa99b85);
      for (let k = 1; k < 6; k++) {
        const x = a + k * (b - a) / 6;
        caja(x - 0.02, x + 0.02, 0.9, 2.4, -0.035, 0, 'liso', 0x81755f);
      }
    }
  }

  // Horizontal rail under the glazing
  caja(x0, x1, 2.37, 2.45, -0.08, 0, 'liso', BLANCO);
  caja(x0, x1, 2.37, 2.45, zb, zb + 0.08, 'liso', BLANCO);

  // Plain end walls with one high window each
  ventana('izq', 1.3, 3.8, 2.45, 3.4, x0, {vidrio: VIDRIO, marco: 0xb9b5a9, nx: 3, ny: 1});
  ventana('der', 1.3, 3.8, 2.45, 3.4, x1, {vidrio: VIDRIO, marco: 0xb9b5a9, nx: 3, ny: 1});

  // Downpipes from the front gutter
  for (const i of [1, 3, 5]) {
    const x = x0 + i * paso + 0.18;
    caja(x - 0.05, x + 0.05, 0, 3.68, -0.14, -0.04, 'metal', 0xc4c6c1);
  }
}
