export const medidas = { ancho: 22, fondo: 27.2, alto: 25.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NAVY = 0x364057, JUNTA = 0x283046, NEGRO = 0x23262e, CLARO = 0xc6c9ce;
  const GRIS = 0xb7bac1, MARCO = 0x24272c, VID = 0x8fa3b3, ROJO = 0xa83a3e, ROJO2 = 0x8c2d32;
  const BLANCO = 0xe6e8ea, LOGO = 0xe2e5e8, REJA = 0x2a2d33;
  const X0 = 2.6, X1 = 17.6, L = 2.85, R = 17.35, ZB = 27.0;
  const YB = 4.5, H = 2.95, YT = 22.2, YP = 22.4;

  // ---------- Ground floor (set back under the tower) ----------
  caja(X0, X1, 0, 3.7, 2.4, ZB, 'liso', 0x9a9da3);
  caja(X0, 12.3, 0, 3.7, 1.2, 2.4, 'liso', 0x4a4d53);
  caja(14.1, X1, 0, 3.7, 1.2, 2.4, 'liso', GRIS);
  caja(12.3, 14.1, 3.2, 3.7, 1.2, 2.4, 'liso', NEGRO);

  // ---------- Tower ----------
  caja(L, R, 3.7, YT, 0.5, ZB, 'liso', CLARO);
  caja(X0, X1, 3.7, YP, 0, 0.5, 'liso', NAVY);
  techo(L, R, 0.5, ZB, YT + 0.02, 'concreto', 0x8b8c8c);
  caja(R - 0.2, R + 0.08, YT - 0.2, YP, 0.5, ZB, 'liso', 0x3c4350);
  caja(L - 0.08, L + 0.2, YT - 0.2, YP, 0.5, ZB, 'liso', 0x3c4350);
  caja(L, R, YT - 0.2, YP, ZB - 0.2, ZB, 'liso', 0x3c4350);
  // dark blind core on the left side
  caja(1.4, L, 0, YP, 10.4, 15, 'liso', 0x42464e);

  // Panel joints of the blind front
  for (let i = 1; i < 8; i++) {
    const y = 3.7 + i * 2.34;
    pano('frente', X0, X1, y - 0.015, y + 0.015, -0.012, 'liso', JUNTA);
  }
  for (let i = 0; i < 8; i++) {
    for (let k = 1; k < 6; k++) {
      const x = X0 + k * 2.5 + (i % 2 ? 0.6 : 0);
      pano('frente', x - 0.012, x + 0.012, 3.7 + i * 2.34, Math.min(YP, 3.7 + (i + 1) * 2.34), -0.012, 'liso', JUNTA);
    }
  }

  // ---------- Side balconies ----------
  function balcon(p, s, z0, z1, y) {
    const e = p + s * 0.55;
    const xa = Math.min(p, e), xb = Math.max(p, e);
    caja(xa, xb, y - 0.16, y, z0, z1, 'liso', 0xd5d7da);
    const t = y + 1.0, w = 0.02;
    caja(Math.min(e, e - s * 0.05), Math.max(e, e - s * 0.05), t - 0.05, t, z0, z1, 'metal', REJA);
    cuad([p, t - 0.05, z0 + 0.02], [e, t - 0.05, z0 + 0.02], [e, t, z0 + 0.02], [p, t, z0 + 0.02], 'metal', REJA);
    cuad([p, t - 0.05, z1 - 0.02], [e, t - 0.05, z1 - 0.02], [e, t, z1 - 0.02], [p, t, z1 - 0.02], 'metal', REJA);
    const q = e - s * 0.025;
    const n = 9;
    for (let i = 0; i <= n; i++) {
      const z = z0 + 0.03 + (z1 - z0 - 0.06) * i / n;
      cuad([q, y, z - w], [q, y, z + w], [q, t, z + w], [q, t, z - w], 'metal', REJA);
    }
    for (const z of [z0 + 0.02, z1 - 0.02]) {
      for (let i = 1; i < 3; i++) {
        const x = p + s * 0.18 * i;
        cuad([x - w, y, z], [x + w, y, z], [x + w, t, z], [x - w, t, z], 'metal', REJA);
      }
    }
  }

  // ---------- Six storeys of windows ----------
  for (let f = 0; f < 6; f++) {
    const y = YB + f * H, a = y + 0.12, b = y + 2.5;
    // right side: six window + balcony pairs
    for (let k = 0; k < 6; k++) {
      const z = 0.65 + k * 4.38;
      ventana('der', z + 0.05, z + 2.0, a, b, R, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
      ventana('der', z + 2.2, z + 4.15, a, b, R, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
      balcon(R, 1, z + 2.4, z + 3.95, a);
    }
    // left side: front bay, then two balcony bays
    ventana('izq', 0.7, 2.6, a, b, L, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
    ventana('izq', 3.5, 6.6, a, b, L, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('izq', 6.95, 10.1, a, b, L, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    balcon(L, -1, 3.7, 5.3, a);
    balcon(L, -1, 8.4, 10.0, a);
    // left side behind the core
    for (let k = 0; k < 4; k++) {
      const z = 15.4 + k * 2.9;
      ventana('izq', z, z + 2.2, a, b, L, {vidrio: VID, marco: MARCO});
    }
    // back
    for (let k = 0; k < 5; k++) {
      const x = L + 0.5 + k * 2.8;
      ventana('fondo', x, x + 2.2, a, b, ZB, {vidrio: VID, marco: MARCO});
    }
  }

  // ---------- Left podium ----------
  caja(0, X0, 0, 4.4, 1.2, ZB, 'liso', 0xa9acb1);
  caja(0, X0, 3.7, 5.5, 0.8, 1.4, 'liso', NAVY);
  techo(0.2, X0, 1.4, ZB, 4.42, 'concreto', 0x85868a);
  caja(0, 0.2, 4.4, 7.0, 1.4, ZB, 'concreto', 0x8a8781);
  baranda('frente', 0.05, X0, 5.5, 0.95, {alto: 1.15, color: 0x3a3e46, vidrio: 0xb4c6d0});
  ventana('frente', 0.15, 1.15, 0.05, 2.9, 1.2, {vidrio: 0x6d7d88, marco: MARCO});
  pano('frente', 1.25, 2.55, 0.05, 3.6, 1.18, 'liso', 0xd3d5d8);
  aviso('frente', 1.55, 2.25, 1.6, 2.7, 1.16, 'TOKYO', {fondo: 0xd3d5d8, tinta: 0x2a2d33});

  // ---------- Right podium with garage ----------
  caja(X1, 22, 0, 4.4, 1.6, ZB, 'liso', 0x3a3f49);
  caja(X1, 22, 3.7, 5.55, 0.8, 1.6, 'liso', NAVY);
  techo(X1, 21.8, 1.6, ZB, 4.42, 'concreto', 0x85868a);
  caja(21.8, 22, 4.4, 7.3, 1.2, ZB, 'liso', NEGRO);
  pano('der', 1.6, ZB, 0, 4.4, 21.995, 'liso', NEGRO);
  baranda('frente', X1, 21.75, 5.55, 0.95, {alto: 1.2, color: 0x3a3e46, vidrio: 0xb4c6d0});
  caja(21.0, 22, 0, 3.7, 0.8, 1.6, 'liso', BLANCO);
  caja(X1, 17.8, 0, 3.7, 0.8, 1.6, 'liso', GRIS);
  pano('frente', 17.8, 21.0, 0, 3.7, 1.58, 'metal', 0x3b3a3c);
  for (let i = 0; i < 18; i++) {
    const y = 0.1 + i * 0.2;
    pano('frente', 17.8, 21.0, y, y + 0.05, 1.56, 'metal', 0x242427);
  }
  aviso('frente', 19.15, 19.6, 1.6, 2.05, 1.54, 'P', {fondo: 0xf0f0f0, tinta: 0xc02a2a});
  aviso('frente', 21.2, 21.7, 1.4, 2.5, 0.78, 'P', {fondo: 0x1e2024, tinta: 0xe8c33a});

  // ---------- Shopfront ----------
  const vx = [2.7, 5.1, 7.5, 9.9, 12.3];
  for (let i = 0; i < 4; i++) {
    ventana('frente', vx[i], vx[i + 1], 0.12, 3.55, 1.2, {vidrio: 0x74858d, marco: 0x4b4f55, grosor: 0.05, nx: 2});
  }
  aviso('frente', 8.3, 10.9, 2.95, 3.6, 1.1, "DUNKIN'", {fondo: 0x3b4045, tinta: 0xff4a1e});
  aviso('frente', 11.05, 12.2, 2.95, 3.45, 1.1, 'DUNKIN', {fondo: 0x3b4045, tinta: 0xff4a1e});
  ventana('frente', 12.35, 14.05, 0.03, 3.15, 2.4, {vidrio: 0x30363c, marco: 0x1c1e22, nx: 2});
  for (const x of [15.9, 16.9]) pano('frente', x, x + 0.025, 0, 3.7, 1.185, 'liso', 0x8b8e95);
  pano('frente', 14.1, X1, 2.95, 2.975, 1.185, 'liso', 0x8b8e95);

  // ---------- Tokyo+Zero raised logo ----------
  function trazo(xa, ya, xb, yb, w) {
    const dx = xb - xa, dy = yb - ya, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * w / 2, ny = dx / l * w / 2, d = -0.12;
    const q = [[xa + nx, ya + ny], [xb + nx, yb + ny], [xb - nx, yb - ny], [xa - nx, ya - ny]];
    cuad([q[0][0], q[0][1], d], [q[1][0], q[1][1], d], [q[2][0], q[2][1], d], [q[3][0], q[3][1], d], 'liso', LOGO);
    for (let i = 0; i < 4; i++) {
      const m = q[i], n = q[(i + 1) % 4];
      cuad([m[0], m[1], 0], [n[0], n[1], 0], [n[0], n[1], d], [m[0], m[1], d], 'liso', 0xaab0b8);
    }
  }
  function anillo(xa, xb, ya, yb, c, w) {
    const p = [[xa + c, ya], [xb - c, ya], [xb, ya + c], [xb, yb - c], [xb - c, yb], [xa + c, yb], [xa, yb - c], [xa, ya + c]];
    for (let i = 0; i < 8; i++) {
      const m = p[i], n = p[(i + 1) % 8];
      trazo(m[0], m[1], n[0], n[1], w);
    }
  }
  // broken frame
  trazo(8.4, 11.4, 8.4, 17.5, 0.12);
  trazo(8.34, 17.5, 11.66, 17.5, 0.12);
  trazo(8.34, 11.4, 11.66, 11.4, 0.12);
  trazo(11.6, 15.2, 11.6, 17.5, 0.12);
  trazo(11.6, 11.4, 11.6, 12.85, 0.12);
  // slashed zero
  anillo(11.3, 11.9, 13.1, 14.95, 0.2, 0.11);
  trazo(11.4, 13.4, 11.8, 14.65, 0.09);
  // dashes
  trazo(8.95, 17.0, 9.5, 17.0, 0.2);
  trazo(10.2, 11.95, 10.85, 11.95, 0.22);
  // T O
  trazo(8.9, 16.35, 9.8, 16.35, 0.26);
  trazo(9.35, 15.3, 9.35, 16.25, 0.27);
  anillo(10.08, 10.82, 15.43, 16.35, 0.25, 0.26);
  // K Y
  trazo(9.03, 13.95, 9.03, 15.1, 0.26);
  trazo(9.1, 14.45, 9.72, 15.05, 0.25);
  trazo(9.25, 14.6, 9.75, 13.98, 0.25);
  trazo(10.45, 13.95, 10.45, 14.5, 0.26);
  trazo(10.45, 14.42, 10.05, 15.08, 0.25);
  trazo(10.45, 14.42, 10.87, 15.08, 0.25);
  // O +
  anillo(9.03, 9.75, 12.75, 13.6, 0.24, 0.26);
  trazo(10.0, 13.15, 10.9, 13.15, 0.24);
  trazo(10.45, 12.7, 10.45, 13.6, 0.24);
  aviso('frente', 8.7, 9.95, 11.78, 12.15, -0.03, 'ZERO', {fondo: NAVY, tinta: 0xe2e5e8});

  // ---------- Red corrugated rooftop volume ----------
  caja(2.65, 9.7, YT, 25.0, 0.05, 10.2, 'metal', ROJO);
  caja(9.7, 10.6, YT, 24.8, 0.35, 5, 'metal', ROJO);
  caja(2.6, 9.75, 24.95, 25.05, 0.01, 10.25, 'metal', ROJO2);
  for (let i = 0; i < 24; i++) {
    const x = 2.8 + i * 0.29;
    if (x > 7.95 && x < 9.5) continue;
    pano('frente', x, x + 0.09, YP, 24.95, 0.03, 'metal', ROJO2);
  }
  for (let i = 0; i < 33; i++) {
    const z = 0.2 + i * 0.3;
    if (z > 0.55 && z < 2.6) continue;
    pano('izq', z, z + 0.1, YP, 24.95, 2.63, 'metal', ROJO2);
  }
  for (let i = 0; i < 16; i++) {
    const z = 0.45 + i * 0.28;
    pano('der', z, z + 0.09, YP, 24.8, 10.62, 'metal', ROJO2);
  }
  ventana('frente', 8.1, 9.4, 22.5, 24.6, 0.05, {vidrio: 0x9fb4c2, marco: 0x1f2226, nx: 2, ny: 2});
  ventana('izq', 0.7, 2.5, 22.55, 24.75, 2.65, {vidrio: 0x9fb4c2, marco: 0x1f2226, nx: 2, ny: 2});
  ventana('der', 5.6, 9.4, 22.5, 24.6, 9.7, {vidrio: 0x9fb4c2, marco: 0x1f2226, nx: 3});

  // ---------- Rear roof volume and rising side parapet ----------
  const YR = 24.2, ZW = 6.5, ZR = 15;
  caja(6, R, YT, YR, ZR, ZB, 'liso', 0x7e8184);
  techo(6, R, ZR, ZB, YR + 0.02, 'concreto', 0x8b8c8c);
  ventana('frente', 8, 11, 22.35, 24.0, ZR, {vidrio: VID, marco: MARCO, nx: 3});
  const xi = R - 0.2;
  cuad([R, YT, ZW], [R, YT, ZR], [R, YR, ZR], [R, YP, ZW], 'liso', 0x7e8184);
  cuad([xi, YT, ZW], [xi, YT, ZR], [xi, YR, ZR], [xi, YP, ZW], 'liso', 0x7e8184);
  cuad([xi, YP, ZW], [R, YP, ZW], [R, YR, ZR], [xi, YR, ZR], 'liso', 0x8c8f92);

  // ---------- Roof railings ----------
  const op = {alto: 1.0, color: REJA, cada: 0.35};
  baranda('frente', 10.6, 17.3, YP, 0.2, op);
  baranda('der', 0.2, ZW, YP, 17.25, op);
  baranda('der', ZR, ZB - 0.1, YR, 17.25, {alto: 1.0, color: REJA, cada: 0.5});
  baranda('izq', 10.3, ZB - 0.1, YP, 2.95, {alto: 1.0, color: REJA, cada: 0.6});
  const xr = 17.25;
  cuad([xr, YP + 0.94, ZW], [xr, YR + 0.94, ZR], [xr, YR + 1, ZR], [xr, YP + 1, ZW], 'metal', REJA);
  for (let i = 0; i <= 24; i++) {
    const z = ZW + 0.03 + (ZR - ZW - 0.06) * i / 24;
    const y = YP + (YR - YP) * (z - ZW) / (ZR - ZW);
    cuad([xr, y - 0.02, z - 0.015], [xr, y - 0.02, z + 0.015], [xr, y + 0.97, z + 0.015], [xr, y + 0.97, z - 0.015], 'metal', REJA);
  }
}
