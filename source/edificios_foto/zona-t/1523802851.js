export const medidas = { ancho: 6.1, fondo: 16.2, alto: 20.55 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd9d5cf, BEIGE = 0xc6c0b5, GRIS = 0x6b6d72, JUNTA = 0x4c4e53;
  const ACERO = 0x75808f, LOSA = 0x5d6066, REJA = 0xa3a8ae, CORONA = 0xb9b5ae;
  const X = 4.5, YB = 4.9, Z0 = 0.1, ZM = 4.15;

  // ---------- Main volumes ----------
  caja(0, X, 0, YB, Z0, ZM, 'liso', GRIS);              // grey plinth
  caja(X, 6.0, 0, 19.5, 4.2, 10, 'liso', BLANCO);       // tall white tower
  caja(2.3, X, 0, 17.3, ZM, 10, 'concreto', BEIGE);     // wall behind the stairs
  caja(0, 2.3, 0, 15.6, ZM, 10, 'concreto', BEIGE);
  caja(0, 6.0, 0, 15.6, 10, 15.9, 'liso', BLANCO);      // rear volume

  // ---------- Plinth: front of glossy grey panels ----------
  const filas = 7, hf = YB / filas;
  for (let i = 0; i < filas; i++) {
    pano('frente', 0.08, X - 0.08, i * hf + 0.03, (i + 1) * hf - 0.03, Z0 - 0.02, 'vidrio', 0x7d828a);
    if (i > 0) {
      caja(0, X, i * hf - 0.025, i * hf + 0.025, Z0 - 0.04, Z0 + 0.02, 'metal', JUNTA);
      pano('der', Z0, ZM, i * hf - 0.015, i * hf + 0.015, X + 0.012, 'liso', JUNTA);
    }
  }
  caja(0, 0.08, 0, YB, Z0 - 0.04, Z0 + 0.02, 'metal', GRIS);
  caja(X - 0.08, X, 0, YB, Z0 - 0.04, Z0 + 0.02, 'metal', GRIS);
  caja(0, X, YB - 0.08, YB + 0.05, Z0 - 0.04, Z0 + 0.12, 'metal', GRIS);
  caja(X - 0.12, X + 0.02, YB - 0.08, YB + 0.05, Z0, ZM, 'metal', GRIS);

  // Parking sign, on the right side of the plinth
  aviso('der', 0.3, 0.88, 3.95, 4.55, X + 0.03, 'P', {fondo: 0x1d2566, tinta: 0xffffff});
  aviso('der', 0.3, 0.88, 3.65, 3.95, X + 0.03, '→', {fondo: 0x1d2566, tinta: 0xffffff});
  aviso('der', 0.98, 3.4, 4.12, 4.55, X + 0.03, 'PARQUEADERO', {fondo: GRIS, tinta: 0xf0eee6});
  aviso('der', 0.98, 2.5, 3.65, 4.08, X + 0.03, 'PÚBLICO', {fondo: GRIS, tinta: 0xf0eee6});
  // Side door and vent
  pano('der', 3.15, 4.05, 0.3, 2.75, X + 0.02, 'metal', 0x54565b);
  pano('der', 3.12, 3.16, 0.3, 2.8, X + 0.03, 'metal', 0x35373b);
  pano('der', 3.12, 4.08, 2.75, 2.8, X + 0.03, 'metal', 0x35373b);
  caja(X - 0.02, X + 0.06, 0, 0.3, 3.1, 4.1, 'concreto', 0x77746f);
  pano('der', 0.5, 0.95, 0.85, 1.1, X + 0.025, 'metal', 0x5e4a38);
  // Security camera arm
  caja(3.7, 4.3, 4.3, 4.35, Z0 - 0.09, Z0, 'metal', 0xe8e8e8);

  // ---------- Steel staircase ----------
  caja(X - 0.28, X, YB, 15.65, Z0, Z0 + 0.28, 'metal', ACERO); // corner column
  caja(0, 0.15, YB, 15.65, Z0, Z0 + 0.15, 'metal', ACERO);

  const niveles = [6.2, 8.8, 11.4, 14.0];
  const M = 1.3, ZA = 1.25, ZP = 3.1, N = 7;
  const dz = (ZP - ZA) / N, dy = M / N;

  // sloped railing from (ya, za) to (yb, zb)
  function pasamanos(x, ya, za, yb, zb) {
    const n = 11;
    for (let i = 0; i <= n; i++) {
      const t = i / n, z = za + (zb - za) * t, y = ya + (yb - ya) * t;
      caja(x - 0.012, x + 0.012, y - 0.08, y + 0.98, z - 0.012, z + 0.012, 'metal', REJA);
    }
    for (const h of [0.12, 0.95]) {
      cuad([x, ya + h, za], [x, yb + h, zb], [x, yb + h + 0.06, zb], [x, ya + h + 0.06, za], 'metal', REJA);
    }
  }
  function zanca(x, ya, za, yb, zb) {
    cuad([x, ya - 0.25, za], [x, yb - 0.25, zb], [x, yb + 0.08, zb], [x, ya + 0.08, za], 'metal', ACERO);
  }

  niveles.forEach((L, k) => {
    // front landing with its edge beams
    caja(0, X, L - 0.12, L, Z0, ZA, 'metal', LOSA);
    caja(0, X, L - 0.32, L, Z0, Z0 + 0.1, 'metal', ACERO);
    caja(X - 0.1, X, L - 0.32, L, Z0, ZA, 'metal', ACERO);
    for (const x of [1.1, 2.2, 3.3]) caja(x, x + 0.08, L - 0.28, L - 0.1, Z0 + 0.1, ZA, 'metal', ACERO);
    baranda('frente', 0.05, X - 0.05, L, Z0 + 0.06, {alto: 1.05, color: REJA, cada: 0.14});
    baranda('der', Z0 + 0.25, ZA, L, X - 0.06, {alto: 1.05, color: REJA, cada: 0.14});

    // flight reaching this landing from the rear one (left side)
    const b = L - M;
    for (let i = 0; i < N; i++) {
      const y = b + (i + 1) * dy, z1 = ZP - i * dz;
      caja(0.2, 2.05, y - dy - 0.03, y, z1 - dz, z1, 'metal', LOSA);
    }
    zanca(2.08, b, ZP, L, ZA);
    zanca(0.18, b, ZP, L, ZA);
    pasamanos(2.08, b, ZP, L, ZA);

    // long horizontal side beam at half level
    const m = L + M;
    caja(X - 0.14, X, m - 0.3, m, Z0 + 0.1, ZM + 0.05, 'metal', ACERO);

    if (k < niveles.length - 1) {
      // flight going up toward the back (right side)
      for (let i = 0; i < N; i++) {
        const y = L + (i + 1) * dy, z0 = ZA + i * dz;
        caja(2.45, 4.28, y - dy - 0.03, y, z0, z0 + dz, 'metal', LOSA);
      }
      zanca(4.31, L, ZA, m, ZP);
      zanca(2.42, L, ZA, m, ZP);
      pasamanos(4.31, L, ZA, m, ZP);
      pasamanos(2.42, L, ZA, m, ZP);
      // rear landing
      caja(0, X, m - 0.12, m, ZP, ZM + 0.05, 'metal', LOSA);
      caja(0, X, m - 0.28, m - 0.1, ZP, ZP + 0.08, 'metal', ACERO);
      baranda('der', ZP, ZM, m, X - 0.06, {alto: 1.05, color: REJA, cada: 0.14});
    }
  });
  // railing on top of the plinth
  baranda('der', 2.2, ZM, YB + 0.03, X - 0.06, {alto: 1.05, color: REJA, cada: 0.14});
  // top frame
  caja(0, X, 15.35, 15.65, Z0, Z0 + 0.14, 'metal', ACERO);
  caja(X - 0.14, X, 15.35, 15.65, Z0, ZM + 0.05, 'metal', ACERO);
  caja(0, 0.14, 15.35, 15.65, Z0, ZM + 0.05, 'metal', ACERO);

  // Doors and windows in the wall behind the stairs
  for (const y of [4.95, 7.5, 10.1, 12.7]) {
    ventana('frente', 2.75, 3.6, y + 0.02, y + 2.05, ZM, {vidrio: 0x4a5254, marco: 0x7c7f80, nx: 1, ny: 2});
    ventana('frente', 0.6, 1.8, y + 0.95, y + 2.05, ZM, {vidrio: 0x4a5254, marco: 0x7c7f80, nx: 2, ny: 1});
  }
  // red fire pipes
  caja(4.12, 4.2, YB, 17.0, 4.03, 4.16, 'metal', 0x9c4030);
  caja(3.92, 3.98, YB, 17.0, 4.05, 4.16, 'metal', 0x8a3a2c);

  // ---------- Upper cantilevered terrace ----------
  caja(2.3, X, 16.95, 17.35, 2.9, ZM + 0.05, 'concreto', BEIGE);
  techo(2.3, X, 2.9, 10, 17.36, 'concreto', 0x9a968f);
  baranda('frente', 2.35, X - 0.03, 17.35, 2.96, {alto: 1.05, color: 0x7b828b, cada: 0.35});
  baranda('izq', 2.96, 9.9, 17.35, 2.36, {alto: 1.05, color: 0x7b828b, cada: 0.35});
  // rooftop equipment
  caja(3.5, 4.4, 17.35, 18.5, 5.4, 6.5, 'metal', 0x8b8e90);

  // ---------- White tower ----------
  caja(X, 6.0, 19.42, 19.55, 4.2, 10, 'liso', CORONA);
  techo(X + 0.1, 5.9, 4.3, 9.9, 19.56, 'concreto', 0x99958e);
  baranda('der', 4.3, 9.9, 19.55, 5.94, {alto: 0.95, color: 0x6c737b, cada: 0.9});
  baranda('frente', X + 0.05, 5.94, 19.55, 4.27, {alto: 0.95, color: 0x6c737b, cada: 0.7});
  baranda('izq', 4.3, 9.9, 19.55, X + 0.06, {alto: 0.95, color: 0x6c737b, cada: 0.9});
  baranda('fondo', X + 0.05, 5.94, 19.55, 9.93, {alto: 0.95, color: 0x6c737b, cada: 0.7});
  // faint render joints
  for (const y of [4.9, 8.6, 12.3, 16.0]) {
    pano('der', 4.2, 10, y, y + 0.025, 6.01, 'liso', 0xbcb8b1);
    pano('frente', X, 6.0, y, y + 0.025, 4.19, 'liso', 0xbcb8b1);
  }

  // ---------- Roofs and rear ----------
  techo(0, 2.3, ZM, 10, 15.61, 'concreto', 0x928e87);
  techo(0.15, 5.85, 10.1, 15.75, 15.62, 'concreto', 0x928e87);
  caja(0, 6.0, 15.6, 16.1, 15.75, 15.9, 'liso', CORONA);
  caja(5.85, 6.0, 15.6, 16.1, 10, 15.75, 'liso', CORONA);
  caja(0, 0.15, 15.6, 16.1, ZM, 15.75, 'liso', CORONA);

  rejilla(0.4, 5.6, 4.6, 15.2, 3, 4, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 15.9, {vidrio: 0x53626b, marco: 0x80858a, nx: 2, ny: 1});
  }, {margenX: 0.25, margenY: 0.6});
  pano('fondo', 0.8, 1.8, 0, 2.3, 15.92, 'metal', 0x5b5e63);
  ventana('fondo', 2.6, 5.2, 1.0, 2.5, 15.9, {vidrio: 0x53626b, marco: 0x80858a, nx: 3, ny: 1});
}
