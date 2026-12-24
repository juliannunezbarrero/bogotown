export const medidas = { ancho: 23, fondo: 12, alto: 17.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd3cbb9, CREMA2 = 0xc2baa8, SOMBRA = 0xa39c8d, GRIS = 0x77787a;
  const VID = 0x46525a, MARCO = 0x3b3d3f, CLARO = 0xb9bbb9, TECHO = 0x8b8983;
  const B = 11.9; // back wall plane

  // ---------- massing ----------
  // recessed ground floor
  caja(0, 18.2, 0, 3.2, 1.6, B, 'concreto', CREMA2);
  caja(18.2, 22.95, 0, 3.2, 1.6, 4, 'concreto', CREMA2);
  // upper floors
  caja(0, 18.2, 3.2, 12.6, 0.3, B, 'concreto', CREMA);
  caja(18.2, 22.95, 3.2, 12.6, 0.3, 4, 'concreto', CREMA);
  // rear right wing, behind the light well
  caja(18.2, 22.75, 0, 12.6, 8.15, B, 'concreto', CREMA);
  // roof surfaces
  techo(0, 18.2, 0.3, B, 12.62, 'concreto', TECHO);
  techo(18.2, 22.95, 0.3, 4, 12.62, 'concreto', TECHO);
  techo(18.2, 22.75, 8.15, B, 12.62, 'concreto', TECHO);

  // ---------- main facade: projecting horizontal bands ----------
  const bandas = [[3.2, 4.45], [5.98, 7.5], [9.03, 10.55], [12.08, 13.35]];
  for (const [a, b] of bandas) {
    caja(0, 22.95, a, b, 0, 0.3, 'concreto', CREMA);
    caja(0, 22.95, b - 0.09, b, -0.08, 0, 'liso', 0xe0d9c9);
    pano('frente', 0, 22.95, a, a + 0.07, -0.01, 'liso', SOMBRA);
  }
  // window strips
  const filas = [[4.45, 5.98], [7.5, 9.03], [10.55, 12.08]];
  const n = 5, paso = 22.95 / n;
  filas.forEach(([y0, y1], j) => {
    for (let i = 0; i <= n; i++) {
      const x0 = i === 0 ? 0 : i * paso - 0.25;
      const x1 = i === n ? 22.95 : i * paso + 0.25;
      caja(x0, x1, y0, y1, 0.06, 0.3, 'concreto', CREMA);
    }
    for (let i = 0; i < n; i++) {
      const a = i * paso + 0.25, b = (i + 1) * paso - 0.25;
      ventana('frente', a, b, y0, y1, 0.3, {vidrio: VID, marco: MARCO, nx: 3, ny: 1, grosor: 0.07});
      // upper transom
      caja(a, b, y1 - 0.42, y1 - 0.37, 0.22, 0.3, 'metal', MARCO);
      // pale blinds behind some panes
      if ((i + j * 2) % 3 === 1) {
        const w = (b - a) / 3;
        pano('frente', a + w + 0.08, a + 2 * w - 0.08, y0 + 0.1, y1 - 0.46, 0.25, 'liso', 0xaeb2ae);
      }
    }
  });

  // ---------- ground floor ----------
  const E0 = 5.0, E1 = 9.0; // entrance bay
  // raised terrace
  caja(0, 22.95, 0, 0.9, 0.3, 1.6, 'concreto', SOMBRA);
  // entrance steps
  for (let s = 0; s < 5; s++) {
    caja(E0, E1, 0, 0.18 * (s + 1) - 0.02, -1.2 + s * 0.3, 0.3, 'concreto', s % 2 ? 0xb3aea3 : 0xa8a399);
  }
  // columns carrying the upper floors
  for (let i = 0; i <= n; i++) {
    const x0 = i === 0 ? 0 : i * paso - 0.22;
    const x1 = i === n ? 22.95 : i * paso + 0.22;
    if (x1 > E0 + 0.1 && x0 < E1 - 0.1) continue;
    caja(x0, x1, 0, 3.2, 0.1, 0.55, 'concreto', CREMA);
  }
  // ground floor glazing
  ventana('frente', 0.4, 4.6, 1.0, 3.0, 1.6, {vidrio: VID, marco: CLARO, nx: 5, ny: 2});
  ventana('frente', 5.0, 6.0, 0.95, 3.0, 1.6, {vidrio: VID, marco: MARCO});
  ventana('frente', 6.05, 7.95, 0.92, 3.0, 1.6, {vidrio: 0x38444b, marco: MARCO, nx: 2, grosor: 0.1});
  ventana('frente', 8.0, 9.0, 0.95, 3.0, 1.6, {vidrio: VID, marco: MARCO});
  caja(6.92, 6.96, 1.6, 2.3, 1.46, 1.6, 'metal', CLARO);
  caja(7.04, 7.08, 1.6, 2.3, 1.46, 1.6, 'metal', CLARO);
  ventana('frente', 9.5, 13.5, 1.3, 3.0, 1.6, {vidrio: VID, marco: MARCO, nx: 4});
  ventana('frente', 14.1, 18.1, 1.3, 3.0, 1.6, {vidrio: VID, marco: MARCO, nx: 4});
  ventana('frente', 18.7, 22.6, 1.3, 3.0, 1.6, {vidrio: VID, marco: MARCO, nx: 4});
  // railings on terrace and stairs
  baranda('frente', 0.25, E0, 0.9, 0.36, {alto: 0.9, color: 0xd2d3d0, cada: 0.35});
  baranda('frente', E1, 22.7, 0.9, 0.36, {alto: 0.9, color: 0xd2d3d0, cada: 0.35});
  for (const x of [E0 + 0.05, E1 - 0.1]) {
    caja(x, x + 0.05, 0.1, 1.1, -1.12, -1.07, 'metal', 0xd2d3d0);
    caja(x, x + 0.05, 0.8, 1.8, 0.2, 0.25, 'metal', 0xd2d3d0);
    cuad([x + 0.025, 1.03, -1.1], [x + 0.025, 1.1, -1.1], [x + 0.025, 1.8, 0.23], [x + 0.025, 1.73, 0.23], 'metal', 0xd2d3d0);
    cuad([x + 0.025, 0.58, -1.1], [x + 0.025, 0.63, -1.1], [x + 0.025, 1.33, 0.23], [x + 0.025, 1.28, 0.23], 'metal', 0xd2d3d0);
  }
  // entrance sign: pale panel with blue strip (lettering is not legible)
  caja(4.4, 9.4, 3.2, 4.05, -0.16, 0, 'liso', 0xd9dcdb);
  pano('frente', 4.5, 9.3, 3.27, 3.5, -0.17, 'liso', 0x40577c);
  pano('frente', 4.6, 5.2, 3.58, 3.95, -0.17, 'liso', 0x40577c);

  // ---------- roof parapets ----------
  const P = 13.35;
  caja(0, 0.18, 12.6, P, 0.3, B, 'concreto', CREMA);
  caja(0.18, 22.75, 12.6, P, B - 0.18, B, 'concreto', CREMA);
  caja(22.77, 22.95, 12.6, P, 0.3, 4, 'concreto', CREMA);
  caja(18.02, 22.77, 12.6, P, 3.82, 4, 'concreto', CREMA);
  caja(18.02, 18.2, 12.6, P, 4, 8.15, 'concreto', CREMA);
  caja(18.02, 22.75, 12.6, P, 8.15, 8.33, 'concreto', CREMA);
  caja(22.57, 22.75, 12.6, P, 8.33, B - 0.18, 'concreto', CREMA);

  // ---------- set-back glazed top floor ----------
  const H = 15.3;
  caja(0.18, 17.8, 12.6, H, 1.5, 10.4, 'concreto', CREMA2);
  caja(17.8, 22.6, 12.6, H, 1.5, 3.75, 'concreto', CREMA2);
  caja(0.05, 18.0, H, H + 0.25, 1.1, 10.6, 'concreto', 0xd9d3c5);
  caja(18.0, 22.85, H, H + 0.25, 1.1, 3.9, 'concreto', 0xd9d3c5);
  techo(0.05, 18.0, 1.1, 10.6, H + 0.27, 'concreto', TECHO);
  techo(18.0, 22.85, 1.1, 3.9, H + 0.27, 'concreto', TECHO);
  for (let i = 0; i < 6; i++) {
    const w = 22.2 / 6, a = 0.3 + i * w;
    ventana('frente', a + 0.06, a + w - 0.06, 13.0, 15.15, 1.5, {vidrio: 0x5a6870, marco: 0x55585a, nx: 3, ny: 2});
  }
  rejilla(0.6, 17.4, 13.5, 15.0, 5, 1, (a, b, y0, y1) => {
    ventana('fondo', a, b, y0, y1, 10.4, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.5, margenY: 0.05});

  // stair / lift head and tank room
  caja(12.6, 17.0, H + 0.2, 17.05, 4.2, 8.4, 'concreto', 0xcfcac0);
  caja(12.5, 17.1, 17.05, 17.2, 4.1, 8.5, 'concreto', CREMA2);
  ventana('frente', 13.2, 14.8, 15.95, 16.75, 4.2, {vidrio: VID, marco: MARCO, nx: 2});
  pano('der', 5.4, 6.3, 15.6, 16.95, 17.02, 'metal', GRIS);

  // ---------- back facade ----------
  const pisos = [[1.1, 2.6], [4.45, 5.95], [7.5, 9.0], [10.55, 12.05]];
  pisos.forEach(([y0, y1], j) => {
    for (let i = 0; i < 6; i++) {
      const w = 22.75 / 6, a = i * w + 0.7, b = (i + 1) * w - 0.7;
      if (j === 0 && i === 2) {
        pano('fondo', a + 0.4, b - 0.4, 0, 2.3, B + 0.02, 'metal', GRIS);
      } else {
        ventana('fondo', a, b, y0, y1, B, {vidrio: VID, marco: MARCO, nx: 2});
      }
    }
    // light well windows
    ventana('der', 4.7, 7.5, y0, y1, 18.2, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', 19.3, 21.9, y0, y1, 4, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('frente', 19.3, 21.9, y0, y1, 8.15, {vidrio: VID, marco: MARCO, nx: 2});
  });
  // floor lines on the back
  for (const y of [3.2, 6.25, 9.3, 12.4]) {
    caja(0, 22.75, y, y + 0.16, B, B + 0.06, 'concreto', CREMA2);
  }

  // ---------- side party walls: exposed slab lines ----------
  for (const y of [3.2, 6.25, 9.3, 12.4]) {
    pano('izq', 0.3, B, y, y + 0.2, 0, 'liso', SOMBRA);
    pano('der', 0.3, 4, y, y + 0.2, 22.97, 'liso', SOMBRA);
    pano('der', 8.15, B, y, y + 0.2, 22.77, 'liso', SOMBRA);
  }
}
