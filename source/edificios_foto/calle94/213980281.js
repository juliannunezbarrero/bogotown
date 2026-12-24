export const medidas = { ancho: 18.1, fondo: 34.1, alto: 5.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e2d6, ZOCALO = 0x84503e, MADERA = 0x7a4a2c, OSCURO = 0x2e2a28;
  const VIGA = 0x4a3328, VIDRIO = 0x39423f, PERGOLA = 0x6b3a30, PIEDRA = 0x857b6c;
  const TEJAS = [0xb0745a, 0x9a624a, 0xc18e70, 0x8a5b4a, 0xa96a4e];

  // Barrel-tile roof slope: A-B is the eave, D-C the ridge
  function falda(A, B, C, D, n, m) {
    const pt = (u, v, h) => {
      const r = [0, 0, 0];
      for (let k = 0; k < 3; k++) {
        const e = A[k] + (B[k] - A[k]) * u;
        const c = D[k] + (C[k] - D[k]) * u;
        r[k] = e + (c - e) * v;
      }
      r[1] += h;
      return r;
    };
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < m; j++) {
        const u0 = i / n, u1 = (i + 1) / n, um = (i + 0.5) / n;
        const v0 = j / m, v1 = (j + 1) / m;
        const col = TEJAS[(i * 7 + j * 3 + ((i * j) % 4)) % 5];
        cuad(pt(u0, v0, 0), pt(um, v0, 0.08), pt(um, v1, 0.08), pt(u0, v1, 0), 'liso', col);
        cuad(pt(um, v0, 0.08), pt(u1, v0, 0), pt(u1, v1, 0), pt(um, v1, 0.08), 'liso', col);
      }
    }
  }

  // Gable roof with its ridge along x
  function tejadoX(x0, x1, z0, zr, z1, ye, yr, detalle) {
    const n = Math.max(2, Math.round((x1 - x0) / (detalle ? 0.27 : 0.6)));
    falda([x0, ye, z0], [x1, ye, z0], [x1, yr, zr], [x0, yr, zr], n, detalle ? 5 : 2);
    falda([x0, ye, z1], [x1, ye, z1], [x1, yr, zr], [x0, yr, zr], Math.max(2, Math.round((x1 - x0) / 0.6)), 2);
    caja(x0, x1, yr - 0.08, yr + 0.1, zr - 0.12, zr + 0.12, 'liso', 0xa9705a);
  }

  // Gable roof with its ridge along z
  function tejadoZ(x0, x1, z0, z1, ye, yr) {
    const xm = (x0 + x1) / 2, n = Math.round((z1 - z0) / 0.6);
    falda([x0, ye, z0], [x0, ye, z1], [xm, yr, z1], [xm, yr, z0], n, 3);
    falda([x1, ye, z0], [x1, ye, z1], [xm, yr, z1], [xm, yr, z0], n, 3);
    caja(xm - 0.12, xm + 0.12, yr - 0.08, yr + 0.1, z0, z1, 'liso', 0xa9705a);
  }

  // Gable end on a plane x = x
  function hastialX(x, z0, zr, z1, yb, ye, yr) {
    cuad([x, yb, z0], [x, yb, zr], [x, yr, zr], [x, ye, z0], 'liso', BLANCO);
    cuad([x, yb, zr], [x, yb, z1], [x, ye, z1], [x, yr, zr], 'liso', BLANCO);
  }
  // Gable end on a plane z = z
  function hastialZ(z, x0, x1, yb, ye, yr) {
    const xm = (x0 + x1) / 2;
    cuad([x0, yb, z], [xm, yb, z], [xm, yr, z], [x0, ye, z], 'liso', BLANCO);
    cuad([xm, yb, z], [x1, yb, z], [x1, ye, z], [xm, yr, z], 'liso', BLANCO);
  }

  function puerta(a0, a1, y0, y1, p) {
    caja(a0, a1, y0, y1, p - 0.04, p + 0.02, 'liso', 0x8f5a34);
    caja(a0 - 0.08, a0, y0, y1 + 0.08, p - 0.09, p + 0.02, 'liso', VIGA);
    caja(a1, a1 + 0.08, y0, y1 + 0.08, p - 0.09, p + 0.02, 'liso', VIGA);
    caja(a0, a1, y1, y1 + 0.08, p - 0.09, p + 0.02, 'liso', VIGA);
    const w = (a1 - a0) / 4;
    for (let i = 1; i < 4; i++) {
      pano('frente', a0 + i * w - 0.012, a0 + i * w + 0.012, y0, y1, p - 0.045, 'liso', 0x5c3820);
    }
  }

  function ventanaMadera(a0, a1, y0, y1, p, nx, ny) {
    ventana('frente', a0, a1, y0, y1, p, { vidrio: VIDRIO, marco: MADERA, grosor: 0.09, saliente: 0.07, nx: nx, ny: ny });
    caja(a0 - 0.15, a1 + 0.15, y1, y1 + 0.12, p - 0.12, p + 0.02, 'liso', VIGA);
    caja(a0 - 0.1, a1 + 0.1, y0 - 0.08, y0, p - 0.12, p + 0.02, 'liso', MADERA);
  }

  // ---------- Front wing ----------
  caja(0.25, 6.5, 0, 2.88, 5.6, 11.6, 'liso', BLANCO);
  caja(6.5, 10, 0, 2.75, 6.9, 11.6, 'liso', BLANCO);
  caja(10, 16.6, 0, 2.75, 5.6, 11.6, 'liso', BLANCO);
  caja(16.6, 18, 0, 2.7, 8, 11.6, 'liso', BLANCO);
  caja(16.6, 18.05, 2.7, 2.85, 7.85, 11.6, 'liso', TEJAS[1]);

  // Porch floor and lintel of the recess
  caja(6.5, 10, 0, 0.15, 5.3, 6.9, 'ladrillo', 0x8a5a48);
  caja(6.5, 10, 2.42, 2.75, 5.45, 5.65, 'liso', VIGA);

  // Base bands
  caja(0.25, 5.3, 0, 0.3, 5.55, 5.6, 'liso', ZOCALO);
  caja(10, 10.65, 0, 0.3, 5.55, 5.6, 'liso', ZOCALO);

  // Roofs: left section slightly higher than the other two
  tejadoX(0.12, 7, 4.86, 8.5, 12.15, 2.55, 4.3, true);
  tejadoX(7, 11, 4.86, 8.5, 12.15, 2.45, 4.05, true);
  tejadoX(11, 16.75, 4.86, 8.5, 12.15, 2.45, 4.05, true);
  hastialX(0.25, 5.6, 8.5, 11.6, 2.5, 2.88, 4.28);
  hastialX(6.98, 4.95, 8.5, 12.05, 2.45, 2.58, 4.28);
  hastialX(16.6, 5.6, 8.5, 11.6, 2.5, 2.75, 4.03);
  caja(6.92, 7.08, 2.42, 2.6, 4.9, 5.6, 'liso', 0xd8d0c0);

  // Rafter tails under the eaves
  for (let i = 0; i < 28; i++) {
    const x = 0.3 + i * 0.6;
    const y = x < 7 ? 2.45 : 2.36;
    caja(x, x + 0.09, y, y + 0.12, 4.95, 5.62, 'liso', VIGA);
  }
  caja(0.2, 6.95, 2.36, 2.46, 5.02, 5.12, 'liso', VIGA);
  caja(7, 16.65, 2.28, 2.37, 5.02, 5.12, 'liso', VIGA);

  // Dark timber posts against the facade
  [0.42, 3.0, 5.08, 6.38, 8.28, 9.88, 10.95, 14.0, 16.45].forEach((x) => {
    caja(x, x + 0.14, 0, 2.46, 5.44, 5.62, 'liso', OSCURO);
  });

  // Left section: two timber windows, bench and door
  ventanaMadera(1.4, 2.4, 1.0, 2.05, 5.6, 3, 1);
  ventanaMadera(3.65, 4.65, 1.0, 2.05, 5.6, 3, 1);
  caja(4.45, 5.05, 0.3, 0.45, 5.25, 5.6, 'liso', 0xd6d1c4);
  caja(4.5, 4.6, 0, 0.3, 5.3, 5.6, 'liso', 0xd6d1c4);
  caja(4.9, 5.0, 0, 0.3, 5.3, 5.6, 'liso', 0xd6d1c4);
  puerta(5.42, 6.25, 0.05, 2.15, 5.6);
  ventana('frente', 5.68, 5.98, 1.45, 1.8, 5.555, { vidrio: VIDRIO, marco: VIGA, grosor: 0.04, saliente: 0.03, nx: 2, ny: 2 });

  // Recessed porch: dark glazed window and entrance door
  ventana('frente', 6.75, 8.15, 0.55, 2.25, 6.9, { vidrio: 0x2b3432, marco: OSCURO, grosor: 0.08, nx: 4, ny: 3 });
  puerta(8.55, 9.65, 0.15, 2.25, 6.9);
  pano('frente', 9.09, 9.11, 0.15, 2.25, 6.85, 'liso', OSCURO);

  // Right section behind the terrace
  caja(10.65, 16.6, 0.45, 0.75, 5.55, 5.6, 'liso', ZOCALO);
  ventanaMadera(11.4, 13.8, 0.95, 2.15, 5.6, 6, 2);
  pano('frente', 12.55, 12.65, 0.95, 2.15, 5.52, 'liso', VIGA);
  ventana('frente', 16.9, 17.7, 1.0, 2.05, 8, { vidrio: VIDRIO, marco: MADERA, nx: 2, ny: 2 });

  // ---------- Raised terrace with stone wall ----------
  caja(10.66, 18, 0, 0.45, 0.3, 5.6, 'ladrillo', 0x8d6250);
  caja(16.6, 18, 0, 0.45, 5.6, 8, 'ladrillo', 0x8d6250);
  caja(10.66, 18.05, 0, 0.8, 0.08, 0.38, 'concreto', PIEDRA);
  caja(10.64, 18.07, 0.8, 0.88, 0.04, 0.42, 'concreto', 0x9c9282);
  caja(10.66, 10.92, 0, 0.7, 0.38, 4.8, 'concreto', PIEDRA);
  const PIEDRAS = [0x8f8473, 0x746a5d, 0x9b8c76, 0x80705f];
  rejilla(10.68, 18.03, 0.02, 0.79, 21, 4, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0 + 0.015, a1 - 0.015, y0 + 0.01, y1 - 0.01, 0.065, 'concreto', PIEDRAS[(i * 5 + j * 3 + ((i * j) % 3)) % 4]);
  }, { margenX: 0, margenY: 0 });

  // Terracotta benches under the wide window
  for (let i = 0; i < 5; i++) {
    const x = 11.2 + i * 0.56;
    caja(x, x + 0.48, 0.45, 0.88, 4.75, 5.15, 'liso', 0xa8523a);
  }

  // Steel pergola
  const px = [11.0, 12.8, 14.6, 16.4];
  px.forEach((x) => {
    caja(x, x + 0.09, 0.45, 2.95, 0.6, 0.69, 'metal', PERGOLA);
    caja(x, x + 0.09, 0.45, 2.95, 4.62, 4.71, 'metal', PERGOLA);
    caja(x, x + 0.09, 2.85, 2.97, 0.6, 4.71, 'metal', PERGOLA);
  });
  for (let i = 0; i < 9; i++) {
    const z = 0.6 + i * 0.5;
    caja(10.9, 16.6, 2.95, 3.03, z, z + 0.07, 'metal', PERGOLA);
  }
  caja(11.0, 16.49, 2.55, 2.61, 0.61, 0.67, 'metal', PERGOLA);

  // Black fence at the right end
  baranda('frente', 15.4, 18, 0.88, 0.22, { alto: 1.5, color: 0x25272a, cada: 0.14 });
  baranda('der', 0.25, 7.9, 0.45, 18, { alto: 1.9, color: 0x25272a, cada: 0.2 });

  // ---------- Right rear wing, taller ----------
  caja(12, 17.9, 0, 4.05, 11.6, 29.6, 'liso', BLANCO);
  tejadoZ(11.7, 18.06, 11.35, 29.85, 3.92, 5.5);
  hastialZ(11.58, 12, 17.9, 3.6, 4.05, 5.45);
  hastialZ(29.62, 12, 17.9, 3.6, 4.05, 5.45);
  for (let i = 0; i < 4; i++) {
    const z = 13.6 + i * 2.8;
    ventana('izq', z, z + 1.3, 1.0, 2.3, 12, { vidrio: VIDRIO, marco: MADERA, nx: 2, ny: 2 });
  }
  ventana('fondo', 13.1, 14.4, 1.0, 2.3, 29.6, { vidrio: VIDRIO, marco: MADERA, nx: 2, ny: 2 });
  ventana('fondo', 15.5, 16.8, 1.0, 2.3, 29.6, { vidrio: VIDRIO, marco: MADERA, nx: 2, ny: 2 });

  // ---------- Left rear wing ----------
  caja(0.25, 4.7, 0, 2.7, 11.6, 33.5, 'liso', BLANCO);
  tejadoZ(0.12, 5.0, 11.6, 33.8, 2.6, 3.8);
  hastialZ(33.52, 0.25, 4.7, 2.4, 2.66, 3.75);
  for (let i = 0; i < 4; i++) {
    const z = 13.4 + i * 2.7;
    ventana('der', z, z + 1.2, 0.95, 2.1, 4.7, { vidrio: VIDRIO, marco: MADERA, nx: 2, ny: 2 });
  }
  ventana('fondo', 1.7, 3.2, 0.95, 2.1, 33.5, { vidrio: VIDRIO, marco: MADERA, nx: 3, ny: 2 });

  // ---------- Rear wing closing the courtyard ----------
  caja(4.7, 12, 0, 2.7, 24.4, 29.3, 'liso', BLANCO);
  tejadoX(4.4, 12.1, 24.0, 26.85, 29.7, 2.55, 3.75, false);
  for (let i = 0; i < 3; i++) {
    const x = 5.5 + i * 2.2;
    ventana('frente', x, x + 1.3, 0.95, 2.1, 24.4, { vidrio: VIDRIO, marco: MADERA, nx: 2, ny: 2 });
    ventana('fondo', x, x + 1.3, 0.95, 2.1, 29.3, { vidrio: VIDRIO, marco: MADERA, nx: 2, ny: 2 });
  }

  // Courtyard: paving and openings on the back of the front wing
  caja(4.7, 12, 0, 0.1, 11.6, 24.4, 'ladrillo', 0x8d6250);
  ventana('fondo', 5.4, 7.0, 0.95, 2.1, 11.6, { vidrio: VIDRIO, marco: MADERA, nx: 3, ny: 2 });
  ventana('fondo', 7.8, 9.2, 0.12, 2.2, 11.6, { vidrio: VIDRIO, marco: MADERA, nx: 2, ny: 3 });
  ventana('fondo', 10.0, 11.4, 0.95, 2.1, 11.6, { vidrio: VIDRIO, marco: MADERA, nx: 3, ny: 2 });
}
