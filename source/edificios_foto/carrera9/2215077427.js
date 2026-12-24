export const medidas = { ancho: 12.3, fondo: 6.5, alto: 12.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8644a, LAD2 = 0xa0604a, BANDA = 0x7c4636, CREMA = 0xcdbb8c;
  const MARCO = 0xcfc9b8, REJA = 0xc9c4b4, MARRON = 0x4a2c24, NEGRO = 0x15120f;
  const ZB = 6.4;

  // ---------- ground floor ----------
  const XG = 11.5;
  caja(0, XG, 0, 3.2, 0.7, ZB, 'ladrillo', LAD2);
  caja(0, XG, 3.0, 3.2, 0, 0.7, 'ladrillo', LAD2);
  // brick wall sections
  caja(4.1, 7.4, 0, 3.0, 0.04, 0.7, 'ladrillo', LAD2);
  caja(7.68, 8.6, 0, 3.0, 0.04, 0.7, 'ladrillo', LAD2);
  // cream pillars
  caja(0, 0.4, 0, 3.2, -0.03, 0.7, 'liso', CREMA);
  caja(3.75, 4.1, 0, 3.2, -0.03, 0.7, 'liso', CREMA);
  caja(7.4, 7.68, 0, 3.2, -0.03, 0.7, 'liso', CREMA);
  caja(11.1, 11.53, 0, 3.2, -0.03, 0.7, 'liso', CREMA);

  // garage door, slightly recessed
  caja(0.4, 3.75, 0, 3.0, 0.2, 0.7, 'metal', MARRON);
  for (let i = 0; i <= 12; i++) {
    const x = 0.42 + i * 0.27;
    caja(x, x + 0.035, 0.05, 2.35, 0.17, 0.2, 'metal', 0x38201a);
  }
  caja(0.4, 3.75, 2.35, 2.43, 0.15, 0.2, 'metal', 0x38201a);
  caja(2.05, 2.11, 0, 3.0, 0.14, 0.2, 'metal', 0x2c1914);

  // diagonal lattice on a front-facing plane
  function rombos(a0, a1, y0, y1, p, paso, w, color) {
    const W = a1 - a0 - w, H = y1 - y0;
    for (let c = -H + paso * 0.5; c < W; c += paso) {
      const t0 = Math.max(0, -c), t1 = Math.min(H, W - c);
      if (t1 - t0 < 0.04) continue;
      const xa = a0 + c + t0, xb = a0 + c + t1;
      cuad([xa, y0 + t0, p], [xa + w, y0 + t0, p], [xb + w, y0 + t1, p], [xb, y0 + t1, p], 'metal', color);
      const ma = a1 - c - t0, mb = a1 - c - t1;
      cuad([ma - w, y0 + t0, p], [ma, y0 + t0, p], [mb, y0 + t1, p], [mb - w, y0 + t1, p], 'metal', color);
    }
  }
  // garage door vents
  rejilla(0.5, 3.65, 2.48, 2.92, 4, 1, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, 0.19, 'liso', NEGRO);
    rombos(a0, a1, y0, y1, 0.175, 0.2, 0.025, 0x75614f);
  }, { margenX: 0.08, margenY: 0 });

  // barred shop window
  ventana('frente', 5.4, 7.3, 1.35, 2.65, 0.04, { vidrio: 0x4d5450, marco: REJA, nx: 3, ny: 1 });
  rombos(5.45, 7.25, 1.4, 2.6, -0.035, 0.24, 0.025, REJA);
  // graffiti strokes
  for (let i = 0; i < 5; i++) {
    const x = 4.3 + i * 0.21;
    cuad([x, 1.2, 0.03], [x + 0.05, 1.2, 0.03], [x + 0.17, 1.65, 0.03], [x + 0.12, 1.65, 0.03], 'liso', 0x4b4550);
  }

  // recycling shop entrance
  pano('frente', 9.4, 10.9, 0, 3.0, 0.69, 'liso', NEGRO);
  caja(8.6, 9.4, 0, 3.0, 0.08, 0.7, 'metal', MARRON);
  ventana('frente', 8.68, 9.33, 2.35, 2.92, 0.08, { vidrio: 0x9da19b, marco: 0x5a382d, grosor: 0.05 });
  aviso('frente', 8.7, 9.32, 1.6, 2.2, 0.06, 'COMPRA DE RECICLAJE', { fondo: 0xe6e3da, tinta: 0x2a2a2a });
  caja(10.9, 11.1, 0, 3.0, 0.05, 0.7, 'metal', 0x5b3a2e);
  ventana('frente', 10.92, 11.08, 2.3, 2.92, 0.05, { vidrio: 0x9da19b, marco: 0x5a382d, grosor: 0.03 });

  // ---------- upper floors, each stepping outwards ----------
  const pisos = [
    { y0: 3.2, y1: 5.85, x1: 11.9, z: -0.6 },
    { y0: 5.85, y1: 8.35, x1: 12.02, z: -0.75 },
    { y0: 8.35, y1: 11.3, x1: 12.14, z: -0.9 }
  ];
  for (const f of pisos) {
    caja(0, f.x1, f.y0, f.y1, f.z, ZB, 'ladrillo', LAD);
    caja(0, f.x1 + 0.03, f.y0, f.y0 + 0.2, f.z - 0.03, ZB, 'ladrillo', BANDA);
    // underside of the overhang
    const y = f.y0 - 0.005;
    cuad([0, y, f.z - 0.03], [f.x1 + 0.03, y, f.z - 0.03], [f.x1 + 0.03, y, ZB], [0, y, ZB], 'concreto', 0x7a675b);
  }

  // window divided into panes of unequal width
  const P4 = [0, 0.17, 0.5, 0.83, 1], P3 = [0, 0.25, 0.75, 1];
  function vent(cara, a0, a1, y0, y1, p, cortes, colores) {
    for (let i = 0; i < cortes.length - 1; i++) {
      ventana(cara, a0 + (a1 - a0) * cortes[i], a0 + (a1 - a0) * cortes[i + 1], y0, y1, p,
        { vidrio: colores[i % colores.length], marco: MARCO, grosor: 0.04, saliente: 0.05 });
    }
  }
  // casement leaf standing open
  function hoja(x, dx, y0, y1, z) {
    const zf = z - 0.36, xf = x + dx, g = 0.045;
    const q = (t, y) => [x + (xf - x) * t, y, z + (zf - z) * t];
    cuad(q(0, y0), q(1, y0), q(1, y1), q(0, y1), 'vidrio', 0x6b6a60);
    caja(xf - 0.02, xf + 0.02, y0, y1, zf - 0.02, zf + 0.02, 'metal', MARCO);
    for (const y of [y0, y1 - g]) {
      const e = 0.012;
      cuad([x - e, y, z], [xf - e, y, zf], [xf - e, y + g, zf], [x - e, y + g, z], 'metal', MARCO);
      cuad([x + e, y, z], [xf + e, y, zf], [xf + e, y + g, zf], [x + e, y + g, z], 'metal', MARCO);
    }
  }

  // second floor
  const z2 = pisos[0].z, a2 = 4.45, b2 = 5.7;
  vent('frente', 0.85, 3.7, a2, b2, z2, P4, [0x5c5a50, 0x6a5f50, 0x625747, 0x57564c]);
  vent('frente', 4.2, 7.1, a2, b2, z2, P4, [0x3c3029, 0x6e5a46, 0x6a5643, 0x3c3029]);
  vent('frente', 7.85, 10.7, a2, b2, z2, P4, [0x6d6d74, 0x43404c, 0x403d49, 0x4b4854]);
  rombos(4.25, 4.67, a2 + 0.04, b2 - 0.04, z2 - 0.055, 0.2, 0.02, REJA);
  rombos(6.63, 7.05, a2 + 0.04, b2 - 0.04, z2 - 0.055, 0.2, 0.02, REJA);
  rombos(8.38, 9.24, a2 + 0.04, b2 - 0.04, z2 - 0.055, 0.25, 0.014, 0x77747a);
  rombos(9.32, 10.18, a2 + 0.04, b2 - 0.04, z2 - 0.055, 0.25, 0.014, 0x77747a);
  hoja(4.2, -0.12, a2, b2, z2);
  hoja(7.1, -0.12, a2, b2, z2);
  hoja(7.85, 0.1, a2, b2, z2);
  pano('frente', 5.2, 6.0, 4.68, 5.2, z2 - 0.056, 'liso', 0xc9c5bd);
  // small vent
  caja(4.32, 4.58, 3.72, 3.95, z2 - 0.03, z2, 'concreto', 0xb3a58f);
  pano('frente', 4.37, 4.53, 3.76, 3.91, z2 - 0.035, 'liso', NEGRO);

  // third floor
  const z3 = pisos[1].z, a3 = 6.9, b3 = 8.12;
  vent('frente', 0.95, 3.7, a3, b3, z3, P4, [0x68675a, 0x5d5648, 0x5d5648, 0x68675a]);
  vent('frente', 4.5, 7.1, a3, b3, z3, P4, [0x5b5a50, 0x77756a, 0x77705f, 0x5e564a]);
  vent('frente', 7.95, 10.6, a3, b3, z3, P4, [0x20222a, 0x1f2638, 0x222b40, 0x26304a]);
  hoja(7.95, 0.1, a3, b3, z3);

  // fourth floor
  const z4 = pisos[2].z, a4 = 9.45, b4 = 10.62;
  vent('frente', 0.9, 3.35, a4, b4, z4, P4, [0x65655d, 0x5c5b52, 0x65655d, 0x4b2a2a]);
  vent('frente', 4.3, 5.85, a4, b4, z4, P3, [0x3c2a2a, 0x382828, 0x4a3030]);
  vent('frente', 6.7, 8.6, a4, b4, z4, P3, [0x232a3c, 0x8f97a8, 0x1c2030]);
  vent('frente', 9.45, 11.3, a4, b4, z4, P3, [0x5e3d36, 0x7d5a4e, 0x6d5148]);

  // ---------- shop banner ----------
  caja(8.6, 10.72, 3.45, 4.3, z2 - 0.05, z2, 'liso', 0xb9c0c4);
  const zs = z2 - 0.06;
  pano('frente', 8.66, 10.66, 3.5, 4.25, zs, 'liso', 0x24407e);
  aviso('frente', 8.68, 10.3, 3.98, 4.23, zs - 0.01, 'PUNTO ECOLÓGICO', { fondo: 0x24407e, tinta: 0xf0dc3c });
  aviso('frente', 8.68, 10.64, 3.83, 3.97, zs - 0.01, 'SERVICIO OCCICORTES COMPRA Y VENTA', { fondo: 0x24407e, tinta: 0xf2f2f2 });
  aviso('frente', 8.68, 10.64, 3.69, 3.83, zs - 0.01, 'DE TODA CLASE DE MATERIALES RECICLABLES', { fondo: 0x24407e, tinta: 0xf2f2f2 });
  aviso('frente', 8.68, 10.64, 3.52, 3.69, zs - 0.01, '312 580 02 70 - 314 300 20 02', { fondo: 0x24407e, tinta: 0xe08a3c });
  // recycling emblem
  const cx = 10.47, cy = 4.1;
  for (let i = 0; i < 3; i++) {
    const t = i * Math.PI * 2 / 3 + 0.5, u = t + 1.6;
    const pt = (r, a) => [cx + r * Math.cos(a), cy + r * Math.sin(a), zs - 0.015];
    cuad(pt(0.05, t), pt(0.115, t), pt(0.115, u), pt(0.05, u), 'liso', i === 1 ? 0xe5d94a : 0x5fa04a);
  }

  // corner security light
  caja(11.5, 11.72, 4.78, 4.86, z2 - 0.2, z2, 'metal', 0xd8d6cf);

  // ---------- right side street facade ----------
  const lados = [
    [pisos[0].x1, a2, b2],
    [pisos[1].x1, a3, b3],
    [pisos[2].x1, a4, b4]
  ];
  for (const [x, y0, y1] of lados) {
    vent('der', 0.2, 2.4, y0, y1, x, P4, [0x55554e, 0x65604f, 0x5b574b, 0x4c4a45]);
    vent('der', 3.6, 5.6, y0, y1, x, P4, [0x4c4a45, 0x5f5b50, 0x65604f, 0x55554e]);
  }
  // side ground floor
  aviso('der', 0.95, 1.9, 1.45, 2.2, XG + 0.02, 'SE COMPRA', { fondo: 0xb9b4a8, tinta: 0x3a3a3a });
  caja(XG, XG + 0.04, 0, 2.4, 2.5, 3.45, 'metal', MARRON);
  ventana('der', 2.6, 3.35, 2.45, 2.9, XG, { vidrio: 0x4a4d49, marco: 0x6a4a3a, grosor: 0.05 });
  ventana('der', 4.1, 5.5, 1.4, 2.6, XG, { vidrio: 0x4a4d49, marco: REJA, nx: 4, ny: 2 });
  caja(XG, XG + 0.03, 0, 3.2, 6.1, ZB, 'liso', CREMA);

  // ---------- rear facade ----------
  for (const [, y0, y1] of lados) {
    ventana('fondo', 1.4, 3.2, y0, y1, ZB, { vidrio: 0x56564f, marco: MARCO, nx: 3 });
    ventana('fondo', 5.4, 6.4, y0 + 0.3, y1, ZB, { vidrio: 0x6a6d68, marco: MARCO, nx: 2 });
    ventana('fondo', 8.6, 10.4, y0, y1, ZB, { vidrio: 0x56564f, marco: MARCO, nx: 3 });
  }

  // ---------- parapet and roof ----------
  const XP = 12.22, ZP = -0.98, YP = 11.9;
  caja(0, XP, 11.05, YP, ZP, ZP + 0.25, 'ladrillo', LAD);
  caja(XP - 0.25, XP, 11.05, YP, ZP + 0.25, ZB, 'ladrillo', LAD);
  caja(0, 0.2, 11.05, YP, ZP + 0.25, ZB, 'ladrillo', LAD);
  caja(0.2, XP - 0.25, 11.05, YP, ZB - 0.2, ZB, 'ladrillo', LAD);
  cuad([0, 11.045, ZP], [XP, 11.045, ZP], [XP, 11.045, -0.88], [0, 11.045, -0.88], 'ladrillo', BANDA);
  cuad([12.12, 11.045, ZP], [XP, 11.045, ZP], [XP, 11.045, ZB], [12.12, 11.045, ZB], 'ladrillo', BANDA);
  // coping
  caja(0, XP + 0.03, YP, YP + 0.05, ZP - 0.03, ZP + 0.27, 'concreto', 0x8a5a48);
  caja(XP - 0.27, XP + 0.03, YP, YP + 0.05, ZP + 0.27, ZB, 'concreto', 0x8a5a48);
  techo(0.2, XP - 0.25, ZP + 0.25, ZB - 0.2, 11.32, 'concreto', 0x85817a);

  // low rooftop volume at rear left
  caja(0.5, 4.2, 11.3, 12.3, 3.4, 6.0, 'concreto', 0xa9a491);
  caja(0.4, 4.3, 12.3, 12.4, 3.3, 6.1, 'concreto', 0x8f8b7e);
  pano('frente', 2.9, 3.7, 11.32, 12.25, 3.39, 'metal', 0x5b4a40);

  // roof vent pipe and leaning green pole
  caja(10.85, 10.97, 11.9, 12.18, -0.9, -0.78, 'metal', 0x77736c);
  caja(10.8, 11.02, 12.18, 12.36, -0.95, -0.73, 'metal', 0x4a4844);
  cuad([9.0, 12.2, -1.02], [9.07, 12.2, -1.02], [9.72, 11.06, -1.02], [9.65, 11.06, -1.02], 'metal', 0x2f7a58);
}
