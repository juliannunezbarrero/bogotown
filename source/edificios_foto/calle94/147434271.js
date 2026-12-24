export const medidas = { ancho: 18, fondo: 35.8, alto: 16 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PANEL = 0xc2c5cb, PANEL2 = 0xb3b7be, JUNTA = 0x8d9198, MURO = 0xc9cbce;
  const REJA = 0xa3a5a7, REJA2 = 0x8f9193, NEGRO = 0x1d1f22, MARCO = 0xc4cbce;
  const AZUL = 0x2c3f8f, OSCURO = 0x23282c;
  const VID = [0x3d565c, 0x45636a, 0x38505a, 0x4d6d74];
  const CLARO = [0x86abb8, 0x7199a6, 0x93b7c2];

  // Box attached to a wall plane, projecting s metres outward
  function barra(cara, a0, a1, y0, y1, p, s, mat, col){
    if (cara === 'frente') caja(a0, a1, y0, y1, p - s, p + 0.01, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p - 0.01, p + s, mat, col);
    else if (cara === 'izq') caja(p - s, p + 0.01, y0, y1, a0, a1, mat, col);
    else caja(p - 0.01, p + s, y0, y1, a0, a1, mat, col);
  }
  function fuera(cara, p, d){
    return (cara === 'frente' || cara === 'izq') ? p - d : p + d;
  }
  // Curtain wall: glass cells with real mullions
  function cortina(cara, a0, a1, ys, p, n, color){
    const w = (a1 - a0) / n, q = fuera(cara, p, 0.025);
    for (let j = 0; j < ys.length - 1; j++)
      for (let i = 0; i < n; i++){
        const c = color(i, j);
        pano(cara, a0 + i * w, a0 + (i + 1) * w, ys[j], ys[j + 1], q, c.m || 'vidrio', c.c);
      }
    for (let i = 0; i <= n; i++){
      const c = Math.min(a1 - 0.03, Math.max(a0 + 0.03, a0 + i * w));
      barra(cara, c - 0.03, c + 0.03, ys[0], ys[ys.length - 1], p, 0.08, 'metal', MARCO);
    }
    for (let j = 0; j < ys.length; j++)
      barra(cara, a0, a1, ys[j] - 0.03, ys[j] + 0.03, p, 0.07, 'metal', MARCO);
  }
  function juntas(cara, a0, a1, y0, y1, p, n){
    for (let i = 1; i < n; i++){
      const c = a0 + (a1 - a0) * i / n;
      barra(cara, c - 0.012, c + 0.012, y0, y1, p, 0.012, 'liso', JUNTA);
    }
  }

  // ---------- Base slab ----------
  caja(0, 18, 0, 0.08, 0, 35.2, 'concreto', 0x9a9b9a);

  // ---------- Main volumes ----------
  const X0 = 3.0, B0 = 3.8, X1 = 16.1, ZB = 4, ZM = 6, ZT = 14.5, ZF = 33;
  caja(X0, X1, 0, 4.7, 7, ZF, 'liso', PANEL2);
  caja(X0, X1, 4.6, 15.2, ZM, ZT, 'liso', PANEL);
  caja(X0 + 0.04, X1 - 0.04, 4.6, 14.8, ZT, ZF, 'liso', MURO);
  // Projecting front box, with a parapet around its terrace
  caja(B0, X1 - 0.02, 4.6, 12.1, ZB, ZM + 0.1, 'liso', PANEL);
  caja(B0, X1 - 0.02, 12.1, 12.8, ZB, ZB + 0.18, 'liso', PANEL);
  caja(B0, B0 + 0.18, 12.1, 12.8, ZB + 0.18, ZM, 'liso', PANEL);
  caja(X1 - 0.2, X1 - 0.02, 12.1, 12.8, ZB + 0.18, ZM, 'liso', PANEL);
  techo(B0 + 0.18, X1 - 0.2, ZB + 0.18, ZM, 12.12, 'concreto', 0x8b8d8f);

  // ---------- Front curtain wall: 14 columns by 4 rows ----------
  const filas = [6.2, 7.85, 8.7, 9.65, 11.2];
  const paso = (X1 - 0.02 - B0) / 14;
  cortina('frente', B0, X1 - 0.02, filas, ZB, 14, (i, j) => {
    if (i === 13 || (j === 3 && i > 10)) return { c: CLARO[(i + j) % 3] };
    return { c: VID[(i * 3 + j * 2) % 4] };
  });
  const abren = [1, 3, 5, 8, 10, 12];
  for (const i of abren){
    const a = B0 + i * paso;
    ventana('frente', a + 0.04, a + paso - 0.04, 6.23, 6.6, ZB - 0.04,
      { vidrio: 0x86a0a6, marco: 0xe2e5e6, grosor: 0.05, saliente: 0.1 });
    ventana('frente', a + 0.04, a + paso - 0.04, 9.68, 10.02, ZB - 0.04,
      { vidrio: 0x7d979e, marco: 0xe2e5e6, grosor: 0.05, saliente: 0.1 });
  }
  juntas('frente', B0, X1 - 0.02, 11.24, 12.8, ZB, 14);
  // Lower band: fine tile joints
  for (const y of [5.0, 5.4, 5.8])
    barra('frente', B0, X1 - 0.02, y - 0.008, y + 0.008, ZB, 0.008, 'liso', 0xaeb2b8);
  juntas('frente', B0, X1 - 0.02, 4.6, 6.15, ZB, 14);
  // Box returns
  cortina('izq', ZB, ZM, filas, B0, 3, (i, j) => ({ c: VID[(i + j) % 4] }));
  cortina('der', ZB, ZM, filas, X1 - 0.02, 3, (i, j) => ({ c: VID[(i + j * 3) % 4] }));
  juntas('izq', ZB, ZM, 11.24, 12.8, B0, 3);

  // Round emblem on the band
  {
    const cx = 10.1, cy = 5.45;
    const disco = (r, z, col) => {
      const P = k => [cx + r * Math.cos(k * Math.PI / 6), cy + r * Math.sin(k * Math.PI / 6), z];
      for (let k = 0; k < 12; k += 2)
        cuad([cx, cy, z], P(k), P(k + 1), P(k + 2), 'metal', col);
    };
    caja(cx - 0.13, cx + 0.13, cy - 0.13, cy + 0.13, ZB - 0.05, ZB, 'metal', 0x8a7444);
    disco(0.25, ZB - 0.055, 0x9a8250);
    disco(0.16, ZB - 0.065, 0xd2c39a);
    disco(0.07, ZB - 0.075, 0x7a3b3b);
  }

  // ---------- Set-back top floor and side strip ----------
  cortina('frente', B0, X1, [12.15, 13.6], ZM, 14, (i) => ({ c: i % 4 === 1 ? 0xc3d2d6 : CLARO[i % 3] }));
  cortina('frente', X0, B0, [5.6, 6.2, 7.85, 8.7, 9.65, 11.2, 12.15, 13.6], ZM, 1,
    (i, j) => ({ c: j > 4 ? CLARO[j % 3] : VID[j % 4] }));
  juntas('frente', X0, X1, 13.64, 15.2, ZM, 15);

  // ---------- Left side: curtain wall with stone-coloured spandrels ----------
  const lat = [5.6, 6.2, 7.3, 7.85, 8.7, 9.65, 10.6, 11.2, 12.15, 13.6];
  cortina('izq', ZM, ZT, lat, X0, 10, (i, j) => {
    if (i < 2) return { c: CLARO[(i + j) % 3] };
    if (j === 0 || j === 3 || j === 4 || j === 7) return { m: 'liso', c: 0x6e716c };
    return { c: (i * 2 + j) % 5 === 0 ? 0x5f8794 : VID[(i + j) % 4] };
  });
  for (const i of [2, 4, 7, 9])
    for (const y of [6.24, 9.69, 12.19])
      ventana('izq', ZM + i * 0.85 + 0.04, ZM + (i + 1) * 0.85 - 0.04, y, y + 0.42, X0 - 0.04,
        { vidrio: 0x7d979e, marco: 0xe2e5e6, grosor: 0.05, saliente: 0.1 });
  juntas('izq', ZM, ZT, 13.64, 15.2, X0, 10);
  // Rear part: panelled wall, small windows, then ribbons
  const XR = X0 + 0.04;
  for (const y of [6.3, 9.2, 12.1]){
    ventana('izq', 16, 16.9, y, y + 1.2, XR, { vidrio: 0x4d6a74, marco: 0xd5d8da });
    ventana('izq', 18.6, 19.5, y, y + 1.2, XR, { vidrio: 0x4d6a74, marco: 0xd5d8da });
    ventana('izq', 21.5, 31.5, y, y + 1.3, XR, { vidrio: 0x4d6a74, marco: 0xd5d8da, nx: 8 });
  }
  juntas('izq', ZT, ZF, 5.6, 14.8, XR, 12);
  for (const y of [8.6, 11.5])
    barra('izq', ZT, ZF, y - 0.012, y + 0.012, XR, 0.012, 'liso', JUNTA);

  // ---------- Right side: mostly blank, inferred ----------
  juntas('der', ZM, ZT, 5.4, 15.2, X1, 8);
  juntas('der', ZT, ZF, 5.4, 14.8, X1 - 0.04, 14);
  for (const y of [6.4, 9.3, 12.2])
    for (const z of [10, 17, 21, 25, 29])
      ventana('der', z, z + 1.2, y, y + 1.2, z < ZT ? X1 : X1 - 0.04,
        { vidrio: 0x4d6a74, marco: 0xd5d8da });

  // ---------- Back, inferred ----------
  rejilla(X0 + 0.6, X1 - 0.6, 5.9, 14.2, 5, 3, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZF - 0.0, { vidrio: 0x4d6a74, marco: 0xd5d8da, nx: 2 });
  }, { margenX: 0.3, margenY: 0.65 });
  rejilla(X0 + 0.6, X1 - 0.6, 0.6, 4, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZF, { vidrio: 0x42585f, marco: 0xd5d8da, nx: 2 });
  }, { margenX: 0.3, margenY: 0.4 });

  // ---------- Roof ----------
  techo(X0, X1, ZM, ZT, 15.21, 'concreto', 0x8f9193);
  techo(XR, X1 - 0.04, ZT, ZF, 14.81, 'concreto', 0x8a8c8e);
  // Low blue hipped roof
  {
    const a = 4.4, b = 12.4, c = 7, d = 27, y = 15.3, t = 15.98;
    const a2 = 6.6, b2 = 10.2, c2 = 9, d2 = 25;
    caja(a, b, 14.7, y, c, d, 'metal', AZUL);
    inclinado(a2, b2, y, c, t, c2, 'metal', AZUL);
    cuad([a, y, c], [a2, y, c], [a2, t, c2], [a2, t, c2], 'metal', AZUL);
    cuad([b2, y, c], [b, y, c], [b2, t, c2], [b2, t, c2], 'metal', AZUL);
    cuad([a, y, c], [a2, t, c2], [a2, t, d2], [a, y, d], 'metal', 0x34499c);
    cuad([b, y, c], [b2, t, c2], [b2, t, d2], [b, y, d], 'metal', 0x34499c);
    cuad([a, y, d], [a2, t, d2], [b2, t, d2], [b, y, d], 'metal', AZUL);
    techo(a2, b2, c2, d2, t, 'metal', 0x3a50a6);
  }

  // ---------- Ground floor: recessed porch ----------
  caja(B0, B0 + 0.55, 0, 4.65, ZB + 0.05, ZB + 0.6, 'liso', PANEL2);
  caja(X1 - 0.6, X1 - 0.05, 0, 4.65, ZB + 0.05, ZB + 0.6, 'liso', PANEL2);
  pano('frente', B0, X1, 0.08, 4.6, 6.98, 'liso', 0x5b6064);
  ventana('frente', 4.5, 7.3, 0.9, 4.0, 6.96, { vidrio: 0x47595f, marco: 0xb9bdc0, nx: 4, ny: 2 });
  ventana('frente', 8.2, 11.6, 0.1, 3.6, 6.96, { vidrio: 0x34444a, marco: 0x9da2a5, nx: 4 });
  ventana('frente', 12.2, 15.4, 0.9, 4.0, 6.96, { vidrio: 0x47595f, marco: 0xb9bdc0, nx: 4, ny: 2 });
  // Entrance canopy
  caja(7.4, 14.4, 3.85, 4.2, 2.6, 7.05, 'liso', 0xd3d6d9);
  caja(7.6, 14.2, 3.78, 3.86, 2.8, 7.02, 'liso', 0x6c7073);
  caja(7.9, 8.2, 0, 3.85, 3.2, 3.5, 'liso', PANEL2);
  caja(13.6, 13.9, 0, 3.85, 3.2, 3.5, 'liso', PANEL2);

  // ---------- Single-storey side wings ----------
  caja(0.05, X0 + 0.05, 0, 5.6, 4.3, 33, 'liso', MURO);
  caja(0.05, B0, 4.4, 5.6, ZB, 4.35, 'liso', MURO);
  caja(0.05, 0.5, 0, 4.4, ZB, 4.35, 'liso', MURO);
  caja(0, B0, 5.55, 5.65, ZB - 0.05, 4.4, 'concreto', 0xa5a7a8);
  caja(X0, B0, 0, 5.6, 4.35, 7.1, 'liso', MURO);
  ventana('frente', 0.55, B0 - 0.05, 0.9, 4.35, 4.29, { vidrio: 0x51707a, marco: 0xd5d8da, nx: 5, ny: 2 });
  pano('izq', 4.3, 33, 0, 5.0, 0.04, 'concreto', 0xa39b90);
  techo(0.05, X0, 4.3, 33, 5.62, 'concreto', 0x8f9193);
  caja(X1 - 0.05, 17.95, 0, 5.4, 4.3, 30, 'liso', MURO);
  caja(X1 - 0.05, 18, 5.35, 5.45, 4.25, 30, 'concreto', 0xa5a7a8);
  ventana('frente', 16.4, 17.7, 1.2, 3.9, 4.3, { vidrio: 0x47595f, marco: 0xb9bdc0, nx: 2 });
  // Security fence on the left boundary
  for (let z = 4.4; z <= 32.5; z += 0.7)
    caja(0.12, 0.15, 5.6, 6.7, z, z + 0.03, 'metal', NEGRO);
  for (const y of [5.85, 6.5]) caja(0.115, 0.155, y, y + 0.04, 4.4, 32.5, 'metal', NEGRO);

  // ---------- Street enclosure ----------
  const H = 3.3;
  function lamas(x0, x1, y0, y1, cada, col){
    const n = Math.round((x1 - x0) / cada);
    for (let i = 0; i < n; i++){
      const x = x0 + (i + 0.5) * (x1 - x0) / n;
      caja(x - 0.03, x + 0.03, y0, y1, -0.04, 0.05, 'metal', col);
    }
  }
  // Vehicle gate
  caja(0.12, 5, 0.06, H, 0.03, 0.09, 'metal', REJA2);
  lamas(0.15, 4.95, 0.08, H, 0.15, REJA);
  caja(0.12, 5, 1.45, 1.52, -0.05, 0.05, 'metal', REJA2);
  // Posts
  for (const x of [0, 5, 11.6, 13.35, 17.85])
    caja(x, x + 0.15, 0, H + 0.05, -0.06, 0.14, 'metal', 0xb1b3b4);
  // Rough white plinths
  caja(5.15, 11.6, 0, 1.35, -0.05, 0.2, 'concreto', 0xc4c6c8);
  caja(13.5, 18, 0, 1.35, -0.05, 0.2, 'concreto', 0xc4c6c8);
  // Solid panels and open bars
  caja(5.15, 6.2, 1.3, H, 0.03, 0.09, 'metal', REJA2);
  caja(10.2, 11.6, 1.3, H, 0.03, 0.09, 'metal', REJA2);
  caja(13.5, 17.9, 1.3, H, 0.03, 0.09, 'metal', REJA2);
  lamas(5.15, 11.6, 1.33, H + 0.05, 0.15, REJA);
  lamas(13.5, 15.1, 1.33, H + 0.05, 0.15, REJA);
  lamas(17.3, 17.85, 1.33, H + 0.05, 0.15, REJA);
  caja(5.1, 17.95, H - 0.12, H - 0.05, 0, 0.1, 'metal', REJA2);
  caja(5.1, 11.6, 1.45, 1.52, 0, 0.1, 'metal', REJA2);
  // Wall seen behind the open bars
  caja(5.6, 10.8, 0, 3.15, 1.5, 1.8, 'liso', 0xb9bbbd);
  ventana('frente', 8.6, 10.0, 1.2, 2.8, 1.5, { vidrio: OSCURO, marco: 0x8b8e90 });
  // Pedestrian gate and blue step
  caja(11.75, 13.35, 0, 0.2, -0.12, 0.3, 'concreto', 0x344b86);
  caja(11.75, 13.35, 0.18, H, 0.05, 0.1, 'metal', REJA2);
  lamas(11.78, 13.32, 0.2, H, 0.14, REJA);
  caja(11.75, 13.35, 1.42, 1.5, -0.05, 0.06, 'metal', REJA2);
  // Letter slot
  caja(14.55, 14.95, 1.6, 1.95, -0.07, 0.05, 'metal', OSCURO);

  // Guard booth
  caja(15.1, 17.3, 0, 3.2, -0.12, 1.9, 'liso', 0xc6c8ca);
  caja(14.95, 17.45, 3.05, 3.45, -0.4, 2, 'concreto', 0xbfc1c3);
  caja(15.35, 16.65, 1.25, 1.42, -0.5, -0.1, 'liso', 0xd2d4d5);
  caja(15.4, 16.6, 1.42, 2.75, -0.36, -0.1, 'liso', 0xd2d4d5);
  ventana('frente', 15.48, 16.52, 1.5, 2.68, -0.36, { vidrio: 0x2f4142, marco: 0xe0e2e3, grosor: 0.09 });
  caja(16.8, 17.15, 2.0, 2.6, -0.15, -0.1, 'metal', 0x6d5240);
  caja(16.85, 17.1, 1.55, 1.85, -0.15, -0.1, 'metal', 0x9b9d9e);

  // Black security fence above the enclosure
  for (const y of [3.5, 4.65]) caja(0, 18, y, y + 0.06, 0.1, 0.16, 'metal', NEGRO);
  for (let i = 0; i <= 90; i++){
    const x = 0.02 + i * 0.199;
    caja(x, x + 0.025, H - 0.1, 5, 0.08, 0.12, 'metal', NEGRO);
  }
  for (const x of [0.05, 2.9, 5.05, 8.4, 11.62, 13.4, 17.85])
    caja(x, x + 0.08, H - 0.2, 4.95, 0.06, 0.17, 'metal', NEGRO);
  for (const x of [0.3, 8.4, 17.6]){
    caja(x, x + 0.05, 4.6, 6.1, 0.1, 0.15, 'metal', NEGRO);
    for (const y of [5.2, 5.5, 5.8]) caja(x - 0.1, x + 0.15, y, y + 0.03, 0.09, 0.16, 'metal', NEGRO);
  }

  // ---------- Flagpole with the South Korean flag ----------
  const fx = 12.9, fz = 1.2;
  caja(fx - 0.15, fx + 0.15, 0, 0.3, fz - 0.15, fz + 0.15, 'concreto', 0xb0b2b3);
  caja(fx - 0.04, fx + 0.04, 0.2, 10.2, fz - 0.04, fz + 0.04, 'metal', 0xd4d7d9);
  caja(fx - 0.07, fx + 0.07, 10.2, 10.33, fz - 0.07, fz + 0.07, 'metal', 0xc9b26a);
  cuad([fx, 10, fz], [fx + 0.75, 8.9, fz], [fx + 0.95, 6.9, fz], [fx, 8.3, fz], 'liso', 0xeceef0);
  for (const z of [fz - 0.012, fz + 0.012]){
    cuad([fx + 0.22, 8.75, z], [fx + 0.42, 8.95, z], [fx + 0.64, 8.6, z], [fx + 0.62, 8.35, z], 'liso', 0xc23a3f);
    cuad([fx + 0.22, 8.75, z], [fx + 0.62, 8.35, z], [fx + 0.5, 8.1, z], [fx + 0.28, 8.3, z], 'liso', 0x2b4a94);
    cuad([fx + 0.12, 9.5, z], [fx + 0.26, 9.3, z], [fx + 0.26, 9.15, z], [fx + 0.12, 9.35, z], 'liso', NEGRO);
    cuad([fx + 0.66, 7.85, z], [fx + 0.8, 7.65, z], [fx + 0.8, 7.5, z], [fx + 0.66, 7.7, z], 'liso', NEGRO);
  }
}
