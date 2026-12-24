export const medidas = { ancho: 66.4, fondo: 42.7, alto: 10.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0x85857f, CONOSC = 0x686a68, BLANCO = 0xe4e3dc, OCRE = 0xc58a35,
        AMAR = 0xd2a02c, GRIS = 0x8b9297, VID = 0x2c363c, MARCO = 0x555b5e,
        CUB = 0x74767a, OSC = 0x34383a;

  // ---------- Main volumes (follow the stepped lot outline) ----------
  caja(0.6, 65.8, 0, 5.3, 3.6, 12.3, 'liso', BLANCO);
  caja(3.7, 65.8, 0, 5.3, 12.3, 16.4, 'liso', BLANCO);
  caja(9.7, 65.8, 0, 5.3, 16.4, 19.5, 'liso', BLANCO);
  caja(9.7, 43.2, 0, 6.2, 19.5, 21.9, 'liso', BLANCO);
  caja(4.7, 43.2, 0, 6.2, 21.9, 40.5, 'liso', BLANCO);
  caja(4.7, 31.2, 0, 6.2, 40.5, 42.4, 'liso', BLANCO);

  // ---------- Heavy concrete roof over the front building ----------
  caja(0.2, 66.2, 5.3, 7.0, 1.8, 12.35, 'concreto', CON);
  caja(0.2, 66.2, 7.0, 7.5, 0.45, 12.35, 'concreto', CON);
  caja(3.65, 66.2, 5.3, 7.5, 12.35, 16.45, 'concreto', CON);
  caja(9.65, 66.2, 5.3, 7.5, 16.45, 19.55, 'concreto', CON);
  // slanted fascia and its end caps
  cuad([0.2, 5.3, 1.8], [66.2, 5.3, 1.8], [66.2, 7.0, 0.45], [0.2, 7.0, 0.45], 'concreto', CON);
  for (const x of [0.2, 66.2]) {
    cuad([x, 5.3, 1.8], [x, 7.0, 0.45], [x, 7.0, 1.1], [x, 7.0, 1.8], 'concreto', CONOSC);
  }
  // fascia panel joints
  for (let i = 1; i < 24; i++) {
    const x = 0.2 + i * 2.75;
    cuad([x - 0.03, 5.3, 1.77], [x + 0.03, 5.3, 1.77], [x + 0.03, 7.0, 0.42], [x - 0.03, 7.0, 0.42], 'liso', CONOSC);
  }
  // roof finish
  techo(0.6, 65.8, 0.8, 12.35, 7.52, 'liso', CUB);
  techo(4.0, 65.8, 12.35, 16.45, 7.52, 'liso', CUB);
  techo(10.0, 65.8, 16.45, 19.3, 7.52, 'liso', CUB);

  // ---------- Pitched roof at the right ----------
  const gx0 = 44.4, gx1 = 66.1, gm = 55.25, gz0 = 7.5, gz1 = 19.5;
  cuad([gx0, 7.5, gz0], [gx0, 7.5, gz1], [gm, 10.0, gz1], [gm, 10.0, gz0], 'metal', 0x6c7276);
  cuad([gx1, 7.5, gz0], [gx1, 7.5, gz1], [gm, 10.0, gz1], [gm, 10.0, gz0], 'metal', 0x6c7276);
  for (const z of [gz0 + 0.15, gz1 - 0.15]) {
    cuad([gx0, 7.5, z], [gm, 7.5, z], [gx1, 7.5, z], [gm, 10.0, z], 'liso', 0xb9b8b0);
  }
  caja(gm - 0.2, gm + 0.2, 9.85, 10.08, gz0, gz1, 'metal', CONOSC);

  // ---------- Rear hall roof ----------
  caja(9.6, 43.3, 6.2, 6.6, 19.55, 21.85, 'concreto', CON);
  caja(4.6, 43.3, 6.2, 6.6, 21.85, 40.55, 'concreto', CON);
  caja(4.6, 31.3, 6.2, 6.6, 40.55, 42.45, 'concreto', CON);
  techo(5.0, 42.9, 22.2, 40.2, 6.62, 'liso', CUB);
  for (let i = 0; i < 6; i++) {
    const x = 7.5 + i * 5.8;
    caja(x, x + 1.6, 6.6, 6.9, 25, 37.5, 'liso', 0xaeb9bd);
  }
  // roof equipment
  caja(18, 20.6, 7.5, 8.7, 9, 11, 'metal', 0x9a9d9c);
  caja(22, 24.6, 7.5, 8.7, 9, 11, 'metal', 0x9a9d9c);
  caja(33, 35.2, 7.5, 8.5, 12, 14, 'metal', 0x9a9d9c);

  // ---------- Main facade ----------
  const W = 3.6, n = 12, paso = 65.2 / n;
  pano('frente', 0.6, 65.8, 2.55, 2.9, W - 0.02, 'liso', OCRE);
  pano('frente', 0.6, 65.8, 0, 0.35, W - 0.02, 'concreto', CONOSC);
  for (let i = 0; i < n; i++) {
    const a = 0.6 + i * paso, b = a + paso;
    ventana('frente', a + 0.35, b - 0.35, 3.05, 5.1, W, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
    if (i === 4 || i === 7 || i === 10) {
      ventana('frente', a + 0.7, b - 0.7, 0.05, 2.5, W - 0.03, {vidrio: VID, marco: GRIS, nx: 4, ny: 1});
    } else if (i > 2) {
      ventana('frente', a + 0.9, b - 0.9, 1.0, 2.3, W, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    }
  }
  // columns carrying the overhang
  for (let i = 0; i <= n; i++) {
    const x = Math.min(65.4, Math.max(0.6, 0.6 + i * paso - 0.2));
    caja(x, x + 0.4, 0, 5.3, 2.1, 2.6, 'concreto', CON);
  }

  // yellow steel framework at the left end
  for (let i = 0; i < 5; i++) {
    const x = 1.5 + i * 1.1;
    caja(x, x + 0.16, 0, 5.3, 1.9, 2.06, 'metal', AMAR);
  }
  for (const y of [1.7, 3.3, 4.9]) {
    caja(1.5, 6.06, y, y + 0.14, 1.88, 2.08, 'metal', AMAR);
    for (const x of [1.5, 5.9]) caja(x, x + 0.14, y, y + 0.14, 2.0, 3.6, 'metal', AMAR);
  }
  cuad([1.6, 1.75, 1.87], [1.75, 1.75, 1.87], [5.95, 3.35, 1.87], [5.8, 3.35, 1.87], 'metal', AMAR);

  // white enclosure
  caja(6.3, 11.0, 0, 3.0, 1.2, 3.6, 'liso', 0xeeeeea);
  caja(6.25, 11.05, 3.0, 3.08, 1.15, 3.6, 'liso', 0xc9c9c4);

  // grey slatted access booth
  caja(11.4, 16.0, 0, 3.3, 1.3, 3.6, 'metal', GRIS);
  caja(11.25, 16.15, 3.3, 3.5, 1.1, 3.6, 'metal', 0x6f777c);
  for (let k = 0; k < 10; k++) {
    const y = 0.3 + k * 0.28;
    pano('frente', 11.45, 13.0, y, y + 0.05, 1.28, 'metal', 0x60686d);
    pano('frente', 14.75, 15.95, y, y + 0.05, 1.28, 'metal', 0x60686d);
    pano('izq', 1.35, 3.55, y, y + 0.05, 11.38, 'metal', 0x60686d);
    pano('der', 1.35, 3.55, y, y + 0.05, 16.02, 'metal', 0x60686d);
  }
  ventana('frente', 13.1, 14.65, 0.05, 2.6, 1.3, {vidrio: 0x20282d, marco: 0xd5d8d8, nx: 2, ny: 1});

  // ---------- Left side ----------
  pano('izq', 3.6, 12.3, 2.55, 2.9, 0.58, 'liso', OCRE);
  for (let i = 0; i < 2; i++) {
    const z = 4.0 + i * 4.1;
    ventana('izq', z, z + 3.7, 3.05, 5.1, 0.6, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  }
  ventana('izq', 12.9, 15.9, 3.05, 5.0, 3.7, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  pano('izq', 21.9, 42.4, 2.55, 2.9, 4.68, 'liso', OCRE);
  for (let i = 0; i < 5; i++) {
    const z = 22.6 + i * 3.95;
    ventana('izq', z, z + 3.1, 3.7, 5.5, 4.7, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  }

  // ---------- Right side ----------
  pano('der', 3.6, 19.5, 2.55, 2.9, 65.82, 'liso', OCRE);
  for (let i = 0; i < 4; i++) {
    const z = 4.0 + i * 3.9;
    ventana('der', z, z + 3.3, 3.05, 5.1, 65.8, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  }
  for (let i = 0; i < 5; i++) {
    const z = 21 + i * 3.9;
    ventana('der', z, z + 3.1, 3.7, 5.5, 43.2, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  }

  // ---------- Back ----------
  for (let i = 0; i < 4; i++) {
    const x = 44.4 + i * 5.3;
    ventana('fondo', x, x + 4.4, 3.05, 5.0, 19.5, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
  }
  caja(47, 48.2, 0, 2.3, 19.4, 19.58, 'metal', GRIS);
  for (let i = 0; i < 4; i++) {
    const x = 6.0 + i * 6.3;
    caja(x, x + 4.2, 0, 3.6, 42.3, 42.5, 'metal', GRIS);
    for (let k = 1; k < 9; k++) {
      pano('fondo', x, x + 4.2, k * 0.4, k * 0.4 + 0.04, 42.52, 'metal', OSC);
    }
    ventana('fondo', x, x + 4.2, 4.2, 5.7, 42.4, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
  }
  for (let i = 0; i < 2; i++) {
    const x = 32.2 + i * 5.5;
    ventana('fondo', x, x + 4.6, 3.7, 5.5, 40.5, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
  }
}
