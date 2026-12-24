export const medidas = { ancho: 14.4, fondo: 31.4, alto: 7.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 14.4, D = 31.4;
  const AZUL = 0x1f52b5, AZUL_OSC = 0x12386f, AZUL_SOMBRA = 0x1a479f;
  const GRIS = 0xb4b3ae, PERSIANA = 0x9b9fa1, ACERO = 0x70777c;
  const VID = 0x26302f, NEGRO = 0x2b3036, BLANCO = 0xf1f2f0;
  const G = 1.0; // plane of the recessed shopfront

  // ---------- Massing ----------
  caja(0, W, 0, 7.0, G, D, 'concreto', GRIS);
  caja(0, W, 5.5, 7.25, 0, G, 'liso', AZUL);
  caja(0, 0.78, 0, 5.5, 0, G, 'liso', AZUL);
  caja(6.55, 7.7, 0, 5.5, 0, G, 'liso', AZUL);
  caja(13.55, W, 0, 5.5, 0, G, 'liso', AZUL);

  // Slanted, outward leaning crown
  cuad([0, 7.25, 0], [W, 7.25, 0], [W, 7.9, -0.6], [0, 7.9, -0.6], 'liso', AZUL_OSC);
  cuad([0, 7.25, 0], [0, 7.9, -0.6], [0, 7.9, 0.2], [0, 7.25, 0.2], 'liso', AZUL_OSC);
  cuad([W, 7.25, 0], [W, 7.9, -0.6], [W, 7.9, 0.2], [W, 7.25, 0.2], 'liso', AZUL_OSC);
  cuad([0, 7.25, 0.2], [W, 7.25, 0.2], [W, 7.9, 0.2], [0, 7.9, 0.2], 'liso', AZUL_OSC);
  techo(0, W, -0.6, 0.2, 7.9, 'liso', AZUL_SOMBRA);
  // Shadow joint between crown and fascia
  caja(0, W, 7.18, 7.25, -0.03, 0, 'liso', AZUL_OSC);

  // ---------- Shopfront bays ----------
  const bahia = (a, b, cortes, puerta) => {
    caja(a, b, 0, 0.13, 0.55, G, 'concreto', 0x9a978f);
    // light grey shutter housing above the glass
    caja(a, b, 4.55, 5.5, 0.72, G, 'metal', PERSIANA);
    caja(a, b, 4.5, 4.57, 0.69, G, 'metal', 0x73787b);
    for (let i = 1; i < 3; i++) {
      const x = a + (b - a) * i / 3;
      caja(x - 0.012, x + 0.012, 4.57, 5.5, 0.705, 0.72, 'metal', 0x7d8285);
    }
    for (let i = 0; i < cortes.length - 1; i++) {
      const x0 = cortes[i], x1 = cortes[i + 1];
      if (i === puerta) {
        ventana('frente', x0, x1, 2.95, 4.5, G, {vidrio: VID, marco: ACERO, grosor: 0.04, saliente: 0.05});
        ventana('frente', x0, x1, 0.13, 2.95, G, {vidrio: VID, marco: ACERO, grosor: 0.05, saliente: 0.07, nx: 2});
        caja(x0, x1, 2.88, 3.0, 0.88, G, 'metal', 0xa5aaac);
        const m = (x0 + x1) / 2;
        caja(m - 0.13, m - 0.09, 0.9, 1.7, 0.88, G, 'metal', 0xc4c8ca);
        caja(m + 0.09, m + 0.13, 0.9, 1.7, 0.88, G, 'metal', 0xc4c8ca);
      } else {
        ventana('frente', x0, x1, 0.13, 4.5, G, {vidrio: VID, marco: ACERO, grosor: 0.04, saliente: 0.05});
      }
    }
  };
  bahia(0.78, 6.55, [0.78, 2.65, 4.4, 5.85, 6.55], 1);
  bahia(7.7, 13.55, [7.7, 9.65, 11.65, 13.55], 1);

  // ---------- Product displays against the glass ----------
  const col = [0x3f9a43, 0xe0c62e, 0xd9dfdc, 0x2c78b8, 0x79b53a, 0xd4572e, 0xe8e3c8, 0x2f8b62, 0xe5a52b, 0x3a62b0];
  const zp = 0.915;
  rejilla(7.85, 12.75, 0.2, 0.78, 9, 1, (a0, a1, y0, y1, i) => {
    const c = col[(i * 3 + 1) % col.length];
    pano('frente', a0, a1, y0, y1 - (i % 3) * 0.05, zp, 'liso', c);
    pano('frente', a0 + 0.07, a1 - 0.07, y0 + 0.16, y0 + 0.32, zp - 0.01, 'liso', col[(i * 3 + 4) % col.length]);
  }, {margenX: 0.04, margenY: 0.02});
  rejilla(9.8, 12.8, 0.86, 1.62, 5, 1, (a0, a1, y0, y1, i) => {
    const c = col[(i * 7 + 4) % col.length];
    pano('frente', a0, a1, y0, y1 - (i % 2) * 0.08, zp, 'liso', c);
    pano('frente', a0 + 0.08, a1 - 0.08, y0 + 0.22, y0 + 0.42, zp - 0.01, 'liso', BLANCO);
  }, {margenX: 0.05, margenY: 0.02});
  // tall green display at the right end
  for (let k = 0; k < 5; k++)
    pano('frente', 13.12, 13.46, 0.25 + k * 0.4, 0.6 + k * 0.4, zp, 'liso', k % 2 ? 0x9cc63c : 0x4f9f3a);
  // shelves beside the entrance
  pano('frente', 4.62, 5.75, 2.2, 2.65, zp, 'liso', 0x6fa9cf);
  for (let j = 0; j < 4; j++) {
    pano('frente', 4.62, 6.42, 0.28 + j * 0.46, 0.32 + j * 0.46, zp, 'liso', 0xc9cccb);
    for (let i = 0; i < 6; i++) {
      const x = 4.68 + i * 0.29;
      if (x < 5.7 && x + 0.22 > 5.8) continue;
      pano('frente', x, x + 0.21, 0.32 + j * 0.46, 0.58 + j * 0.46, zp, 'liso', col[(i * 3 + j * 5) % col.length]);
    }
  }

  // ---------- Main sign ----------
  aviso('frente', 3.25, 9.2, 5.98, 6.92, -0.04, 'Casa & Mercado', {fondo: AZUL, tinta: BLANCO});
  caja(3.25, 9.2, 5.98, 6.92, -0.03, 0, 'liso', AZUL);

  // ---------- Nestlé logo ----------
  caja(9.52, 11.12, 5.62, 6.12, -0.12, 0, 'liso', NEGRO);
  caja(9.62, 11.0, 6.12, 6.72, -0.12, 0, 'liso', NEGRO);
  caja(9.6, 10.35, 6.72, 7.1, -0.12, 0, 'liso', NEGRO);
  caja(10.5, 10.95, 6.72, 7.02, -0.12, 0, 'liso', NEGRO);
  aviso('frente', 9.55, 11.09, 5.65, 6.1, -0.135, 'Nestlé', {fondo: NEGRO, tinta: BLANCO});
  const linea = (pts, w) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [xa, ya] = pts[i], [xb, yb] = pts[i + 1];
      const dx = xb - xa, dy = yb - ya, l = Math.sqrt(dx * dx + dy * dy);
      const nx = -dy / l * w / 2, ny = dx / l * w / 2, z = -0.135;
      cuad([xa + nx, ya + ny, z], [xb + nx, yb + ny, z], [xb - nx, yb - ny, z], [xa - nx, ya - ny, z], 'liso', 0xd5dade);
    }
  };
  // nest
  for (let k = 0; k < 3; k++) {
    const pts = [];
    for (let i = 0; i <= 8; i++) {
      const t = Math.PI * (1 + i / 8);
      pts.push([10.3 + Math.cos(t) * (0.6 - k * 0.09), 6.42 + Math.sin(t) * (0.25 - k * 0.07)]);
    }
    linea(pts, 0.03);
  }
  // mother bird, chicks and branch
  linea([[10.88, 6.45], [10.9, 6.72], [10.8, 6.93], [10.66, 6.95], [10.52, 6.82], [10.6, 6.68], [10.55, 6.46]], 0.035);
  linea([[10.82, 6.8], [10.72, 6.62], [10.74, 6.45]], 0.025);
  linea([[10.12, 6.44], [10.14, 6.6], [10.24, 6.67], [10.33, 6.58], [10.32, 6.44]], 0.03);
  linea([[9.85, 6.44], [9.87, 6.58], [9.96, 6.64], [10.05, 6.56], [10.04, 6.44]], 0.03);
  linea([[9.68, 6.45], [9.72, 6.75], [9.9, 6.92], [10.2, 7.02]], 0.03);
  linea([[9.72, 6.75], [9.68, 6.95], [9.82, 7.03], [9.9, 6.92]], 0.025);
  linea([[9.9, 6.92], [10.1, 6.8], [10.28, 6.86], [10.2, 7.02]], 0.025);

  // Small fittings on the right pier
  caja(13.88, 14.1, 1.15, 1.5, -0.05, 0, 'metal', 0x4d73b8);
  caja(14.12, 14.27, 2.3, 2.45, -0.04, 0, 'liso', 0x2e8052);

  // ---------- Sides: blue return, then blank party walls ----------
  pano('izq', G, 2.6, 0, 7.0, -0 + 0.0, 'liso', AZUL);
  pano('der', G, 2.6, 0, 7.0, W, 'liso', AZUL);

  // ---------- Roof ----------
  techo(0.2, W - 0.2, G, D - 0.2, 7.02, 'concreto', 0x8d8d89);
  caja(0, 0.2, 7.0, 7.25, G, D, 'concreto', GRIS);
  caja(W - 0.2, W, 7.0, 7.25, G, D, 'concreto', GRIS);
  caja(0.2, W - 0.2, 7.0, 7.25, D - 0.2, D, 'concreto', GRIS);
  for (let k = 0; k < 4; k++) {
    const z = 6 + k * 5.5;
    caja(3, 5.2, 7.0, 7.22, z, z + 2.2, 'metal', 0xa9adaf);
    techo(3.1, 5.1, z + 0.1, z + 2.1, 7.24, 'vidrio', 0x7f959c);
  }
  for (let k = 0; k < 2; k++) {
    const z = 19 + k * 3;
    caja(9.4, 11.2, 7.0, 7.75, z, z + 1.4, 'metal', 0xb8bbb9);
    pano('frente', 9.55, 11.05, 7.12, 7.62, z - 0.01, 'metal', 0x5d6263);
  }

  // ---------- Back ----------
  rejilla(0.8, 9.8, 3.6, 4.9, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.07, {vidrio: 0x4b5a60, marco: 0x777b7c, nx: 2, saliente: 0.06});
    // glass and frame are set flush with the wall by a thin surround
    pano('fondo', a0, a1, y0, y1, D, 'vidrio', 0x4b5a60);
  }, {margenX: 0.35, margenY: 0});
  pano('fondo', 11, 13, 0, 2.6, D, 'metal', 0x6d7375);
}
