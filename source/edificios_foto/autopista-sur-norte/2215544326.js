export const medidas = { ancho: 32, fondo: 30, alto: 6.55 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe4e6e6, FAS = 0xc9ccd0, JUN = 0x8d9195, MAR = 0xcdd1d4, COL = 0xd9dfdc;
  const V1 = 0x27313a, V2 = 0x303b44, GAR = 0x848c94, MURO = 0xc4c5c3, NAVY = 0x1b2450;
  const X0 = 0.3, ZS = 20.5, YT = 2.8, YS = 4.4, YG = 5.1, YP = 6.3, YB = 0.2;

  // ---------- main volumes ----------
  caja(X0, 32, 0, 5.9, 0, ZS, 'liso', 0x59616a);
  caja(14, 32, 0, 5.9, ZS, 30, 'concreto', MURO);
  caja(X0, 14, 0, 3.9, ZS, 30, 'concreto', GAR);

  // ---------- fascia / parapet ----------
  caja(0, 32, YG, YP, -0.3, 0.25, 'liso', FAS);
  caja(0, 0.55, YG, YP, 0.25, ZS, 'liso', FAS);
  caja(31.75, 32, 5.8, YP, 0.25, 30, 'liso', FAS);
  caja(14, 31.75, 5.8, YP, 29.75, 30, 'liso', FAS);
  caja(14, 14.25, 5.8, YP, ZS, 29.75, 'liso', FAS);
  caja(0.55, 14.25, 5.8, YP, ZS - 0.25, ZS, 'liso', FAS);
  // soffits
  cuad([0, YG, -0.3], [32, YG, -0.3], [32, YG, 0], [0, YG, 0], 'liso', 0xa4a8ac);
  cuad([0, YG, 0], [X0, YG, 0], [X0, YG, ZS], [0, YG, ZS], 'liso', 0xa4a8ac);
  // panel joints
  for (let x = 1.05; x < 31.9; x += 2.12) pano('frente', x - 0.02, x + 0.02, YG, YP, -0.31, 'liso', JUN);
  for (let z = 1.8; z < ZS - 0.5; z += 2.1) caja(0, 0.05, YP, YP + 0.01, z - 0.02, z + 0.02, 'liso', JUN);
  // metal coping
  caja(0, 32, YP, YP + 0.04, -0.3, 0.27, 'metal', 0xb4b8bb);
  caja(0, 0.57, YP, YP + 0.04, 0.27, ZS, 'metal', 0xb4b8bb);

  // ---------- roof ----------
  techo(0.55, 31.75, 0.25, ZS - 0.25, 5.93, 'concreto', 0x8f9190);
  techo(14.25, 31.75, ZS - 0.25, 29.75, 5.93, 'concreto', 0x8f9190);
  caja(27.5, 31.7, 5.9, 6.5, 2.2, 14, 'liso', 0xb9b7ae);
  caja(6, 7.6, 5.9, 6.45, 12, 13.6, 'metal', 0xa7abad);
  caja(17, 19, 5.9, 6.5, 17, 18.6, 'metal', 0xa7abad);
  techo(X0, 14, ZS, 30, 3.93, 'metal', 0x8b8f92);

  // ---------- helpers: front ----------
  const vF = (a, b, y0, y1, c) => pano('frente', a, b, y0, y1, -0.02, 'vidrio', c === undefined ? V1 : c);
  const mF = (x, y0, y1, w) => caja(x - (w || 0.05), x + (w || 0.05), y0, y1, -0.13, 0, 'metal', MAR);
  const tF = (a, b, y) => caja(a, b, y - 0.045, y + 0.045, -0.12, 0, 'metal', MAR);
  // ---------- helpers: left side ----------
  const mI = (z, y0, y1) => caja(X0 - 0.13, X0, y0, y1, z - 0.05, z + 0.05, 'metal', MAR);
  const tI = (a, b, y) => caja(X0 - 0.12, X0, y - 0.045, y + 0.045, a, b, 'metal', MAR);

  // ---------- MAIN FACADE ----------
  // white plinth
  caja(X0, 19.1, 0, YB, -0.17, 0, 'concreto', 0xd2d3d0);
  caja(25, 32, 0, YB, -0.17, 0, 'concreto', 0xd2d3d0);

  // lower row of glass
  const abajo = [0.3, 2.0, 4.1, 5.8, 7.9, 10.2, 12.6, 13.1, 15.1, 17.1, 19.1];
  for (let i = 0; i < abajo.length - 1; i++) vF(abajo[i], abajo[i + 1], YB, YT, i % 2 ? V2 : V1);
  for (let i = 1; i < abajo.length - 1; i++) mF(abajo[i], YB, YT);
  // middle row with upper strip (x 4.1 to 13.1)
  const medio = [4.1, 5.8, 7.9, 13.1];
  for (let i = 0; i < 3; i++) { vF(medio[i], medio[i + 1], YT, YS, V1); mF(medio[i], YT, YS); }
  const alto = [4.1, 5.8, 7.9, 9.6, 11.3, 13.1];
  for (let i = 0; i < 5; i++) { vF(alto[i], alto[i + 1], YS, YG, 0x46525b); mF(alto[i], YS, YG); }
  tF(4.1, 13.1, YS);
  // tall upper panes (x 13.1 to 19.1)
  const altos2 = [13.1, 15.1, 17.1, 19.1];
  for (let i = 0; i < 3; i++) { vF(altos2[i], altos2[i + 1], YT, YG, V1); mF(altos2[i], YT, YG); }
  tF(X0, 19.1, YT);
  tF(X0, 19.1, YG - 0.045);
  mF(19.05, YB, YG);
  // white columns right behind the glass
  caja(3.6, 4.05, YB, YT, -0.05, 0, 'liso', COL);
  caja(8.4, 9.1, YB, YG, -0.05, 0, 'liso', COL);
  caja(13.5, 14.25, YB, YG, -0.05, 0, 'liso', COL);
  caja(18.65, 19.0, YB, YG, -0.05, 0, 'liso', COL);
  caja(27.95, 28.55, YB, YG, -0.05, 0, 'liso', COL);

  // right wing
  const der = [25, 27, 29, 31, 32];
  for (let i = 0; i < 4; i++) {
    vF(der[i], der[i + 1], YB, YT, i % 2 ? V2 : V1);
    vF(der[i], der[i + 1], YT, YG, V1);
    mF(i === 0 ? 25.05 : der[i], YB, YG);
  }
  mF(31.95, YB, YG);
  tF(25, 32, YT);
  tF(25, 32, YG - 0.045);
  // roller blinds
  caja(29.5, 30.95, YT + 0.05, YG - 0.09, -0.05, 0, 'liso', 0xc6cdd0);
  caja(31.05, 31.9, YT + 0.05, YG - 0.09, -0.05, 0, 'liso', 0xc9c8b8);

  // ---------- ENTRANCE PORTAL ----------
  const PZ = -0.22;
  vF(19.1, 25, YS, YG, 0x3a454d);
  for (const x of [21.0, 23.1]) mF(x, YS, YG);
  tF(19.1, 25, YG - 0.045);
  caja(19.1, 19.6, 0, YS, PZ, 0, 'liso', BL);
  caja(19.6, 23.3, YT, YS, PZ, 0, 'liso', BL);
  caja(23.3, 25, 0, YS, PZ, 0, 'liso', BL);
  cuad([19.6, YT, PZ], [23.3, YT, PZ], [23.3, YT, 0], [19.6, YT, 0], 'liso', 0xb5b8ba);
  for (const y of [1.25, 2.45]) pano('frente', 23.3, 25, y - 0.012, y + 0.012, PZ - 0.01, 'liso', 0xa9adb0);
  pano('frente', 23.29, 23.32, YT, YS, PZ - 0.01, 'liso', 0xa9adb0);
  pano('frente', 21.44, 21.46, YT, YS, PZ - 0.01, 'liso', 0xc2c5c7);
  // recessed doors
  const pu = [19.6, 20.55, 21.45, 22.35, 23.3];
  for (let i = 0; i < 4; i++) {
    vF(pu[i], pu[i + 1], 0.05, YT, i % 2 ? V2 : V1);
    caja(pu[i], pu[i] + 0.07, 0, YT, -0.09, 0, 'metal', MAR);
    caja(pu[i + 1] - 0.07, pu[i + 1], 0, YT, -0.09, 0, 'metal', MAR);
  }
  caja(19.6, 23.3, 0, 0.09, -0.1, 0, 'metal', MAR);
  caja(19.6, 23.3, YT - 0.09, YT, -0.1, 0, 'metal', MAR);
  for (const x of [21.28, 21.56]) caja(x, x + 0.05, 0.85, 1.65, -0.16, -0.05, 'metal', 0xe0e2e4);
  // small plates on the left jamb
  pano('frente', 19.22, 19.48, 2.3, 2.52, PZ - 0.012, 'liso', 0xb9b58c);
  pano('frente', 19.27, 19.43, 1.98, 2.14, PZ - 0.012, 'liso', 0x7c2a35);

  // ---------- VW emblem ----------
  const logo = (P, r) => {
    // P(u, v, d): u to the viewer's right, v up, d outwards
    const N = 28, pt = (i, k, d) => {
      const t = i * 2 * Math.PI / N;
      return P(Math.cos(t) * r * k, Math.sin(t) * r * k, d);
    };
    for (let i = 0; i < N; i++) {
      cuad(pt(i, 1, 0), pt(i + 1, 1, 0), pt(i + 1, 1, 0.05), pt(i, 1, 0.05), 'metal', 0xb9bec6);
      cuad(pt(i, 0.9, 0.05), pt(i + 1, 0.9, 0.05), pt(i + 1, 1, 0.05), pt(i, 1, 0.05), 'liso', 0xe6e9ee);
    }
    for (let i = 0; i < N; i += 2) cuad(P(0, 0, 0.045), pt(i, 0.92, 0.045), pt(i + 1, 0.92, 0.045), pt(i + 2, 0.92, 0.045), 'liso', NAVY);
    const tr = (a, b, c, d) => {
      const w = 0.085;
      cuad(P((a - w) * r, b * r, 0.06), P((a + w) * r, b * r, 0.06), P((c + w) * r, d * r, 0.06), P((c - w) * r, d * r, 0.06), 'liso', 0xf0f2f5);
    };
    tr(-0.36, 0.8, -0.04, 0.12); tr(0.36, 0.8, 0.04, 0.12);
    tr(-0.74, 0.46, -0.36, -0.74); tr(-0.36, -0.74, -0.04, -0.03);
    tr(0.04, -0.03, 0.36, -0.74); tr(0.36, -0.74, 0.74, 0.46);
  };
  logo((u, v, d) => [24.15 + u, 3.6 + v, PZ - d], 0.52);

  // ---------- "Colwagen" sign on main facade ----------
  caja(5.2, 8.6, 3.32, 4.0, -0.27, 0, 'liso', 0xdcdee2);
  aviso('frente', 5.22, 8.58, 3.34, 3.98, -0.285, 'Colwagen', { fondo: 0xdcdee2, tinta: 0x1d2a3a });

  // ---------- T-Cross billboard ----------
  caja(X0, 4.05, 2.86, YG, -0.1, 0, 'liso', 0x141c26);
  const B = -0.115, B2 = -0.13, B3 = -0.145, B4 = -0.16;
  pano('frente', 2.15, 4.05, 3.65, YG, B, 'liso', 0xa7a9bb);
  pano('frente', 2.15, 4.05, 3.65, 4.25, B2, 'liso', 0x3c4a3c);
  pano('frente', 2.5, 3.2, 4.25, 4.95, B2, 'liso', 0x47504c);
  pano('frente', 2.0, 4.05, 2.86, 3.68, B2, 'liso', 0x55702c);
  pano('frente', X0, 2.0, 2.86, 3.2, B, 'liso', 0x22301f);
  // the car in the picture
  pano('frente', 2.15, 3.62, 3.66, 4.12, B3, 'liso', 0x222c4a);
  cuad([2.3, 4.12, B3], [3.45, 4.12, B3], [3.15, 4.46, B3], [2.5, 4.46, B3], 'liso', 0x1a2238);
  cuad([2.45, 4.14, B4], [3.3, 4.14, B4], [3.08, 4.4, B4], [2.57, 4.4, B4], 'liso', 0x65758a);
  pano('frente', 2.5, 3.55, 3.9, 3.96, B4, 'liso', 0xd5dbe4);
  pano('frente', 2.85, 3.25, 3.74, 3.84, B4, 'liso', 0xc9ccd0);
  pano('frente', 2.2, 2.46, 3.54, 3.84, B4, 'liso', 0x0d0f12);
  pano('frente', 3.36, 3.58, 3.54, 3.76, B4, 'liso', 0x0d0f12);
  // lettering
  aviso('frente', 0.5, 1.35, 4.68, 4.86, B, 'Volkswagen', { fondo: 0x141c26, tinta: 0xe8ebef });
  aviso('frente', 0.5, 1.9, 4.3, 4.68, B, 'T-Cross', { fondo: 0x141c26, tinta: 0xffffff });
  aviso('frente', 0.45, 2.1, 4.1, 4.27, B, '¡El SUVW que lo tiene todo!', { fondo: 0x141c26, tinta: 0xffffff });
  aviso('frente', 0.45, 1.98, 3.82, 4.02, B, 'Estrena hoy y empieza', { fondo: 0x7fc4e6, tinta: 0x14283c });
  aviso('frente', 0.45, 1.98, 3.62, 3.82, B, 'a pagar en 2026*', { fondo: 0x7fc4e6, tinta: 0x14283c });
  for (let i = 0; i < 5; i++) pano('frente', 0.45 + i * 0.18, 0.57 + i * 0.18, 3.38, 3.5, B, 'liso', 0xcfd5da);
  logo((u, v, d) => [3.78 + u, 3.2 + v, B2 - 0.005 - d * 0.4], 0.13);
  mF(4.1, YT, YG);

  // ---------- LEFT SIDE FACADE ----------
  // white corner column and end pier
  caja(X0 - 0.14, X0 + 0.25, 0, YG, -0.14, 0.5, 'liso', BL);
  caja(X0 - 0.14, X0, 0, YG, 19.4, ZS, 'liso', BL);
  caja(X0 - 0.17, X0, 0, YB, 0.5, 19.4, 'concreto', 0xd2d3d0);
  for (let i = 0; i < 9; i++) {
    const a = 0.5 + i * 2.1, b = a + 2.1;
    pano('izq', a, b, YB, YT, X0 - 0.02, 'vidrio', i % 2 ? V2 : V1);
    pano('izq', a, b, YT, YG, X0 - 0.02, 'vidrio', i % 3 ? V1 : V2);
    if (i > 0) mI(a, YB, YG);
  }
  tI(0.5, 19.4, YT);
  tI(0.5, 19.4, YG - 0.045);
  tI(11, 19.4, YS);
  for (const z of [5.0, 11.2, 17.6]) caja(X0 - 0.05, X0, YB, YG, z, z + 0.6, 'liso', COL);
  // white display panels seen low behind the glass
  caja(X0 - 0.05, X0, YB, 2.1, 13.3, 14.7, 'liso', 0xb9c1c4);
  caja(X0 - 0.05, X0, YB, 1.5, 9.1, 10.8, 'liso', 0xb9c1c4);
  // side sign
  caja(0.05, X0, 3.0, 3.68, 12.4, 15.8, 'liso', 0xdcdee2);
  aviso('izq', 12.42, 15.78, 3.02, 3.66, 0.035, 'Colwagen', { fondo: 0xdcdee2, tinta: 0x1d2a3a });
  // side emblem
  caja(0.12, X0, 3.0, 3.8, 2.2, 3.0, 'metal', 0x9aa0a8);
  logo((u, v, d) => [0.12 - d, 3.4 + v, 2.6 - u], 0.68);

  // ---------- REAR GARAGE WING (side street) ----------
  caja(X0 - 0.12, X0, 2.95, 3.95, ZS, 30, 'metal', 0x858e98);
  for (let i = 0; i < 6; i++) caja(X0 - 0.15, X0 - 0.12, 3.02 + i * 0.15, 3.06 + i * 0.15, ZS, 30, 'metal', 0x717a84);
  const gar = [20.75, 23.75, 26.8, 29.8];
  for (let g = 0; g < 4; g++) caja(X0 - 0.12, X0, 0, 2.95, Math.max(ZS, gar[g] - 0.2), Math.min(30, gar[g] + 0.2), 'liso', 0x7b838b);
  for (let g = 0; g < 3; g++) {
    const a = gar[g] + 0.2, b = gar[g + 1] - 0.2;
    pano('izq', a, b, 0, 2.95, X0 - 0.02, 'metal', 0x9098a0);
    for (let k = 1; k < 15; k++) caja(X0 - 0.045, X0, k * 0.195, k * 0.195 + 0.035, a, b, 'metal', 0x767e87);
  }

  // ---------- BACK ----------
  rejilla(15, 31, 3.0, 4.6, 4, 1, (a, b, y0, y1) => {
    ventana('fondo', a, b, y0, y1, 30 - 0.08, { vidrio: V2, marco: MAR, nx: 3, saliente: 0.06 });
  }, { margenX: 0.7, margenY: 0.1 });
}
