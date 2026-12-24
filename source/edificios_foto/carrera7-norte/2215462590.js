export const medidas = { ancho: 13.3, fondo: 9.5, alto: 10.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd6d8d0, LADR = 0x8a5f49, CREMA = 0xb9ab92, VERDE = 0x2f5a48;
  const VID = 0x35424a, GRIS = 0x8d8b84, OSC = 0x4a4d4c;
  const H = 8.7, P = 9.2, piso = 2.9;
  const X1 = 4.4;

  // ---- Massing ----
  caja(1.5, X1, 0, H, 0, 9.4, 'liso', BLANCO);
  caja(X1, 9.75, 0, H, 0, 9.4, 'ladrillo', LADR);
  caja(9.7, 13.1, 0, H, 1.9, 8.7, 'ladrillo', LADR);
  // oblique left wedge
  pano('frente', 0, 1.5, 0, P, 0, 'liso', BLANCO);
  cuad([0, 0, 0], [1.5, 0, 9.4], [1.5, P, 9.4], [0, P, 0], 'liso', 0xc4c5bd);
  cuad([0, H, 0], [1.5, H, 0], [1.5, H, 9.4], [0.75, H, 4.7], 'concreto', GRIS);

  // ---- Roof and parapets ----
  techo(1.5, 9.75, 0, 9.4, H + 0.02, 'concreto', GRIS);
  techo(9.7, 13.1, 1.9, 8.7, H + 0.02, 'concreto', GRIS);
  caja(0.03, X1, H, P, 0, 0.15, 'liso', BLANCO);
  caja(X1, 9.75, H, P, 0, 0.15, 'liso', CREMA);
  caja(9.6, 9.75, H, P, 0.15, 1.9, 'liso', CREMA);
  caja(9.6, 13.1, H, P, 1.9, 2.05, 'liso', CREMA);
  caja(12.95, 13.1, H, P, 2.05, 8.7, 'liso', CREMA);
  caja(9.6, 13.1, H, P, 8.55, 8.7, 'liso', CREMA);
  caja(9.6, 9.75, H, P, 8.7, 9.4, 'liso', CREMA);
  caja(1.5, 9.75, H, P, 9.25, 9.4, 'liso', CREMA);
  // green roof edge
  caja(0.03, 9.78, P, P + 0.14, -0.22, 0.2, 'metal', VERDE);
  caja(9.6, 13.12, P, P + 0.14, 1.84, 2.1, 'metal', VERDE);
  // low sheet-metal roof and stair head
  inclinado(4.7, 9.4, 8.85, 0.5, 9.5, 5.5, 'metal', 0x7f8783);
  inclinado(4.7, 9.4, 9.5, 5.5, 8.85, 9.0, 'metal', 0x747c78);
  cuad([4.7, 8.7, 0.5], [4.7, 8.7, 9.0], [4.7, 9.5, 5.5], [4.7, 8.85, 0.5], 'liso', GRIS);
  cuad([9.4, 8.7, 0.5], [9.4, 8.7, 9.0], [9.4, 9.5, 5.5], [9.4, 8.85, 0.5], 'liso', GRIS);
  caja(1.9, 4.2, H, 10.15, 5.2, 8.2, 'liso', 0xc9cac2);
  caja(1.8, 4.3, 10.15, 10.3, 5.1, 8.3, 'concreto', GRIS);
  pano('frente', 2.6, 3.4, H + 0.03, 10.0, 5.17, 'metal', VERDE);

  // ---- White left section, front ----
  for (let f = 1; f < 3; f++) {
    const y = f * piso;
    caja(0.03, X1, y - 0.12, y + 0.14, -0.12, 0, 'liso', VERDE);
    rejilla(0.25, X1 - 0.2, y + 0.95, y + 2.35, 3, 1, (a, b, c, d) => {
      ventana('frente', a, b, c, d, 0, {vidrio: VID, marco: VERDE, nx: 2, ny: 1});
      caja(a, b, c - 0.1, c, -0.12, 0, 'liso', 0xe2e2da);
    }, {margenX: 0.14, margenY: 0});
  }

  // ---- Brick section, front ----
  for (let f = 1; f <= 3; f++) {
    const y = f * piso;
    caja(X1, 9.75, y - 0.18, y + 0.16, -0.18, 0, 'liso', CREMA);
    caja(9.75, 13.1, y - 0.18, y + 0.16, 1.82, 1.9, 'liso', CREMA);
  }
  for (let i = 0; i <= 4; i++) {
    const x = X1 + i * (9.75 - X1 - 0.24) / 4;
    caja(x, x + 0.24, 0, H, -0.14, 0, 'liso', CREMA);
  }
  for (let f = 1; f < 3; f++) {
    const y = f * piso;
    for (let i = 0; i < 4; i++) {
      const x = X1 + 0.24 + i * (9.75 - X1 - 0.24) / 4;
      ventana('frente', x + 0.06, x + 1.04, y + 1.0, y + 2.6, 0,
        {vidrio: VID, marco: OSC, nx: 2, ny: 2});
    }
    // set-back bay
    for (let i = 0; i < 2; i++) {
      const x = 10.1 + i * 1.5;
      ventana('frente', x, x + 1.25, y + 1.0, y + 2.6, 1.9,
        {vidrio: VID, marco: OSC, nx: 2, ny: 2});
    }
  }

  // ---- Ground floor ----
  pano('frente', 0.03, X1, 0, 0.5, -0.02, 'concreto', 0x77766f);
  caja(0.4, 1.5, 0, 2.25, -0.06, 0, 'metal', VERDE);
  ventana('frente', 1.9, 4.1, 0.95, 2.3, 0, {vidrio: VID, marco: VERDE, nx: 3, ny: 1});
  for (let i = 0; i < 4; i++) {
    const x = X1 + 0.24 + i * (9.75 - X1 - 0.24) / 4;
    if (i === 1) {
      caja(x + 0.04, x + 1.06, 0, 2.3, -0.06, 0, 'metal', OSC);
    } else {
      ventana('frente', x + 0.06, x + 1.04, 0.9, 2.45, 0,
        {vidrio: VID, marco: OSC, nx: 2, ny: 2});
    }
  }
  ventana('frente', 10.1, 11.35, 0.9, 2.45, 1.9, {vidrio: VID, marco: OSC, nx: 2, ny: 2});
  caja(11.75, 12.7, 0, 2.25, 1.84, 1.9, 'metal', VERDE);

  // ---- Right side ----
  for (let f = 0; f < 3; f++) {
    const y = f * piso;
    rejilla(2.4, 8.3, y + 1.0, y + 2.4, 3, 1, (a, b, c, d) => {
      ventana('der', a, b, c, d, 13.1, {vidrio: VID, marco: OSC, nx: 2, ny: 1});
    }, {margenX: 0.3, margenY: 0});
    caja(13.1, 13.16, y + piso - 0.18, y + piso + 0.12, 1.95, 8.65, 'liso', CREMA);
  }

  // ---- Back ----
  for (let f = 0; f < 3; f++) {
    const y = f * piso;
    rejilla(1.8, 9.4, y + 1.0, y + 2.4, 4, 1, (a, b, c, d, i) => {
      if (f === 0 && i === 1) {
        caja(a + 0.2, a + 1.15, 0, 2.2, 9.4, 9.45, 'metal', VERDE);
      } else {
        ventana('fondo', a, b, c, d, 9.4, {vidrio: VID, marco: OSC, nx: 2, ny: 1});
      }
    }, {margenX: 0.3, margenY: 0});
    ventana('fondo', 10.5, 12.3, y + 1.0, y + 2.4, 8.7, {vidrio: VID, marco: OSC, nx: 2, ny: 1});
    caja(1.5, 9.7, y + piso - 0.18, y + piso + 0.1, 9.4, 9.46, 'liso', CREMA);
  }
}
