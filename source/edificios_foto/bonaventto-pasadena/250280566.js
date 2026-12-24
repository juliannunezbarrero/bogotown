export const medidas = { ancho: 11.9, fondo: 19.4, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0x9a5344, ROJO2 = 0x8a4639, ROJO3 = 0x7c4034;
  const VERDE = 0x35583a, VERDE2 = 0x426a45, VERDEOSC = 0x233d29;
  const OLIVA = 0x7c7228, MARCO = 0x5b5230, VID = 0x4d5654;
  const TEJAS = [0xb0705a, 0xa5644c, 0xbd8066, 0x97594a, 0xb37a5c];
  const LOSA = 0x77706a;

  // ---------- Main volumes ----------
  const F = 2.4; // upper facade plane
  caja(2.2, 11.9, 0, 6.3, F, 12.4, 'concreto', ROJO);
  caja(7.5, 11.9, 0, 5.9, 12.4, 19.3, 'concreto', ROJO);
  caja(0.2, 2.2, 0, 4.0, 3.1, 12.4, 'concreto', ROJO);

  // Roofs and parapets
  techo(2.35, 11.75, F + 0.15, 12.25, 6.32, 'concreto', LOSA);
  caja(2.2, 11.9, 6.3, 6.5, F, F + 0.18, 'concreto', ROJO2);
  caja(2.2, 11.9, 6.3, 6.5, 12.22, 12.4, 'concreto', ROJO2);
  caja(2.2, 2.38, 6.3, 6.5, F + 0.18, 12.22, 'concreto', ROJO2);
  caja(11.72, 11.9, 6.3, 6.5, F + 0.18, 12.22, 'concreto', ROJO2);
  techo(7.65, 11.75, 12.4, 19.15, 5.92, 'concreto', LOSA);
  caja(7.5, 11.9, 5.9, 6.08, 19.12, 19.3, 'concreto', ROJO2);
  caja(7.5, 7.68, 5.9, 6.08, 12.4, 19.12, 'concreto', ROJO2);
  caja(11.72, 11.9, 5.9, 6.08, 12.4, 19.12, 'concreto', ROJO2);

  // Rooftop masonry box and light canopy
  caja(6.7, 8.4, 6.3, 6.75, 4.3, 6.2, 'concreto', ROJO3);
  caja(6.5, 8.6, 6.75, 7.25, 4.1, 6.4, 'concreto', ROJO2);
  techo(6.6, 8.5, 4.2, 6.3, 7.27, 'concreto', LOSA);
  for (const x of [9.2, 11.2]) for (const z of [4.6, 7.2])
    caja(x, x + 0.06, 6.3, 6.8, z, z + 0.06, 'metal', 0x4a4d4c);
  caja(9.1, 11.36, 6.8, 6.86, 4.5, 7.36, 'metal', 0x8d9896);

  // ---------- Front enclosure with garage ----------
  caja(2.2, 11.9, 0, 3.72, 0.6, F, 'concreto', ROJO2);
  caja(2.2, 2.75, 0, 3.72, 0.3, 0.6, 'concreto', ROJO);
  caja(11.3, 11.9, 0, 3.72, 0.1, 0.6, 'concreto', ROJO);
  caja(2.75, 11.3, 3.17, 3.72, 0.2, 0.6, 'concreto', ROJO);
  pano('frente', 2.75, 11.3, 0, 3.17, 0.59, 'liso', 0x1c211d);

  // Green corrugated gate: pedestrian leaf and wide sliding leaf
  caja(2.78, 4.08, 0.1, 3.05, 0.5, 0.6, 'metal', VERDE);
  caja(4.12, 11.27, 0.14, 3.02, 0.48, 0.6, 'metal', VERDE);
  for (let i = 0; i < 11; i++) {
    const x = 2.86 + i * 0.112;
    caja(x, x + 0.05, 0.16, 2.98, 0.465, 0.5, 'metal', VERDE2);
  }
  for (let i = 0; i < 50; i++) {
    const x = 4.24 + i * 0.139;
    caja(x, x + 0.065, 0.2, 2.94, 0.435, 0.48, 'metal', VERDE2);
  }
  caja(4.12, 11.27, 2.94, 3.04, 0.42, 0.5, 'metal', VERDE);
  caja(4.12, 11.27, 0.12, 0.22, 0.42, 0.5, 'metal', VERDE);
  caja(4.08, 4.16, 0.1, 3.05, 0.42, 0.5, 'metal', VERDEOSC);
  caja(2.78, 2.84, 0.1, 3.05, 0.44, 0.5, 'metal', VERDEOSC);
  caja(9.5, 9.55, 0.2, 2.94, 0.42, 0.5, 'metal', VERDEOSC);
  caja(2.75, 9.4, 3.05, 3.17, 0.4, 0.6, 'metal', VERDEOSC);
  // Bottom ventilation strip
  caja(2.78, 11.27, 0, 0.1, 0.5, 0.6, 'metal', 0x4b4e48);
  for (let i = 0; i < 42; i++) {
    const x = 2.95 + i * 0.196;
    pano('frente', x, x + 0.11, 0.015, 0.09, 0.49, 'metal', 0xc5c4b5);
  }
  // Lock, handle slot
  caja(3.9, 3.97, 1.35, 1.6, 0.43, 0.5, 'metal', 0x252b27);
  caja(10.25, 10.95, 1.7, 1.76, 0.42, 0.48, 'metal', 0x101410);
  // Round plaque
  {
    const cx = 4.35, cy = 2.72, r = 0.19, z = 0.415;
    caja(cx - 0.08, cx + 0.08, cy - 0.08, cy + 0.08, z + 0.003, 0.48, 'metal', 0xb9ae8e);
    const p = (k, q) => [cx + q * Math.cos(k * Math.PI / 6), cy + q * Math.sin(k * Math.PI / 6), z];
    for (let k = 0; k < 12; k += 2)
      cuad([cx, cy, z], p(k, r), p(k + 1, r), p(k + 2, r), 'liso', 0xd3c9a6);
    pano('frente', cx - 0.1, cx + 0.1, cy - 0.02, cy + 0.02, z - 0.006, 'liso', 0x6c6448);
  }
  // House number
  caja(6.22, 6.78, 3.36, 3.56, 0.17, 0.2, 'metal', 0x26332f);
  aviso('frente', 6.23, 6.77, 3.37, 3.55, 0.16, '48-51', {fondo: 0x2b3d38, tinta: 0xe6e6da});

  // ---------- Front clay tile roof ----------
  const EY = 3.78, RY = 4.4, EZ = -0.1, RZ = F, HIP = 0.85;
  caja(2.2, 11.9, 3.7, EY, EZ, F, 'concreto', ROJO3);
  const P = (x, t, h) => [x, EY + (RY - EY) * t + h, EZ + (RZ - EZ) * t];
  cuad(P(2.2, 0, 0), P(11.9, 0, 0), P(11.9 - HIP, 1, 0), P(2.2 + HIP, 1, 0), 'liso', 0x744033);
  cuad([2.2, EY, EZ], [2.2 + HIP, RY, RZ], [2.2, EY, RZ], [2.2, EY, RZ], 'liso', TEJAS[1]);
  cuad([11.9, EY, EZ], [11.9 - HIP, RY, RZ], [11.9, EY, RZ], [11.9, EY, RZ], 'liso', TEJAS[1]);
  const NC = 36, NR = 6, W = 9.7 / NC;
  for (let r = 0; r < NR; r++) {
    const t0 = r / NR, t1 = (r + 1) / NR;
    for (let c = 0; c < NC; c++) {
      const x0 = 2.2 + c * W, x1 = x0 + W * 0.9;
      if (x0 < 2.2 + HIP * t0 - 0.02 || x1 > 11.9 - HIP * t0 + 0.02) continue;
      const a = x0 + W * 0.22, b = x1 - W * 0.22;
      const col = TEJAS[(c * 7 + r * 3 + ((c * r) % 4)) % 5];
      const h0 = 0.12, h1 = 0.065;
      cuad(P(x0, t0, 0.01), P(a, t0, h0), P(a, t1, h1), P(x0, t1, 0.01), 'liso', col);
      cuad(P(a, t0, h0), P(b, t0, h0), P(b, t1, h1), P(a, t1, h1), 'liso', col);
      cuad(P(b, t0, h0), P(x1, t0, 0.01), P(x1, t1, 0.01), P(b, t1, h1), 'liso', col);
      cuad(P(x0, t0, 0), P(x1, t0, 0), P(b, t0, h0), P(a, t0, h0), 'liso', 0x6b3b2e);
    }
  }

  // ---------- Upper floor facade ----------
  const op = {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.06};
  const y0 = 4.45, y1 = 5.62;
  for (const [a, b] of [[2.4, 3.3], [3.3, 5.2], [5.2, 5.65], [6.05, 6.6], [6.6, 8.65], [8.65, 9.2]])
    ventana('frente', a, b, y0, y1, F, op);
  caja(5.65, 6.05, 4.35, 5.65, F - 0.12, F, 'liso', OLIVA);
  // Projecting fascia above the ribbon window
  caja(2.75, 9.25, 5.65, 6.25, F - 0.45, F, 'concreto', ROJO);
  caja(2.7, 9.3, 6.25, 6.33, F - 0.5, F, 'concreto', ROJO3);
  caja(9.25, 9.37, 4.4, 6.25, F - 0.12, F, 'concreto', ROJO2);
  caja(9.37, 11.9, 6.22, 6.32, F - 0.06, F, 'concreto', ROJO3);

  // ---------- Left wing with tiled lean-to ----------
  const Q = (z, t, h) => [0.2 + 2.0 * t, 4.0 + 2.2 * t + h, z];
  cuad(Q(3.1, 0, 0), Q(12.4, 0, 0), Q(12.4, 1, 0), Q(3.1, 1, 0), 'liso', 0x744033);
  for (const z of [3.1, 12.4])
    cuad([0.2, 4.0, z], [2.2, 4.0, z], [2.2, 6.2, z], [2.2, 6.2, z], 'concreto', ROJO);
  const NZ = 30, NL = 7, D = 9.3 / NZ;
  for (let r = 0; r < NL; r++) {
    const t0 = r / NL, t1 = (r + 1) / NL;
    for (let c = 0; c < NZ; c++) {
      const z0 = 3.1 + c * D, z1 = z0 + D * 0.9, a = z0 + D * 0.22, b = z1 - D * 0.22;
      const col = TEJAS[(c * 3 + r * 7 + ((c * r) % 3)) % 5];
      cuad(Q(z0, t0, 0.01), Q(a, t0, 0.12), Q(a, t1, 0.06), Q(z0, t1, 0.01), 'liso', col);
      cuad(Q(a, t0, 0.12), Q(b, t0, 0.12), Q(b, t1, 0.06), Q(a, t1, 0.06), 'liso', col);
      cuad(Q(b, t0, 0.12), Q(z1, t0, 0.01), Q(z1, t1, 0.01), Q(b, t1, 0.06), 'liso', col);
    }
  }
  ventana('frente', 0.6, 1.8, 1.1, 2.4, 3.1, {vidrio: VID, marco: MARCO, nx: 2});
  caja(0.5, 1.9, 1.0, 1.1, 3.0, 3.1, 'concreto', ROJO3);

  // ---------- Rear elevations (inferred) ----------
  const re = {vidrio: VID, marco: MARCO, nx: 2};
  ventana('fondo', 2.8, 4.6, 3.8, 5.2, 12.4, re);
  ventana('fondo', 5.2, 7.0, 3.8, 5.2, 12.4, re);
  ventana('fondo', 2.8, 4.6, 0.1, 2.4, 12.4, re);
  ventana('fondo', 5.2, 7.0, 1.0, 2.4, 12.4, re);
  ventana('fondo', 0.7, 1.7, 1.2, 2.4, 12.4, {vidrio: VID, marco: MARCO});
  for (const z of [13.4, 16.3]) {
    ventana('izq', z, z + 1.8, 3.8, 5.1, 7.5, re);
    ventana('izq', z, z + 1.8, 0.9, 2.3, 7.5, re);
  }
  ventana('fondo', 8.5, 10.9, 3.8, 5.1, 19.3, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('fondo', 8.5, 10.9, 0.9, 2.3, 19.3, {vidrio: VID, marco: MARCO, nx: 3});
}
