export const medidas = { ancho: 20.8, fondo: 18.5, alto: 9.4 }; // metres
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x0d1015, VID = 0x182231, JUNTA = 0x07090c, MARMOL = 0x7f8f87, MARMOL2 = 0x6c7d75;
  const REJA = 0x121316, GRIS = 0x8d8b84, BLANCO = 0xd9d8d2, PIEDRA = 0x705c45, CUB = 0x55565a;
  const XA = 4.65, XB = 16.1, XC = 20.75;
  const ZF = 0.12, ZR = 1.25, ZB = 18.4, ZRB = 17.7;
  const YV = 4.1, H1 = 8.4, H2 = 7.75;

  // ---------- main volume ----------
  caja(XA, XB, 0, YV, 0.38, ZB, 'concreto', MARMOL);
  caja(XA, XB, YV, H1 - 0.3, ZF, ZB, 'liso', NEGRO);
  caja(XA, XB, H1 - 0.3, H1, ZF, ZF + 0.2, 'liso', NEGRO);
  caja(XA, XB, H1 - 0.3, H1, ZB - 0.2, ZB, 'liso', NEGRO);
  caja(XA, XA + 0.2, H1 - 0.3, H1, ZF + 0.2, ZB - 0.2, 'liso', NEGRO);
  caja(XB - 0.2, XB, H1 - 0.3, H1, ZF + 0.2, ZB - 0.2, 'liso', NEGRO);
  techo(XA + 0.2, XB - 0.2, ZF + 0.2, ZB - 0.2, H1 - 0.28, 'concreto', CUB);

  // ---------- lower right volume, with recessed entrance ----------
  caja(XB, XC, 0, YV, 3.7, ZRB, 'concreto', MARMOL2);
  caja(18.6, XC, 0, YV, 1.65, 3.7, 'concreto', MARMOL2);
  caja(XB, XC, YV, H2 - 0.3, ZR, ZRB, 'liso', NEGRO);
  caja(XB, XC, H2 - 0.3, H2, ZR, ZR + 0.2, 'liso', NEGRO);
  caja(XB, XC, H2 - 0.3, H2, ZRB - 0.2, ZRB, 'liso', NEGRO);
  caja(XC - 0.2, XC, H2 - 0.3, H2, ZR + 0.2, ZRB - 0.2, 'liso', NEGRO);
  techo(XB, XC - 0.2, ZR + 0.2, ZRB - 0.2, H2 - 0.28, 'concreto', CUB);

  // ---------- rear-left wing, oblique party wall ----------
  const HL = 6.2, Z0 = 7.36, Z1 = 13.24;
  caja(1.25, XA, 0, HL, Z0, Z1, 'concreto', GRIS);
  pano('frente', 0.05, 1.25, 0, HL, Z0, 'concreto', GRIS);
  cuad([0.05, 0, Z0], [1.25, 0, Z1], [1.25, HL, Z1], [0.05, HL, Z0], 'concreto', GRIS);
  cuad([0.05, HL, Z0], [1.25, HL, Z0], [1.25, HL, Z1], [1.23, HL, Z1], 'concreto', CUB);
  techo(1.25, XA, Z0, Z1, HL + 0.01, 'concreto', CUB);
  caja(0.05, XA, HL, HL + 0.15, Z0, Z0 + 0.15, 'liso', NEGRO);
  ventana('frente', 0.7, 2.2, 4.2, 5.5, Z0, {vidrio: VID, marco: REJA, nx: 2});
  ventana('frente', 2.7, 4.2, 4.2, 5.5, Z0, {vidrio: VID, marco: REJA, nx: 2});
  ventana('frente', 0.7, 2.2, 1.1, 2.5, Z0, {vidrio: VID, marco: REJA, nx: 2});
  ventana('frente', 2.8, 3.9, 0, 2.3, Z0, {vidrio: VID, marco: REJA});

  // ---------- black penthouse / roof box ----------
  caja(6.6, 11.6, H1 - 0.3, 9.4, 4.2, 9.6, 'liso', 0x15171b);
  techo(6.7, 11.5, 4.3, 9.5, 9.4, 'concreto', CUB);
  for (let i = 1; i < 5; i++) caja(6.6 + i - 0.02, 6.6 + i + 0.02, H1 - 0.3, 9.38, 4.17, 4.2, 'metal', JUNTA);

  // ---------- curtain wall ----------
  function muro(cara, a0, a1, y0, y1, p, nx, ny, s) {
    rejilla(a0, a1, y0, y1, nx, ny, (b0, b1, c0, c1, i, j) => {
      const tono = [0x182231, 0x1b2738, 0x151e2b][(i * 2 + j) % 3];
      pano(cara, b0 + 0.018, b1 - 0.018, c0 + 0.018, c1 - 0.018, p + s * 0.02, 'vidrio', tono);
    }, {margenX: 0, margenY: 0});
  }
  muro('frente', XA, XB, YV, H1, ZF, 10, 3, -1);
  muro('frente', XB, XC, YV, H2, ZR, 4, 3, -1);
  muro('izq', ZF, 7.3, YV, H1, XA, 6, 3, -1);
  // metal edges and soffits
  caja(XA, XB, H1 - 0.04, H1 + 0.03, ZF - 0.04, ZF + 0.2, 'metal', 0x25282d);
  caja(XB, XC, H2 - 0.04, H2 + 0.03, ZR - 0.04, ZR + 0.2, 'metal', 0x25282d);
  caja(XA, XB, YV - 0.08, YV, ZF - 0.03, 0.4, 'metal', JUNTA);
  caja(XB, XC, YV - 0.1, YV, ZR - 0.03, 3.7, 'metal', 0x1c1e21);

  // top-hung open window
  {
    const w = (XB - XA) / 10, h = (H1 - YV) / 3;
    const a = XA + w * 6 - 0.35 * 0, b = a + w;
    const yt = YV + 2 * h, yb = YV + h + 0.06, zt = ZF - 0.02, zb = -0.42;
    pano('frente', a + 0.03, b - 0.03, YV + h + 0.03, yt - 0.03, ZF - 0.03, 'liso', 0x050608);
    cuad([a, yb, zb], [b, yb, zb], [b, yt, zt], [a, yt, zt], 'vidrio', 0x5d6d80);
    caja(a, b, yt - 0.04, yt + 0.02, ZF - 0.06, ZF, 'metal', JUNTA);
    caja(a, b, yb - 0.03, yb + 0.02, zb - 0.02, zb + 0.02, 'metal', JUNTA);
    for (const x of [a, b - 0.03]) caja(x, x + 0.03, yb - 0.02, yb + 0.02, zb, ZF, 'metal', JUNTA);
  }

  // gold round emblem
  {
    const cx = 5.85, cy = 6.35, N = 16;
    const disco = (r, z, col) => {
      for (let i = 0; i < N; i += 2) {
        const q = k => [cx + r * Math.cos(k * 2 * Math.PI / N), cy + r * Math.sin(k * 2 * Math.PI / N), z];
        cuad([cx, cy, z], q(i), q(i + 1), q(i + 2), 'metal', col);
      }
    };
    disco(0.42, 0.03, 0x8f7840);
    disco(0.33, 0.02, 0x5f5130);
    disco(0.25, 0.01, 0xa48b4c);
    for (let i = 0; i < N; i++) {
      const t0 = i * 2 * Math.PI / N, t1 = (i + 1) * 2 * Math.PI / N, r = 0.42;
      const x0 = cx + r * Math.cos(t0), y0 = cy + r * Math.sin(t0);
      const x1 = cx + r * Math.cos(t1), y1 = cy + r * Math.sin(t1);
      cuad([x0, y0, 0.03], [x1, y1, 0.03], [x1, y1, ZF], [x0, y0, ZF], 'metal', 0x75622f);
    }
  }

  // ---------- marble base: slab joints and windows ----------
  const ZM = 0.38;
  for (let i = 1; i < 10; i++) {
    const x = XA + i * (XB - XA) / 10;
    pano('frente', x - 0.012, x + 0.012, 0, YV - 0.08, ZM - 0.006, 'liso', 0x56645e);
  }
  for (const y of [1.98, 3.0]) pano('frente', XA, XB, y - 0.012, y + 0.012, ZM - 0.006, 'liso', 0x56645e);
  rejilla(XA, XB, 1.98, 3.0, 10, 1, (a0, a1, y0, y1, i) => {
    if (i % 3 === 1) pano('frente', a0 + 0.02, a1 - 0.02, y0 + 0.02, y1 - 0.02, ZM - 0.004, 'concreto', 0x8c9a91);
  }, {margenX: 0, margenY: 0});
  const vm = {vidrio: 0x11161c, marco: REJA};
  ventana('frente', 7.2, 10.2, 3.08, 3.95, ZM, {...vm, nx: 3});
  ventana('frente', 11.5, 14.4, 3.08, 3.95, ZM, {...vm, nx: 3});
  ventana('frente', 8.65, 9.9, 0.9, 1.85, ZM, {...vm, nx: 2});
  ventana('frente', 11.4, 14.4, 0.9, 1.85, ZM, {...vm, nx: 3});
  caja(6.7, 8.5, 0, 2.0, ZM - 0.05, ZM, 'metal', 0x1a1b1e);
  pano('frente', 6.8, 7.55, 0.08, 1.92, ZM - 0.06, 'vidrio', 0x11161c);
  pano('frente', 7.65, 8.4, 0.08, 1.92, ZM - 0.06, 'vidrio', 0x11161c);
  caja(5.6, 5.8, 1.2, 1.7, ZM - 0.12, ZM, 'metal', 0xa32920);

  // ---------- entrance: white steps, glazed door ----------
  const NP = 7;
  for (let i = 0; i < NP; i++) {
    caja(XB, 18.6, i * 0.17, (i + 1) * 0.17, 1.0 + 0.25 + i * 0.26, 3.7, 'concreto', i % 2 ? 0xcfcec8 : BLANCO);
  }
  ventana('frente', 16.35, 18.35, NP * 0.17, 3.35, 3.7, {vidrio: 0x1a222b, marco: 0xb5b8ba, nx: 2});
  ventana('frente', 16.35, 18.35, 3.42, 3.92, 3.7, {vidrio: 0x1a222b, marco: REJA, nx: 2});
  baranda('der', 1.3, 3.6, 1.19, 18.5, {alto: 0.9, color: 0xa9abad, cada: 0.4});
  ventana('frente', 19.0, 19.7, 2.75, 3.15, 1.65, vm);
  caja(19.9, 20.6, 1.6, 2.5, 1.58, 1.65, 'metal', REJA);
  pano('frente', 19.98, 20.52, 1.68, 2.42, 1.57, 'liso', 0x9aa39f);

  // ---------- front security railing ----------
  const HF = 3.55;
  function rejaX(x0, x1, z, h) {
    const n = Math.round((x1 - x0) / 0.17);
    for (let i = 0; i <= n; i++) {
      const x = x0 + 0.02 + (x1 - x0 - 0.04) * i / n;
      caja(x - 0.014, x + 0.014, 0.1, h + 0.14, z - 0.014, z + 0.014, 'metal', REJA);
    }
    for (const y of [0.18, h * 0.5, h - 0.05]) caja(x0, x1, y - 0.035, y + 0.035, z - 0.03, z + 0.03, 'metal', REJA);
  }
  function rejaZ(x, z0, z1, h) {
    const n = Math.max(2, Math.round((z1 - z0) / 0.17));
    for (let i = 0; i <= n; i++) {
      const z = z0 + (z1 - z0) * i / n;
      caja(x - 0.014, x + 0.014, 0, h + 0.14, z - 0.014, z + 0.014, 'metal', REJA);
    }
    for (const y of [0.18, h * 0.5, h - 0.05]) caja(x - 0.03, x + 0.03, y - 0.035, y + 0.035, z0, z1, 'metal', REJA);
  }
  const ZG = -1.0, ZE = 0.1;
  caja(XA, XB, 0, 0.12, ZG - 0.1, ZG + 0.1, 'concreto', BLANCO);
  rejaX(XA, XB, ZG, HF);
  rejaZ(XA + 0.04, ZG, 0.4, HF);
  rejaZ(XB - 0.04, ZG, 0.4, HF);
  for (let i = 0; i <= 5; i++) {
    const x = XA + 0.08 + i * (XB - XA - 0.16) / 5;
    caja(x - 0.08, x + 0.08, 0, HF + 0.05, ZG - 0.07, ZG + 0.07, 'metal', REJA);
  }
  for (const c of [5.85, 9.25, 12.7]) caja(c - 0.75, c + 0.75, 1.2, 2.2, ZG - 0.05, ZG - 0.01, 'metal', 0x17181b);

  // pedestrian gate section
  caja(XB, XC, 0, 0.12, ZE - 0.1, ZR + 0.02, 'concreto', BLANCO);
  rejaX(XB, XC, ZE, 3.4);
  rejaZ(XC - 0.04, ZE, 1.7, 3.4);
  caja(XB, 16.65, 0, 1.05, -0.2, 0.4, 'concreto', PIEDRA);
  caja(XB, 16.6, 1.05, 2.0, 0.0, 0.2, 'metal', 0x17181b);
  pano('frente', 16.25, 16.45, 1.4, 1.65, -0.01, 'liso', 0xb9bcbd);
  for (const x of [16.7, 17.75, 20.65]) caja(x - 0.05, x + 0.05, 0, 3.45, ZE - 0.06, ZE + 0.06, 'metal', REJA);
  caja(16.7, 17.75, 2.3, 2.42, ZE - 0.05, ZE + 0.05, 'metal', REJA);
  caja(16.7, 17.75, 1.2, 1.32, ZE - 0.05, ZE + 0.05, 'metal', REJA);
  caja(17.8, XC, 0, 0.6, ZE - 0.09, ZE + 0.12, 'concreto', PIEDRA);
  // open metal pergola tying the gate to the facade
  for (let i = 0; i <= 6; i++) {
    const x = XB + 0.06 + i * (XC - XB - 0.12) / 6;
    caja(x - 0.03, x + 0.03, 3.36, 3.44, ZE, i < 4 ? 3.7 : 1.66, 'metal', REJA);
  }

  // ---------- left side ----------
  ventana('izq', 1.6, 3.4, 3.08, 3.95, XA, {...vm, nx: 2});
  ventana('izq', 4.4, 6.2, 3.08, 3.95, XA, {...vm, nx: 2});
  ventana('izq', 1.6, 3.4, 0.9, 1.85, XA, {...vm, nx: 2});
  ventana('izq', 4.4, 6.2, 0.9, 1.85, XA, {...vm, nx: 2});
  pano('izq', 13.3, ZB, 0, H1, XA - 0.01, 'concreto', GRIS);
  pano('izq', 7.4, 13.3, HL, H1, XA - 0.01, 'concreto', GRIS);
  // ---------- right side: blank party wall ----------
  pano('der', ZR + 0.4, ZRB, YV, H2, XC + 0.01, 'concreto', 0x77756f);
  pano('der', 1.7, ZRB, 0, YV, XC + 0.01, 'concreto', 0x77756f);

  // ---------- back ----------
  pano('fondo', XA, XB, 0, H1, ZB + 0.01, 'concreto', GRIS);
  pano('fondo', XB, XC, 0, H2, ZRB + 0.01, 'concreto', GRIS);
  const vb = {vidrio: VID, marco: REJA, nx: 2, saliente: 0.05};
  for (let i = 0; i < 4; i++) {
    const x = XA + 0.65 + i * 2.8;
    ventana('fondo', x, x + 1.8, 5.2, 6.9, ZB + 0.01, vb);
    if (i !== 1) ventana('fondo', x, x + 1.8, 1.4, 2.9, ZB + 0.01, vb);
    else ventana('fondo', x + 0.3, x + 1.5, 0, 2.3, ZB + 0.01, vb);
  }
  ventana('fondo', 17.4, 19.5, 5.0, 6.6, ZRB + 0.01, vb);
  ventana('fondo', 17.4, 19.5, 1.4, 2.9, ZRB + 0.01, vb);
  ventana('fondo', 2.0, 3.8, 4.0, 5.3, Z1, vb);
  ventana('fondo', 2.0, 3.8, 1.2, 2.5, Z1, vb);

  // ---------- roof details ----------
  caja(7.1, 7.16, H1, H1 + 0.25, 0.18, 0.24, 'metal', 0xb8babb);
  caja(6.95, 7.3, H1 + 0.2, H1 + 0.34, 0.08, 0.26, 'metal', 0xd0d2d3);
  caja(13.7, 13.9, H1, H1 + 0.12, 0.12, 0.3, 'metal', 0x2a2c30);
  caja(12.8, 14.4, H1 - 0.3, H1 + 0.45, 11.5, 12.8, 'metal', 0x9a9c9d);
  caja(17.6, 18.8, H2 - 0.3, H2 + 0.4, 10.5, 11.6, 'metal', 0x9a9c9d);
}
