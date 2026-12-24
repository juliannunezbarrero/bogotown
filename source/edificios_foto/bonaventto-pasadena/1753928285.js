export const medidas = { ancho: 12.1, fondo: 23.2, alto: 15.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const B = 0xa65a40, B2 = 0x8f4a35, BO = 0x74402f, TERRA = 0xa8644f;
  const CON = 0xb5a994, CON2 = 0x968b78, NEGRO = 0x25221f, VID = 0x9fb0b8, VOSC = 0x46525a, GRIS = 0x77716a;
  const F = 0.1, TOP = 13.2, R = 12.8;
  const win = (c, a0, a1, y0, y1, p, nx, ny, v) =>
    ventana(c, a0, a1, y0, y1, p, {vidrio: v || VID, marco: NEGRO, grosor: 0.07, saliente: 0.06, nx: nx || 1, ny: ny || 1});
  // horizontal quad seen from both sides (soffits)
  const plano = (x0, x1, z0, z1, y, m, c) => cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], m, c);

  // ---------- MASSING ----------
  // recessed ground floor
  caja(0, 12, 0, 2.9, 3.5, 12.7, 'ladrillo', BO);
  caja(0, 0.3, 0, 2.9, F, 3.5, 'ladrillo', B2);
  caja(11.65, 12, 0, 2.9, F, 3.5, 'ladrillo', B);
  // floors 2 and 3
  caja(0, 12, 2.9, 8.3, F, 12.7, 'ladrillo', B);
  plano(0, 12, F, 3.5, 2.88, 'liso', 0x8a7f72);
  // floors 4 and 5, front strip
  caja(0, 4.5, 8.3, 11.2, F, 3, 'ladrillo', B);
  caja(0, 4.5, 11.2, R, 0.35, 3, 'ladrillo', B);
  caja(4.5, 6, 8.3, R, F, 3, 'ladrillo', B);
  caja(6, 8.5, 8.3, R, 1.2, 3, 'ladrillo', B2);
  caja(8.5, 10.9, 8.3, R, F, 3, 'ladrillo', B);
  caja(10.9, 12, 8.3, 10.2, F, 3, 'ladrillo', B);
  // floors 4 and 5, body behind
  caja(0, 12, 8.3, R, 3, 12.7, 'ladrillo', B);
  // loggia slabs
  caja(6, 8.5, 10.6, 10.9, F, 1.2, 'concreto', CON);
  plano(6, 8.5, F, 1.2, 10.59, 'concreto', CON2);
  caja(6, 8.5, 12.65, R, F, 1.2, 'ladrillo', B);
  plano(6, 8.5, F, 1.2, 12.64, 'concreto', CON2);
  // link between light wells and rear wing
  caja(2.5, 9.5, 0, R, 12.7, 15.2, 'ladrillo', B2);
  caja(0, 12, 0, R, 15.2, 23.2, 'ladrillo', B);

  // ---------- ROOF AND PARAPETS ----------
  techo(0, 10.9, 0.35, 3, R + 0.02, 'concreto', GRIS);
  techo(0, 12, 3, 12.7, R + 0.02, 'concreto', GRIS);
  techo(2.5, 9.5, 12.7, 15.2, R + 0.02, 'concreto', GRIS);
  techo(0, 12, 15.2, 23.2, R + 0.02, 'concreto', GRIS);
  const par = (x0, x1, z0, z1) => {
    caja(x0, x1, R, TOP, z0, z1, 'ladrillo', B);
    caja(x0, x1, TOP, TOP + 0.06, z0, z1, 'ladrillo', B2);
  };
  par(0, 4.5, 0.35, 0.55);
  par(4.5, 10.9, F, 0.3);
  par(0, 0.2, 0.55, 12.7);
  par(10.7, 10.9, 0.3, 3);
  par(10.9, 12, 3, 3.2);
  par(11.8, 12, 3.2, 12.7);
  par(0.2, 2.5, 12.5, 12.7);
  par(9.5, 11.8, 12.5, 12.7);
  par(2.5, 2.7, 12.7, 15.2);
  par(9.3, 9.5, 12.7, 15.2);
  par(0, 2.5, 15.2, 15.4);
  par(9.5, 12, 15.2, 15.4);
  par(0, 0.2, 15.4, 23.2);
  par(11.8, 12, 15.4, 23.2);
  par(0.2, 11.8, 23, 23.2);
  // stepped terrace on the right corner
  techo(10.9, 12, F, 3, 10.22, 'concreto', GRIS);
  caja(10.9, 12, 10.2, 10.65, F, 0.3, 'ladrillo', B);
  caja(11.8, 12, 10.2, 10.65, 0.3, 3, 'ladrillo', B);
  // stair head and vent pipe
  caja(4.2, 7.6, R, 14.6, 10.2, 14, 'ladrillo', B2);
  techo(4.2, 7.6, 10.2, 14, 14.62, 'concreto', GRIS);
  caja(4.3, 4.48, R, 13.85, 0.7, 0.88, 'metal', 0x3a3836);
  caja(4.24, 4.54, 13.85, 13.98, 0.64, 0.94, 'metal', 0x3a3836);

  // ---------- MAIN FACADE WINDOWS ----------
  const sill = (a0, a1, y) => caja(a0 - 0.08, a1 + 0.08, y - 0.14, y - 0.02, F - 0.09, F, 'ladrillo', B2);
  // wide left windows: narrow sidelights and transom
  const grande = (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, F, {vidrio: 0xb4bcbd, marco: NEGRO, grosor: 0.08, saliente: 0.06});
    const w = a1 - a0;
    for (const t of [0.17, 0.83]) caja(a0 + w * t - 0.03, a0 + w * t + 0.03, y0, y1, F - 0.06, F, 'metal', NEGRO);
    caja(a0, a1, y1 - 0.36, y1 - 0.31, F - 0.06, F, 'metal', NEGRO);
    sill(a0, a1, y0);
  };
  for (const y of [3.9, 6.5, 9.1]) grande(0.35, 3.4, y, y + 1.7);
  // small windows
  win('frente', 4.5, 5.3, 4.5, 5.45, F, 1, 1, VOSC); sill(4.5, 5.3, 4.5);
  win('frente', 4.5, 5.3, 7.15, 7.9, F, 1, 1, VOSC); sill(4.5, 5.3, 7.15);
  inclinado(4.56, 5.24, 7.2, F - 0.25, 7.84, F - 0.03, 'vidrio', VID);
  win('frente', 4.55, 5.0, 9.55, 10.6, F, 1, 1, VOSC); sill(4.55, 5.0, 9.55);
  // top floor
  win('frente', 0.25, 2.75, 11.85, 12.5, 0.35, 3, 1, VOSC);
  win('frente', 3.25, 4.35, 11.3, 12.5, 0.35, 2, 1, VOSC);
  caja(0, 4.5, 11.12, 11.24, F - 0.05, 0.35, 'ladrillo', B2);
  // central tall windows
  for (const [y0, y1] of [[3.5, 5.7], [6.1, 8.15]]) {
    ventana('frente', 6.1, 8.45, y0, y1, F, {vidrio: 0x8d9ea6, marco: NEGRO, grosor: 0.08});
    for (const x of [6.65, 7.9]) caja(x - 0.03, x + 0.03, y0, y1, F - 0.06, F, 'metal', NEGRO);
    caja(6.1, 8.45, y0 + 0.5, y0 + 0.55, F - 0.06, F, 'metal', NEGRO);
    sill(6.1, 8.45, y0);
  }
  // glass doors inside the loggias
  win('frente', 6.1, 8.4, 8.35, 10.5, 1.2, 3, 1, VOSC);
  win('frente', 6.1, 8.4, 10.95, 12.6, 1.2, 3, 1, VOSC);
  // right windows
  win('frente', 9.95, 11.7, 3.8, 5.6, F, 3, 1, 0x7f9099); sill(9.95, 11.7, 3.8);
  win('frente', 9.95, 11.7, 6.5, 8.1, F, 4, 1, 0xa9b3b5); sill(9.95, 11.7, 6.5);
  win('frente', 9.95, 10.75, 9.2, 10.35, F, 2, 1, VOSC); sill(9.95, 10.75, 9.2);
  win('frente', 9.95, 10.75, 11.6, 12.7, F, 2, 1, VOSC); sill(9.95, 10.75, 11.6);

  // brick courses and lower edge of the overhang
  for (const y of [5.95, 8.55]) caja(0, 6, y, y + 0.07, F - 0.03, F, 'ladrillo', B2);
  caja(0, 12, 2.86, 3.02, F - 0.04, F, 'ladrillo', B2);

  // ---------- CURVED CONCRETE BALCONIES ----------
  const balcon = (pts, y0, y1, piso) => {
    const t = 0.12;
    for (let i = 0; i < pts.length - 1; i++) {
      const [xa, za] = pts[i], [xb, zb] = pts[i + 1];
      const ia = Math.min(za + t, F), ib = Math.min(zb + t, F);
      cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], 'concreto', CON);
      if (xb - xa > 0.01) {
        cuad([xa, y0, za], [xb, y0, zb], [xb, y0, F], [xa, y0, F], 'concreto', CON2);
        cuad([xa, piso, za], [xb, piso, zb], [xb, piso, F], [xa, piso, F], 'concreto', CON2);
        cuad([xa, y1, za], [xb, y1, zb], [xb, y1, ib], [xa, y1, ia], 'concreto', CON);
        cuad([xa, piso, ia], [xb, piso, ib], [xb, y1, ib], [xa, y1, ia], 'concreto', CON2);
      }
    }
  };
  const curva = (x0, x1, f, n) => {
    const p = [[x0, F]];
    for (let i = 0; i <= n; i++) p.push([x0 + (x1 - x0) * i / n, f(i / n)]);
    p.push([x1, F]);
    return p;
  };
  // floor 4
  balcon(curva(6.0, 8.5, t => -0.35 - 0.5 * Math.sin(Math.PI * Math.min(1, t * 0.95)), 12), 8.2, 9.15, 8.34);
  // floor 5: large S-shaped balcony with railing
  const f5 = t => -0.88 - 0.3 * Math.sin(2 * Math.PI * t) + 0.25 * t;
  const p5 = curva(5.2, 8.5, f5, 16);
  balcon(p5, 10.65, 11.5, 10.92);
  for (let i = 1; i < p5.length - 2; i++) {
    const [xa, za] = p5[i], [xb, zb] = p5[i + 1];
    for (const y of [11.66, 11.82])
      cuad([xa, y, za + 0.05], [xb, y, zb + 0.05], [xb, y + 0.05, zb + 0.05], [xa, y + 0.05, za + 0.05], 'metal', 0x4a2f28);
    caja(xa, xa + 0.04, 11.48, 11.87, za + 0.04, za + 0.08, 'metal', 0x4a2f28);
  }
  baranda('izq', f5(0) + 0.05, F, 11.5, 5.24, {alto: 0.37, color: 0x4a2f28, cada: 0.25});
  // rounded crown on top
  balcon(curva(5.7, 8.0, t => F - 1.05 * Math.sqrt(Math.max(0, 1 - Math.pow(2 * t - 1, 2))), 14), 12.7, 13.75, 12.86);
  caja(5.7, 8.0, TOP, 13.75, F, 0.25, 'concreto', CON);

  // ---------- CHIMNEY ----------
  const cx0 = 8.5, cx1 = 9.7, cz = -0.55;
  caja(cx0, cx1, 7.7, 14.95, cz, 0.7, 'ladrillo', B);
  for (let i = 0; i < 5; i++) { // corbelled base
    const z = cz + 0.13 * (i + 1), y = 7.7 - 0.2 * (i + 1);
    caja(cx0 + 0.09 * i, cx1 - 0.09 * i, y, y + 0.2, z, F, 'ladrillo', i % 2 ? B : B2);
    plano(cx0 + 0.09 * i, cx1 - 0.09 * i, z, F, y - 0.005, 'ladrillo', B2);
  }
  plano(cx0, cx1, cz, F, 7.695, 'ladrillo', B2);
  for (let y = 7.8; y < 14.3; y += 0.2) { // toothed brick edges
    caja(cx0 + 0.1, cx0 + 0.2, y, y + 0.09, cz - 0.04, cz, 'ladrillo', BO);
    caja(cx1 - 0.2, cx1 - 0.1, y, y + 0.09, cz - 0.04, cz, 'ladrillo', BO);
  }
  caja(cx0 - 0.07, cx1 + 0.07, 14.95, 15.12, cz - 0.07, 0.77, 'ladrillo', B2);
  caja(cx0, cx1, 15.12, 15.3, cz, 0.7, 'concreto', 0x5b4a42);
  pano('izq', -0.3, 0.45, 14.4, 14.85, cx0 - 0.01, 'liso', 0x2a2320);
  pano('der', -0.3, 0.45, 14.4, 14.85, cx1 + 0.01, 'liso', 0x2a2320);

  // ---------- SIGNS ----------
  aviso('frente', 4.45, 5.45, 3.72, 4.02, F - 0.02, 'ORBE', {fondo: B, tinta: 0x1d1714});
  aviso('frente', 4.45, 5.45, 3.22, 3.66, F - 0.02, '106', {fondo: B, tinta: 0x1d1714});
  aviso('frente', 6.2, 8.6, 3.08, 3.3, F - 0.02, 'CARRERA 21 Nº 106', {fondo: B, tinta: 0x1d1714});
  caja(5.72, 5.84, 3.3, 3.6, F - 0.12, F, 'metal', NEGRO);

  // ---------- GROUND FLOOR ----------
  // round pale column
  const col = (x, z, r) => {
    const n = 12;
    for (let i = 0; i < n; i++) {
      const a = 2 * Math.PI * i / n, b = 2 * Math.PI * (i + 1) / n;
      cuad([x + r * Math.cos(a), 0, z + r * Math.sin(a)], [x + r * Math.cos(b), 0, z + r * Math.sin(b)],
           [x + r * Math.cos(b), 2.9, z + r * Math.sin(b)], [x + r * Math.cos(a), 2.9, z + r * Math.sin(a)], 'concreto', 0xc9bda6);
    }
  };
  col(4.7, 1.1, 0.27);
  col(9.0, 1.1, 0.27);
  // garage door, lobby glazing and entrance
  pano('frente', 0.5, 3.0, 0, 2.4, 3.48, 'metal', 0x3a2a25);
  for (let i = 1; i < 6; i++) caja(0.5, 3.0, i * 0.4, i * 0.4 + 0.03, 3.44, 3.5, 'metal', 0x241a17);
  win('frente', 3.4, 5.9, 0.7, 2.6, 3.5, 3, 1, VOSC);
  win('frente', 6.4, 8.4, 0.05, 2.6, 3.5, 2, 1, VOSC);
  caja(7.55, 7.61, 0.9, 1.5, 3.38, 3.5, 'metal', 0xb09a60);
  win('frente', 9.2, 11.4, 0.9, 2.5, 3.5, 3, 1, VOSC);
  // brick planters attached to the building
  const jardin = (x0, x1, h, z0, z1) => {
    caja(x0, x1, 0, h, z0, z1, 'ladrillo', B2);
    caja(x0, x1, h, h + 0.07, z0, z1, 'ladrillo', B);
    techo(x0 + 0.15, x1 - 0.15, z0 + 0.15, z1 - 0.15, h + 0.09, 'liso', 0x4c5a33);
  };
  jardin(3.5, 6.2, 0.95, 0.15, 1.7);
  jardin(8.3, 11.65, 0.75, 0.15, 1.7);
  caja(6.2, 8.3, 0, 0.15, 0.6, 3.5, 'concreto', 0x8c857a);
  caja(6.2, 8.3, 0.15, 0.3, 0.95, 3.5, 'concreto', 0x8c857a);

  // ---------- SIDES ----------
  // blank party walls; the right one is plastered in terracotta
  pano('der', 3.2, 12.7, 0, R, 12.012, 'liso', TERRA);
  pano('der', 15.2, 23.2, 0, R, 12.012, 'liso', TERRA);
  for (const y of [2.9, 5.6, 8.3, 10.9]) {
    pano('der', 3.2, 12.7, y, y + 0.08, 12.02, 'liso', 0x96563f);
    pano('der', 15.2, 23.2, y, y + 0.08, 12.02, 'liso', 0x96563f);
  }
  // light wells and rear facade
  for (const y of [0.9, 3.8, 6.4, 9.0, 11.3]) {
    const h = y > 11 ? 1.1 : 1.4;
    win('izq', 13.2, 14.7, y, y + h, 2.5, 2, 1, VOSC);
    win('der', 13.2, 14.7, y, y + h, 9.5, 2, 1, VOSC);
    for (const [a, b] of [[0.7, 3.5], [4.7, 5.6], [6.5, 7.4], [8.5, 11.3]]) {
      win('fondo', a, b, y, y + h, 23.2 - 0.07, b - a > 2 ? 3 : 1, 1, VID);
    }
  }
}
