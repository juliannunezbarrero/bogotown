export const medidas = { ancho: 12, fondo: 22, alto: 15.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0x98958c, CON2 = 0x85827a, BEIGE = 0xa39478, NEGRO = 0x191a1c, VID = 0x25292d;
  const PERFIL = 0x323a42, ROJO = 0xb8232a, LETRA = 0xd2403c, VERDE = 0x4d6632;

  // ---------- Main volumes ----------
  caja(3.5, 12, 0, 5, 1.2, 22, 'concreto', CON2);
  caja(0, 3.5, 0, 5, 2.6, 22, 'concreto', CON2);
  caja(0, 12, 5, 12.8, 1.2, 22, 'concreto', CON2);

  // ---------- Garage bay (left, recessed) ----------
  caja(0, 0.28, 0, 4.95, 0.5, 2.6, 'concreto', 0x4a4a48);
  caja(0, 3.5, 4.95, 5.5, 0.5, 1.25, 'concreto', CON);
  pano('frente', 0.28, 3.5, 0, 5, 2.57, 'liso', NEGRO);
  pano('der', 1.2, 2.6, 0, 5, 0.29, 'liso', 0x222324);
  pano('izq', 1.25, 2.6, 0, 5, 3.49, 'liso', 0x222324);
  for (let i = 0; i <= 8; i++) {
    const x = 0.32 + i * 0.385;
    caja(x, x + 0.05, 0, 4.3, 2.5, 2.58, 'metal', 0x34363a);
  }
  caja(0.28, 3.5, 4.25, 4.4, 2.48, 2.6, 'metal', 0x3c3f43);
  caja(0.28, 3.5, 2.1, 2.2, 2.48, 2.6, 'metal', 0x3c3f43);
  aviso('frente', 1.75, 2.15, 4.5, 4.93, 2.5, 'E', {fondo: 0xe8e8e4, tinta: 0xb02020});
  caja(1.7, 2.2, 4.4, 4.95, 2.51, 2.6, 'liso', 0xdcdcd6);

  // ---------- Projecting concrete portal ----------
  caja(3.5, 3.95, 0, 9.4, 0, 1.25, 'concreto', CON);
  caja(11.2, 12, 0, 9.4, 0, 1.25, 'concreto', CON);
  caja(3.95, 11.2, 8.35, 9.4, 0, 1.25, 'concreto', CON);
  // grass on top of the portal
  caja(3.6, 11.9, 9.4, 9.5, 0.12, 1.0, 'liso', VERDE);
  for (let i = 0; i < 26; i++) {
    const x = 3.65 + i * 0.315, h = 0.12 + 0.05 * ((i * 7) % 4);
    cuad([x, 9.48, 0.2], [x + 0.28, 9.48, 0.2], [x + 0.2, 9.48 + h, 0.12], [x + 0.08, 9.48 + h, 0.12],
      'liso', i % 2 ? 0x5e7a38 : VERDE);
  }
  // security camera and small plates on the left column
  caja(3.6, 3.8, 4.95, 5.12, -0.22, 0, 'liso', 0xe4e4e0);
  caja(3.98, 4.28, 3.35, 3.6, 0.92, 1.2, 'liso', 0xe0b020);

  // ---------- Inside the portal: upper shopfront ----------
  caja(3.95, 11.2, 7.45, 8.35, 1.0, 1.22, 'liso', NEGRO);
  ventana('frente', 4.3, 11.2, 5.35, 7.45, 1.15, {vidrio: 0x39403f, marco: 0x17181a, grosor: 0.08, nx: 7, ny: 1});
  caja(3.95, 4.3, 5.3, 7.45, 1.02, 1.22, 'liso', NEGRO);
  // black fascia with street number
  caja(3.95, 11.2, 4.7, 5.35, 0.7, 1.22, 'liso', 0x202124);
  caja(3.95, 11.2, 5.3, 5.36, 0.66, 1.22, 'metal', 0x3a3c40);
  aviso('frente', 5.4, 6.7, 4.84, 5.2, 0.68, '79-83', {fondo: 0x202124, tinta: 0xe6e6e2});

  // ---------- MUY letters ----------
  const za = 1.0, zb = 1.16, yb = 5.62, yt = 6.62;
  // M
  caja(5.95, 6.14, yb, yt, za, zb, 'liso', LETRA);
  caja(6.76, 6.95, yb, yt, za, zb, 'liso', LETRA);
  cuad([6.1, yt, za], [6.1, yt - 0.32, za], [6.45, yb + 0.22, za], [6.45, yb + 0.5, za], 'liso', LETRA);
  cuad([6.8, yt, za], [6.8, yt - 0.32, za], [6.45, yb + 0.22, za], [6.45, yb + 0.5, za], 'liso', LETRA);
  // U as a rounded smile
  const cx = 7.62, cy = 6.13;
  caja(cx - 0.52, cx - 0.32, cy - 0.02, yt, za, zb, 'liso', LETRA);
  caja(cx + 0.32, cx + 0.52, cy - 0.02, yt, za, zb, 'liso', LETRA);
  for (let i = 0; i < 10; i++) {
    const a = Math.PI + i * Math.PI / 10, b = Math.PI + (i + 1) * Math.PI / 10;
    const c1 = Math.cos(a), s1 = Math.sin(a), c2 = Math.cos(b), s2 = Math.sin(b);
    cuad([cx + 0.52 * c1, cy + 0.6 * s1, za], [cx + 0.52 * c2, cy + 0.6 * s2, za],
      [cx + 0.32 * c2, cy + 0.38 * s2, za], [cx + 0.32 * c1, cy + 0.38 * s1, za], 'liso', LETRA);
  }
  caja(cx - 0.06, cx + 0.06, yb - 0.24, yb + 0.1, za, zb, 'liso', LETRA);
  // dots above the U
  const puntos = [[-0.36, 6.82], [-0.12, 6.72], [0.14, 6.74], [0.38, 6.84], [-0.24, 7.03], [0.02, 6.98], [0.26, 7.06], [-0.04, 7.22]];
  for (const [dx, y] of puntos) caja(cx + dx - 0.085, cx + dx + 0.085, y - 0.08, y + 0.08, za, zb, 'liso', LETRA);
  // Y
  caja(8.67, 8.87, yb, 6.12, za, zb, 'liso', LETRA);
  cuad([8.28, yt, za], [8.51, yt, za], [8.87, 6.1, za], [8.67, 6.02, za], 'liso', LETRA);
  cuad([9.26, yt, za], [9.03, yt, za], [8.67, 6.1, za], [8.87, 6.02, za], 'liso', LETRA);

  // ---------- Ground floor shopfront ----------
  pano('frente', 3.95, 11.2, 0, 4.7, 1.18, 'liso', NEGRO);
  ventana('frente', 4.35, 5.95, 0.25, 4.6, 1.15, {vidrio: 0x3a2a28, marco: 0x17181a});
  caja(4.45, 5.85, 1.3, 4.45, 1.06, 1.16, 'liso', ROJO);
  aviso('frente', 4.55, 5.75, 3.75, 4.25, 1.04, 'QUE TE HACE MUY FELIZ', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 4.65, 5.65, 3.2, 3.68, 1.04, '$3.000', {fondo: 0xf0c12c, tinta: 0xa81d22});
  // food picture of the poster
  const comida = [[4.55, 0xd99a3a], [4.87, 0xe8c77a], [5.19, 0x8c4a24], [5.51, 0xe0a848]];
  for (let i = 0; i < 4; i++) {
    const x = comida[i][0];
    caja(x, x + 0.26, 1.6, 2.35 + 0.18 * (i % 2), 1.03, 1.08, 'liso', comida[i][1]);
  }
  // entrance: glass doors
  ventana('frente', 6.0, 8.0, 0.02, 3.5, 1.15, {vidrio: 0x3c2622, marco: 0x17181a, nx: 2, ny: 1});
  ventana('frente', 6.0, 8.0, 3.55, 4.6, 1.15, {vidrio: 0x4a2c22, marco: 0x17181a, nx: 2, ny: 1});
  ventana('frente', 8.05, 8.75, 0.02, 4.6, 1.15, {vidrio: 0x55433c, marco: 0x17181a});
  caja(8.25, 8.55, 2.7, 3.15, 1.07, 1.16, 'liso', 0xe6e2da);
  caja(8.25, 8.55, 2.15, 2.55, 1.07, 1.16, 'liso', 0xd8d0c8);
  // red-backed right window
  ventana('frente', 8.8, 11.15, 0.25, 4.6, 1.15, {vidrio: 0x7a2024, marco: 0x17181a, nx: 2, ny: 1});
  caja(8.9, 9.92, 0.35, 4.5, 1.08, 1.16, 'liso', ROJO);
  caja(10.04, 11.05, 0.35, 2.9, 1.08, 1.16, 'liso', ROJO);
  caja(10.04, 11.05, 2.9, 4.5, 1.08, 1.16, 'liso', 0xc9a08c);
  caja(3.95, 11.2, 0, 0.22, 1.0, 1.22, 'concreto', 0x55534f);

  // ---------- Dark mesh curtain wall ----------
  caja(0.12, 3.5, 5.5, 12.7, 1.1, 1.21, 'vidrio', VID);
  caja(3.5, 11.9, 9.4, 12.7, 1.1, 1.21, 'vidrio', VID);
  // slab and spandrel shades behind the mesh
  pano('frente', 0.12, 3.5, 8.65, 9.2, 1.085, 'liso', 0x35383a);
  pano('frente', 0.12, 11.9, 12.1, 12.7, 1.085, 'liso', 0x33363a);
  const ys = [5.5, 6.65, 7.6, 8.55, 9.4, 10.1, 10.8, 11.75, 12.62];
  for (const y of ys) {
    caja(0.12, 3.5, y, y + 0.07, 1.0, 1.12, 'metal', PERFIL);
    if (y > 9.5) caja(3.5, 11.9, y, y + 0.07, 1.0, 1.12, 'metal', PERFIL);
  }
  caja(0.1, 0.2, 5.5, 12.7, 0.97, 1.12, 'metal', PERFIL);
  caja(1.76, 1.84, 5.5, 12.7, 0.97, 1.12, 'metal', PERFIL);
  caja(3.36, 3.5, 5.5, 12.7, 0.92, 1.12, 'metal', PERFIL);
  for (let i = 1; i <= 5; i++) {
    const x = 3.43 + i * 1.68;
    caja(x - 0.04, x + 0.04, 9.4, 12.7, 0.97, 1.12, 'metal', PERFIL);
  }
  caja(3.72, 3.78, 9.4, 11.9, 1.03, 1.12, 'metal', 0x7a2b28);
  // dry creepers hanging on the mesh
  for (let i = 0; i < 22; i++) {
    const x = 3.9 + i * 0.36, h = 1.1 + 0.32 * ((i * 5) % 7), d = 0.14 * ((i % 3) - 1);
    cuad([x, 9.45, 0.98], [x + 0.025, 9.45, 0.98], [x + d + 0.025, 9.45 + h, 0.98], [x + d, 9.45 + h, 0.98],
      'liso', i % 3 ? 0x51453a : 0x4b5734);
  }

  // ---------- Top: beige parapet, planter, terrace ----------
  caja(0, 12, 12.7, 12.86, 1.0, 1.4, 'concreto', 0x5a5a56);
  caja(0, 3.6, 12.8, 14.4, 1.1, 2.1, 'concreto', BEIGE);
  caja(0.1, 3.5, 14.4, 14.5, 1.2, 2.0, 'liso', VERDE);
  for (let i = 0; i < 24; i++) {
    const x = 0.12 + i * 0.138, h = 0.3 + 0.07 * ((i * 5) % 5), z = 1.3 + 0.2 * (i % 3);
    const d = 0.05 * ((i % 3) - 1);
    cuad([x, 14.45, z], [x + 0.12, 14.45, z], [x + 0.08 + d, 14.45 + h, z], [x + 0.05 + d, 14.45 + h, z],
      'liso', i % 2 ? 0x74865a : 0x58703f);
  }
  techo(0.2, 11.8, 1.4, 21.8, 12.83, 'concreto', 0x77756f);
  baranda('frente', 3.6, 11.9, 12.86, 1.25, {alto: 1.0, color: 0xb9bcbc, cada: 0.35});
  // side and rear parapets
  caja(0, 0.2, 12.8, 13.7, 2.1, 22, 'concreto', CON2);
  caja(11.8, 12, 12.8, 13.7, 1.4, 22, 'concreto', CON2);
  caja(0.2, 11.8, 12.8, 13.7, 21.8, 22, 'concreto', CON2);
  // stair core and rooftop equipment, set back
  caja(0.2, 4.2, 12.8, 14.9, 13, 18, 'concreto', 0xa3a097);
  caja(0.2, 4.35, 14.9, 15.05, 12.85, 18.15, 'concreto', CON2);
  ventana('der', 14, 15, 12.85, 14.8, 4.2, {vidrio: 0x3a4146, marco: 0x55585a});
  ventana('frente', 1.2, 3.2, 13.5, 14.5, 13, {vidrio: 0x3a4146, marco: 0x55585a, nx: 2, ny: 1});
  caja(7, 8.4, 12.8, 13.6, 15, 16.2, 'metal', 0xa5a8a8);
  caja(9, 10.4, 12.8, 13.6, 15, 16.2, 'metal', 0xa5a8a8);

  // ---------- Party walls: slab lines ----------
  for (const y of [5, 8.8, 12.55]) {
    pano('izq', 2.7, 21.9, y, y + 0.22, -0.0, 'concreto', 0x76736c);
    pano('der', 1.3, 21.9, y, y + 0.22, 12, 'concreto', 0x76736c);
  }

  // ---------- Rear facade ----------
  rejilla(0.6, 11.4, 5.7, 12.4, 4, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.4, y1 - 0.4, 21.93, {vidrio: 0x353c41, marco: 0x4a4d50, nx: 3, ny: 1});
  }, {margenX: 0.25, margenY: 0.2});
  ventana('fondo', 1, 5, 1.2, 3.8, 21.93, {vidrio: 0x353c41, marco: 0x4a4d50, nx: 3, ny: 1});
  pano('fondo', 7, 8.3, 0, 2.5, 21.99, 'metal', 0x4a4d50);
}
