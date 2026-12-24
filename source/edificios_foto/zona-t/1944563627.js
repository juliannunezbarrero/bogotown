export const medidas = { ancho: 13.5, fondo: 20.7, alto: 7.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e6e1, VERDE = 0x47603f, VERDEOSC = 0x1f4034, TEJA = 0xa5694f, TEJA2 = 0x87503c;
  const MADERA = 0x3f2d24, TEAL = 0x9cc5bb, VID = 0x35424a, CREMA = 0xcdbfa8, MARCO = 0xdcdeda, HIERRO = 0x1d2a25;

  // ---------- Main massing ----------
  caja(1.6, 11.2, 0, 5.4, 3.2, 9.7, 'liso', BLANCO);          // two-storey gabled house
  caja(0.1, 9.3, 0, 5.0, 9.7, 18.0, 'liso', BLANCO);          // rear two-storey wing
  caja(1.6, 9.3, 0, 2.9, 18.0, 20.5, 'liso', 0xd9d8d0);       // low rear annex
  caja(1.55, 9.3, 2.9, 3.02, 17.95, 20.53, 'concreto', 0x9a958b);
  caja(11.2, 13.38, 0, 3.4, 3.2, 12.0, 'liso', 0xdedfd9);     // low right-hand volume
  caja(11.2, 13.38, 3.4, 3.5, 3.15, 12.0, 'concreto', 0xa7aaa4);
  pano('frente', 11.2, 13.38, 2.5, 3.38, 3.17, 'liso', TEAL);

  // ---------- Tiled gable roofs ----------
  function dosAguas(x0, xr, x1, z0, z1, yr, m, paso){
    const g = 0.14;
    const lados = [x0, x1];
    for (let s = 0; s < 2; s++){
      const xe = lados[s];
      const ye = yr - m * Math.abs(xr - xe);
      cuad([xr, yr + g, z0], [xe, ye + g, z0], [xe, ye + g, z1], [xr, yr + g, z1], 'liso', TEJA);
      cuad([xr, yr, z0], [xe, ye, z0], [xe, ye, z1], [xr, yr, z1], 'liso', MADERA);
      cuad([xr, yr, z0], [xe, ye, z0], [xe, ye + g, z0], [xr, yr + g, z0], 'liso', TEJA2);
      cuad([xr, yr, z1], [xe, ye, z1], [xe, ye + g, z1], [xr, yr + g, z1], 'liso', TEJA2);
      cuad([xe, ye, z0], [xe, ye, z1], [xe, ye + g, z1], [xe, ye + g, z0], 'liso', TEJA2);
      const n = Math.floor((z1 - z0) / paso);
      const d = (z1 - z0) / n;
      for (let i = 0; i < n; i++){
        const a = z0 + i * d, b = a + d * 0.3, c = a + d * 0.6;
        cuad([xr, yr + g, a], [xe, ye + g, a], [xe, ye + g + 0.06, b], [xr, yr + g + 0.06, b], 'liso', i % 3 ? 0xb47860 : 0xa96a52);
        cuad([xr, yr + g + 0.06, b], [xe, ye + g + 0.06, b], [xe, ye + g, c], [xr, yr + g, c], 'liso', TEJA2);
      }
    }
    caja(xr - 0.12, xr + 0.12, yr + 0.05, yr + g + 0.11, z0, z1, 'liso', TEJA2);
  }
  // gable walls
  cuad([1.6, 5.4, 3.2], [11.2, 5.4, 3.2], [5.9, 7.1, 3.2], [1.6, 5.72, 3.2], 'liso', BLANCO);
  cuad([1.6, 5.4, 9.7], [11.2, 5.4, 9.7], [5.9, 7.1, 9.7], [1.6, 5.72, 9.7], 'liso', BLANCO);
  pano('izq', 3.2, 9.7, 5.4, 5.72, 1.6, 'liso', BLANCO);
  dosAguas(1.6, 5.9, 11.8, 2.7, 9.75, 7.1, 0.32, 0.3);
  cuad([0.1, 5.0, 18.0], [9.3, 5.0, 18.0], [4.5, 6.3, 18.0], [0.1, 5.11, 18.0], 'liso', BLANCO);
  pano('izq', 9.7, 18.0, 5.0, 5.11, 0.1, 'liso', BLANCO);
  dosAguas(0.1, 4.5, 9.3, 9.75, 18.1, 6.3, 0.27, 0.42);
  // exposed rafter ends under the right eave
  for (let i = 0; i < 9; i++){
    const z = 3.3 + i * 0.75;
    caja(11.2, 11.6, 5.1, 5.24, z, z + 0.09, 'liso', MADERA);
  }

  // ---------- Stone wall / chimney on the left ----------
  caja(0.9, 1.6, 0, 6.75, 3.0, 6.5, 'concreto', 0x8d7c60);
  caja(0.86, 1.64, 6.75, 6.87, 2.96, 6.54, 'concreto', 0x6f675a);
  const PIEDRA = [0xb9a37c, 0xa8916a, 0xc6b595, 0x9b8a6c, 0xb5a78c, 0xad9568];
  const jit = (i, j, k) => (((i * 37 + j * 61 + k * 23 + i * j * 7) % 11) / 11 - 0.5);
  function piedras(n, m, a0, a1, y0, y1, punto){
    const da = (a1 - a0) / n, dy = (y1 - y0) / m;
    const P = (i, j) => [
      a0 + i * da + (i > 0 && i < n ? jit(i, j, 1) * da * 0.55 : 0),
      y0 + j * dy + (j > 0 && j < m ? jit(i, j, 2) * dy * 0.55 : 0)];
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++){
      const q = [P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)];
      const cx = (q[0][0] + q[1][0] + q[2][0] + q[3][0]) / 4;
      const cy = (q[0][1] + q[1][1] + q[2][1] + q[3][1]) / 4;
      const r = q.map(v => punto(cx + (v[0] - cx) * 0.92, cy + (v[1] - cy) * 0.92));
      cuad(r[0], r[1], r[2], r[3], 'concreto', PIEDRA[(i * 5 + j * 3 + i * j) % 6]);
    }
  }
  piedras(6, 12, 3.0, 6.5, 0.02, 6.73, (a, y) => [0.885, y, a]);
  piedras(2, 12, 0.9, 1.6, 0.02, 6.73, (a, y) => [a, y, 2.985]);

  // ---------- Upper floor of the main facade ----------
  function ventanaAlta(a0, a1, nx){
    ventana('frente', a0, a1, 3.95, 5.05, 3.2, {vidrio: VID, marco: MADERA, grosor: 0.08, saliente: 0.08, nx: nx, ny: 3});
    caja(a0 - 0.15, a1 + 0.15, 5.05, 5.22, 2.98, 3.2, 'liso', MADERA);
    caja(a0 - 0.1, a1 + 0.1, 3.82, 3.95, 3.0, 3.2, 'ladrillo', 0x9a5a43);
    for (let i = 0; i <= nx; i++){
      const x = a0 + (a1 - a0) * i / nx;
      caja(x - 0.04, x + 0.04, 4.93, 5.05, 3.0, 3.2, 'liso', MADERA);
    }
  }
  ventanaAlta(2.4, 4.6, 3);
  ventanaAlta(7.6, 10.4, 4);
  caja(1.6, 11.2, 3.52, 3.64, 3.06, 3.2, 'metal', 0x3a3f3c);

  // ---------- Ground floor: glazed front enclosure ----------
  caja(1.15, 5.4, 0, 2.7, 0.8, 3.2, 'liso', VERDE);
  caja(7.15, 12.6, 0, 2.7, 0.8, 3.2, 'liso', VERDE);
  caja(5.4, 7.15, 2.5, 2.7, 0.8, 3.2, 'liso', VERDEOSC);
  ventana('frente', 1.2, 5.32, 1.1, 2.55, 0.8, {vidrio: 0x3b474b, marco: MARCO, grosor: 0.07, saliente: 0.07, nx: 2, ny: 1});
  ventana('frente', 7.25, 12.55, 1.1, 2.55, 0.8, {vidrio: 0x3b474b, marco: MARCO, grosor: 0.07, saliente: 0.07, nx: 2, ny: 1});
  ventana('der', 0.95, 3.0, 1.1, 2.55, 12.6, {vidrio: 0x3b474b, marco: MARCO, nx: 2, ny: 1});
  ventana('izq', 0.95, 2.8, 1.1, 2.55, 1.15, {vidrio: 0x3b474b, marco: MARCO, nx: 2, ny: 1});
  caja(1.12, 5.4, 1.02, 1.1, 0.7, 0.8, 'liso', MARCO);
  caja(7.15, 12.63, 1.02, 1.1, 0.7, 0.8, 'liso', MARCO);
  // posted menu beside the entrance
  pano('frente', 7.36, 7.75, 1.25, 1.95, 0.72, 'liso', 0xdfe3e2);

  // recessed entrance
  pano('frente', 5.4, 7.15, 0, 2.5, 3.17, 'liso', CREMA);
  pano('der', 0.8, 3.2, 0, 2.5, 5.42, 'liso', 0x77756a);
  pano('izq', 0.8, 3.2, 0, 2.5, 7.13, 'liso', 0xb5a994);
  caja(5.4, 7.15, 0, 0.05, 0.6, 3.2, 'concreto', 0x5a5b57);
  ventana('frente', 5.55, 6.15, 1.2, 2.2, 3.15, {vidrio: VID, marco: MADERA});
  caja(5.36, 5.46, 0, 2.7, 0.68, 0.8, 'metal', VERDEOSC);
  caja(7.09, 7.19, 0, 2.7, 0.68, 0.8, 'metal', VERDEOSC);
  // open wrought-iron gate leaf
  baranda('frente', 7.15, 7.8, 0, 0.66, {alto: 2.5, color: VERDEOSC, cada: 0.1});
  for (let k = 1; k < 5; k++) caja(7.15, 7.8, k * 0.5, k * 0.5 + 0.03, 0.64, 0.8, 'metal', VERDEOSC);

  // ---------- Green awning ----------
  const AW = 0x6f8c7f;
  cuad([1.1, 2.9, 0.25], [12.5, 2.9, 0.25], [11.6, 3.55, 3.2], [1.6, 3.55, 3.2], 'liso', AW);
  cuad([12.5, 2.9, 0.25], [12.5, 2.9, 1.7], [12.5, 2.9, 3.2], [11.6, 3.55, 3.2], 'liso', 0x55766a);
  cuad([1.1, 2.9, 0.25], [1.1, 2.9, 1.7], [1.1, 2.9, 3.2], [1.6, 3.55, 3.2], 'liso', 0x55766a);
  caja(1.1, 12.5, 2.62, 2.9, 0.22, 0.27, 'liso', VERDEOSC);
  caja(12.46, 12.51, 2.62, 2.9, 0.25, 3.2, 'liso', VERDEOSC);
  caja(1.09, 1.14, 2.62, 2.9, 0.25, 3.2, 'liso', VERDEOSC);
  for (let i = 0; i < 7; i++){
    const x = 1.3 + i * 1.84;
    caja(x, x + 0.04, 2.64, 2.7, 0.25, 0.9, 'metal', 0x8b9490);
  }

  // ---------- Planters and vegetation ----------
  function jardinera(x0, x1, h, z0){
    caja(x0, x1, 0, h, z0, 0.8, 'liso', 0x3b5237);
    techo(x0 + 0.06, x1 - 0.06, z0 + 0.06, 0.69, h + 0.01, 'concreto', 0x3d3326);
  }
  jardinera(1.15, 5.36, 0.3, 0.3);
  jardinera(7.8, 13.0, 0.38, 0.2);
  const HOJA = [0x4d7037, 0x3b5c2e, 0x658545, 0x466a3a];
  for (let i = 0; i < 24; i++){
    const x = 7.9 + i * 0.185;
    const h = 0.14 + ((i * 7) % 5) * 0.045;
    caja(x, x + 0.2, 0.36, 0.38 + h, 0.27 + (i % 3) * 0.05, 0.62, 'liso', HOJA[i % 4]);
  }
  for (let i = 0; i < 9; i++){
    const x = 1.5 + i * 0.41;
    caja(x, x + 0.22, 0.28, 0.42 + ((i * 5) % 4) * 0.09, 0.4, 0.65, 'liso', HOJA[(i + 1) % 4]);
  }
  // long-leaved plant near the entrance
  for (let i = 0; i < 9; i++){
    const t = (i - 4) / 4;
    const x = 8.5 + t * 0.12, e = 8.5 + t * 0.55;
    const y = 1.12 - Math.abs(t) * 0.35;
    cuad([x - 0.03, 0.36, 0.45], [x + 0.03, 0.36, 0.45], [e + 0.04, y, 0.36], [e - 0.04, y, 0.36], 'liso', HOJA[i % 4]);
  }
  // air-conditioning unit
  caja(12.32, 12.95, 0.36, 0.98, 0.3, 0.68, 'metal', 0xd4d3c8);
  pano('frente', 12.38, 12.76, 0.44, 0.9, 0.285, 'metal', 0x77796f);
  for (let k = 0; k < 5; k++) caja(12.38, 12.76, 0.47 + k * 0.09, 0.49 + k * 0.09, 0.27, 0.3, 'metal', 0xd4d3c8);

  // ---------- Left side gate ----------
  baranda('frente', 0.12, 1.15, 0, 0.9, {alto: 2.2, color: HIERRO, cada: 0.13});
  caja(0.1, 0.2, 0, 2.3, 0.85, 0.95, 'metal', HIERRO);
  caja(1.06, 1.16, 0, 2.3, 0.85, 0.95, 'metal', HIERRO);

  // ---------- Right side: gate, brown canopy, projecting sign ----------
  baranda('frente', 12.6, 13.3, 0, 0.95, {alto: 2.5, color: 0x24222a, cada: 0.1});
  caja(13.22, 13.32, 0, 4.05, 0.1, 0.2, 'metal', 0x2a2a2c);
  caja(13.22, 13.32, 0, 2.7, 0.9, 1.0, 'metal', 0x2a2a2c);
  inclinado(12.5, 13.36, 2.66, 0.1, 3.2, 3.2, 'liso', 0x6d5044);
  caja(12.5, 13.36, 2.46, 2.68, 0.08, 0.12, 'liso', 0x5d4339);
  caja(13.24, 13.32, 2.95, 4.05, -0.95, 0.12, 'metal', 0x1f9a5c);
  for (let s = 0; s < 2; s++){
    const c = s ? 'izq' : 'der';
    const p = s ? 13.23 : 13.33, q = s ? 13.22 : 13.34;
    pano(c, -0.72, -0.12, 3.38, 3.88, p, 'liso', 0xe8cf3e);
    pano(c, -0.56, -0.28, 3.42, 3.72, q, 'liso', 0x23607e);
    pano(c, -0.78, -0.06, 3.12, 3.24, p, 'liso', 0xe6e6c8);
  }

  // ---------- Razor wire over the low right volume ----------
  for (let r = 0; r < 10; r++){
    const cx = 11.5 + r * 0.175, cy = 3.76, R = 0.28;
    for (let k = 0; k < 8; k++){
      const a = k * Math.PI / 4, b = (k + 1) * Math.PI / 4;
      const pt = (t, rad) => [cx + Math.cos(t) * rad, cy + Math.sin(t) * rad, 3.3 + (r % 2) * 0.04];
      cuad(pt(a, R), pt(b, R), pt(b, R - 0.018), pt(a, R - 0.018), 'metal', 0x8f9492);
    }
  }
  caja(11.2, 13.38, 3.74, 3.76, 3.31, 3.33, 'metal', 0x8f9492);
  caja(13.3, 13.35, 3.45, 4.2, 3.29, 3.34, 'metal', 0x777c7a);

  // ---------- Inferred side and rear openings ----------
  ventana('izq', 7.2, 8.8, 3.95, 5.05, 1.6, {vidrio: VID, marco: MADERA, nx: 2, ny: 2});
  rejilla(10.4, 17.4, 3.5, 4.7, 3, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 9.3, {vidrio: VID, marco: MADERA, nx: 2, ny: 2});
  }, {margenX: 0.45, margenY: 0.05});
  rejilla(10.4, 17.4, 1.0, 2.3, 3, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 9.3, {vidrio: VID, marco: MADERA, nx: 2, ny: 1});
  }, {margenX: 0.45, margenY: 0.05});
  rejilla(0.8, 8.8, 3.5, 4.7, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 18.0, {vidrio: VID, marco: MADERA, nx: 2, ny: 2});
  }, {margenX: 0.45, margenY: 0.05});
  ventana('fondo', 2.4, 4.4, 1.0, 2.2, 20.5, {vidrio: VID, marco: MADERA, nx: 2, ny: 1});
  ventana('fondo', 7.0, 8.6, 1.0, 2.2, 20.5, {vidrio: VID, marco: MADERA, nx: 2, ny: 1});
  pano('fondo', 5.2, 6.1, 0, 2.1, 20.52, 'metal', 0x4a4038);
  ventana('fondo', 11.8, 12.9, 1.1, 2.2, 12.0, {vidrio: VID, marco: MADERA, nx: 2, ny: 1});
}
