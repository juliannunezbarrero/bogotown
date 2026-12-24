export const medidas = { ancho: 12.1, fondo: 15.0, alto: 5.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 12.1, F = 2.6, B = 14.9;
  const lila = 0x9c93c6, lilaOsc = 0x7e77ae, blanco = 0xd2d2d3, gris = 0xb4b5b8;
  const negro = 0x1d1e22, vid = 0x252a33, vino = 0x64283c;

  // ---------- Main set-back two-storey volume ----------
  caja(0, W, 0, 2.95, F + 0.25, B, 'liso', lila);
  caja(0, W, 2.95, 5.3, F, B, 'liso', lila);
  // roof and parapets
  techo(0.15, W - 0.15, F + 0.15, B - 0.15, 5.32, 'concreto', 0x8d8b88);
  caja(0, W, 5.3, 5.6, F, F + 0.18, 'liso', lila);
  caja(0, W, 5.3, 5.6, B - 0.18, B, 'liso', lila);
  caja(0, 0.18, 5.3, 5.6, F + 0.18, B - 0.18, 'liso', lila);
  caja(W - 0.18, W, 5.3, 5.6, F + 0.18, B - 0.18, 'liso', lila);
  // projecting coping on the front
  caja(0, W, 5.52, 5.68, F - 0.14, F + 0.22, 'liso', lilaOsc);
  // low skylight on the roof
  caja(4.6, 7.4, 5.3, 5.62, 8.2, 10.2, 'liso', 0xbdbcc0);
  techo(4.7, 7.3, 8.3, 10.1, 5.64, 'vidrio', 0x65737d);

  // ---------- Upper floor: two wide windows ----------
  const vanos = [[1.7, 5.4], [6.4, 10.1]];
  for (const [a, b] of vanos) {
    ventana('frente', a, b, 3.75, 5.2, F, {vidrio: vid, marco: 0x34323a, grosor: 0.07, saliente: 0.07, nx: 3, ny: 1});
    caja(a - 0.08, b + 0.08, 3.65, 3.75, F - 0.12, F + 0.02, 'liso', lilaOsc);
  }
  const zp = F - 0.08;
  // slanted white graphics on the left window
  for (let i = 0; i < 5; i++) {
    const x = 2.55 + i * 0.36;
    cuad([x, 3.95, zp], [x + 0.14, 3.95, zp], [x + 0.5, 4.95, zp], [x + 0.36, 4.95, zp], 'liso', 0xb9bbc2);
  }
  // coloured diagonal stripes at the window edges
  const franja = (x, dx, c) =>
    cuad([x, 3.84, zp], [x + 0.09, 3.84, zp], [x + dx + 0.09, 5.1, zp], [x + dx, 5.1, zp], 'liso', c);
  franja(4.85, 0.32, 0xc96a3a);
  franja(4.66, 0.32, 0x6d4a96);
  franja(6.55, 0.3, 0xc96a3a);
  franja(6.72, 0.3, 0x9b3752);
  franja(9.5, 0.36, 0xc96a3a);
  franja(9.3, 0.36, 0x6d4a96);
  // Emprender logo and lettering
  for (let i = 0; i < 3; i++) {
    const y = 4.5 + i * 0.18, x = 7.98 + i * 0.05, l = 0.38 + i * 0.09;
    cuad([x, y, zp], [x + l, y + 0.03, zp], [x + l + 0.06, y + 0.14, zp], [x + 0.05, y + 0.11, zp], 'liso', 0xf0f0f2);
  }
  aviso('frente', 7.35, 9.15, 4.08, 4.42, zp, 'Emprender', {fondo: vid, tinta: 0xffffff});

  // ---------- Ground floor behind the street wall ----------
  caja(6.1, W, 2.9, 3.25, F - 0.35, F + 0.3, 'liso', vino);
  ventana('frente', 1.4, 5.2, 0.9, 2.5, F + 0.25, {vidrio: vid, marco: 0xd8d8dc, nx: 4, ny: 1});
  ventana('frente', 6.6, 9.4, 0.5, 2.6, F + 0.25, {vidrio: vid, marco: negro, nx: 3, ny: 1});
  ventana('frente', 10.3, 11.6, 0.05, 2.5, F + 0.25, {vidrio: 0x30343a, marco: vino, nx: 2, ny: 1});
  // front patio slab
  caja(0, W, 0, 0.05, 0.1, F + 0.3, 'concreto', 0x918e89);

  // ---------- White street wall with recessed garage door ----------
  const G0 = 1.1, G1 = 8.8, H = 2.9, T = 0.28;
  caja(0, G0, 0, H, 0, T, 'liso', blanco);
  caja(G1, 11.0, 0, H, 0, T, 'liso', blanco);
  caja(G0, G1, 2.55, H, 0, T, 'liso', blanco);
  caja(0, 11.05, H, H + 0.07, -0.05, T + 0.05, 'concreto', 0xc3c3c4);
  // garage door leaves and ribs
  caja(G0, G1, 0.03, 2.55, 0.17, 0.25, 'metal', gris);
  const n = 22, paso = (G1 - G0) / n;
  for (let i = 1; i < n; i++) {
    const x = G0 + i * paso;
    pano('frente', x - 0.018, x + 0.018, 0.08, 2.5, 0.16, 'liso', 0x9b9ca1);
  }
  for (let i = 0; i <= 2; i++) {
    const x = G0 + i * (G1 - G0) / 2;
    const a = Math.max(G0, x - 0.05), b = Math.min(G1, x + 0.05);
    caja(a, b, 0.03, 2.55, 0.12, 0.18, 'metal', 0xa7a8ac);
  }
  caja(G0, G1, 2.45, 2.55, 0.12, 0.18, 'metal', 0xa7a8ac);
  // house number plate and meter box
  pano('frente', 4.75, 5.15, 2.64, 2.8, -0.012, 'liso', 0x55575c);
  caja(9.95, 10.45, 1.35, 1.9, -0.04, 0.02, 'metal', 0x8b8d91);
  pano('frente', 10.03, 10.37, 1.5, 1.82, -0.05, 'vidrio', 0x3b4046);

  // ---------- Right end: low wall with black ironwork ----------
  caja(11.0, W, 0, 1.1, 0, T, 'concreto', 0xb9bcc3);
  caja(11.0, W, 1.1, 1.18, -0.03, T + 0.03, 'liso', 0x7f93ad);
  caja(W - 0.16, W, 1.1, H, 0.04, 0.2, 'liso', blanco);
  for (let i = 0; i < 7; i++) {
    const x = 11.06 + i * 0.14;
    caja(x, x + 0.025, 1.15, 3.05, 0.1, 0.125, 'metal', negro);
  }
  for (const y of [1.35, 2.05, 2.8]) caja(11.0, W - 0.1, y, y + 0.035, 0.095, 0.13, 'metal', negro);

  // ---------- Service mast and security wires on the wall ----------
  caja(10.35, 10.42, H, 5.15, 0.1, 0.17, 'metal', 0x8e9093);
  caja(10.29, 10.48, 5.0, 5.12, 0.07, 0.2, 'metal', 0x55575a);
  for (let i = 0; i < 5; i++) {
    const x = 0.1 + i * 2.7;
    caja(x, x + 0.03, H, 3.5, 0.12, 0.15, 'metal', 0x9a9b9e);
  }
  for (const y of [3.12, 3.28, 3.44]) caja(0.1, 10.93, y, y + 0.012, 0.13, 0.142, 'metal', 0x8a8b8e);

  // ---------- Rear facade (inferred); side walls are blank party walls ----------
  rejilla(0.8, W - 0.8, 3.7, 4.95, 3, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, B, {vidrio: vid, marco: 0xc9c9ce, nx: 2, ny: 1});
  }, {margenX: 0.7, margenY: 0});
  ventana('fondo', 1.5, 4.3, 1.0, 2.3, B, {vidrio: vid, marco: 0xc9c9ce, nx: 2, ny: 1});
  ventana('fondo', 5.5, 6.6, 0.05, 2.3, B, {vidrio: 0x30343a, marco: 0x6b6c72});
  ventana('fondo', 7.8, 10.6, 1.0, 2.3, B, {vidrio: vid, marco: 0xc9c9ce, nx: 2, ny: 1});
}
