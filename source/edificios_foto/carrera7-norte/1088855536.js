export const medidas = { ancho: 22.3, fondo: 30.6, alto: 12.2 };
// The photos show this lot almost fully hidden behind trees and the garden wall/fence.
// Only glimpses of brick and clay roof are visible, and the open sky limits it to about 3 storeys.
// Openings, balconies and entrance are inferred; the street wall and fence are outside this lot.
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa85f43, DARK = 0x8a4c37, CONC = 0xb5aa98, TILE = 0x9c5540;
  const GLASS = 0x5d6f78, FRAME = 0xd8d4c8, METAL = 0x4a4640;
  const X0 = 0.6, X1 = 18.5, Z0 = 0.6, Z1 = 30.2, XW = 21.8, ZW = 22.8;
  const FH = 2.8, H = 8.4, HW = 5.6;

  // Main volume and lower rear wing
  caja(X0, X1, 0, H, Z0, Z1, 'ladrillo', BRICK);
  caja(X1, XW, 0, HW, ZW, Z1, 'ladrillo', BRICK);

  // Plinth
  caja(X0 - 0.08, X1 + 0.08, 0, 0.4, Z0 - 0.08, Z1 + 0.08, 'concreto', CONC);
  caja(X1, XW + 0.08, 0, 0.4, ZW - 0.08, Z1 + 0.08, 'concreto', CONC);

  // Floor bands
  for (let f = 1; f < 3; f++) {
    const y = f * FH;
    caja(X0 - 0.06, X1 + 0.06, y - 0.12, y + 0.12, Z0 - 0.06, Z1 + 0.06, 'concreto', CONC);
  }
  caja(X1, XW + 0.06, FH - 0.12, FH + 0.12, ZW - 0.06, Z1 + 0.06, 'concreto', CONC);

  // Window with sill and brick lintel
  const hueco = (cara, a0, a1, y0, y1, p, nx) => {
    ventana(cara, a0, a1, y0, y1, p, { vidrio: GLASS, marco: FRAME, nx: nx, ny: 1 });
    const strip = (b0, b1, d, mat, col) => {
      if (cara === 'frente') caja(a0 - 0.1, a1 + 0.1, b0, b1, p - d, p + 0.02, mat, col);
      else if (cara === 'fondo') caja(a0 - 0.1, a1 + 0.1, b0, b1, p - 0.02, p + d, mat, col);
      else if (cara === 'izq') caja(p - d, p + 0.02, b0, b1, a0 - 0.1, a1 + 0.1, mat, col);
      else caja(p - 0.02, p + d, b0, b1, a0 - 0.1, a1 + 0.1, mat, col);
    };
    strip(y0 - 0.1, y0, 0.14, 'concreto', CONC);
    strip(y1, y1 + 0.18, 0.08, 'ladrillo', DARK);
  };

  // Main facade: five bays, central entrance, balconies in bays 2 and 4
  const bw = (X1 - X0) / 5;
  for (let f = 0; f < 3; f++) {
    const y = f * FH;
    for (let i = 0; i < 5; i++) {
      const c = X0 + bw * (i + 0.5);
      if (f === 0 && i === 2) continue;
      if (f > 0 && (i === 1 || i === 3)) {
        ventana('frente', c - 1.15, c + 1.15, y + 0.15, y + 2.3, Z0,
          { vidrio: GLASS, marco: FRAME, nx: 3, ny: 1 });
        caja(c - 1.45, c + 1.45, y - 0.14, y + 0.12, Z0 - 1.0, Z0 + 0.02, 'concreto', CONC);
        baranda('frente', c - 1.42, c + 1.42, y + 0.12, Z0 - 0.94,
          { alto: 0.95, color: METAL, cada: 0.16 });
        for (const s of [-1.42, 1.38]) {
          caja(c + s, c + s + 0.04, y + 0.12, y + 1.07, Z0 - 0.94, Z0 + 0.02, 'metal', METAL);
        }
      } else {
        hueco('frente', c - 0.95, c + 0.95, y + 0.9, y + 2.3, Z0, 2);
      }
    }
  }

  // Entrance
  const ec = X0 + bw * 2.5;
  caja(ec - 1.6, ec + 1.6, 0, 0.15, Z0 - 0.9, Z0, 'concreto', CONC);
  ventana('frente', ec - 1.1, ec + 1.1, 0.15, 2.35, Z0, { vidrio: 0x45545b, marco: METAL, nx: 3, ny: 1 });
  caja(ec - 1.6, ec + 1.6, 2.45, 2.65, Z0 - 1.0, Z0 + 0.02, 'concreto', CONC);
  caja(ec - 1.55, ec - 1.3, 0.15, 2.45, Z0 - 0.9, Z0 - 0.65, 'ladrillo', DARK);
  caja(ec + 1.3, ec + 1.55, 0.15, 2.45, Z0 - 0.9, Z0 - 0.65, 'ladrillo', DARK);

  // Sides and back
  for (let f = 0; f < 3; f++) {
    const y = f * FH;
    rejilla(Z0, Z1, y + 0.9, y + 2.3, 8, 1, (a0, a1, y0, y1, i) => {
      const c = (a0 + a1) / 2, w = i % 3 === 1 ? 0.5 : 0.85;
      hueco('izq', c - w, c + w, y + 0.9, y + 2.3, X0, i % 3 === 1 ? 1 : 2);
    }, { margenX: 0, margenY: 0 });

    const n = f < 2 ? 6 : 8, end = f < 2 ? ZW : Z1;
    for (let i = 0; i < n; i++) {
      const c = Z0 + (end - Z0) * (i + 0.5) / n, w = i % 3 === 1 ? 0.5 : 0.85;
      hueco('der', c - w, c + w, y + 0.9, y + 2.3, X1, i % 3 === 1 ? 1 : 2);
    }
    for (let i = 0; i < 5; i++) {
      const c = X0 + bw * (i + 0.5);
      if (f === 0 && i === 2) {
        pano('fondo', c - 0.55, c + 0.55, 0.4, 2.4, Z1 + 0.03, 'metal', METAL);
        caja(c - 0.7, c + 0.7, 2.42, 2.55, Z1 - 0.02, Z1 + 0.35, 'concreto', CONC);
      } else {
        hueco('fondo', c - 0.85, c + 0.85, y + 0.9, y + 2.3, Z1, 2);
      }
    }
    if (f < 2) {
      const cx = (X1 + XW) / 2;
      hueco('frente', cx - 0.8, cx + 0.8, y + 0.9, y + 2.3, ZW, 2);
      hueco('fondo', cx - 0.8, cx + 0.8, y + 0.9, y + 2.3, Z1, 2);
      for (let i = 0; i < 2; i++) {
        const c = ZW + (Z1 - ZW) * (i + 0.5) / 2;
        hueco('der', c - 0.85, c + 0.85, y + 0.9, y + 2.3, XW, 2);
      }
    }
  }

  // Main hipped clay roof
  const ex0 = 0.25, ex1 = 18.85, ez0 = 0.2, ez1 = 30.5;
  const ye = H + 0.2, yr = 11.3, r0 = 9.2, r1 = 9.9, rz0 = 7.5, rz1 = 23.2;
  caja(ex0, ex1, H, ye, ez0, ez1, 'concreto', CONC);
  cuad([ex0, ye, ez0], [ex1, ye, ez0], [r1, yr, rz0], [r0, yr, rz0], 'ladrillo', TILE);
  cuad([ex1, ye, ez1], [ex0, ye, ez1], [r0, yr, rz1], [r1, yr, rz1], 'ladrillo', TILE);
  cuad([ex0, ye, ez1], [ex0, ye, ez0], [r0, yr, rz0], [r0, yr, rz1], 'ladrillo', TILE);
  cuad([ex1, ye, ez0], [ex1, ye, ez1], [r1, yr, rz1], [r1, yr, rz0], 'ladrillo', TILE);
  caja(r0, r1, yr - 0.1, yr + 0.12, rz0, rz1, 'ladrillo', DARK);

  // Wing lean-to roof
  const wx = 22.1, wz0 = 22.5, wz1 = 30.5;
  caja(X1, wx, HW, HW + 0.18, wz0, wz1, 'concreto', CONC);
  cuad([X1, 6.65, wz0], [X1, 6.65, wz1], [wx, HW + 0.2, wz1], [wx, HW + 0.2, wz0], 'ladrillo', TILE);
  cuad([X1, HW + 0.1, ZW], [XW, HW + 0.1, ZW], [XW, HW + 0.26, ZW], [X1, 6.63, ZW], 'ladrillo', BRICK);
  cuad([X1, HW + 0.1, Z1], [XW, HW + 0.1, Z1], [XW, HW + 0.26, Z1], [X1, 6.63, Z1], 'ladrillo', BRICK);

  // Chimneys
  for (const [cx, cz] of [[5.2, 11], [13.4, 19.5]]) {
    caja(cx, cx + 0.9, H, 11.9, cz, cz + 0.9, 'ladrillo', BRICK);
    caja(cx - 0.1, cx + 1.0, 11.9, 12.1, cz - 0.1, cz + 1.0, 'concreto', CONC);
  }

  // Downpipes at the front corners
  caja(X0 + 0.12, X0 + 0.22, 0.3, H, Z0 - 0.12, Z0 + 0.01, 'metal', METAL);
  caja(X1 - 0.22, X1 - 0.12, 0.3, H, Z0 - 0.12, Z0 + 0.01, 'metal', METAL);
}
