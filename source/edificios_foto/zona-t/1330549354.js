export const medidas = { ancho: 10, fondo: 17.9, alto: 8.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10, D = 17.9, H = 8.8;
  const NEGRO = 0x17181b, NEGRO2 = 0x202226, PANEL = 0x34373d, JUNTA = 0x1f2125;
  const ORO = 0xd9a63a, VID = 0x59656b, VIDOSC = 0x24292e, MARCO = 0x0e0f11;
  const MURO = 0x77767a;

  // ---------- Main volume and parapets ----------
  caja(0, W, 0, 8.25, 0, D, 'liso', NEGRO);
  caja(0, W, 8.25, H, 0, 0.2, 'liso', NEGRO2);
  caja(0, W, 8.25, H, D - 0.2, D, 'liso', PANEL);
  caja(0, 0.2, 8.25, H, 0.2, D - 0.2, 'liso', PANEL);
  caja(W - 0.2, W, 8.25, H, 0.2, D - 0.2, 'liso', PANEL);
  techo(0.2, W - 0.2, 0.2, D - 0.2, 8.27, 'concreto', 0x6c6d6e);

  // ---------- Tall sign fascia and projecting top visor ----------
  caja(0, W, 6.35, 8.68, -0.35, 0, 'liso', NEGRO2);
  caja(0, W, 8.66, H, -1.3, 0, 'liso', 0x25272b);
  caja(0, W, 6.3, 6.4, -0.4, 0, 'metal', 0x2c2e32);
  for (const x of [2.5, 5, 7.5]) {
    pano('frente', x - 0.01, x + 0.01, 6.4, 8.66, -0.355, 'liso', 0x121315);
  }

  // Gold lettering, underline and star
  aviso('frente', 1.0, 8.5, 6.95, 8.3, -0.37, 'Dr. Omar Torres', {fondo: NEGRO2, tinta: ORO});
  caja(0.7, 8.55, 6.86, 6.91, -0.39, -0.35, 'liso', ORO);
  const sx = 8.75, sy = 6.94, sz = -0.395;
  caja(sx - 0.07, sx + 0.07, sy - 0.07, sy + 0.07, sz, -0.35, 'liso', ORO);
  for (let i = 0; i < 5; i++) {
    const a = i * Math.PI / 5, r = 0.25, t = 0.025;
    const c = Math.cos(a), s = Math.sin(a);
    cuad([sx - c * r + s * t, sy - s * r - c * t, sz - 0.004],
         [sx + c * r + s * t, sy + s * r - c * t, sz - 0.004],
         [sx + c * r - s * t, sy + s * r + c * t, sz - 0.004],
         [sx - c * r - s * t, sy - s * r + c * t, sz - 0.004], 'liso', ORO);
  }
  // Small registered-mark dot
  caja(8.62, 8.72, 8.0, 8.1, -0.375, -0.35, 'liso', ORO);

  // ---------- Black facade frame: piers, slab band, plinth ----------
  caja(0, 0.4, 0, 6.35, -0.2, 0, 'liso', NEGRO);
  caja(2.7, 3.55, 0, 6.35, -0.2, 0, 'liso', NEGRO);
  caja(6.8, 7.3, 0, 6.35, -0.2, 0, 'liso', NEGRO);
  caja(9.4, W, 0, 6.35, -0.25, 0, 'liso', NEGRO2);
  caja(0.4, 9.4, 3.05, 3.55, -0.16, 0, 'liso', NEGRO2);
  caja(0.4, 9.4, 6.1, 6.35, -0.16, 0, 'liso', NEGRO);
  caja(0.4, 7.3, 0, 0.12, -0.12, 0, 'liso', 0x2b2c2f);
  // Panel joints on the right pier
  for (const y of [1.6, 3.3, 4.9]) {
    pano('frente', 9.4, W, y - 0.01, y + 0.01, -0.255, 'liso', 0x0c0d0e);
  }
  // Fine metal trims along the slab band
  caja(0.4, 9.4, 3.53, 3.57, -0.19, 0, 'metal', 0x3b3d41);
  caja(0.4, 9.4, 3.03, 3.07, -0.19, 0, 'metal', 0x3b3d41);

  // ---------- Upper floor glazing ----------
  const op = {vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.06};
  const osc = {vidrio: VIDOSC, marco: MARCO, grosor: 0.05, saliente: 0.05};
  ventana('frente', 0.4, 2.7, 3.57, 6.1, 0, op);
  ventana('frente', 3.55, 5.8, 3.57, 6.1, 0, op);
  ventana('frente', 5.8, 6.8, 3.57, 6.1, 0, osc);
  ventana('frente', 7.3, 9.4, 3.57, 6.1, 0, op);

  // ---------- Ground floor glazing and entrance ----------
  ventana('frente', 0.4, 2.7, 0.12, 3.03, 0, op);
  ventana('frente', 3.55, 5.8, 0.12, 3.03, 0, op);
  ventana('frente', 5.8, 6.8, 0.12, 3.03, 0, osc);
  ventana('frente', 7.3, 8.35, 0.05, 3.03, 0, op);
  ventana('frente', 8.35, 9.4, 2.4, 3.03, 0, op);
  ventana('frente', 8.35, 9.4, 0.03, 2.4, 0,
    {vidrio: 0x77838a, marco: 0x1b1c1f, grosor: 0.09, saliente: 0.09});
  caja(8.52, 8.56, 0.8, 1.7, -0.15, 0, 'metal', 0xb9bcc0);

  // Small signs on the slab band
  aviso('frente', 3.65, 5.75, 3.12, 3.48, -0.175, 'Dr. Omar Torres', {fondo: NEGRO2, tinta: 0xd8cba8});
  aviso('frente', 7.55, 9.15, 3.15, 3.45, -0.175, 'Cra. 14 # 82 96', {fondo: NEGRO2, tinta: 0xe6e2d6});

  // Spotlights hanging under the sign fascia
  for (const x of [1.55, 4.7, 8.35]) {
    caja(x - 0.14, x + 0.14, 6.2, 6.31, -0.38, -0.2, 'metal', 0x3a3c40);
  }

  // ---------- Right side: grey panels above, party wall below ----------
  pano('der', 0.02, D, 0, 5.9, W - 0.0, 'concreto', MURO);
  caja(W - 0.05, W, 5.9, 8.25, 0.02, D, 'liso', PANEL);
  pano('der', 0, D, 5.9, H, W, 'liso', PANEL);
  for (let i = 1; i < 8; i++) {
    const z = i * D / 8;
    pano('der', z - 0.015, z + 0.015, 5.9, H, W, 'liso', JUNTA);
  }

  // ---------- Left side: matching party wall ----------
  pano('izq', 0.02, D, 0, 5.9, 0, 'concreto', MURO);
  pano('izq', 0, D, 5.9, H, 0, 'liso', PANEL);
  for (let i = 1; i < 8; i++) {
    const z = i * D / 8;
    pano('izq', z - 0.015, z + 0.015, 5.9, H, 0, 'liso', JUNTA);
  }

  // ---------- Back (inferred) ----------
  const zb = D - 0.1;
  // Keep window frames inside the lot: the back openings are framed flush
  pano('fondo', 0, W, 0, H, D, 'concreto', 0x68686b);
  rejilla(0.8, 9.2, 3.9, 5.7, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D,
      {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0, nx: 2});
  }, {margenX: 0.35, margenY: 0});
  ventana('fondo', 1.15, 5.8, 0.9, 2.7, D,
    {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0, nx: 3});
  pano('fondo', 7.1, 8.1, 0, 2.3, D, 'metal', 0x2b2d31);

  // ---------- Low roof equipment, hidden behind the parapet ----------
  caja(2.0, 3.1, 8.25, 8.7, 11.5, 12.4, 'metal', 0xa5a8aa);
  caja(3.6, 4.7, 8.25, 8.7, 11.5, 12.4, 'metal', 0xa5a8aa);
  caja(6.0, 8.0, 8.25, 8.5, 7.0, 9.5, 'metal', 0x54575b);
  techo(6.1, 7.9, 7.1, 9.4, 8.52, 'vidrio', 0x6d7f88);
}
