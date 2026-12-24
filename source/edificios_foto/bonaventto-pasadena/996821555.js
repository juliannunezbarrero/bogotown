export const medidas = { ancho: 9.2, fondo: 24.1, alto: 7.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x868b8e, GRIS2 = 0x6b6f74, BLANCO = 0xd3d5d6, NEGRO = 0x25282b;
  const LINEA = 0x4a4e52, LINEA2 = 0x9a9d9f, VID = 0x2b2a30, MARCO = 0x4a4139;
  const PUERTA = 0x2c3236, PANEL = 0x3a4247, PISO = 0xc6bfb0, TECHO = 0x5d6266;
  const R = 9.12, L = 0.03, F = 0.8;

  // ---------- main volumes ----------
  caja(L, R, 0, 2.9, F, 9.0, 'liso', BLANCO);
  caja(L, R, 2.9, 6.2, F, 9.0, 'liso', BLANCO);
  caja(4.1, R, 0, 6.2, 9.0, 12.3, 'liso', BLANCO);
  caja(0.1, R, 0, 6.2, 12.3, 18.4, 'liso', BLANCO);
  caja(5.7, R, 0, 3.2, 18.4, 24.0, 'liso', BLANCO);

  // recessed grey upper wall on the left
  pano('frente', L, 4.2, 2.8, 5.7, F - 0.012, 'liso', GRIS2);
  for (let y = 3.2; y < 5.6; y += 0.42) pano('frente', L, 4.2, y, y + 0.02, F - 0.022, 'liso', 0x3f4347);

  // projecting white volume on the right
  caja(4.2, R, 2.9, 5.7, 0, F, 'liso', BLANCO);
  for (let y = 3.2; y < 5.6; y += 0.42) {
    pano('izq', 0, F, y, y + 0.02, 4.19, 'liso', LINEA2);
    pano('frente', 4.2, 4.68, y, y + 0.02, -0.01, 'liso', LINEA2);
  }

  // upper grey band flying over the recess
  caja(L, R, 5.7, 7.0, 0, F, 'liso', GRIS);
  caja(L, R, 7.0, 7.64, 0, 0.2, 'liso', GRIS);
  caja(L, R, 7.64, 7.7, -0.05, 0.25, 'metal', 0x3a3e41);
  for (let y = 6.08; y < 7.6; y += 0.39) {
    pano('frente', L, R, y, y + 0.02, -0.01, 'liso', LINEA);
    pano('der', 0, F, y, y + 0.02, R + 0.01, 'liso', LINEA);
  }
  pano('frente', L, R, 5.7, 5.74, -0.012, 'liso', LINEA);

  // side parapets, sloping roof behind the facade
  caja(L, L + 0.15, 6.2, 7.3, 0.2, 9.0, 'liso', GRIS);
  caja(R - 0.15, R, 6.2, 7.3, 0.2, 9.0, 'liso', GRIS);
  inclinado(L + 0.15, R - 0.15, 7.0, F, 6.22, 9.0, 'metal', TECHO);
  techo(L + 0.15, R - 0.15, 0.2, F, 7.01, 'metal', TECHO);
  // column stubs rising above the parapet
  [0.85, 1.7, 2.65, 3.5].forEach(x => caja(x - 0.08, x + 0.08, 6.95, 7.95, 0.45, 0.65, 'concreto', 0xcac4b5));

  // rear roofs
  techo(4.1, R, 9.0, 12.3, 6.215, 'concreto', TECHO);
  techo(0.1, R, 12.3, 18.4, 6.215, 'concreto', TECHO);
  techo(5.7, R, 18.4, 24.0, 3.215, 'concreto', TECHO);
  caja(0.1, R, 6.2, 6.4, 18.25, 18.4, 'liso', GRIS);
  caja(0.1, 0.25, 6.2, 6.4, 12.3, 18.25, 'liso', GRIS);
  caja(R - 0.15, R, 6.2, 6.4, 9.0, 18.25, 'liso', GRIS);
  caja(5.7, R, 3.2, 3.4, 23.85, 24.0, 'liso', GRIS);

  // ---------- upper floor windows ----------
  ventana('frente', 0.78, 2.45, 3.5, 5.5, F - 0.012, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 4.72, 9.0, 3.55, 5.6, 0, {vidrio: VID, marco: MARCO, nx: 3, ny: 1, grosor: 0.06});

  // security camera and lamp
  caja(0.1, 0.24, 5.2, 5.34, F - 0.2, F, 'liso', 0xe4e4e2);
  caja(0.2, 0.42, 4.65, 4.8, F - 0.22, F, 'metal', 0x9a9d9f);

  // ---------- ground floor ----------
  for (let y = 0.45; y < 2.8; y += 0.42) {
    pano('frente', 4.62, 6.0, y, y + 0.02, F - 0.01, 'liso', LINEA2);
    pano('frente', 8.1, R, y, y + 0.02, F - 0.01, 'liso', LINEA2);
  }
  // four-leaf garage door with raised panels and narrow glazed strips
  caja(0.22, 3.32, 0.08, 2.75, F - 0.05, F, 'metal', PUERTA);
  const w = 3.0 / 4;
  for (let i = 0; i < 4; i++) {
    const x = 0.27 + i * w;
    if (i > 0) pano('frente', x - 0.012, x + 0.012, 0.1, 2.73, F - 0.06, 'liso', 0x101214);
    for (let j = 0; j < 5; j++) {
      const y = 0.2 + j * 0.5;
      caja(x + 0.22, x + w - 0.22, y, y + 0.42, F - 0.09, F - 0.05, 'metal', PANEL);
      caja(x + 0.28, x + w - 0.28, y + 0.08, y + 0.34, F - 0.11, F - 0.09, 'metal', PUERTA);
    }
    for (let j = 0; j < 7; j++) {
      const y = 0.2 + j * 0.355;
      pano('frente', x + 0.06, x + 0.17, y, y + 0.28, F - 0.06, 'vidrio', 0x5a4a3c);
      pano('frente', x + w - 0.17, x + w - 0.06, y, y + 0.28, F - 0.06, 'vidrio', 0x5a4a3c);
    }
  }
  // entrance door and its steps
  caja(3.45, 4.65, 0.08, 0.22, F - 0.6, F, 'concreto', 0xb3a58c);
  caja(3.5, 4.6, 0.22, 0.36, F - 0.3, F, 'concreto', 0xb3a58c);
  caja(3.55, 4.5, 0.36, 2.75, F - 0.06, F, 'metal', PUERTA);
  for (let j = 0; j < 4; j++) {
    const y = 0.48 + j * 0.56;
    caja(3.82, 4.23, y, y + 0.46, F - 0.1, F - 0.06, 'metal', PANEL);
    pano('frente', 3.63, 3.75, y, y + 0.46, F - 0.07, 'vidrio', 0x40434a);
    pano('frente', 4.3, 4.42, y, y + 0.46, F - 0.07, 'vidrio', 0x40434a);
  }
  caja(4.24, 4.28, 1.3, 1.5, F - 0.13, F - 0.06, 'metal', 0xb0b0ac);
  // ground floor window
  ventana('frente', 6.1, 8.0, 1.2, 2.7, F, {vidrio: VID, marco: NEGRO, nx: 3, ny: 1});

  // ---------- forecourt and front railing ----------
  caja(0, 9.2, 0, 0.08, -1.5, F, 'concreto', PISO);
  const zf = -1.4;
  caja(5.35, 9.2, 0.08, 0.75, zf - 0.08, zf + 0.08, 'liso', 0x7d8285);
  // posts
  [0.05, 1.87, 3.7, 5.3, 9.15].forEach(x =>
    caja(x - 0.05, x + 0.05, 0.08, 2.75, zf - 0.05, zf + 0.05, 'metal', NEGRO));
  // rails
  caja(0, 5.3, 0.1, 0.19, zf - 0.03, zf + 0.03, 'metal', NEGRO);
  caja(0, 5.3, 0.78, 0.86, zf - 0.03, zf + 0.03, 'metal', NEGRO);
  caja(5.3, 9.2, 0.75, 0.84, zf - 0.03, zf + 0.03, 'metal', NEGRO);
  caja(0, 5.3, 2.5, 2.56, zf - 0.03, zf + 0.03, 'metal', NEGRO);
  caja(0, 9.2, 2.64, 2.82, zf - 0.08, zf + 0.12, 'metal', NEGRO);
  // bars
  for (let k = 1; k < 65; k++) {
    const x = 0.05 + k * 0.14;
    const y0 = x < 5.3 ? 0.12 : 0.75;
    caja(x - 0.012, x + 0.012, y0, 2.7, zf - 0.012, zf + 0.012, 'metal', NEGRO);
  }
  // spikes
  for (let k = 0; k < 42; k++) {
    const x = 0.08 + k * 0.22;
    cuad([x - 0.018, 2.8, zf], [x + 0.018, 2.8, zf], [x + 0.012, 3.02, -1.49], [x - 0.012, 3.02, -1.49], 'metal', NEGRO);
    cuad([x, 2.8, zf - 0.02], [x, 2.8, zf + 0.02], [x, 3.02, -1.47], [x, 3.02, -1.49], 'metal', NEGRO);
  }
  // gate lock
  caja(3.6, 3.8, 1.2, 1.42, zf - 0.07, zf + 0.07, 'metal', 0x4a4e50);
  // side returns of the railing
  [0.05, 9.15].forEach(x => {
    caja(x - 0.03, x + 0.03, 0.08, 0.75, zf, F, 'liso', 0x7d8285);
    caja(x - 0.03, x + 0.03, 2.64, 2.78, zf, F, 'metal', NEGRO);
    for (let k = 1; k < 15; k++) {
      const z = zf + k * 0.145;
      caja(x - 0.012, x + 0.012, 0.75, 2.66, z - 0.012, z + 0.012, 'metal', NEGRO);
    }
  });

  // ---------- right side (towards the park) ----------
  pano('der', F, 9.0, 5.7, 6.25, R + 0.008, 'liso', GRIS);
  pano('der', 9.0, 18.4, 5.9, 6.25, R + 0.008, 'liso', GRIS);
  [[2.6, 4.2], [6.0, 7.6], [10.0, 11.4], [14.0, 15.6]].forEach(q => {
    ventana('der', q[0], q[1], 3.8, 5.3, R, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('der', q[0], q[1], 1.2, 2.5, R, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  });
  ventana('der', 20.2, 21.8, 1.2, 2.4, R, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});

  // ---------- light well (left side) ----------
  [[1.2, 2.6], [4.2, 5.5]].forEach(h => {
    ventana('izq', 9.8, 11.5, h[0], h[1], 4.1, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('fondo', 1.2, 3.0, h[0], h[1], 9.0, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('frente', 1.2, 3.0, h[0], h[1], 12.3, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  });

  // ---------- back ----------
  ventana('fondo', 1.0, 2.8, 3.9, 5.4, 18.4, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('fondo', 3.5, 5.1, 3.9, 5.4, 18.4, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('fondo', 6.4, 8.4, 3.9, 5.4, 18.4, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('fondo', 1.0, 3.2, 0.9, 2.5, 18.4, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  caja(3.9, 4.8, 0, 2.2, 18.4, 18.45, 'metal', PUERTA);
  ventana('fondo', 6.4, 8.4, 1.0, 2.5, 24.0, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
}
