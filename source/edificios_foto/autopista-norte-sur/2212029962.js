export const medidas = { ancho: 17.5, fondo: 13.0, alto: 7.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xa93340, ROJO2 = 0xb53a46, ROJOOSC = 0x8c2a36;
  const LAD = 0x9a5540, LADV = 0xa3694f, CEM = 0x9b958a;
  const BLANCO = 0xdedfdd, NEGRO = 0x1b1b1e, AMAR = 0xe0b51e, ROJOP = 0xb5262c;
  const VID = 0x3c474b, ALU = 0xb9bbb8;
  const XR = 10.85, ZB = 12.8;

  // line drawn on a plane facing the street
  const linea = (x0, y0, x1, y1, z, g, mat, col) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * g / 2, ny = dx / l * g / 2;
    cuad([x0 + nx, y0 + ny, z], [x1 + nx, y1 + ny, z], [x1 - nx, y1 - ny, z], [x0 - nx, y0 - ny, z], mat, col);
  };
  // filled half ellipse standing on height y
  const medioArco = (cx, y, rx, ry, z, n, mat, col) => {
    for (let i = 0; i < n; i++) {
      const a = Math.PI * i / n, b = Math.PI * (i + 1) / n;
      const xa = cx - rx * Math.cos(a), xb = cx - rx * Math.cos(b);
      cuad([xa, y, z], [xb, y, z], [xb, y + ry * Math.sin(b), z], [xa, y + ry * Math.sin(a), z], mat, col);
    }
  };
  // arch band
  const bandaArco = (cx, y, rx, ry, g, z, n, mat, col) => {
    for (let i = 0; i < n; i++) {
      const a = Math.PI * i / n, b = Math.PI * (i + 1) / n;
      const P = (t, e) => [cx - (rx + e) * Math.cos(t), y + (ry + e) * Math.sin(t), z];
      cuad(P(a, 0), P(b, 0), P(b, g), P(a, g), mat, col);
    }
  };
  // razor wire coils along x
  const alambre = (x0, x1, y, z, r, n) => {
    for (let i = 0; i < n; i++) {
      const cx = x0 + r + (x1 - x0 - 2 * r) * i / (n - 1);
      for (let k = 0; k < 10; k++) {
        const a = Math.PI * 2 * k / 10, b = Math.PI * 2 * (k + 1) / 10;
        linea(cx + r * Math.cos(a), y + r + r * Math.sin(a), cx + r * Math.cos(b), y + r + r * Math.sin(b), z, 0.022, 'metal', 0x9a9c9c);
      }
    }
  };

  // ===================== RED BUILDING: MASSING =====================
  // ground floor, set back slightly under the upper floor
  caja(2.7, XR, 0, 2.6, 0.25, 8.8, 'liso', ROJO);
  caja(3.5, XR, 0, 2.6, 8.8, ZB, 'liso', ROJO);
  caja(0.1, 2.7, 0, 2.6, 3.2, 8.75, 'liso', 0x8d8175);
  caja(0.1, 0.38, 0, 2.6, 0.02, 3.2, 'liso', ROJO);
  caja(0.1, 0.38, 0, 2.75, -0.35, 0.02, 'liso', ROJO2);
  // upper floor
  caja(0.1, XR, 2.6, 5.9, 0, 8.75, 'liso', ROJO);
  caja(3.5, XR, 2.6, 5.9, 8.75, ZB, 'liso', ROJO);
  // projecting parapet band
  caja(0.1, XR, 5.25, 6.5, -0.14, 0.14, 'liso', ROJO2);
  caja(0.1, XR, 6.5, 6.56, -0.17, 0.17, 'liso', ROJOOSC);
  // side and rear parapets
  caja(XR - 0.15, XR, 5.9, 6.4, 0.14, ZB, 'liso', ROJO);
  caja(0.1, 0.25, 5.9, 6.4, 0.14, 8.75, 'ladrillo', LADV);
  caja(0.1, 3.65, 5.9, 6.4, 8.6, 8.75, 'ladrillo', LADV);
  caja(3.5, 3.65, 5.9, 6.4, 8.75, ZB, 'ladrillo', LADV);
  caja(3.5, XR, 5.9, 6.4, ZB - 0.15, ZB, 'ladrillo', LADV);
  techo(0.25, XR - 0.15, 0.14, 8.6, 5.93, 'concreto', 0x8f8b83);
  techo(3.65, XR - 0.15, 8.6, ZB - 0.15, 5.93, 'concreto', 0x8f8b83);

  // rooftop: unfinished brick walls, water tank, brick stubs
  caja(0.2, 3.4, 5.9, 6.9, 0.7, 0.85, 'ladrillo', LADV);
  caja(0.1, 0.25, 6.4, 6.9, 0.7, 5.0, 'ladrillo', LADV);
  caja(3.25, 3.4, 5.9, 6.9, 0.85, 3.4, 'ladrillo', LADV);
  caja(0.2, 3.4, 6.9, 6.95, 0.68, 0.87, 'concreto', CEM);
  alambre(0.25, 2.6, 6.93, 0.77, 0.26, 9);
  caja(3.6, 4.5, 5.9, 6.75, 1.1, 2.0, 'liso', 0x222325);
  caja(3.72, 4.38, 6.75, 6.9, 1.22, 1.88, 'liso', 0x2b2c2f);
  caja(4.8, 5.8, 5.9, 6.85, 1.3, 2.2, 'ladrillo', 0xb07a50);
  caja(5.05, 5.4, 6.85, 7.05, 1.5, 1.9, 'ladrillo', 0xb07a50);
  caja(2.18, 2.21, 5.9, 7.45, 0.9, 0.93, 'metal', 0x5a4a42);
  caja(3.5, 3.53, 5.9, 7.45, 0.9, 0.93, 'metal', 0x5a4a42);
  // floodlight on the parapet
  caja(2.95, 3.25, 6.22, 6.36, -0.4, -0.14, 'metal', 0x333336);

  // ===================== RED BUILDING: UPPER WINDOWS =====================
  caja(0.42, 3.83, 3.7, 3.78, -0.08, 0, 'liso', ROJOOSC);
  ventana('frente', 0.5, 3.75, 3.8, 5.0, 0, {vidrio: 0x77737a, marco: 0x8f8f8d, grosor: 0.05, nx: 4});
  for (let i = 0; i < 13; i++) {
    const x = 0.62 + i * 0.24;
    if (i !== 3 && i !== 6 && i !== 9) pano('frente', x, x + 0.07, 3.88, 4.92, -0.025, 'liso', i > 9 ? 0x9b7d79 : 0x9a969c);
  }
  caja(6.17, 10.18, 3.54, 3.63, -0.08, 0, 'liso', ROJOOSC);
  const cortes = [6.25, 6.72, 8.17, 9.6, 10.1];
  for (let i = 0; i < 4; i++)
    ventana('frente', cortes[i], cortes[i + 1], 3.65, 5.1, 0, {vidrio: VID, marco: ALU, grosor: 0.045});

  // hanging banner
  caja(7.3, 9.35, 2.82, 3.54, -0.05, 0, 'liso', NEGRO);
  aviso('frente', 7.32, 9.33, 2.84, 3.52, -0.07, 'FERREDEPOSITO SCARDY', {fondo: 0x1c1c1f, tinta: 0xe8c832});
  // small house number
  pano('frente', 7.0, 7.25, 2.68, 2.82, -0.02, 'liso', 0xb9c4c0);

  // ===================== RED BUILDING: GROUND FLOOR =====================
  // open workshop bay
  pano('frente', 0.38, 2.7, 0, 2.6, 3.17, 'liso', 0x6d655e);
  pano('frente', 0.38, 2.7, 0, 1.1, 3.15, 'liso', 0x7c3035);
  pano('izq', 0.25, 3.2, 0, 2.6, 2.68, 'liso', 0x7b7168);
  techo(0.38, 2.7, 0.0, 3.2, 0.03, 'concreto', 0x6c6861);
  caja(2.4, 2.7, 2.35, 2.6, 0.02, 0.5, 'liso', ROJO);
  caja(2.68, 2.95, 0, 2.6, 0.08, 0.25, 'liso', ROJO);
  // folded white grille gate
  baranda('frente', 0.4, 1.15, 0, 0.3, {alto: 2.4, color: BLANCO, cada: 0.12});
  caja(0.4, 1.15, 0, 0.75, 0.29, 0.32, 'metal', BLANCO);
  caja(0.4, 1.15, 1.25, 1.31, 0.28, 0.33, 'metal', BLANCO);
  caja(1.11, 1.17, 0, 2.45, 0.27, 0.34, 'metal', BLANCO);

  // white double door with ornamental grilles
  caja(2.97, 5.88, 0, 2.45, 0.17, 0.25, 'metal', BLANCO);
  for (let h = 0; h < 2; h++) {
    const a = 2.99 + h * 1.45, b = a + 1.42;
    for (let i = 0; i <= 11; i++) {
      const x = a + 0.03 + i * (b - a - 0.08) / 11;
      pano('frente', x, x + 0.02, 0.08, 1.25, 0.155, 'metal', 0xb8babb);
    }
    const wa = a + 0.13, wb = b - 0.13, y0 = 1.36, y1 = 2.33;
    pano('frente', wa, wb, y0, y1, 0.155, 'vidrio', 0x24282b);
    const w = (wb - wa) / 2, ym = (y0 + y1) / 2;
    for (let c = 0; c < 2; c++) {
      const x0 = wa + c * w, xm = x0 + w / 2;
      linea(x0, y0, x0 + w, y1, 0.14, 0.022, 'metal', BLANCO);
      linea(x0, y1, x0 + w, y0, 0.14, 0.022, 'metal', BLANCO);
      linea(x0, ym, x0 + w, ym, 0.14, 0.022, 'metal', BLANCO);
      linea(xm, y0, xm, y1, 0.14, 0.022, 'metal', BLANCO);
      for (let k = 0; k < 12; k++) {
        const t = Math.PI * 2 * k / 12, u = Math.PI * 2 * (k + 1) / 12;
        linea(xm + w * 0.46 * Math.cos(t), ym + 0.42 * Math.sin(t), xm + w * 0.46 * Math.cos(u), ym + 0.42 * Math.sin(u), 0.138, 0.024, 'metal', BLANCO);
      }
    }
    linea(wa + w, y0, wa + w, y1, 0.136, 0.035, 'metal', BLANCO);
  }
  pano('frente', 4.415, 4.44, 0, 2.45, 0.15, 'liso', 0x55585a);
  caja(4.5, 4.6, 1.1, 1.18, 0.12, 0.17, 'metal', 0x444444);
  // pillars
  caja(5.9, 6.22, 0, 2.6, 0.08, 0.25, 'liso', ROJO);
  caja(10.32, XR, 0, 2.6, 0.08, 0.25, 'liso', ROJO);

  // black sheet door with yellow / red geometry
  caja(6.25, 8.27, 0, 2.48, 0.19, 0.25, 'metal', NEGRO);
  const zp = 0.172;
  cuad([6.25, 1.2, zp], [7.25, 1.82, zp], [7.9, 1.05, zp], [6.25, 0.5, zp], 'liso', AMAR);
  cuad([7.25, 1.82, zp], [8.25, 2.46, zp], [8.25, 0.82, zp], [7.9, 1.05, zp], 'liso', ROJOP);
  for (let i = 1; i < 14; i++) {
    const x = 6.25 + i * 2.02 / 14;
    pano('frente', x, x + 0.012, 0.03, 2.45, 0.16, 'metal', 0x2a2023);
  }
  caja(8.08, 8.17, 0.8, 0.98, 0.1, 0.19, 'metal', 0xb0b0ac);
  caja(8.27, 8.36, 0, 2.6, 0.12, 0.25, 'liso', ROJOOSC);

  // roller shutter with housing
  caja(8.36, 10.32, 0, 2.2, 0.19, 0.25, 'metal', 0x242225);
  caja(8.32, 10.34, 2.17, 2.58, 0.02, 0.25, 'metal', 0x77736a);
  cuad([8.36, 2.1, zp], [9.42, 1.42, zp], [8.36, 0.2, zp], [8.36, 0.2, zp], 'liso', AMAR);
  cuad([9.42, 1.42, zp], [10.32, 0.92, zp], [10.32, 0.02, zp], [8.36, 0.02, zp], 'liso', ROJOP);
  for (let i = 1; i < 20; i++)
    pano('frente', 8.36, 10.32, i * 0.108, i * 0.108 + 0.012, 0.16, 'metal', 0x3a2a2a);

  // ===================== BRICK BUILDING "EL TIO" =====================
  const ZF = 1.3, XD = 17.4;
  caja(XR, XD, 0, 4.5, ZF, ZB, 'ladrillo', LAD);
  caja(XR, XD, 4.5, 4.93, ZF, ZF + 0.2, 'ladrillo', LAD);
  caja(XR, 15.4, 4.93, 4.98, ZF - 0.03, ZF + 0.23, 'ladrillo', 0x86452f);
  caja(XD - 0.18, XD, 4.5, 4.85, ZF + 0.2, ZB, 'ladrillo', LAD);
  caja(XR, XD, 4.5, 4.85, ZB - 0.18, ZB, 'ladrillo', LAD);
  techo(XR, XD - 0.18, ZF + 0.2, ZB - 0.18, 4.53, 'concreto', 0x8a867e);
  alambre(XR + 0.05, 15.3, 4.96, ZF + 0.1, 0.3, 17);
  // front yard floor
  caja(XR, XD, 0, 0.04, 0, ZF, 'concreto', 0xa39c90);

  // corner turret with pyramid roof
  const tx0 = 15.55, tx1 = 16.95, tz0 = ZF - 0.1, tz1 = ZF + 1.3;
  caja(tx0, tx1, 0, 5.85, tz0, tz1, 'ladrillo', LAD);
  caja(15.35, tx0, 4.9, 5.55, ZF, ZF + 0.3, 'ladrillo', LAD);
  caja(tx1, XD, 4.9, 5.45, ZF, ZF + 0.3, 'ladrillo', LAD);
  caja(tx1, XD, 5.45, 5.51, ZF - 0.03, ZF + 0.33, 'concreto', CEM);
  const ex0 = tx0 - 0.1, ex1 = tx1 + 0.1, ez0 = tz0 - 0.1, ez1 = tz1 + 0.1;
  caja(ex0, ex1, 5.83, 5.95, ez0, ez1, 'concreto', 0x7f786c);
  const ap = [(tx0 + tx1) / 2, 7.05, (tz0 + tz1) / 2];
  const base = [[ex0, 5.95, ez0], [ex1, 5.95, ez0], [ex1, 5.95, ez1], [ex0, 5.95, ez1]];
  for (let i = 0; i < 4; i++) cuad(base[i], base[(i + 1) % 4], ap, ap, 'concreto', 0x7d776b);
  // turret arched window
  ventana('frente', 15.98, 16.5, 4.2, 5.35, tz0, {vidrio: 0x24453f, marco: 0xb9b3a4, grosor: 0.05});
  medioArco(16.24, 5.35, 0.26, 0.26, tz0 - 0.03, 8, 'vidrio', 0x24453f);
  bandaArco(16.24, 5.35, 0.22, 0.22, 0.06, tz0 - 0.05, 8, 'concreto', 0xb9b3a4);

  // slit windows and worn cement patch
  ventana('frente', 13.2, 13.38, 3.88, 4.45, ZF, {vidrio: 0x23292c, marco: 0xc9c5bb, grosor: 0.03});
  ventana('frente', 14.56, 14.74, 3.88, 4.45, ZF, {vidrio: 0x23292c, marco: 0xc9c5bb, grosor: 0.03});
  pano('frente', 13.38, 14.56, 3.78, 4.08, ZF - 0.015, 'concreto', 0xa58f7d);
  // El Tio sign
  caja(12.3, 16.1, 3.2, 3.82, tz0 - 0.06, ZF, 'metal', 0x26292a);
  aviso('frente', 12.32, 16.08, 3.22, 3.8, tz0 - 0.08, 'Ferreléctricos El Tío', {fondo: 0xd2c53a, tinta: 0x161816});

  // arched white gate
  const gc = 14.22, gr = 1.07, gy = 1.5;
  pano('frente', 13.75, 15.5, 2.55, 3.1, ZF - 0.012, 'concreto', 0xa3917f);
  bandaArco(gc, gy, gr, 1.1, 0.24, ZF - 0.025, 14, 'ladrillo', 0x8a5b49);
  caja(gc - gr, gc + gr, 0, gy, ZF - 0.05, ZF, 'metal', 0xd3d3ce);
  medioArco(gc, gy, gr, 1.1, ZF - 0.05, 16, 'metal', 0xd3d3ce);
  for (let i = 1; i < 10; i++) {
    const x = gc - gr + i * 2 * gr / 10, d = (x - gc) / gr;
    pano('frente', x - 0.008, x + 0.008, 0.05, gy + 1.1 * Math.sqrt(1 - d * d) - 0.03, ZF - 0.065, 'metal', 0xabaca8);
  }
  linea(gc - gr, gy, gc + gr, gy, ZF - 0.07, 0.04, 'metal', 0xb4b5b0);
  caja(13.55, 13.9, 1.36, 1.42, ZF - 0.1, ZF - 0.05, 'metal', 0x2a2a2a);
  // lamps above the gate
  caja(12.95, 13.1, 2.62, 2.74, ZF - 0.14, ZF, 'metal', 0xd8d8d2);
  caja(14.5, 14.65, 2.85, 2.97, ZF - 0.14, ZF, 'metal', 0xd8d8d2);

  // exterior stair climbing left to the red building
  const n = 13, sx = 13.0, run = (sx - XR) / n, rise = 2.9 / n;
  for (let i = 0; i < n; i++) {
    const x1 = sx - i * run;
    caja(x1 - run - (i < n - 1 ? 0.02 : 0), x1, Math.max(0, i * rise - 0.06), (i + 1) * rise, 0.5, ZF, 'concreto', 0x6f6259);
  }
  for (let i = 0; i < n; i++) {
    const x = sx - (i + 0.5) * run, y = (i + 1) * rise;
    caja(x - 0.012, x + 0.012, y - 0.02, y + 0.9, 0.51, 0.535, 'metal', 0x2a2422);
  }
  linea(sx - 0.02, rise + 0.82, XR, 2.9 + 0.98, 0.52, 0.05, 'metal', 0x2a2422);
  linea(sx - 0.02, rise + 0.4, XR, 2.9 + 0.55, 0.52, 0.03, 'metal', 0x2a2422);
  // door at the top of the stair
  caja(XR, XR + 0.05, 2.9, 4.95, 0.45, 1.25, 'metal', 0x4a3a36);

  // white front fence with green tiled plinth
  baranda('frente', XR + 0.03, XD - 0.03, 0, 0.08, {alto: 2.2, color: 0xd9d6d0, cada: 0.17});
  for (let i = 0; i < 3; i++)
    caja(XR, XD, 0.55 + i * 0.6, 0.59 + i * 0.6, 0.06, 0.1, 'metal', 0xd9d6d0);
  const postes = [XR + 0.02, 13.0, 15.35, XD - 0.08];
  for (let i = 0; i < 4; i++)
    caja(postes[i], postes[i] + 0.07, 0, 2.3, 0.04, 0.12, 'metal', 0xd9d6d0);
  caja(12.1, 13.0, 0, 0.5, 0.02, 0.2, 'ladrillo', 0x5d7a58);
  caja(15.42, XD, 0, 0.22, 0.02, 0.18, 'ladrillo', LAD);

  // ===================== REAR AND SIDE OPENINGS =====================
  ventana('fondo', 4.4, 6.2, 3.7, 4.9, ZB, {vidrio: VID, marco: ALU, nx: 3});
  ventana('fondo', 7.8, 9.6, 3.7, 4.9, ZB, {vidrio: VID, marco: ALU, nx: 3});
  ventana('fondo', 4.4, 5.6, 1.2, 2.1, ZB, {vidrio: VID, marco: ALU, nx: 2});
  caja(8.2, 9.2, 0, 2.1, ZB, ZB + 0.04, 'metal', 0x6b6e70);
  ventana('fondo', 1.0, 2.4, 3.7, 4.8, 8.75, {vidrio: VID, marco: ALU, nx: 2});
  ventana('fondo', 12.4, 13.6, 2.7, 3.5, ZB, {vidrio: VID, marco: ALU, nx: 2});
  ventana('fondo', 14.9, 16.1, 2.7, 3.5, ZB, {vidrio: VID, marco: ALU, nx: 2});
}
