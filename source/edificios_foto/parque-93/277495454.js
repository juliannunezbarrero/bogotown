export const medidas = { ancho: 20.1, fondo: 26.4, alto: 14.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0xb5683f, L2 = 0x9c5535, LD = 0x8a4a30, C = 0x8f8d84, C2 = 0xa3a198;
  const COP = 0x43352e, TEJA = 0x70463c, TEJA2 = 0x7d5046, V = 0x55656e, VD = 0x2a3136, M = 0x2b2724, SOF = 0x6b3527, ROOF = 0x7b736a;

  // Volume with flat roof, parapet and dark coping
  function volumen(x0, x1, y0, y1, z0, z1) {
    const t = 0.22, r = y1 - 0.55, c = y1 - 0.1;
    caja(x0, x1, y0, r, z0, z1, 'ladrillo', L);
    techo(x0 + t, x1 - t, z0 + t, z1 - t, r + 0.02, 'concreto', ROOF);
    const ring = [[x0, x1, z0, z0 + t], [x0, x1, z1 - t, z1], [x0, x0 + t, z0 + t, z1 - t], [x1 - t, x1, z0 + t, z1 - t]];
    for (const q of ring) {
      caja(q[0], q[1], r, c, q[2], q[3], 'ladrillo', L);
      caja(q[0], q[1], c, y1, q[2], q[3], 'liso', COP);
    }
  }
  function sofito(x0, x1, z0, z1, y, mat, col) {
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], mat, col);
  }

  // ---------- LEFT BLOCK ----------
  volumen(4.1, 10.6, 2.55, 13.4, 0, 10);
  caja(4.1, 4.7, 0, 2.55, 0, 10, 'ladrillo', L);
  caja(8.7, 10.6, 0, 2.55, 0, 10, 'ladrillo', L);
  caja(4.7, 8.7, 0, 2.55, 1.3, 10, 'ladrillo', L2);
  sofito(4.7, 8.7, 0, 1.3, 2.54, 'liso', SOF);
  pano('frente', 4.6, 8.8, 2.55, 2.83, -0.015, 'ladrillo', L2);
  caja(4.7, 8.7, 0, 0.12, 0.05, 1.3, 'concreto', C);
  ventana('frente', 6.7, 8.6, 0.15, 2.45, 1.3, { vidrio: VD, marco: M, nx: 2 });

  // Small top window
  ventana('frente', 8.8, 9.45, 10.6, 11.75, 0, { vidrio: 0x8e9698, marco: M, saliente: 0.03 });
  // Wall lamp
  caja(9.35, 9.5, 4.05, 4.22, -0.12, 0, 'metal', M);

  // Concrete balconies
  for (let k = 0; k < 2; k++) {
    const y = 5.9 + k * 3.18;
    ventana('frente', 5.2, 7.1, y + 0.2, y + 2.65, 0, { vidrio: V, marco: M, nx: 2 });
    pano('frente', 5.1, 7.2, y + 2.72, y + 2.95, -0.015, 'ladrillo', L2);
    caja(4.5, 6.9, y, y + 0.18, -1, 0, 'concreto', C);
    sofito(4.5, 6.9, -1, 0, y - 0.005, 'concreto', C);
    caja(4.5, 6.9, y + 0.18, y + 0.75, -1, -0.87, 'concreto', C);
    caja(6.76, 6.9, y + 0.18, y + 1.75, -0.87, 0, 'concreto', C);
    caja(6.45, 6.9, y + 0.75, y + 1.75, -1, -0.87, 'concreto', C);
    caja(4.5, 4.64, y + 0.18, y + 1.6, -0.87, 0, 'concreto', C);
    caja(4.5, 4.68, y + 0.75, y + 1.6, -1, -0.87, 'concreto', C);
    baranda('frente', 4.68, 6.45, y + 0.75, -0.93, { alto: 0.8, color: 0x1d1c1c, cada: 0.14 });
  }

  // ---------- RIGHT TOWER ----------
  volumen(16.6, 20.1, 0, 14.6, 0, 7);
  ventana('izq', 0.65, 1.15, 12.1, 12.9, 16.6, { vidrio: VD, marco: M, saliente: 0.03 });

  // ---------- CENTRAL BAY ----------
  volumen(10.6, 16.6, 0, 12.8, 1.6, 10);
  caja(10.6, 16.6, 0, 9.2, 1.0, 1.6, 'liso', 0x4a403a);
  // Wide upper window
  ventana('frente', 10.65, 16.55, 6.95, 9.1, 1.0, { vidrio: 0x74848e, marco: M, nx: 3 });
  // Vertical glass slots beside the brick body, with concrete bands
  for (const s of [[10.6, 10.95], [16.25, 16.6]]) {
    pano('frente', s[0], s[1], 0, 6.9, 0.97, 'vidrio', VD);
    caja(s[0], s[1], 2.75, 3.2, 0.5, 1.0, 'concreto', C);
    caja(s[0], s[1], 5.85, 6.3, 0.5, 1.0, 'concreto', C);
    caja((s[0] + s[1]) / 2 - 0.03, (s[0] + s[1]) / 2 + 0.03, 0, 6.9, 0.9, 1.0, 'metal', M);
  }
  // Projecting brick body with angled sides
  caja(10.95, 11.6, 0, 6.9, 0.5, 1.0, 'ladrillo', L);
  caja(15.3, 16.25, 0, 6.9, 0.5, 1.0, 'ladrillo', L);
  caja(11.6, 15.3, 4.1, 6.9, 0.2, 1.0, 'ladrillo', L);
  cuad([10.95, 0, 0.5], [11.6, 0, 0.2], [11.6, 6.9, 0.2], [10.95, 6.9, 0.5], 'ladrillo', L);
  cuad([15.3, 0, 0.2], [16.25, 0, 0.5], [16.25, 6.9, 0.5], [15.3, 6.9, 0.2], 'ladrillo', L);
  cuad([11.6, 0, 0.2], [11.6, 0, 0.7], [11.6, 4.1, 0.7], [11.6, 4.1, 0.2], 'ladrillo', L2);
  cuad([15.3, 0, 0.2], [15.3, 0, 0.7], [15.3, 4.1, 0.7], [15.3, 4.1, 0.2], 'ladrillo', L2);
  cuad([10.95, 6.905, 0.5], [11.6, 6.905, 0.2], [15.3, 6.905, 0.2], [16.25, 6.905, 0.5], 'ladrillo', LD);
  sofito(11.6, 15.3, 0.2, 1.0, 4.09, 'liso', SOF);
  pano('frente', 11.6, 15.3, 4.1, 4.36, 0.185, 'ladrillo', L2);
  pano('frente', 11.6, 15.3, 6.68, 6.9, 0.185, 'ladrillo', L2);

  // Entrance
  caja(11.6, 15.3, 0, 4.1, 0.7, 1.0, 'liso', 0x3a3633);
  ventana('frente', 11.65, 15.25, 3.25, 4.07, 0.7, { vidrio: VD, marco: M, nx: 3 });
  caja(11.6, 15.3, 2.7, 3.25, 0.58, 0.7, 'metal', 0x99978f);
  aviso('frente', 12.85, 14.05, 2.84, 3.11, 0.565, '93-48', { fondo: 0x99978f, tinta: 0x1c1a19 });
  ventana('frente', 11.65, 15.25, 0.08, 2.7, 0.7, { vidrio: 0x66747a, marco: 0xa5a59f });
  caja(12.75, 12.8, 0.08, 2.7, 0.64, 0.7, 'metal', 0xa5a59f);
  caja(14.1, 14.15, 0.08, 2.7, 0.64, 0.7, 'metal', 0xa5a59f);
  pano('frente', 11.75, 15.15, 1.22, 1.32, 0.63, 'liso', 0xb9c4c6);
  caja(13.4, 13.48, 0.9, 1.6, 0.58, 0.7, 'metal', 0xc8c8c4);
  // Plaque by the door
  caja(15.42, 15.78, 2.05, 2.38, 0.16, 0.45, 'liso', 0xe4e4e0);

  // Concrete beam and its soffit
  caja(10.2, 17.2, 9.2, 9.85, -0.4, 1.6, 'concreto', C2);
  sofito(10.2, 17.2, -0.4, 0, 9.19, 'concreto', C);
  sofito(10.6, 16.6, 0, 1.0, 9.19, 'liso', SOF);
  for (const x of [12, 15.2]) caja(x - 0.08, x + 0.08, 9.13, 9.2, 0.3, 0.46, 'liso', 0xe8e0cc);

  // Tiled sloping roof in overlapping courses
  const n = 9, ya = 9.85, yb = 11.75, za = -0.05, zb = 1.6;
  for (let i = 0; i < n; i++) {
    const y0 = ya + (yb - ya) * i / n, y1 = ya + (yb - ya) * (i + 1) / n;
    const z0 = za + (zb - za) * i / n, z1 = za + (zb - za) * (i + 1) / n;
    pano('frente', 10.6, 16.6, y0, y0 + 0.06, z0, 'liso', 0x3f2822);
    inclinado(10.6, 16.6, y0 + 0.06, z0, y1, z1, 'liso', i % 2 ? TEJA2 : TEJA);
  }

  // ---------- REAR BODY ----------
  volumen(4.1, 16.6, 0, 12.6, 10, 26.3);
  volumen(16.6, 20.1, 0, 12.6, 7, 26.3);
  // Stair / lift housing on the roof
  caja(11, 14.5, 12, 14.2, 14, 18, 'ladrillo', L2);
  techo(11, 14.5, 14, 18, 14.22, 'concreto', ROOF);

  // ---------- SET-BACK LEFT WING ----------
  volumen(0.1, 4.1, 0, 9.6, 9.5, 26.3);
  caja(0.5, 3.8, 4.0, 5.2, 9.42, 9.5, 'concreto', C);
  ventana('frente', 0.5, 3.8, 5.2, 6.3, 9.5, { vidrio: VD, marco: M, nx: 3 });
  ventana('frente', 0.9, 2.0, 1.4, 2.5, 9.5, { vidrio: VD, marco: M });
  caja(2.6, 3.6, 0, 2.5, 9.44, 9.5, 'metal', 0x3a302b);
  ventana('frente', 1.2, 3.2, 7.4, 8.7, 9.5, { vidrio: V, marco: M, nx: 2 });

  // Left side of the front block
  caja(4.02, 4.1, 4.2, 5.2, 4.2, 8.2, 'concreto', C);
  ventana('izq', 4.2, 8.2, 5.2, 6.2, 4.1, { vidrio: VD, marco: M, nx: 3 });
  ventana('izq', 5, 6.4, 8.9, 10.4, 4.1, { vidrio: V, marco: M, nx: 2 });
  ventana('izq', 5.4, 6.6, 1.4, 2.4, 4.1, { vidrio: VD, marco: M });

  // Upper rear windows above the wing
  for (let i = 0; i < 4; i++)
    ventana('izq', 11.6 + i * 3.7, 13.3 + i * 3.7, 10.1, 11.5, 4.1, { vidrio: V, marco: M, nx: 2 });

  // Right side: mostly blank, sparse windows toward the rear
  rejilla(9, 25, 3.6, 12, 4, 3, (a0, a1, y0, y1) => {
    const m = (a0 + a1) / 2;
    ventana('der', m - 0.7, m + 0.7, y0 + 0.6, y0 + 2.0, 20.1, { vidrio: V, marco: M, nx: 2, saliente: 0.02 });
  }, { margenX: 0, margenY: 0 });

  // Back facade
  for (let j = 0; j < 4; j++) {
    const y = 0.9 + j * 3.05;
    for (let i = 0; i < 5; i++) {
      const x = 5 + i * 3.05;
      ventana('fondo', x, x + 1.9, y, y + 1.55, 26.3, { vidrio: V, marco: M, nx: 2 });
    }
    if (j < 3) ventana('fondo', 1.2, 3, y, y + 1.55, 26.3, { vidrio: V, marco: M, nx: 2 });
  }
}
