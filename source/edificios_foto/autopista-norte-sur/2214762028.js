export const medidas = { ancho: 15.7, fondo: 6.0, alto: 9.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdedcd6, NARANJA = 0xa65f3b, ZOCALO = 0x7b3029, TEJA = 0xa35a40;
  const TEJA2 = 0x87452f, MARCO = 0xe9e8e3, VIDRIO = 0x35434c, JUNTA = 0xb9b8b2, NEGRO = 0x202224;
  const X0 = 0.12, X1 = 11.2, XC = 5.4, YA = 6.2, YR = 7.4, ZB = 5.95;
  const yTecho = x => x <= XC
    ? YA + (YR - YA) * (x - X0) / (XC - X0)
    : YR - (YR - YA) * (x - XC) / (X1 - XC);

  // ---------- main two-storey volume with gable ----------
  caja(X0, X1, 0, YA, 0, ZB, 'liso', BLANCO);
  for (const z of [0, ZB]) {
    const a = (X0 + XC) / 2, b = (X1 + XC) / 2;
    cuad([X0, YA, z], [XC, YA, z], [XC, YR, z], [a, yTecho(a), z], 'liso', BLANCO);
    cuad([XC, YA, z], [X1, YA, z], [b, yTecho(b), z], [XC, YR, z], 'liso', BLANCO);
  }

  // orange field framed by the white border
  const ox0 = 0.85, ox1 = 10.2, bz = -0.025;
  cuad([ox0, 0.9, bz], [XC, 0.9, bz], [XC, YR - 0.42, bz], [ox0, yTecho(ox0) - 0.42, bz], 'liso', NARANJA);
  cuad([XC, 0.9, bz], [ox1, 0.9, bz], [ox1, yTecho(ox1) - 0.42, bz], [XC, YR - 0.42, bz], 'liso', NARANJA);
  // dark red plinth
  caja(ox0, X1, 0, 0.9, -0.06, 0.02, 'liso', ZOCALO);

  // ---------- tiled gable roof ----------
  const zf = -0.18, zt = 6.0, g = 0.13;
  const faldon = (xa, ya, xb, yb) => {
    cuad([xa, ya + g, zf], [xb, yb + g, zf], [xb, yb + g, zt], [xa, ya + g, zt], 'liso', TEJA);
    cuad([xa, ya, zf], [xb, yb, zf], [xb, yb, zt], [xa, ya, zt], 'liso', BLANCO);
    cuad([xa, ya, zf], [xb, yb, zf], [xb, yb + g, zf], [xa, ya + g, zf], 'liso', TEJA2);
    cuad([xa, ya, zt], [xb, yb, zt], [xb, yb + g, zt], [xa, ya + g, zt], 'liso', TEJA2);
    // tile courses
    for (let i = 1; i < 20; i++) {
      const z = zf + (zt - zf) * i / 20;
      cuad([xa, ya + g + 0.015, z - 0.035], [xb, yb + g + 0.015, z - 0.035],
           [xb, yb + g + 0.015, z + 0.035], [xa, ya + g + 0.015, z + 0.035], 'liso', TEJA2);
    }
  };
  const xi = 0.0, xd = 11.38;
  faldon(xi, yTecho(xi), XC, YR);
  faldon(XC, YR, xd, yTecho(xd));
  pano('izq', zf, zt, yTecho(xi), yTecho(xi) + g, xi, 'liso', TEJA2);
  pano('der', zf, zt, yTecho(xd), yTecho(xd) + g, xd, 'liso', TEJA2);
  caja(XC - 0.13, XC + 0.13, YR + 0.05, YR + 0.2, zf, zt, 'liso', TEJA2);

  // ---------- drawing helpers for the front plane ----------
  const linea = (xa, ya, xb, yb, w, z) => {
    const dx = xb - xa, dy = yb - ya, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    cuad([xa + nx, ya + ny, z], [xb + nx, yb + ny, z], [xb - nx, yb - ny, z], [xa - nx, ya - ny, z], 'liso', MARCO);
  };
  const arco = (cx, cy, r0, r1, t0, t1, n, z, canto) => {
    for (let k = 0; k < n; k++) {
      const a = t0 + (t1 - t0) * k / n, b = t0 + (t1 - t0) * (k + 1) / n;
      const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      cuad([cx + r0 * ca, cy + r0 * sa, z], [cx + r1 * ca, cy + r1 * sa, z],
           [cx + r1 * cb, cy + r1 * sb, z], [cx + r0 * cb, cy + r0 * sb, z], 'liso', MARCO);
      if (canto) {
        for (const r of [r0, r1]) {
          cuad([cx + r * ca, cy + r * sa, z], [cx + r * cb, cy + r * sb, z],
               [cx + r * cb, cy + r * sb, 0], [cx + r * ca, cy + r * sa, 0], 'liso', MARCO);
        }
      }
    }
  };
  const disco = (cx, cy, r, t0, t1, n, z) => {
    const p = k => {
      const a = t0 + (t1 - t0) * k / n;
      return [cx + r * Math.cos(a), cy + r * Math.sin(a), z];
    };
    for (let k = 0; k < n; k += 2) cuad([cx, cy, z], p(k), p(k + 1), p(k + 2), 'vidrio', VIDRIO);
  };

  // ---------- four round windows ----------
  for (const cx of [2.1, 8.4]) {
    for (const cy of [2.15, 5.05]) {
      disco(cx, cy, 0.64, 0, Math.PI * 2, 24, -0.045);
      arco(cx, cy, 0.6, 0.73, 0, Math.PI * 2, 24, -0.11, true);
      arco(cx, cy, 0.2, 0.25, 0, Math.PI * 2, 12, -0.07, false);
      for (let k = 0; k < 8; k++) {
        const a = Math.PI * k / 4, c = Math.cos(a), s = Math.sin(a);
        linea(cx + 0.23 * c, cy + 0.23 * s, cx + 0.62 * c, cy + 0.62 * s, 0.05, -0.07);
      }
    }
  }

  // ---------- central arched window ----------
  const wc = 5.4, wr = 0.68, wy0 = 3.2, wy1 = 5.0;
  pano('frente', wc - wr, wc + wr, wy0, wy1, -0.045, 'vidrio', VIDRIO);
  disco(wc, wy1, wr, 0, Math.PI, 12, -0.045);
  arco(wc, wy1, wr - 0.04, wr + 0.09, 0, Math.PI, 14, -0.11, true);
  caja(wc - wr - 0.09, wc - wr + 0.04, wy0, wy1, -0.11, 0, 'liso', MARCO);
  caja(wc + wr - 0.04, wc + wr + 0.09, wy0, wy1, -0.11, 0, 'liso', MARCO);
  caja(wc - wr - 0.16, wc + wr + 0.16, wy0 - 0.12, wy0 + 0.02, -0.17, 0, 'liso', MARCO);
  for (const dx of [-0.34, 0, 0.34]) linea(wc + dx, wy0, wc + dx, wy1, 0.05, -0.07);
  for (const y of [3.8, 4.4, wy1]) linea(wc - wr, y, wc + wr, y, 0.05, -0.075);
  arco(wc, wy1, 0.3, 0.35, 0, Math.PI, 8, -0.07, false);
  for (let k = 1; k < 4; k++) {
    const a = Math.PI * k / 4;
    linea(wc + 0.32 * Math.cos(a), wy1 + 0.32 * Math.sin(a),
          wc + 0.66 * Math.cos(a), wy1 + 0.66 * Math.sin(a), 0.05, -0.07);
  }

  // ---------- low white block wall and annex on the right ----------
  const PX = 15.6, H = 2.8;
  caja(X1, PX, 0, H, 0.03, ZB, 'liso', BLANCO);
  caja(X1, 15.68, H, H + 0.1, 0, 0.3, 'liso', 0xcac7bf);
  for (let j = 1; j < 9; j++) {
    pano('frente', X1, PX, j * 0.31 - 0.012, j * 0.31 + 0.012, 0.018, 'liso', JUNTA);
  }
  for (let i = 1; i < 10; i++) {
    const x = X1 + (PX - X1) * i / 10;
    pano('frente', x - 0.012, x + 0.012, 0, H, 0.016, 'liso', JUNTA);
  }
  // low tiled lean-to behind the wall
  caja(X1, PX, H, 3.42, ZB - 0.15, ZB, 'liso', BLANCO);
  inclinado(X1, 15.68, H + 0.06, 0.3, 3.5, 5.98, 'liso', TEJA);
  for (let i = 1; i < 14; i++) {
    const x = X1 + (PX - X1) * i / 14;
    cuad([x - 0.03, H + 0.075, 0.3], [x + 0.03, H + 0.075, 0.3],
         [x + 0.03, 3.515, 5.98], [x - 0.03, 3.515, 5.98], 'liso', TEJA2);
  }
  cuad([PX, H, 0.3], [PX, H, ZB], [PX, 3.48, ZB], [PX, 3.14, 3.1], 'liso', BLANCO);

  // side street face: garage gate, door and brick pillars
  for (const z of [0.05, 3.35, 4.75]) caja(PX - 0.1, 15.68, 0, H, z, z + 0.3, 'ladrillo', 0x9c5d43);
  pano('der', 0.35, 3.35, 0.05, 2.4, PX + 0.015, 'metal', 0xe2e1dc);
  for (let i = 1; i < 8; i++) {
    const z = 0.35 + i * 0.375;
    pano('der', z - 0.015, z + 0.015, 0.05, 2.4, PX + 0.025, 'liso', JUNTA);
  }
  pano('der', 3.75, 4.65, 0.02, 2.2, PX + 0.015, 'metal', 0x6e4a38);
  ventana('der', 5.1, 5.8, 1.1, 2.1, PX, {vidrio: VIDRIO, marco: MARCO, grosor: 0.05, saliente: 0.05});

  // upper storey windows of the right side
  for (const z of [0.9, 3.7]) {
    ventana('der', z, z + 1.4, 4.1, 5.5, X1, {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1});
    caja(X1 - 0.02, X1 + 0.12, 3.95, 4.05, z - 0.1, z + 1.5, 'liso', 0xcac7bf);
  }

  // ---------- left side (plausible) and plain rear party wall ----------
  caja(0.07, X0 + 0.02, 0, 0.9, 0.02, ZB, 'liso', ZOCALO);
  ventana('izq', 2.3, 3.6, 4.1, 5.4, X0, {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1});
  pano('fondo', X0, X1, 2.95, 3.05, ZB + 0.015, 'liso', JUNTA);

  // ---------- black water tank ----------
  const tx = 5.95, tz = 2.6;
  caja(tx - 0.75, tx + 0.75, 7.15, 7.72, tz - 0.75, tz + 0.75, 'concreto', 0xa7a39a);
  const cilindro = (r0, r1, y0, y1) => {
    for (let k = 0; k < 14; k++) {
      const a = Math.PI * 2 * k / 14, b = Math.PI * 2 * (k + 1) / 14;
      cuad([tx + r0 * Math.cos(a), y0, tz + r0 * Math.sin(a)], [tx + r0 * Math.cos(b), y0, tz + r0 * Math.sin(b)],
           [tx + r1 * Math.cos(b), y1, tz + r1 * Math.sin(b)], [tx + r1 * Math.cos(a), y1, tz + r1 * Math.sin(a)],
           'liso', NEGRO);
    }
  };
  cilindro(0.62, 0.7, 7.72, 8.75);
  cilindro(0.74, 0.74, 8.72, 8.82);
  cilindro(0.74, 0.25, 8.82, 9.0);
  caja(tx - 0.25, tx + 0.25, 8.9, 9.03, tz - 0.25, tz + 0.25, 'liso', NEGRO);

  // rooftop pipes / aerial to the left of the tank
  const GRIS = 0x8d9092;
  caja(4.55, 4.6, 7.1, 8.75, 2.6, 2.65, 'metal', GRIS);
  caja(2.9, 2.95, 6.7, 8.2, 2.6, 2.65, 'metal', GRIS);
  caja(2.4, 5.35, 8.1, 8.14, 2.6, 2.65, 'metal', GRIS);
  caja(2.9, 4.6, 7.75, 7.79, 2.6, 2.65, 'metal', GRIS);
  caja(4.2, 4.95, 8.6, 8.63, 2.61, 2.64, 'metal', GRIS);
}
