export const medidas = { ancho: 15.9, fondo: 17.3, alto: 6.55 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 15.9, B = 17.2, H = 6.25, R = 5.55;
  const blanco = 0xf1f1ef, blanco2 = 0xe4e5e4, gris = 0xb9bcbc, oscuro = 0x45494b;
  const esmeril = 0xc3cecb, verde = 0x9fb8b0, vidrioOsc = 0x5f7674, interior = 0x2f3436;

  // ---------- Main volume, with two real openings (side door and shop entrance) ----------
  caja(0, W, 0, R, 2.5, B, 'liso', blanco);
  caja(0, 7.68, 0, R, 0.4, 2.5, 'liso', blanco);
  caja(7.68, 8.6, 3.05, R, 0.4, 2.5, 'liso', blanco);
  caja(8.6, 11.75, 0, R, 0.4, 2.5, 'liso', blanco2);
  caja(11.75, 14.0, 3.25, R, 0.4, 2.5, 'liso', blanco2);
  caja(14.0, W, 0, R, 0.4, 2.5, 'liso', blanco);

  // Dark backs of the openings
  pano('frente', 7.68, 8.6, 0, 3.05, 2.48, 'liso', 0x55595a);
  pano('frente', 11.75, 14.0, 0, 3.25, 2.48, 'liso', interior);
  pano('frente', 11.75, 14.0, 1.5, 3.25, 2.46, 'liso', 0x8b9090);
  techo(7.68, 8.6, 0.4, 2.5, 0.03, 'concreto', 0x9a9a96);
  techo(11.75, 14.0, 0.4, 2.5, 0.03, 'concreto', 0x8d8e8b);

  // ---------- Front wall layer ----------
  caja(0, 2.4, 0, H, 0, 0.42, 'liso', blanco);
  caja(2.4, 6.6, 3.85, H, 0, 0.42, 'liso', blanco);
  caja(7.0, 8.75, 3.8, H, 0, 0.42, 'liso', blanco);
  // Pilaster rising above the parapet
  caja(6.6, 7.0, 0, 6.5, -0.14, 0.42, 'liso', blanco);
  caja(6.57, 7.03, 6.47, 6.55, -0.17, 0.45, 'liso', gris);
  // Big blank fascia over the shopfront
  caja(8.75, W, 3.8, 6.3, -0.12, 0.42, 'liso', 0xf4f4f3);
  caja(8.75, W, 6.27, 6.33, -0.14, 0.44, 'metal', 0xd0d2d2);
  caja(8.75, W, 3.76, 3.82, -0.13, 0.4, 'metal', 0x8d9191);

  // ---------- Parapets and copings ----------
  caja(0, 0.2, R, H, 0.42, B, 'liso', blanco);
  caja(W - 0.2, W, R, H, 0.42, B, 'liso', blanco);
  caja(0.2, W - 0.2, R, H, B - 0.2, B, 'liso', blanco);
  caja(0, 6.6, H, H + 0.05, -0.03, 0.44, 'metal', 0xc9cbcb);
  caja(7.0, 8.75, H, H + 0.05, -0.03, 0.44, 'metal', 0xc9cbcb);
  caja(0, 0.22, H, H + 0.05, 0.44, B, 'metal', 0xc9cbcb);
  caja(W - 0.22, W, H, H + 0.05, 0.44, B, 'metal', 0xc9cbcb);
  caja(0.22, W - 0.22, H, H + 0.05, B - 0.22, B, 'metal', 0xc9cbcb);

  // ---------- Low metal roof hidden behind the parapet ----------
  const zm = 8.8, z0 = 0.42, z1 = B - 0.2, yr = 6.08;
  inclinado(0.2, W - 0.2, R + 0.02, z0, yr, zm, 'metal', 0xa3a8a8);
  inclinado(0.2, W - 0.2, yr, zm, R + 0.02, z1, 'metal', 0xa3a8a8);
  caja(0.2, W - 0.2, yr - 0.06, yr + 0.04, zm - 0.15, zm + 0.15, 'metal', 0x8f9595);
  const yf = z => R + 0.04 + (yr - R - 0.02) * (z - z0) / (zm - z0);
  const yb = z => R + 0.04 + (yr - R - 0.02) * (z1 - z) / (z1 - zm);
  for (let i = 0; i < 4; i++) {
    const x = 2.0 + i * 3.6;
    inclinado(x, x + 0.9, yf(2.5), 2.5, yf(7.5), 7.5, 'vidrio', 0xb9c8c8);
    inclinado(x, x + 0.9, yb(10.2), 10.2, yb(15.2), 15.2, 'vidrio', 0xb9c8c8);
  }

  // ---------- Left bay: white framed panels + frosted glass door ----------
  caja(2.4, 6.6, 3.3, 3.85, 0.2, 0.42, 'liso', blanco2);
  caja(2.4, 6.6, 3.24, 3.31, 0.15, 0.42, 'metal', gris);
  caja(2.4, 6.6, 0, 0.12, 0.12, 0.42, 'liso', blanco2);
  rejilla(2.4, 4.52, 0.12, 3.24, 1, 3, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.36, {vidrio: esmeril, marco: 0xf5f5f4, grosor: 0.11, saliente: 0.1});
  });
  caja(4.5, 4.62, 0.12, 3.24, 0.18, 0.42, 'liso', 0xf5f5f4);
  ventana('frente', 4.62, 6.6, 0.12, 3.24, 0.34, {vidrio: verde, marco: 0xaeb4b2, grosor: 0.05, saliente: 0.05});
  caja(5.95, 5.98, 0.15, 3.2, 0.29, 0.36, 'metal', 0xc5cdca);
  caja(4.74, 4.78, 1.1, 1.75, 0.24, 0.35, 'metal', 0x777d7d);
  caja(5.35, 5.92, 0.66, 0.8, 0.315, 0.35, 'liso', 0x9a7860);

  // ---------- Side door bay ----------
  caja(7.0, 8.75, 3.3, 3.8, 0.2, 0.42, 'liso', blanco2);
  caja(7.0, 8.75, 3.05, 3.3, 0.24, 0.42, 'liso', 0xf5f5f4);
  rejilla(7.02, 7.66, 0.05, 3.05, 1, 3, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.36, {vidrio: esmeril, marco: 0xf5f5f4, grosor: 0.09, saliente: 0.09});
  });
  caja(7.62, 7.7, 0, 3.05, 0.24, 0.45, 'liso', 0xf5f5f4);
  caja(8.56, 8.64, 0, 3.05, 0.24, 0.45, 'liso', 0xf5f5f4);
  // Open leaf, folded inwards against the right jamb
  caja(8.5, 8.56, 0.03, 3.0, 0.45, 1.35, 'metal', 0xdfe2e1);
  pano('izq', 0.55, 1.25, 0.2, 2.85, 8.49, 'vidrio', 0x92a5a0);
  // Narrow grey pier between door and shopfront
  caja(8.64, 8.95, 0, 3.8, 0.1, 0.42, 'liso', 0xc6cac9);
  caja(8.75, 8.82, 1.9, 2.15, 0.07, 0.12, 'liso', 0xffffff);

  // ---------- Glazed shopfront on the right ----------
  caja(8.95, 15.5, 3.3, 3.78, 0.12, 0.42, 'metal', 0x6d7374);
  caja(8.95, 15.5, 3.23, 3.32, 0.08, 0.42, 'metal', 0x9da3a3);
  caja(15.5, W, 0, 3.8, 0, 0.42, 'liso', oscuro);
  caja(8.95, 11.75, 0, 0.07, 0.2, 0.42, 'metal', 0x9da3a3);
  caja(14.0, 15.5, 0, 0.07, 0.2, 0.42, 'metal', 0x9da3a3);
  ventana('frente', 8.95, 10.35, 0.07, 3.23, 0.34, {vidrio: vidrioOsc, marco: 0xa7adad, grosor: 0.04, saliente: 0.04});
  ventana('frente', 10.35, 11.75, 0.07, 3.23, 0.34, {vidrio: vidrioOsc, marco: 0xa7adad, grosor: 0.04, saliente: 0.04});
  ventana('frente', 14.0, 15.5, 0.07, 3.23, 0.34, {vidrio: 0x78908b, marco: 0xa7adad, grosor: 0.04, saliente: 0.04});
  caja(8.95, 11.75, 1.42, 1.49, 0.27, 0.36, 'metal', 0xb4baba);
  caja(11.7, 11.8, 0, 3.25, 0.22, 0.45, 'metal', 0xb4baba);
  caja(13.95, 14.05, 0, 3.25, 0.22, 0.45, 'metal', 0xb4baba);
  // Notices stuck on the glass
  caja(9.42, 9.72, 2.45, 2.75, 0.29, 0.35, 'liso', 0xeef2ee);
  caja(9.42, 9.72, 2.2, 2.4, 0.29, 0.35, 'liso', 0xd5e5dc);
  caja(11.42, 11.66, 1.95, 2.25, 0.29, 0.35, 'liso', 0xf6f6f6);

  // ---------- Facade conduits, floodlights and cameras ----------
  caja(0.4, 6.6, 4.45, 4.49, -0.04, 0.01, 'metal', 0x8b8e8e);
  caja(7.0, 8.75, 4.45, 4.49, -0.04, 0.01, 'metal', 0x8b8e8e);
  caja(0.32, 0.46, 4.36, 4.5, -0.16, 0.01, 'metal', 0x55585a);
  for (const x of [1.05, 4.3]) {
    caja(x - 0.02, x + 0.02, 6.05, 6.28, -0.1, 0.01, 'metal', 0x6d7070);
    caja(x - 0.1, x + 0.1, 6.02, 6.15, -0.22, -0.06, 'metal', 0x77797a);
  }
  caja(7.78, 7.82, 5.95, 6.28, -0.14, 0.01, 'metal', 0x6d7070);
  caja(7.62, 7.98, 5.92, 6.08, -0.34, -0.1, 'metal', 0x85888a);
  caja(7.75, 8.75, 4.08, 4.11, -0.03, 0.01, 'metal', 0x777a7b);
  caja(7.7, 7.8, 4.04, 4.15, -0.12, 0.01, 'metal', 0x55585a);
  // Curved camera arm at the joint with the fascia
  caja(8.7, 8.74, 3.85, 4.8, -0.16, 0.01, 'metal', 0x3b3e40);
  caja(8.7, 8.98, 4.76, 4.8, -0.24, -0.11, 'metal', 0x3b3e40);
  caja(8.94, 8.98, 4.42, 4.8, -0.24, -0.11, 'metal', 0x3b3e40);
  caja(8.86, 9.06, 4.3, 4.45, -0.34, -0.11, 'metal', 0x2c2f31);

  // ---------- Rear facade (inferred): service door and high windows ----------
  for (const x of [1.6, 5.0, 10.0, 13.0]) {
    ventana('fondo', x, x + 1.5, 2.3, 3.4, B, {vidrio: 0x8fa3a1, marco: 0xd8dada, nx: 2, ny: 1});
  }
  caja(7.6, 8.6, 0, 2.3, B - 0.02, B + 0.05, 'metal', 0x9a9fa0);
}
