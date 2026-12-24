export const medidas = { ancho: 8.0, fondo: 15.2, alto: 12.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xc2b096, GRIS = 0x8b8373, PINT = 0xc8a680, NEGRO = 0x17171b;
  const BLANCO = 0xe2e3e1, PUERTA = 0xb9bec2, VID = 0x5f7384, OSC = 0x24262a;
  const W = 8.0, D = 15.2, F = -0.6, H1 = 3.3, TECHO = 11.9, ALTO = 12.7;
  const G0 = 4.1, G1 = 7.2, GH = 3.0, GZ = 1.6;

  // ---------- Ground floor, with a recessed garage entrance ----------
  caja(0.06, G0, 0, H1, 0, D, 'liso', PINT);
  caja(G1, W, 0, H1, 0, D, 'liso', PINT);
  caja(G0, G1, 0, H1, GZ, D, 'liso', PINT);
  caja(G0, G1, GH, H1, 0, GZ, 'liso', PINT);
  cuad([G0, GH, 0], [G1, GH, 0], [G1, GH, GZ], [G0, GH, GZ], 'liso', 0x8d7760);
  caja(G0, G1, 0, 0.08, 0, GZ, 'concreto', 0x9a8272);

  // ---------- Upper storeys, projecting over the sidewalk ----------
  caja(0.06, W, H1, TECHO, F, D, 'ladrillo', BEIGE);
  cuad([0, H1, F], [W, H1, F], [W, H1, 0], [0, H1, 0], 'concreto', 0xa3947d);

  // Black party wall on the left
  caja(0, 0.06, 0, H1, 0, D, 'liso', NEGRO);
  caja(0, 0.06, H1, TECHO, F, D, 'liso', NEGRO);
  // Right party wall
  pano('der', F + 0.02, D, H1, TECHO, W - 0.0, 'ladrillo', GRIS);

  // ---------- Roof and parapets, stepped down toward the back ----------
  techo(0.2, W - 0.2, F + 0.2, D - 0.2, TECHO + 0.02, 'concreto', 0x8c8a85);
  caja(0, W, TECHO, ALTO, F, F + 0.2, 'ladrillo', BEIGE);
  caja(0, 0.2, TECHO, ALTO, F + 0.2, 5, 'liso', NEGRO);
  caja(0, 0.2, TECHO, 12.3, 5, D, 'liso', NEGRO);
  caja(W - 0.2, W, TECHO, ALTO, F + 0.2, 5, 'ladrillo', GRIS);
  caja(W - 0.2, W, TECHO, 12.3, 5, D, 'ladrillo', GRIS);
  caja(0.2, W - 0.2, TECHO, 12.3, D - 0.2, D, 'ladrillo', GRIS);
  // Stairwell skylight
  caja(3.2, 4.8, TECHO, 12.2, 7, 9, 'concreto', 0x9b978e);
  techo(3.3, 4.7, 7.1, 8.9, 12.22, 'vidrio', 0x8fa3ad);

  // ---------- Grey brick stripes and lower band ----------
  const S = F - 0.04;
  const stripes = [[0, 0.8], [3.0, 4.95], [7.1, W]];
  for (const s of stripes) caja(s[0], s[1], 3.55, ALTO, S, F, 'ladrillo', GRIS);
  caja(0, W, H1, 3.55, S - 0.01, F, 'ladrillo', 0x81786a);

  // ---------- Upper windows ----------
  function grande(a0, a1, y) {
    const yt = y + 1.85, ym = y + 0.45;
    const w = a1 - a0;
    const b = a0 + w * 0.24, c = a0 + w * 0.79;
    const o = {vidrio: VID, marco: BLANCO, grosor: 0.05, saliente: 0.06};
    ventana('frente', a0, b, ym, yt, F, o);
    ventana('frente', b, c, ym, yt, F, o);
    ventana('frente', c, a1, ym, yt, F, o);
    ventana('frente', a0, a1, y, ym, F, {vidrio: VID, marco: BLANCO, grosor: 0.05, saliente: 0.06, nx: 2, ny: 1});
    caja(a0 - 0.05, a1 + 0.05, y - 0.08, y, F - 0.12, F, 'concreto', 0xc9c3b6);
  }
  for (let i = 0; i < 3; i++) {
    const y = 4.25 + i * 2.7;
    grande(0.95, 2.85, y);
    grande(5.1, 7.0, y);
    ventana('frente', 3.7, 4.3, y + 1.0, y + 1.75, S,
      {vidrio: 0x3f4a52, marco: BLANCO, grosor: 0.05, saliente: 0.05, nx: 2, ny: 3});
    caja(3.65, 4.35, y + 0.94, y + 1.0, S - 0.06, S, 'concreto', 0xb5ad9e);
  }

  // ---------- Rooftop banner on the parapet ----------
  caja(1.9, 6.6, 11.78, 12.64, S - 0.05, F, 'liso', 0xe6e8e7);
  aviso('frente', 1.95, 6.55, 12.0, 12.6, S - 0.065, 'La Lavandería', {fondo: 0xe6e8e7, tinta: 0x7fa3a3});
  pano('frente', 2.9, 6.4, 11.86, 11.95, S - 0.065, 'liso', 0xd58a9a);

  // ---------- Projecting blade sign ----------
  const bx0 = 4.62, bx1 = 4.74, bz0 = -1.4, bz1 = -0.76;
  caja(bx0, bx1, 3.45, 4.75, bz0, bz1, 'liso', 0x15171b);
  caja(4.66, 4.70, 4.55, 4.61, bz1, F, 'metal', 0x222222);
  caja(4.66, 4.70, 3.65, 3.71, bz1, F, 'metal', 0x222222);
  function disco(x, cy, cz, r, color) {
    const n = 12;
    for (let k = 0; k < n; k += 2) {
      const p = [];
      for (let m = 0; m < 3; m++) {
        const t = (k + m) * Math.PI * 2 / n;
        p.push([x, cy + r * Math.sin(t), cz + r * Math.cos(t)]);
      }
      cuad([x, cy, cz], p[0], p[1], p[2], 'liso', color);
    }
  }
  const cz = (bz0 + bz1) / 2;
  for (const q of [[bx0, -1, 'izq'], [bx1, 1, 'der']]) {
    disco(q[0] + q[1] * 0.012, 4.25, cz, 0.28, 0xe4e7ea);
    disco(q[0] + q[1] * 0.02, 4.25, cz, 0.21, 0x39434f);
    cuad([q[0] + q[1] * 0.028, 4.12, cz - 0.17], [q[0] + q[1] * 0.028, 4.18, cz - 0.17],
         [q[0] + q[1] * 0.028, 4.38, cz + 0.17], [q[0] + q[1] * 0.028, 4.32, cz + 0.17], 'liso', 0xe4e7ea);
    aviso(q[2], bz0 + 0.03, bz1 - 0.03, 3.58, 3.84, q[0] + q[1] * 0.012, 'LAVANDERÍA', {fondo: 0x15171b, tinta: 0xffffff});
  }

  // ---------- Ground floor details ----------
  // Vertical-bar grille over dark glass
  function reja(a0, a1, y0, y1, n) {
    ventana('frente', a0, a1, y0, y1, 0, {vidrio: 0x353b40, marco: BLANCO, grosor: 0.05, saliente: 0.05});
    const paso = (a1 - a0) / n;
    for (let i = 1; i < n; i++) {
      const x = a0 + i * paso;
      caja(x - 0.018, x + 0.018, y0 + 0.03, y1 - 0.03, -0.06, 0, 'metal', BLANCO);
    }
  }
  // High strip: grille, louvres, grille
  reja(0.3, 1.2, 2.45, 3.1, 7);
  reja(2.25, 3.2, 2.45, 3.1, 7);
  caja(1.2, 2.25, 2.45, 3.1, -0.02, 0, 'metal', 0x5d5a54);
  for (let i = 0; i < 8; i++) {
    const y = 2.48 + i * 0.077;
    inclinado(1.22, 2.23, y, -0.07, y + 0.055, -0.02, 'metal', 0x9a9488);
  }
  // Pedestrian door
  caja(0.45, 1.45, 0, 2.2, -0.04, 0, 'metal', 0xdadcdc);
  caja(0.52, 1.38, 0.08, 2.13, -0.06, -0.04, 'metal', PUERTA);
  for (let i = 1; i < 6; i++)
    pano('frente', 0.54, 1.36, 0.08 + i * 0.34, 0.105 + i * 0.34, -0.064, 'metal', 0x83898e);
  caja(1.26, 1.31, 1.0, 1.15, -0.1, -0.06, 'metal', 0x55585a);
  caja(0.75, 1.1, 2.26, 2.39, -0.03, 0, 'liso', 0xe8e8e4);
  // Two low grilled windows
  reja(2.0, 2.8, 0.35, 1.75, 7);
  reja(3.0, 3.8, 0.35, 1.75, 7);
  for (const a of [2.0, 3.0]) {
    caja(a, a + 0.8, 0.78, 0.82, -0.065, 0, 'metal', BLANCO);
    caja(a, a + 0.8, 1.28, 1.32, -0.065, 0, 'metal', BLANCO);
  }

  // Garage: dark interior and tall panelled leaf
  pano('frente', G0, G1, 0.08, GH, GZ - 0.02, 'liso', OSC);
  caja(G0, 5.65, 0.08, GH, 0.45, 0.53, 'metal', PUERTA);
  ventana('frente', 4.4, 5.4, 2.1, 2.78, 0.45,
    {vidrio: 0x3a444b, marco: 0xd5d8da, grosor: 0.05, saliente: 0.04, nx: 3, ny: 2});
  rejilla(4.25, 5.55, 0.2, 2.0, 2, 2, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, 0.42, 0.45, 'metal', 0xc8ccd0);
  }, {margenX: 0.06, margenY: 0.06});
  caja(5.65, 5.72, 0.08, GH, 0.43, 0.55, 'metal', 0x8f969b);
  // Opening frame
  caja(G0 - 0.05, G0, 0, GH + 0.05, -0.03, 0, 'metal', 0xa9a49a);
  caja(G1, G1 + 0.05, 0, GH + 0.05, -0.03, 0, 'metal', 0xa9a49a);
  caja(G0, G1, GH, GH + 0.05, -0.03, 0, 'metal', 0xa9a49a);

  // Plinth
  caja(1.45, G0 - 0.05, 0, 0.18, -0.03, 0, 'concreto', 0x9d8a74);
  caja(G1 + 0.05, W, 0, 0.18, -0.03, 0, 'concreto', 0x9d8a74);

  // ---------- Rear facade (inferred) ----------
  for (let i = 0; i < 3; i++) {
    const y = 4.35 + i * 2.7;
    ventana('fondo', 1.0, 2.8, y, y + 1.5, D, {vidrio: VID, marco: BLANCO, nx: 2});
    ventana('fondo', 3.7, 4.3, y + 0.75, y + 1.5, D, {vidrio: VID, marco: BLANCO});
    ventana('fondo', 5.2, 7.0, y, y + 1.5, D, {vidrio: VID, marco: BLANCO, nx: 2});
  }
  ventana('fondo', 1.0, 2.8, 1.0, 2.4, D, {vidrio: VID, marco: BLANCO, nx: 2});
  pano('fondo', 5.4, 6.4, 0, 2.2, D + 0.0, 'metal', PUERTA);
}
