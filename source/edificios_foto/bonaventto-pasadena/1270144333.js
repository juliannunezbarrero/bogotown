export const medidas = { ancho: 8.9, fondo: 23.3, alto: 6.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xe6e2d3, CORNISA = 0xc9c3b0, SUCIO = 0x7d786c, BLANCO = 0xe9ebec;
  const DURAZNO = 0xd9bd98, VIDRIO = 0x8b979b, MARCO = 0xd6d8d5, TEJA = 0x6f7375, GRIS = 0x8d9090;

  // ---------- main volumes ----------
  caja(0.05, 8.9, 3.05, 6.0, 0, 11.6, 'liso', CREMA);
  caja(0.05, 8.9, 0, 3.05, 1.0, 11.6, 'liso', CREMA);
  caja(0.05, 1.5, 0, 3.05, 0, 1.0, 'liso', CREMA);
  caja(5.25, 5.6, 0, 3.05, 0, 1.0, 'liso', CREMA);
  caja(8.35, 8.9, 0, 3.05, 0, 1.0, 'liso', CREMA);
  // rear wing
  caja(6.0, 8.9, 0, 3.1, 11.6, 23.3, 'liso', 0xdcd8ca);
  caja(6.0, 8.9, 3.1, 3.25, 11.6, 23.3, 'concreto', CORNISA);
  techo(6.1, 8.8, 11.7, 23.2, 3.27, 'concreto', 0x85837c);

  // ---------- low fibre-cement roof hidden behind the fascia ----------
  inclinado(0.05, 8.9, 6.15, 0.2, 6.85, 5.8, 'metal', TEJA);
  inclinado(0.05, 8.9, 6.85, 5.8, 6.1, 11.6, 'metal', TEJA);
  for (const x of [0.05, 8.9]) {
    cuad([x, 6.0, 0.2], [x, 6.0, 5.8], [x, 6.85, 5.8], [x, 6.15, 0.2], 'liso', CREMA);
    cuad([x, 6.0, 5.8], [x, 6.0, 11.6], [x, 6.1, 11.6], [x, 6.85, 5.8], 'liso', CREMA);
  }
  pano('fondo', 0.05, 8.9, 6.0, 6.1, 11.6, 'liso', CREMA);
  caja(0.05, 8.9, 6.82, 6.92, 5.7, 5.9, 'metal', 0x606466);

  // ---------- deep front fascia ----------
  caja(0, 8.9, 5.87, 6.36, -0.4, 0.25, 'concreto', CORNISA);
  caja(0, 8.9, 6.36, 6.43, -0.45, 0.28, 'concreto', SUCIO);
  caja(0, 8.9, 5.83, 5.89, -0.43, 0.02, 'liso', 0xaaa492);

  // ---------- upper floor windows ----------
  const barras = (a0, a1, y0, y1, paso) => {
    const n = Math.round((a1 - a0) / paso);
    for (let i = 1; i < n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      pano('frente', x - 0.009, x + 0.009, y0, y1, -0.035, 'metal', 0xc3c7c5);
    }
  };
  // large left window: fixed pane and narrow sash
  ventana('frente', 1.1, 3.1, 4.2, 5.72, 0, { vidrio: VIDRIO, marco: MARCO });
  ventana('frente', 3.1, 3.6, 4.2, 5.72, 0, { vidrio: VIDRIO, marco: MARCO });
  barras(1.17, 3.03, 4.27, 5.65, 0.155);
  barras(3.17, 3.53, 4.27, 5.65, 0.12);
  // small bathroom window
  ventana('frente', 3.85, 4.82, 5.1, 5.7, 0, { vidrio: 0x7b8587, marco: MARCO, ny: 2 });
  caja(3.8, 4.87, 5.03, 5.1, -0.09, 0, 'liso', CREMA);
  // right window: narrow opening sash and large pane
  ventana('frente', 6.25, 6.65, 4.28, 5.72, 0, { vidrio: 0x69777d, marco: MARCO });
  ventana('frente', 6.65, 8.5, 4.28, 5.72, 0, { vidrio: VIDRIO, marco: MARCO });
  barras(6.72, 8.43, 4.35, 5.65, 0.155);
  pano('frente', 7.55, 8.2, 5.1, 5.55, -0.045, 'liso', 0xb9d0e2);
  caja(6.12, 8.55, 4.16, 4.28, -0.14, 0, 'liso', 0xefecdf);

  // quoined pilaster at the right end
  for (let i = 0; i < 9; i++) {
    const y = 3.28 + i * 0.283;
    caja(8.56, 8.9, y, y + 0.25, -0.06, 0, 'liso', 0xe9e6da);
  }

  // ---------- ledge between floors and planter ----------
  caja(0.05, 8.9, 3.05, 3.2, -0.2, 0, 'liso', 0xded9c8);
  caja(0.85, 6.1, 3.2, 3.55, -0.5, 0, 'liso', 0xd8d2c0);
  // bougainvillea spilling from the planter
  const verdes = [0x3f5a2c, 0x4c6a33, 0x35502a, 0x587540];
  for (let i = 0; i < 27; i++) {
    const x = 0.85 + i * 0.187;
    const h = 0.32 + 0.13 * Math.sin(i * 1.7) + (i > 11 ? 0.17 : 0);
    const b = 3.3 + 0.13 * Math.sin(i * 2.3);
    const d = 0.62 + 0.09 * Math.sin(i * 2.9);
    caja(x, x + 0.23, b, 3.55 + h, -d, -0.06, 'liso', verdes[(i * 7) % 4]);
    if (i > 10) {
      for (let k = 0; k < 3; k++) {
        const fy = b + 0.08 + ((i * 5 + k * 7) % 11) / 11 * (h + 0.05);
        const fx = x + 0.02 + ((i * 3 + k * 5) % 7) * 0.015;
        caja(fx, fx + 0.1, fy, fy + 0.09, -d - 0.04, -d + 0.03, 'liso', (i + k) % 2 ? 0xa3348c : 0xb94ba0);
      }
    }
  }

  // ---------- ground floor: recessed porch and garage ----------
  pano('frente', 1.5, 5.25, 0, 3.05, 0.985, 'liso', DURAZNO);
  ventana('frente', 1.75, 3.05, 1.1, 2.65, 0.98, { vidrio: 0x4d5355, marco: 0x8a6c4c, nx: 4, ny: 4 });
  caja(3.65, 4.6, 0, 2.7, 0.92, 1.0, 'liso', 0x76513a);
  ventana('frente', 3.78, 4.47, 1.5, 2.6, 0.92, { vidrio: 0x4b4a45, marco: 0x8a6c4c, nx: 3, ny: 4 });
  aviso('frente', 5.27, 5.58, 2.65, 2.83, -0.02, '106A-13', { fondo: 0x3b6657, tinta: 0xffffff });
  // panelled garage door
  caja(5.6, 8.35, 0, 2.85, 0.22, 1.0, 'liso', 0xdcdcd4);
  caja(5.6, 8.35, 2.85, 3.05, 0.12, 1.0, 'liso', CREMA);
  rejilla(5.65, 8.3, 0.1, 2.8, 4, 5, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, 0.18, 0.22, 'liso', 0xe8e8e1);
  }, { margenX: 0.05, margenY: 0.05 });

  // ---------- white metal street gate, tied to the house by side walls ----------
  caja(0.05, 0.2, 0, 2.2, -1.4, 0, 'liso', CREMA);
  caja(8.72, 8.9, 0, 2.2, -1.4, 0, 'concreto', GRIS);
  caja(0.05, 8.9, 0, 0.06, -1.42, 0, 'concreto', 0x99968e);
  // fence on the left
  for (let i = 0; i < 6; i++) {
    const x = 0.27 + i * 0.165;
    caja(x, x + 0.045, 0.05, 2.15, -1.36, -1.31, 'metal', BLANCO);
  }
  caja(0.15, 1.3, 0.25, 0.32, -1.38, -1.3, 'metal', BLANCO);
  caja(0.15, 1.3, 1.98, 2.05, -1.38, -1.3, 'metal', BLANCO);
  // leaf, frame and vertical ribs
  caja(1.2, 1.34, 0.05, 2.4, -1.42, -1.28, 'metal', BLANCO);
  caja(8.3, 8.44, 0.05, 2.4, -1.42, -1.28, 'metal', BLANCO);
  caja(8.44, 8.75, 0.05, 1.1, -1.38, -1.28, 'concreto', GRIS);
  caja(1.34, 8.3, 0.1, 2.2, -1.34, -1.3, 'metal', 0xd5d9dc);
  caja(1.34, 8.3, 0.06, 0.16, -1.4, -1.3, 'metal', BLANCO);
  caja(1.34, 8.3, 1.18, 1.27, -1.41, -1.3, 'metal', BLANCO);
  caja(1.34, 8.3, 2.13, 2.22, -1.41, -1.3, 'metal', BLANCO);
  caja(1.2, 8.75, 2.3, 2.38, -1.4, -1.3, 'metal', BLANCO);
  caja(8.68, 8.75, 0.05, 2.38, -1.4, -1.3, 'metal', BLANCO);
  for (let i = 0; i < 34; i++) {
    const x = 1.42 + i * 0.2;
    caja(x, x + 0.06, 0.16, 1.18, -1.385, -1.34, 'metal', BLANCO);
    caja(x, x + 0.06, 1.27, 2.13, -1.385, -1.34, 'metal', BLANCO);
  }
  for (const x of [2.55, 4.9, 7.2]) caja(x, x + 0.06, 2.2, 2.32, -1.38, -1.3, 'metal', BLANCO);
  // pedestrian door stile, lock and the two dark openings
  caja(2.32, 2.4, 0.1, 2.2, -1.41, -1.3, 'metal', BLANCO);
  caja(4.95, 5.2, 1.05, 1.13, -1.42, -1.34, 'metal', 0xb5a878);
  caja(8.08, 8.27, 1.3, 1.68, -1.4, -1.34, 'metal', 0x4b4d4b);
  caja(8.06, 8.27, 0.2, 0.52, -1.4, -1.34, 'metal', 0x4b4d4b);
  // green street name plates
  caja(4.28, 5.12, 2.24, 2.44, -1.43, -1.38, 'metal', 0x2f6b58);
  caja(5.28, 6.12, 2.24, 2.44, -1.43, -1.38, 'metal', 0x2f6b58);
  aviso('frente', 4.28, 5.12, 2.24, 2.44, -1.44, 'CAMPOBELLO', { fondo: 0x2f6b58, tinta: 0xffffff });
  aviso('frente', 5.28, 6.12, 2.24, 2.44, -1.44, 'CRA 45A No 106A - 13', { fondo: 0x2f6b58, tinta: 0xffffff });

  // ---------- rear and courtyard sides (inferred) ----------
  ventana('fondo', 0.8, 2.6, 4.1, 5.5, 11.6, { vidrio: VIDRIO, marco: MARCO, nx: 3 });
  ventana('fondo', 3.5, 5.3, 4.1, 5.5, 11.6, { vidrio: VIDRIO, marco: MARCO, nx: 3 });
  ventana('fondo', 6.6, 8.3, 4.1, 5.5, 11.6, { vidrio: VIDRIO, marco: MARCO, nx: 2 });
  ventana('fondo', 0.8, 3.2, 0.1, 2.4, 11.6, { vidrio: VIDRIO, marco: MARCO, nx: 3 });
  ventana('fondo', 3.9, 5.3, 1.0, 2.4, 11.6, { vidrio: VIDRIO, marco: MARCO, nx: 2 });
  for (let i = 0; i < 3; i++) {
    const z = 13.0 + i * 3.4;
    ventana('izq', z, z + 1.7, 1.0, 2.4, 6.0, { vidrio: VIDRIO, marco: MARCO, nx: 2 });
  }
  ventana('fondo', 6.8, 8.0, 1.0, 2.3, 23.22, { vidrio: VIDRIO, marco: MARCO, nx: 2, saliente: 0.08 });
}
