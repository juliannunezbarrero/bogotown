export const medidas = { ancho: 8.7, fondo: 24.4, alto: 7.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe9e8e4, W2 = 0xdcdad4, G = 0x2f4a38, GD = 0x3f5a45, ROSA = 0xe3cbc3;
  const CORT = 0xb8b5aa, OSC = 0x4a3532, TEJA = 0xb5674a, GRIS = 0x8f8f8a, NEGRO = 0x25282a;
  const soffit = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // ---------- Massing ----------
  caja(0, 4.25, 0, 5.35, 1.15, 7.8, 'liso', W);
  caja(4.25, 8.5, 0, 2.75, 1.45, 7.8, 'liso', W);
  caja(4.25, 8.5, 2.75, 5.35, 0.6, 7.8, 'liso', W);
  caja(2.1, 8.5, 0, 5.6, 7.8, 10.8, 'liso', W2);
  caja(0, 8.5, 0, 5.6, 10.8, 17.2, 'liso', W2);
  caja(0, 5.25, 0, 5.4, 17.2, 24.15, 'liso', W2);

  // Front roof slab with deep fascia and green flashing
  caja(0, 8.5, 5.35, 5.8, 0.33, 7.8, 'liso', W);
  soffit(0, 8.5, 0.33, 1.15, 5.348, W2);
  caja(0, 8.5, 5.8, 5.86, 0.3, 0.5, 'metal', GD);
  caja(0, 0.12, 5.8, 5.86, 0.5, 7.8, 'metal', GD);
  caja(8.38, 8.5, 5.8, 5.86, 0.5, 7.8, 'metal', GD);
  techo(0.12, 8.38, 0.5, 7.8, 5.815, 'concreto', GRIS);

  // Rear roofs and low parapets
  techo(2.1, 8.5, 7.8, 10.8, 5.615, 'concreto', GRIS);
  techo(0, 8.5, 10.8, 17.2, 5.615, 'concreto', GRIS);
  techo(0, 5.25, 17.2, 24.15, 5.415, 'concreto', GRIS);
  caja(0, 0.15, 5.6, 5.8, 10.8, 17.2, 'liso', W2);
  caja(8.35, 8.5, 5.6, 5.8, 7.8, 17.2, 'liso', W2);
  caja(5.25, 8.35, 5.6, 5.8, 17.05, 17.2, 'liso', W2);
  caja(0, 0.15, 5.4, 5.6, 17.2, 24.15, 'liso', W2);
  caja(5.1, 5.25, 5.4, 5.6, 17.2, 24.15, 'liso', W2);
  caja(0.15, 5.1, 5.4, 5.6, 24.0, 24.15, 'liso', W2);

  // ---------- Left bay: recessed staggered glazing ----------
  caja(0, 0.58, 0, 5.35, 0.7, 1.15, 'liso', W);
  caja(0.58, 4.25, 1.12, 1.24, 0.98, 1.15, 'liso', W);
  const xs = [0.6, 1.32, 2.05, 2.78, 3.52, 4.23];
  const impar = [1.25, 2.5, 3.6, 4.65];
  const par = [1.25, 2.05, 3.12, 4.2, 4.65];
  for (let i = 0; i < 5; i++) {
    const ys = i % 2 === 0 ? impar : par;
    const a = xs[i], b = xs[i + 1];
    for (let j = 0; j < ys.length - 1; j++) {
      ventana('frente', a, b, ys[j], ys[j + 1], 1.15,
        { vidrio: CORT, marco: G, grosor: 0.04, saliente: 0.07 });
      // pale curtain folds
      for (let k = 1; k < 5; k++) {
        const x = a + (b - a) * k / 5;
        pano('frente', x - 0.012, x + 0.012, ys[j] + 0.05, ys[j + 1] - 0.05, 1.105, 'liso', 0xd3d0c5);
      }
    }
  }
  caja(0.58, 4.25, 4.65, 4.71, 1.07, 1.15, 'metal', G);

  // Downlights under the eave
  for (const x of [1.45, 3.35]) caja(x - 0.08, x + 0.08, 5.24, 5.35, 0.65, 0.81, 'metal', NEGRO);
  caja(6.27, 6.43, 5.24, 5.35, 0.36, 0.46, 'metal', NEGRO);

  // ---------- Right bay: upper floor wall with recessed window ----------
  caja(4.25, 5.05, 2.75, 5.35, 0.45, 0.6, 'liso', W);
  caja(7.55, 8.5, 2.75, 5.35, 0.45, 0.6, 'liso', W);
  caja(5.05, 7.55, 2.75, 3.55, 0.45, 0.6, 'liso', W);
  caja(5.05, 7.55, 5.0, 5.35, 0.45, 0.6, 'liso', W);
  soffit(5.05, 7.55, 0.45, 0.6, 4.998, W2);
  caja(5.0, 7.6, 5.0, 5.05, 0.41, 0.45, 'liso', W);
  caja(4.25, 8.5, 2.75, 2.81, 0.42, 0.45, 'liso', W2);

  ventana('frente', 5.05, 5.48, 3.55, 5.0, 0.6, { vidrio: 0x6d7a78, marco: G, grosor: 0.06, nx: 2, ny: 4 });
  ventana('frente', 5.48, 7.12, 3.55, 5.0, 0.6, { vidrio: 0xa3a5a0, marco: G, grosor: 0.05 });
  ventana('frente', 7.12, 7.55, 3.55, 5.0, 0.6, { vidrio: 0x6d7a78, marco: G, grosor: 0.06, nx: 2, ny: 4 });
  for (let k = 1; k < 14; k++) {
    const x = 5.48 + 1.64 * k / 14;
    pano('frente', x - 0.015, x + 0.015, 3.62, 4.94, 0.555, 'liso', 0xc6c6c0);
  }
  // Low lattice guard: rails and crossed bars
  const HI = 0x76584a;
  caja(5.07, 7.53, 3.9, 3.93, 0.5, 0.53, 'metal', HI);
  caja(5.07, 7.53, 3.57, 3.6, 0.5, 0.53, 'metal', HI);
  const cr = [5.07, 5.48, 6.03, 6.57, 7.12, 7.53];
  for (let i = 0; i < 5; i++) {
    const a = cr[i], b = cr[i + 1];
    cuad([a, 3.58, 0.515], [a, 3.61, 0.515], [b, 3.92, 0.515], [b, 3.89, 0.515], 'metal', HI);
    cuad([a, 3.89, 0.51], [a, 3.92, 0.51], [b, 3.61, 0.51], [b, 3.58, 0.51], 'metal', HI);
  }

  // House number plate
  caja(6.48, 6.72, 2.86, 2.97, 0.43, 0.45, 'metal', 0x5f7a68);

  // ---------- Garage porch ----------
  caja(4.25, 4.5, 0, 2.75, 0.45, 1.45, 'liso', W);
  caja(8.25, 8.5, 0, 2.75, 0.45, 1.45, 'liso', W);
  pano('izq', 0.46, 1.44, 0.05, 2.74, 8.245, 'liso', ROSA);
  soffit(4.5, 8.25, 0.45, 1.45, 2.748, W2);
  caja(4.5, 8.25, 0, 0.05, 0.45, 1.45, 'ladrillo', TEJA);

  // Pink folding gate with dark vertical slots
  caja(4.5, 8.25, 0.05, 2.75, 1.38, 1.45, 'metal', ROSA);
  const filas = [[0.2, 1.12], [1.35, 2.2], [2.38, 2.68]];
  const n = 16, paso = 3.65 / n;
  for (let i = 0; i < n; i++) {
    const x = 4.55 + paso * i;
    for (const f of filas) {
      pano('frente', x + 0.05, x + paso - 0.05, f[0], f[1], 1.37, 'vidrio', OSC);
    }
  }
  caja(4.5, 8.25, 2.26, 2.32, 1.34, 1.38, 'metal', ROSA);
  caja(4.5, 8.25, 1.2, 1.26, 1.35, 1.38, 'metal', ROSA);
  for (let i = 0; i <= 4; i++) {
    const x = 4.52 + 3.67 * i / 4;
    caja(x, x + 0.04, 0.05, 2.74, 1.34, 1.38, 'metal', 0xd4b9b1);
  }
  for (const x of [5.3, 7.55]) caja(x - 0.06, x + 0.06, 2.5, 2.64, 1.27, 1.38, 'liso', 0xe8e0d0);

  // ---------- Left side (inferred) ----------
  const vs = { vidrio: 0x7f8b8c, marco: G, grosor: 0.05, nx: 2 };
  ventana('izq', 4.6, 6.0, 3.6, 4.8, 0, vs);
  ventana('izq', 12.2, 13.6, 3.6, 4.8, 0, vs);
  ventana('izq', 14.6, 16.0, 3.6, 4.8, 0, vs);
  ventana('izq', 12.2, 13.6, 1.1, 2.3, 0, vs);
  ventana('izq', 19.5, 21.0, 3.5, 4.7, 0, vs);
  caja(0, 0.03, 1.95, 2.05, 0.85, 0.95, 'liso', W2);
  // Light well
  ventana('izq', 8.3, 10.3, 0.2, 2.3, 2.1, { vidrio: 0x7f8b8c, marco: G, nx: 3 });
  ventana('izq', 8.3, 10.3, 3.5, 4.8, 2.1, { vidrio: 0x7f8b8c, marco: G, nx: 3 });

  // ---------- Back (inferred) ----------
  rejilla(0.4, 4.9, 3.2, 5.0, 2, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 24.15, vs);
  }, { margenX: 0.25, margenY: 0.25 });
  ventana('fondo', 0.6, 3.0, 0.1, 2.3, 24.15, { vidrio: 0x7f8b8c, marco: G, nx: 3 });
  ventana('fondo', 3.5, 4.6, 1.1, 2.3, 24.15, vs);
  ventana('fondo', 5.9, 7.9, 3.5, 4.8, 17.2, vs);
  ventana('fondo', 5.9, 7.9, 0.1, 2.3, 17.2, { vidrio: 0x7f8b8c, marco: G, nx: 3 });
  ventana('der', 18.8, 20.4, 3.5, 4.7, 5.25, vs);
  ventana('der', 21.4, 23.0, 3.5, 4.7, 5.25, vs);

  // ---------- Satellite dish ----------
  const c = [4.6, 6.52, 1.2], r = 0.42;
  caja(4.58, 4.63, 5.8, 6.52, 1.19, 1.24, 'metal', 0x777b7c);
  caja(4.48, 4.73, 5.8, 5.84, 1.09, 1.34, 'metal', 0x777b7c);
  cuad([4.6, 6.38, 1.22], [4.6, 6.43, 1.22], [4.98, 5.87, 1.22], [4.98, 5.81, 1.22], 'metal', 0x777b7c);
  const u = [0.5, 0.86, 0], v = [0.258, -0.15, -0.945];
  const pt = (k) => {
    const t = Math.PI * (k + 0.5) / 6;
    const s = Math.cos(t) * r, w = Math.sin(t) * r;
    return [c[0] + u[0] * s + v[0] * w, c[1] + u[1] * s + v[1] * w, c[2] + u[2] * s + v[2] * w];
  };
  for (let k = 0; k < 5; k++) {
    cuad(pt(k), pt(k + 1), pt(10 - k), pt(11 - k), 'metal', 0xa5a9a6);
  }
  cuad([4.6, 6.36, 1.2], [4.6, 6.4, 1.2], [4.06, 6.6, 1.05], [4.06, 6.56, 1.05], 'metal', 0x8a8e8e);
  caja(4.0, 4.09, 6.55, 6.65, 1.0, 1.09, 'metal', 0x4f7f92);
}
