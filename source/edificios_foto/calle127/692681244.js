export const medidas = { ancho: 13.0, fondo: 22.5, alto: 7.8 }; // metres
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x8f929b, GRIS2 = 0x858891, LAMA = 0x8a7f78, LAMAOSC = 0x5d5550;
  const BLANCO = 0xe4e4e1, NEGRO = 0x1f2024, MURO = 0xb9b6af, ORO = 0xc2a052, PLATA = 0xd9dce0;
  const VID = 0x5f6b6c, ALU = 0xa9adaf;
  const X0 = 0.02, X1 = 12.88;

  // ---------- main volumes ----------
  caja(X0, X1, 0, 6.5, 1.6, 17.4, 'concreto', MURO);
  caja(4.55, X1, 0, 6.5, 17.4, 19.4, 'concreto', MURO);
  caja(10.05, X1, 0, 4.2, 19.4, 22.4, 'concreto', MURO);
  // upper front body, flying over the recessed shopfront
  caja(X0, X1, 3.98, 7.25, 0.3, 1.9, 'liso', LAMAOSC);
  pano('fondo', X0, X1, 6.5, 7.25, 1.92, 'concreto', MURO);
  // side walls of the recess
  caja(X0, 0.2, 0, 3.98, 0.3, 1.6, 'liso', 0x3a3b40);
  caja(12.38, X1, 0, 3.98, 0.25, 1.6, 'liso', BLANCO);
  // threshold
  caja(0.2, 12.38, 0, 0.06, 0.3, 1.6, 'concreto', 0xb5b0a6);

  // ---------- grey facade panels ----------
  const P = 0.1;
  caja(X0, 10.72, 4.55, 7.3, P, 0.3, 'liso', GRIS);
  caja(10.72, 11.46, 7.0, 7.3, P, 0.3, 'liso', GRIS);
  caja(11.46, 12.94, 4.65, 7.3, P, 0.3, 'liso', GRIS);
  // fine panel joints
  pano('frente', 9.47, 9.49, 4.55, 7.3, P - 0.006, 'liso', GRIS2);
  pano('frente', 0.42, 0.44, 4.55, 7.3, P - 0.006, 'liso', GRIS2);

  // slatted cladding: lower band, vertical strip and top strip
  for (let i = 0; i < 5; i++) {
    const y = 3.98 + i * 0.115;
    caja(X0, 12.9, y, y + 0.09, 0.2, 0.3, 'liso', LAMA);
  }
  for (let i = 0; i < 21; i++) {
    const y = 4.57 + i * 0.115;
    caja(10.72, 11.46, y, y + 0.088, 0.21, 0.3, 'liso', LAMA);
  }
  caja(9.0, 12.86, 7.25, 7.62, 0.3, 0.75, 'liso', LAMAOSC);
  for (let i = 0; i < 3; i++) {
    const y = 7.3 + i * 0.115;
    caja(8.98, 12.88, y, y + 0.09, 0.22, 0.3, 'liso', LAMA);
  }
  // floodlight on the parapet
  caja(8.5, 8.86, 7.29, 7.4, -0.08, 0.2, 'metal', 0x3a3c40);

  // ---------- raised lettering ALDORA ----------
  const ZL = P - 0.04;
  const trazo = (xa, ya, xb, yb, w, color) => {
    const dx = xb - xa, dy = yb - ya, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    cuad([xa + nx, ya + ny, ZL], [xb + nx, yb + ny, ZL], [xb - nx, yb - ny, ZL], [xa - nx, ya - ny, ZL], 'metal', color);
  };
  const barra = (a, b, c, d, color) => caja(a, b, c, d, ZL, P, 'metal', color);
  const LY = 5.1, LH = 0.78;
  const letraA = (x, c) => {
    trazo(x + 0.12, LY, x + 0.42, LY + LH, 0.08, c);
    trazo(x + 0.44, LY + LH, x + 0.74, LY, 0.18, c);
    barra(x + 0.22, x + 0.62, LY + 0.22, LY + 0.28, c);
    barra(x, x + 0.26, LY, LY + 0.05, c);
    barra(x + 0.56, x + 0.88, LY, LY + 0.05, c);
  };
  const arco = (cx, cy, rx, ry, g0, g1, n, w, c) => {
    for (let i = 0; i < n; i++) {
      const a = g0 + (g1 - g0) * i / n, b = g0 + (g1 - g0) * (i + 1) / n;
      trazo(cx + rx * Math.cos(a), cy + ry * Math.sin(a), cx + rx * Math.cos(b), cy + ry * Math.sin(b), w, c);
    }
  };
  letraA(2.05, PLATA);
  // L
  barra(3.3, 3.48, LY, LY + LH, ORO);
  barra(3.2, 3.96, LY, LY + 0.08, ORO);
  barra(3.88, 3.96, LY, LY + 0.24, ORO);
  barra(3.2, 3.58, LY + LH - 0.05, LY + LH, ORO);
  // D
  barra(4.4, 4.58, LY, LY + LH, ORO);
  barra(4.3, 4.72, LY, LY + 0.07, ORO);
  barra(4.3, 4.72, LY + LH - 0.07, LY + LH, ORO);
  arco(4.7, LY + LH / 2, 0.4, LH / 2 - 0.05, -Math.PI / 2, Math.PI / 2, 8, 0.13, ORO);
  // O
  arco(5.88, LY + LH / 2, 0.37, LH / 2 - 0.05, 0, Math.PI * 2, 14, 0.13, ORO);
  // R
  barra(6.76, 6.94, LY, LY + LH, ORO);
  barra(6.66, 7.04, LY, LY + 0.05, ORO);
  barra(6.66, 7.06, LY + LH - 0.06, LY + LH, ORO);
  barra(6.94, 7.08, LY + 0.34, LY + 0.4, ORO);
  arco(7.05, LY + 0.56, 0.23, 0.18, -Math.PI / 2, Math.PI / 2, 6, 0.11, ORO);
  trazo(7.08, LY + 0.38, 7.42, LY, 0.17, ORO);
  letraA(7.85, ORO);

  aviso('frente', 2.45, 8.2, 4.65, 4.97, P - 0.015, 'EXPERIENCIA DE BELLEZA', {fondo: GRIS, tinta: 0xc9aa60});

  // ---------- diamond logo and crown ----------
  const dT = 7.16, dM = 6.83, dB = 5.98, cx = 5.56;
  cuad([4.98, dT, P - 0.02], [6.14, dT, P - 0.02], [6.43, dM, P - 0.02], [4.69, dM, P - 0.02], 'liso', 0xe6e8ec);
  cuad([4.69, dM, P - 0.02], [6.43, dM, P - 0.02], [cx + 0.01, dB, P - 0.02], [cx - 0.01, dB, P - 0.02], 'liso', 0xcfd2d8);
  const L = 0x777b84;
  const lineas = [
    [4.98, dT, 6.14, dT], [6.14, dT, 6.43, dM], [6.43, dM, cx, dB], [cx, dB, 4.69, dM], [4.69, dM, 4.98, dT],
    [4.69, dM, 6.43, dM], [4.98, dT, 5.2, dM], [5.2, dM, cx, dT], [cx, dT, 5.92, dM], [5.92, dM, 6.14, dT],
    [5.2, dM, cx, dB], [5.92, dM, cx, dB]
  ];
  for (const s of lineas) trazo(s[0], s[1], s[2], s[3], 0.035, L);
  // crown rises above the parapet
  caja(4.98, 6.14, 7.2, 7.34, ZL, P, 'metal', ORO);
  for (let i = 0; i < 5; i++) {
    const c = 5.08 + i * 0.24, h = i === 2 ? 7.74 : (i % 2 ? 7.6 : 7.64);
    const t = c + (i - 2) * 0.06;
    cuad([c - 0.12, 7.32, ZL], [c + 0.12, 7.32, ZL], [t + 0.02, h, ZL], [t - 0.02, h, ZL], 'metal', ORO);
  }

  // ---------- recessed glass shopfront ----------
  const ZG = 1.6;
  pano('frente', 0.2, 12.38, 0.06, 3.98, ZG - 0.01, 'liso', 0x34363a);
  const pan = [1.3, 3.4, 5.5, 6.9, 8.4, 10.05, 11.75];
  for (let i = 0; i < pan.length - 1; i++) {
    ventana('frente', pan[i], pan[i + 1], 0.08, 3.28, ZG - 0.02, {vidrio: VID, marco: ALU, grosor: 0.04, saliente: 0.04});
    ventana('frente', pan[i], pan[i + 1], 3.28, 3.95, ZG - 0.02, {vidrio: 0xa9b1ae, marco: ALU, grosor: 0.03, saliente: 0.04});
  }
  // double glass door: central joint and long handles
  caja(7.63, 7.67, 0.08, 3.28, ZG - 0.07, ZG, 'metal', ALU);
  caja(7.48, 7.52, 0.9, 2.0, ZG - 0.12, ZG, 'metal', 0xd5d8da);
  caja(7.78, 7.82, 0.9, 2.0, ZG - 0.12, ZG, 'metal', 0xd5d8da);

  // ---------- black folding security gates, open ----------
  const reja = (xa, za, xb, zb, n) => {
    for (let i = 0; i <= n; i++) {
      const x = xa + (xb - xa) * i / n, z = za + (zb - za) * i / n;
      caja(x - 0.025, x + 0.025, 0.04, 3.98, z - 0.025, z + 0.025, 'metal', NEGRO);
    }
    for (const y of [0.1, 1.95, 3.75]) {
      cuad([xa, y, za], [xb, y, zb], [xb, y + 0.14, zb], [xa, y + 0.14, za], 'metal', NEGRO);
    }
  };
  reja(0.26, 0.42, 0.75, 1.45, 9);
  reja(0.75, 1.45, 1.7, 0.6, 12);
  reja(12.3, 0.42, 11.8, 1.45, 10);

  // house number plate and meter on the white pier
  pano('frente', 12.5, 12.76, 3.05, 3.27, 0.235, 'liso', 0x55585c);
  pano('frente', 12.52, 12.74, 3.07, 3.25, 0.228, 'liso', 0xf2f2ee);

  // ---------- roof ----------
  const TEJA = 0x8d8f8e;
  techo(X0, X1, 1.9, 17.4, 6.52, 'concreto', TEJA);
  techo(4.55, X1, 17.4, 19.4, 6.52, 'concreto', TEJA);
  techo(10.05, X1, 19.4, 22.4, 4.22, 'concreto', TEJA);
  // perimeter parapets
  const PA = 6.85;
  caja(X0, 0.2, 6.5, PA, 1.9, 17.4, 'concreto', MURO);
  caja(12.7, X1, 6.5, PA, 1.9, 19.4, 'concreto', MURO);
  caja(X0, 4.73, 6.5, PA, 17.22, 17.4, 'concreto', MURO);
  caja(4.55, 4.73, 6.5, PA, 17.4, 19.4, 'concreto', MURO);
  caja(4.55, X1, 6.5, PA, 19.22, 19.4, 'concreto', MURO);
  // skylights
  for (let i = 0; i < 3; i++) {
    const z = 5 + i * 4;
    caja(4.6, 8.4, 6.5, 6.72, z, z + 1.4, 'metal', ALU);
    techo(4.7, 8.3, z + 0.1, z + 1.3, 6.74, 'vidrio', 0x8fa0a6);
  }
  // air-conditioning unit
  caja(10.4, 11.4, 6.5, 7.15, 12, 12.8, 'metal', 0xc8cac9);

  // ---------- back facades (inferred) ----------
  const opB = {vidrio: 0x64727a, marco: 0xd8d8d4, nx: 2};
  ventana('fondo', 0.9, 3.7, 1.1, 2.5, 17.4, opB);
  ventana('fondo', 0.9, 3.7, 4.2, 5.5, 17.4, opB);
  ventana('fondo', 5.3, 7.0, 4.2, 5.5, 19.4, opB);
  ventana('fondo', 7.7, 9.4, 4.2, 5.5, 19.4, opB);
  ventana('fondo', 7.7, 9.4, 1.1, 2.5, 19.4, opB);
  caja(5.6, 6.6, 0, 2.2, 19.38, 19.45, 'metal', 0x4a4d52);
  ventana('fondo', 10.7, 12.2, 1.2, 2.5, 22.4, opB);
}
