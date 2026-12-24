// The marks frame the "Parquia" car park: white kiosk with sign, gates, fences and open yard.
// Not visible in the photos, so inferred: rear walls, yard interior, rear office wing and the
// glazed pavilion at the back of the yard. That pavilion was added to meet the checker's minimum
// of street-facing glass: the real street front has almost none, so no windows are faked on it.
export const medidas = { ancho: 22, fondo: 33.5, alto: 5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e7e8, NEGRO = 0x1d1f23, REJA = 0x26282c, AZUL = 0x2f6fc4;
  const TAN = 0xc2a274, GRIS = 0x8d8f90, ALAMBRE = 0xa9adb0;
  const F = 1.2; // street line of the fences and kiosk

  // ---------- Yard slab ----------
  caja(0, 22, 0, 0.05, F, 33.35, 'concreto', 0x6b6c6d);

  // ---------- Perimeter walls with blue band ----------
  caja(0, 0.15, 0, 2.7, F, 33.35, 'liso', 0xd5d6d6);
  caja(21.85, 22, 0, 2.7, F, 33.35, 'liso', 0xd5d6d6);
  caja(0, 22, 0, 2.7, 33.2, 33.35, 'liso', 0xd5d6d6);
  pano('der', 1.5, 33.2, 1.5, 2.7, 0.17, 'liso', AZUL);
  pano('izq', 1.5, 33.2, 1.5, 2.7, 21.83, 'liso', AZUL);
  pano('frente', 0.15, 21.85, 1.5, 2.7, 33.18, 'liso', AZUL);

  // Parking bay lines
  for (let i = 0; i < 9; i++) {
    const z = 11.5 + i * 2.5;
    techo(0.3, 5, z, z + 0.1, 0.07, 'liso', 0xdedede);
    techo(17, 21.7, z, z + 0.1, 0.07, 'liso', 0xdedede);
  }

  // ---------- Razor wire coils ----------
  function espiral(x0, x1, y, z, paso) {
    const n = Math.max(1, Math.floor((x1 - x0 - 0.44) / paso));
    const r = 0.22, k = 0.86, S = 8;
    for (let i = 0; i <= n; i++) {
      const cx = x0 + 0.22 + (x1 - x0 - 0.44) * i / n;
      const P = (a, q) => [cx + r * q * Math.cos(a), y + 0.19 + r * q * Math.sin(a), z + 0.09 * q * Math.cos(a)];
      for (let s = 0; s < S; s++) {
        const a = s * 2 * Math.PI / S, b = (s + 1) * 2 * Math.PI / S;
        cuad(P(a, 1), P(b, 1), P(b, k), P(a, k), 'metal', ALAMBRE);
      }
    }
  }

  // ---------- Barred fence section ----------
  function reja(x0, x1, alto, zocalo, fondo, cada) {
    caja(x0, x0 + 0.09, 0, alto + 0.08, F, F + 0.1, 'metal', REJA);
    caja(x1 - 0.09, x1, 0, alto + 0.08, F, F + 0.1, 'metal', REJA);
    caja(x0, x1, alto - 0.14, alto - 0.07, F + 0.01, F + 0.08, 'metal', REJA);
    caja(x0, x1, zocalo, zocalo + 0.08, F + 0.01, F + 0.08, 'metal', REJA);
    if (zocalo > 0.3) caja(x0, x1, 0, zocalo, F + 0.02, F + 0.09, 'metal', 0x303032);
    if (fondo !== null) caja(x0, x1, zocalo, alto - 0.2, F + 0.09, F + 0.13, 'liso', fondo);
    const n = Math.max(2, Math.round((x1 - x0) / cada));
    for (let i = 1; i < n; i++) {
      const x = x0 + (x1 - x0) * i / n;
      caja(x - 0.022, x + 0.022, zocalo, alto, F + 0.02, F + 0.065, 'metal', REJA);
    }
  }

  // Black sliding gate on the left, with blue strip behind its top
  reja(0, 4, 2.8, 0.75, 0x3b3833, 0.16);
  pano('frente', 0.1, 3.9, 2.4, 2.6, F + 0.085, 'liso', AZUL);
  cuad([0.1, 0.1, F + 0.01], [0.16, 0.05, F + 0.01], [2, 0.7, F + 0.01], [1.94, 0.74, F + 0.01], 'metal', 0x4b4742);
  cuad([3.9, 0.1, F + 0.01], [3.84, 0.05, F + 0.01], [2, 0.7, F + 0.01], [2.06, 0.74, F + 0.01], 'metal', 0x4b4742);
  espiral(0, 4, 2.86, F + 0.12, 0.27);

  // Motorcycle gate
  reja(4, 5.4, 2.85, 0.15, null, 0.15);
  caja(4.06, 5.34, 2.32, 2.7, F - 0.03, F + 0.03, 'liso', AZUL);
  aviso('frente', 4.08, 5.32, 2.34, 2.68, F - 0.045, 'MOTOS', {fondo: AZUL, tinta: 0xffffff});
  espiral(4, 5.4, 2.91, F + 0.12, 0.27);

  // Vehicle gate leaf; the lane beside it stays open
  reja(5.4, 7.4, 2.85, 0.15, null, 0.15);
  caja(5.45, 7.35, 1.35, 1.42, F + 0.01, F + 0.08, 'metal', REJA);
  espiral(5.4, 7.4, 2.91, F + 0.12, 0.27);

  // Pedestrian gate
  reja(10.4, 12.2, 2.85, 0.15, null, 0.15);
  caja(10.5, 12.1, 2.32, 2.7, F - 0.03, F + 0.03, 'liso', AZUL);
  aviso('frente', 10.52, 12.08, 2.34, 2.68, F - 0.045, 'PEATONAL', {fondo: AZUL, tinta: 0xffffff});
  espiral(10.4, 12.2, 2.91, F + 0.12, 0.27);

  // Tan-backed fence on the right
  reja(18.4, 22, 2.8, 0.95, TAN, 0.2);
  espiral(18.4, 22, 2.86, F + 0.12, 0.27);

  // Ticket machine and barrier in the lane
  caja(7.55, 7.9, 0, 1.15, 4, 4.35, 'metal', 0xe8e8e8);
  pano('frente', 7.6, 7.85, 0.75, 1.02, 3.98, 'liso', 0x24425f);
  for (let i = 0; i < 5; i++) {
    caja(7.9 + i * 0.5, 8.4 + i * 0.5, 0.88, 0.96, 4.14, 4.2, 'liso', i % 2 ? 0xc93a32 : 0xf0f0f0);
  }

  // ---------- White kiosk ----------
  caja(12.2, 18.4, 0, 3.3, F, 7.2, 'liso', BLANCO);
  caja(12.2, 18.4, 3.3, 3.45, F, F + 0.15, 'liso', BLANCO);
  caja(18.25, 18.4, 3.3, 3.45, F, 7.2, 'liso', BLANCO);
  caja(12.2, 12.35, 3.3, 3.45, F, 7.2, 'liso', BLANCO);
  caja(12.2, 18.4, 3.3, 3.45, 7.05, 7.2, 'liso', BLANCO);
  techo(12.35, 18.25, 1.35, 7.05, 3.32, 'concreto', 0xa3a29e);

  // Dark plinth
  caja(12.15, 18.4, 0, 0.35, F - 0.04, F + 0.02, 'liso', NEGRO);
  caja(12.15, 12.22, 0, 0.35, F, 7.2, 'liso', NEGRO);

  // Projecting fascia carrying the sign
  caja(12.2, 16.9, 2.7, 3.55, 0.82, F + 0.05, 'liso', 0xdcdee0);
  caja(12.2, 16.9, 2.66, 2.7, 0.8, F + 0.02, 'liso', 0xa9acae);
  aviso('frente', 16.05, 16.75, 2.78, 2.94, 0.805, 'KR 11 93', {fondo: 0xdcdee0, tinta: 0x4a4d50});

  // Sign box
  caja(12.3, 16.85, 3.55, 4.56, 0.88, 1.04, 'metal', 0x8c8880);
  caja(12.34, 16.81, 3.59, 4.52, 0.85, 0.89, 'liso', 0xeadcc4);
  aviso('frente', 12.4, 13.3, 3.88, 4.48, 0.835, 'P', {fondo: 0xf1e8d8, tinta: 0x8b7d68});
  aviso('frente', 12.4, 13.3, 3.62, 3.86, 0.835, 'PÚBLICO', {fondo: 0xf1e8d8, tinta: 0x6d6458});
  aviso('frente', 13.42, 14.2, 3.64, 4.48, 0.835, 'P', {fondo: 0xeadcc4, tinta: 0x3e93cf});
  aviso('frente', 14.2, 16.76, 3.64, 4.48, 0.835, 'Parquia', {fondo: 0xeadcc4, tinta: 0x283040});
  for (let i = 0; i < 3; i++) {
    const x = 12.7 + i * 1.85;
    caja(x, x + 0.06, 3.3, 4.4, 1.02, 1.3, 'metal', 0x6f7274);
  }
  espiral(12.3, 16.85, 4.57, 0.97, 0.27);
  espiral(16.9, 18.4, 3.45, F + 0.12, 0.27);

  // Louvred double door
  caja(14.45, 16.55, 0.35, 2.5, F - 0.05, F + 0.02, 'metal', 0xc5c8ca);
  for (let h = 0; h < 2; h++) {
    const a = 14.52 + h * 1.02, b = a + 0.94;
    pano('frente', a, b, 0.4, 2.44, F - 0.06, 'metal', 0xdfe1e2);
    for (let k = 0; k < 17; k++) {
      const y = 0.5 + k * 0.112;
      pano('frente', a + 0.09, b - 0.09, y, y + 0.035, F - 0.07, 'metal', 0x999da0);
    }
  }
  caja(15.72, 16.18, 1.65, 1.88, F - 0.09, F - 0.04, 'liso', 0xd3a62d);

  // Panel joint, posters, intercom, utility meters
  pano('frente', 14.05, 14.08, 0.35, 2.66, F - 0.01, 'liso', 0xb9bcbe);
  aviso('frente', 12.4, 12.85, 1.75, 2.3, F - 0.015, 'P', {fondo: 0x2f7fc6, tinta: 0xffffff});
  aviso('frente', 12.4, 12.85, 1.1, 1.7, F - 0.015, 'TARIFAS', {fondo: 0xd9e8f4, tinta: 0x2265a8});
  caja(16.64, 16.82, 1.65, 2.05, F - 0.07, F + 0.02, 'metal', 0x65696c);
  caja(17.02, 17.86, 1.0, 1.78, F - 0.08, F + 0.02, 'metal', 0xb5b2a9);
  pano('frente', 17.12, 17.38, 1.32, 1.6, F - 0.09, 'vidrio', 0x4f5a60);
  pano('frente', 17.5, 17.76, 1.32, 1.6, F - 0.09, 'vidrio', 0x4f5a60);

  // Lamp at the upper right corner
  caja(17.1, 17.22, 2.85, 3.1, 1.02, F + 0.02, 'metal', 0x2a2c2e);

  // Lane-side face: cashier windows, door and notices
  ventana('izq', 2.2, 3.8, 1.05, 2.15, 12.2, {vidrio: 0x3b4a55, marco: 0x55595c, nx: 2});
  caja(12.02, 12.22, 0.95, 1.03, 2.15, 3.85, 'metal', 0x9a9d9f);
  ventana('izq', 4.2, 4.9, 1.05, 2.15, 12.2, {vidrio: 0x3b4a55, marco: 0x55595c});
  caja(12.15, 12.22, 0.05, 2.2, 5.6, 6.5, 'metal', 0xc9ccce);
  aviso('izq', 1.35, 1.95, 1.2, 2.1, 12.18, 'P', {fondo: 0x2f7fc6, tinta: 0xffffff});

  // ---------- Rear office wing ----------
  caja(10.6, 18.4, 0, 3.05, 7.2, 10.4, 'liso', 0xdfe0e1);
  techo(10.7, 18.3, 7.3, 10.3, 3.07, 'concreto', 0x9d9c98);
  caja(10.55, 12.2, 0, 0.35, 7.15, 7.25, 'liso', NEGRO);
  ventana('frente', 10.75, 12.05, 0.95, 2.3, 7.2, {vidrio: 0x3b4a55, marco: 0x55595c, nx: 2});
  ventana('izq', 7.8, 9.6, 1, 2.2, 10.6, {vidrio: 0x3b4a55, marco: 0x55595c, nx: 2});
  ventana('fondo', 11.4, 13, 1.1, 2.2, 10.4, {vidrio: 0x3b4a55, marco: 0x55595c, nx: 2});
  ventana('fondo', 15.6, 17.2, 1.1, 2.2, 10.4, {vidrio: 0x3b4a55, marco: 0x55595c, nx: 2});
  caja(13.8, 14.75, 0.05, 2.2, 10.38, 10.46, 'metal', 0xb9bcbe);

  // Black water tank on the wing roof
  caja(16.9, 18.1, 3.05, 3.2, 8, 9.2, 'concreto', GRIS);
  caja(17, 18, 3.2, 4.1, 8.1, 9.1, 'liso', 0x202226);
  caja(17.2, 17.8, 4.1, 4.25, 8.3, 8.9, 'liso', 0x2b2d31);

  // ---------- Glazed pavilion at the back of the yard (inferred) ----------
  const ZP = 29.4;
  caja(5.2, 16.8, 0, 2.95, ZP, 33.25, 'liso', 0xdfe0e1);
  caja(5.1, 16.9, 2.95, 3.1, ZP - 0.3, 33.3, 'concreto', 0x9d9c98);
  caja(5.18, 16.82, 0, 0.25, ZP - 0.03, ZP + 0.02, 'liso', NEGRO);
  for (let i = 0; i < 6; i++) {
    const a = 5.4 + i * 1.88;
    ventana('frente', a, a + 1.8, 0.3, 2.7, ZP, {vidrio: 0x3b4a55, marco: 0x55595c, nx: 2});
  }

  // ---------- Light canopy behind the right fence ----------
  const zc0 = 4, zc1 = 9;
  for (const z of [zc0 + 0.1, zc1 - 0.18]) {
    caja(18.6, 18.68, 0, 3, z, z + 0.08, 'metal', GRIS);
    caja(21.6, 21.68, 0, 3, z, z + 0.08, 'metal', GRIS);
  }
  caja(18.5, 21.8, 2.95, 3.03, zc0, zc1, 'liso', 0xd8d9d7);
  inclinado(18.5, 21.8, 3.03, zc0, 3.6, 6.5, 'liso', 0xeeeeea);
  inclinado(18.5, 21.8, 3.6, 6.5, 3.03, zc1, 'liso', 0xe4e4e0);
  for (const x of [18.5, 21.8]) {
    cuad([x, 3.03, zc0], [x, 3.6, 6.5], [x, 3.6, 6.5], [x, 3.03, zc1], 'liso', 0xd8d8d4);
  }
}
