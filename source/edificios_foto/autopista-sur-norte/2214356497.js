export const medidas = { ancho: 13.4, fondo: 36.6, alto: 7.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13.4, D = 36.6;
  const NEGRO = 0x25262b, NERV = 0x303138, BLANCO = 0xd6d7d4, GRIS = 0x9b9c9a;
  const AMAR = 0xd9a21f, VID = 0x27323a, MARCO = 0x1b1c1f, ROJO = 0xc62f30;
  const ZG = 0.4;    // glazing plane
  const ZP = 1.2;    // recessed entrance plane
  const YB = 3.6;    // underside of the black fascia
  const YT = 6.7;    // top of the fascia
  const E0 = 10.3, E1 = 12.3; // entrance

  // ---------- massing ----------
  caja(0, W, 0, 5.6, ZP, D, 'concreto', GRIS);
  caja(0, E0, 0, YB, ZG, ZP, 'liso', 0x2b2c30);
  caja(E1, W, 0, YB, ZG, ZP, 'liso', 0x2b2c30);
  caja(E0, E1, 2.35, YB, ZG, ZP, 'liso', 0x2b2c30);
  caja(0, W, YB, YT, 0, ZP, 'metal', NEGRO);

  // ---------- fascia: ribbed black cladding ----------
  const nr = 66;
  for (let i = 0; i <= nr; i++) {
    const x = 0.03 + i * (W - 0.1) / nr;
    caja(x, x + 0.04, YB + 0.08, YT - 0.1, -0.03, 0, 'metal', NERV);
  }
  for (let i = 1; i < 6; i++) {
    const x = i * W / 6;
    caja(x - 0.02, x + 0.02, YB + 0.05, YT - 0.05, -0.04, 0, 'metal', 0x17181b);
  }
  caja(0, W, 5.12, 5.16, -0.04, 0, 'metal', 0x17181b);
  caja(0, W, YT - 0.1, YT, -0.06, 0, 'metal', 0x3b3c41);
  caja(0, W, YB, YB + 0.08, -0.05, 0, 'metal', 0x3b3c41);
  techo(0, W, 0, ZP, YT + 0.005, 'metal', 0x55575a);

  // small posts along the parapet
  for (let i = 0; i < 7; i++) {
    const x = 0.5 + i * 2.05;
    caja(x, x + 0.05, YT, 7.0, 0.1, 0.15, 'metal', 0x77797a);
  }

  // ---------- base and white pillars ----------
  caja(0, E0, 0, 0.16, 0.12, ZG, 'concreto', 0xc4c4bf);
  caja(E1, W, 0, 0.16, 0.12, ZG, 'concreto', 0xc4c4bf);
  caja(E0, E1, 0, 0.05, 0.12, ZP, 'concreto', 0xaaaaa6);
  caja(0, 0.5, 0, YB, 0.05, ZG, 'liso', BLANCO);
  caja(6.6, 7.2, 0, YB, 0.05, ZG, 'liso', BLANCO);

  // ---------- left bay: shop window with banner ----------
  ventana('frente', 0.5, 6.6, 0.16, 2.08, ZG, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
  ventana('frente', 0.5, 6.6, 2.08, YB, ZG, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
  const zb = 0.26;
  caja(0.6, 6.5, 2.1, 3.52, zb, ZG, 'liso', 0xd9dcde);
  // simplified red cars on the banner
  const auto = (x) => {
    const f = zb - 0.012;
    cuad([x, 2.76, f], [x + 1.5, 2.76, f], [x + 1.42, 3.08, f], [x + 0.06, 3.05, f], 'liso', ROJO);
    cuad([x + 0.22, 3.05, f], [x + 1.25, 3.05, f], [x + 1.0, 3.34, f], [x + 0.45, 3.34, f], 'liso', 0xa82428);
    cuad([x + 0.36, 3.07, f - 0.008], [x + 1.08, 3.07, f - 0.008], [x + 0.93, 3.28, f - 0.008], [x + 0.5, 3.28, f - 0.008], 'liso', 0x24282d);
    for (const w of [0.2, 1.05])
      pano('frente', x + w, x + w + 0.25, 2.67, 2.91, f - 0.01, 'liso', 0x1d1e20);
  };
  auto(1.1);
  auto(4.25);
  aviso('frente', 0.95, 2.05, 2.3, 2.56, zb - 0.015, '$126.990.000', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 2.1, 2.75, 2.3, 2.56, zb - 0.015, '0.12%', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 4.05, 5.2, 2.3, 2.56, zb - 0.015, '$81.590.000', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 5.25, 5.95, 2.3, 2.56, zb - 0.015, '0.12%', {fondo: ROJO, tinta: 0xffffff});
  // chevron between both cars
  const c = zb - 0.012;
  cuad([3.3, 3.05, c], [3.38, 3.05, c], [3.62, 3.42, c], [3.54, 3.42, c], 'liso', 0x33353a);
  cuad([3.3, 3.05, c], [3.38, 3.05, c], [3.62, 2.68, c], [3.54, 2.68, c], 'liso', 0x33353a);

  // ---------- right bays: dark showroom glass ----------
  ventana('frente', 7.2, E0, 0.16, 2.3, ZG, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 7.2, E0, 2.3, YB, ZG, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  aviso('frente', 7.5, 8.65, 0.98, 1.2, ZG - 0.075, 'RENAULT ARKANA', {fondo: 0x27323a, tinta: 0xffffff});
  aviso('frente', 7.5, 8.65, 0.76, 0.98, ZG - 0.075, 'E-TECH HYBRID', {fondo: 0x27323a, tinta: 0xffffff});
  ventana('frente', E1, W, 0.16, 2.3, ZG, {vidrio: VID, marco: MARCO, nx: 1, ny: 1});
  ventana('frente', E1, W, 2.3, YB, ZG, {vidrio: VID, marco: MARCO, nx: 1, ny: 1});
  ventana('frente', E0, E1, 2.35, YB, ZG, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});

  // ---------- recessed entrance ----------
  ventana('frente', E0, E1, 0.05, 2.35, ZP, {vidrio: 0x1b2329, marco: MARCO, nx: 2, ny: 1});
  const xm = (E0 + E1) / 2;
  for (const x of [xm - 0.16, xm + 0.12])
    caja(x, x + 0.04, 0.8, 1.5, ZP - 0.1, ZP, 'metal', 0xb9bcbe);
  caja(E0 - 0.05, E0 + 0.03, 0, 2.35, 0.3, ZG + 0.05, 'metal', MARCO);
  caja(E1 - 0.03, E1 + 0.05, 0, 2.35, 0.3, ZG + 0.05, 'metal', 0x6d7073);

  // ---------- yellow portal panel ----------
  caja(10.25, 12.25, 2.05, 6.02, -0.16, 0, 'liso', AMAR);
  for (const x of [10.9, 11.58])
    pano('frente', x, x + 0.02, 2.07, 6.0, -0.165, 'liso', 0xc18f1b);

  // ---------- yellow and black pennant strings ----------
  const hilos = [[4.2, -0.24], [3.96, -0.34]];
  for (let h = 0; h < 2; h++) {
    const y = hilos[h][0], z = hilos[h][1];
    caja(0.05, W - 0.05, y, y + 0.02, z - 0.01, z + 0.01, 'metal', 0x4a4a48);
    for (let i = 0; i < 5; i++) {
      const x = 0.08 + i * 3.29;
      caja(x, x + 0.03, y - 0.005, y + 0.025, z - 0.01, 0, 'metal', 0x4a4a48);
    }
    const n = 38, paso = (W - 0.2) / n;
    for (let i = 0; i < n; i++) {
      const a = 0.1 + i * paso, b = a + paso * 0.94, m = (a + b) / 2;
      cuad([a, y + 0.01, z], [b, y + 0.01, z], [m + 0.015, y - 0.33, z - 0.03], [m - 0.015, y - 0.33, z - 0.03],
        'liso', (i + h) % 2 ? 0x453b3e : 0xd5cf62);
    }
  }

  // ---------- low-pitched metal roof behind the parapet ----------
  const zc = 18.9, yc = 6.15, zf = D - 0.2;
  inclinado(0.2, W - 0.2, 5.62, ZP, yc, zc, 'metal', 0x8d9193);
  inclinado(0.2, W - 0.2, yc, zc, 5.62, zf, 'metal', 0x8d9193);
  caja(0, 0.2, 5.6, 6.3, ZP, D, 'concreto', 0x8f908e);
  caja(W - 0.2, W, 5.6, 6.3, ZP, D, 'concreto', 0x8f908e);
  caja(0.2, W - 0.2, 5.6, 6.3, zf, D, 'concreto', 0x8f908e);
  caja(0.2, W - 0.2, yc - 0.06, yc + 0.05, zc - 0.15, zc + 0.15, 'metal', 0x75797b);
  // translucent roof strips
  const alt = (z) => z < zc ? 5.62 + (yc - 5.62) * (z - ZP) / (zc - ZP) : yc - (yc - 5.62) * (z - zc) / (zf - zc);
  for (const x of [2.6, 6.2, 9.8]) {
    inclinado(x, x + 1, alt(4) + 0.025, 4, alt(16) + 0.025, 16, 'liso', 0xc3cccd);
    inclinado(x, x + 1, alt(22) + 0.025, 22, alt(33) + 0.025, 33, 'liso', 0xc3cccd);
  }
  // rooftop air-conditioning units
  for (const z of [9, 26]) {
    caja(4.2, 5.5, 5.6, 6.7, z, z + 1.1, 'metal', 0xb4b7b6);
    techo(4.4, 5.3, z + 0.2, z + 0.9, 6.71, 'metal', 0x55595b);
  }

  // ---------- blank side walls with shallow structural pilasters ----------
  for (let i = 0; i < 7; i++) {
    const z = 1.3 + i * 5.8;
    if (z + 0.35 > D) continue;
    pano('izq', z, z + 0.35, 0, 6.3, -0.005 + 0.005, 'concreto', 0x858684);
    pano('der', z, z + 0.35, 0, 6.3, W, 'concreto', 0x858684);
  }

  // ---------- inferred back: service shutter, door and high windows ----------
  const zt = D - 0.001;
  pano('fondo', 1.2, 5.0, 0, 3.4, zt + 0.001, 'metal', 0x6e7376);
  pano('fondo', 6.2, 7.2, 0, 2.2, zt + 0.001, 'metal', 0x50565a);
  rejilla(8.0, 12.8, 3.4, 4.6, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.07, {vidrio: 0x3a474e, marco: 0x55595b, nx: 2, ny: 1});
  }, {margenX: 0.15, margenY: 0.05});
}
