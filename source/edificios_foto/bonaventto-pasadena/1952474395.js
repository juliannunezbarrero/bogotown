export const medidas = { ancho: 26, fondo: 60, alto: 16.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0x8e3a35, BLANCO = 0xdcdcd8, GRIS = 0x8d9296, GRISO = 0x6f7478;
  const VID = 0x9fb0b8, VIDO = 0x4c5a63, MARCO = 0xd5d8da, METAL = 0xb4b8bb, TECHO = 0x85878a;
  const L = [4.0, 6.6, 9.2, 11.8];
  const T = 14.2, R = 14.4, P = 15.2;
  const wo = { vidrio: VID, marco: MARCO };
  const win = (n) => ({ vidrio: VID, marco: MARCO, nx: n, ny: 1 });

  // ---------- Core volumes ----------
  caja(0.1, 23, 0, R, 1.5, 5.3, 'liso', BLANCO);
  caja(5.7, 23, 0, R, 5.3, 10.3, 'liso', BLANCO);
  caja(4.15, 23, 0, R, 10.3, 59.8, 'liso', BLANCO);
  caja(23, 24.6, 0, R, 1.5, 4.8, 'liso', BLANCO);
  caja(23, 24.1, 0, R, 36.1, 59.8, 'liso', BLANCO);

  // ---------- Front facade (grey brick) ----------
  const F = (x0, x1, y0, y1, z, m, c) => caja(x0, x1, y0, y1, z, 1.5, m, c);
  F(0.1, 18.3, 0, 4.0, 0.3, 'ladrillo', GRIS);
  F(0.1, 18.3, 4.0, 4.4, 0.27, 'liso', BLANCO);
  F(0.1, 0.4, 4.4, T, 0.12, 'ladrillo', GRIS);
  F(1.9, 3.4, 4.4, T, 0.12, 'ladrillo', GRIS);
  F(8.0, 9.2, 4.4, T, 0.12, 'ladrillo', GRIS);
  F(10.8, 11.8, 4.4, T, 0.12, 'ladrillo', GRIS);
  F(13.9, 16.0, 4.4, T, 0.12, 'ladrillo', GRIS);
  F(3.4, 8.0, 4.38, 4.62, 0.14, 'ladrillo', GRIS);
  F(11.8, 13.9, 4.38, 4.62, 0.14, 'ladrillo', GRIS);
  F(3.4, 8.0, 4.4, T, 0.34, 'liso', BLANCO);
  F(9.2, 10.8, 4.4, T, 0.34, 'liso', BLANCO);
  F(16.0, 18.3, 4.4, T, 0.34, 'liso', BLANCO);

  for (let i = 0; i < 4; i++) {
    const y0 = L[i] + (i === 0 ? 0.65 : 0.38), y1 = L[i] + 2.22;
    // triple window
    ventana('frente', 3.5, 4.4, y0, y1, 0.34, win(2));
    ventana('frente', 4.4, 6.4, y0, y1, 0.34, wo);
    ventana('frente', 6.4, 7.9, y0, y1, 0.34, win(2));
    // single window
    if (i < 2) {
      ventana('frente', 9.25, 10.1, y0, y1, 0.34, win(2));
    } else {
      ventana('frente', 9.25, 10.7, y0, y1, 0.34, win(2));
    }
    ventana('frente', 16.1, 18.2, y0, y1, 0.34, win(2));
    // recessed balconies
    const bal = [[0.4, 1.9], [11.8, 13.9]];
    for (const [a, b] of bal) {
      F(a, b, i === 0 ? 4.4 : L[i] - 0.35, i === 0 ? 4.6 : L[i] + 0.25, 0.3, 'liso', BLANCO);
      const yb = i === 0 ? 4.62 : L[i] + 0.25;
      ventana('frente', a + 0.15, b - 0.1, yb, L[i] + 2.15, 1.5, { vidrio: VIDO, marco: MARCO, nx: 2 });
      baranda('frente', a, b, yb, 0.36, { alto: 0.9, color: METAL, cada: 0.35 });
    }
  }
  F(0.4, 1.9, 13.95, T, 0.3, 'liso', BLANCO);
  F(11.8, 13.9, 13.95, T, 0.3, 'liso', BLANCO);
  // lamps on the wide pier
  for (let i = 0; i < 4; i++) caja(14.1, 14.18, L[i] + 1.8, L[i] + 2.15, 0.0, 0.13, 'metal', 0x3c3f42);

  // red bands framing the third storey
  F(1.9, 21.0, 6.5, 6.86, 0, 'liso', ROJO);
  F(1.9, 21.0, 9.1, 9.46, 0, 'liso', ROJO);
  F(1.9, 2.2, 6.86, 9.1, 0, 'liso', ROJO);
  F(20.7, 21.0, 6.86, 9.1, 0, 'liso', ROJO);

  // metal boxes on the blank ground floor
  caja(3.3, 4.3, 3.1, 3.7, 0.02, 0.32, 'metal', 0xa9adb0);
  caja(5.2, 5.75, 3.55, 3.85, 0.02, 0.32, 'metal', 0xa9adb0);
  caja(6.7, 7.6, 2.75, 3.35, 0.02, 0.32, 'metal', 0xa9adb0);
  caja(8.7, 10.0, 3.05, 3.85, 0.02, 0.32, 'metal', 0xa9adb0);
  caja(11.2, 11.9, 2.4, 2.75, 0.02, 0.32, 'metal', 0xc4c6c6);

  // ---------- Corner volume, front side ----------
  F(18.3, 24.6, 0, 1.1, 0.4, 'ladrillo', GRIS);
  F(18.3, 24.6, 1.1, 4.5, 0, 'liso', ROJO);
  F(18.3, 24.6, 4.5, 11.6, 0.35, 'liso', BLANCO);
  F(23.0, 24.6, 6.5, 9.5, 0, 'liso', ROJO);
  F(18.3, 24.6, 11.6, T, 0, 'liso', ROJO);
  F(19.5, 20.7, 4.5, 9.1, 0.2, 'ladrillo', GRIS);
  pano('frente', 21.2, 22.3, 1.55, 3.75, -0.02, 'liso', BLANCO);
  ventana('frente', 22.3, 24.5, 1.55, 3.75, 0, wo);
  ventana('frente', 21.2, 22.8, 4.6, 6.4, 0.35, win(2));
  ventana('frente', 18.45, 19.4, 7.0, 9.0, 0.35, wo);
  ventana('frente', 21.2, 22.8, 6.9, 9.0, 0.35, win(2));
  ventana('frente', 18.7, 19.3, 9.7, 11.4, 0.35, { vidrio: VID, marco: MARCO, ny: 2 });
  ventana('frente', 22.0, 23.8, 9.6, 11.5, 0.35, win(2));
  ventana('frente', 18.9, 19.45, 12.1, 13.8, 0, { vidrio: VIDO, marco: MARCO });
  pano('frente', 20.7, 22.0, 12.0, 13.95, -0.02, 'liso', BLANCO);
  ventana('frente', 22.0, 24.3, 12.0, 13.95, 0, win(2));
  // tile joints on red cladding
  for (let k = 1; k < 6; k++) {
    pano('frente', 18.3, 21.2, 1.1 + k * 0.57, 1.115 + k * 0.57, -0.01, 'liso', 0x6d2b28);
  }
  for (let k = 1; k < 6; k++) {
    pano('frente', 18.3 + k * 0.5, 18.315 + k * 0.5, 1.1, 4.5, -0.01, 'liso', 0x6d2b28);
  }

  // ---------- Corner volume, avenue side ----------
  caja(24.6, 25.3, 0, 1.1, 0.4, 4.7, 'ladrillo', GRIS);
  const rojos = [[1.1, 1.5, 4.1, 4.5], [6.5, 6.9, 9.1, 9.5], [11.6, 12.0, 13.9, T]];
  for (const [a, b, c, d] of rojos) {
    caja(24.6, 26, a, b, 0, 4.8, 'liso', ROJO);
    caja(24.6, 26, c, d, 0, 4.8, 'liso', ROJO);
    caja(24.6, 26, b, c, 0, 0.3, 'liso', ROJO);
    caja(24.6, 26, b, c, 4.0, 4.8, 'liso', ROJO);
    pano('der', 0.3, 4.0, b, c, 24.62, 'liso', ROJO);
    ventana('der', 0.45, 3.85, b, c - 0.2, 24.63, win(4));
    baranda('der', 0.3, 4.0, b, 25.88, { alto: 0.9, color: METAL, cada: 0.6 });
  }
  for (const [a, b] of [[4.5, 6.5], [9.5, 11.6]]) {
    caja(24.6, 25.97, a, b, 4.0, 4.8, 'liso', BLANCO);
    ventana('der', 0.5, 3.9, a, b - 0.15, 24.6, win(4));
    baranda('der', 0.12, 4.0, a, 25.88, { alto: 0.9, color: METAL, cada: 0.6 });
    baranda('frente', 24.6, 25.88, a, 0.12, { alto: 0.9, color: METAL, cada: 0.6 });
  }

  // ---------- Avenue facade helpers (o = plane offset) ----------
  const D = (o, z0, z1, y0, y1, x, m, c) => caja(23 + o, x + o, y0, y1, z0, z1, m, c);
  const pilar = (o, z0, z1) => D(o, z0, z1, 4.3, T, 24.55, 'ladrillo', GRIS);
  const vanos = (o, z0, z1, n) => {
    D(o, z0, z1, 4.3, T, 24.4, 'liso', BLANCO);
    for (let i = 0; i < 4; i++) ventana('der', z0 + 0.12, z1 - 0.12, L[i] + 0.4, L[i] + 2.42, 24.4 + o, win(n));
  };
  const balcones = (o, z0, z1, n) => {
    for (let i = 0; i < 4; i++) {
      D(o, z0, z1, i === 0 ? 4.28 : L[i] - 0.15, L[i] + 0.35, 24.5, 'liso', BLANCO);
      ventana('der', z0 + 0.12, z1 - 0.12, L[i] + 0.35, L[i] + 2.3, 23 + o, { vidrio: VIDO, marco: MARCO, nx: n });
      baranda('der', z0, z1, L[i] + 0.35, 24.42 + o, { alto: 0.9, color: METAL, cada: 0.5 });
    }
  };
  const marcoRojo = (o, z) => {
    D(o, z, z + 5.1, 4.3, T, 24.45, 'liso', BLANCO);
    for (let i = 0; i < 4; i++) {
      ventana('der', z + 0.3, z + 2.8, L[i] + 0.48, L[i] + 2.42, 24.45 + o, win(2));
      ventana('der', z + 3.6, z + 4.5, L[i] + 0.48, L[i] + 2.42, 24.45 + o, { vidrio: VIDO, marco: MARCO, ny: 2 });
    }
    balcones(o, z + 5.1, z + 8.5, 3);
    pilar(o, z + 8.5, z + 9.6);
    vanos(o, z + 9.6, z + 11.7, 2);
    for (const y of [4.02, 6.5, 9.1, 11.7]) D(o, z, z + 11.7, y, y + 0.38, 24.8, 'liso', ROJO);
    for (const [a, b] of [[4.4, 6.5], [9.48, 11.7]]) {
      D(o, z, z + 0.25, a, b, 24.8, 'liso', ROJO);
      D(o, z + 11.45, z + 11.7, a, b, 24.8, 'liso', ROJO);
    }
  };

  // ---------- Avenue facade, upper floors ----------
  D(0, 4.8, 36.1, 4.0, 4.3, 24.5, 'concreto', 0xb9bab8);
  vanos(0, 4.8, 7.0, 2);
  pilar(0, 7.0, 7.8);
  balcones(0, 7.8, 9.6, 2);
  marcoRojo(0, 9.6);
  balcones(0, 21.3, 23.6, 2);
  pilar(0, 23.6, 24.3);
  vanos(0, 24.3, 27.0, 3);
  balcones(0, 27.0, 30.0, 3);
  pilar(0, 30.0, 30.8);
  vanos(0, 30.8, 33.0, 2);
  balcones(0, 33.0, 35.2, 2);
  pilar(0, 35.2, 36.1);
  // planted balcony on the top floor
  caja(23.9, 24.3, 12.1, 13.2, 14.9, 17.9, 'concreto', 0x5a7a35);
  caja(23.95, 24.25, 13.2, 13.5, 15.4, 17.3, 'concreto', 0x668a3c);

  const O = 1.1;
  D(O, 36.1, 59.8, 4.0, 4.3, 24.5, 'concreto', 0xb9bab8);
  vanos(O, 36.1, 38.4, 2);
  pilar(O, 38.4, 39.2);
  balcones(O, 39.2, 41.2, 2);
  marcoRojo(O, 41.2);
  balcones(O, 52.9, 55.0, 2);
  pilar(O, 55.0, 55.8);
  vanos(O, 55.8, 58.6, 3);
  pilar(O, 58.6, 59.8);

  // ---------- Avenue ground floor ----------
  D(0, 4.8, 20.2, 0, 4.0, 24.2, 'ladrillo', GRIS);
  const local = (a, b, y0, n) => {
    ventana('der', a, b, y0, 3.75, 24.2, { vidrio: VIDO, marco: MARCO, nx: n });
    for (let k = 0; k < 4; k++) {
      pano('der', a + 0.1, b - 0.1, 2.0 + k * 0.24, 2.12 + k * 0.24, 24.25, 'liso', 0x9ba3a6);
    }
  };
  local(5.1, 9.2, 1.4, 1);
  local(9.9, 14.5, 1.25, 3);
  ventana('der', 15.2, 19.5, 1.0, 3.75, 24.2, { vidrio: VIDO, marco: MARCO, nx: 4 });
  aviso('der', 5.2, 9.1, 0.85, 1.3, 24.23, 'ECO DE COLORADO', { fondo: GRIS, tinta: 0x25282b });
  aviso('der', 5.8, 8.5, 0.48, 0.82, 24.23, 'CRA. 50 Nº 104B-68', { fondo: GRIS, tinta: 0x25282b });
  aviso('der', 16.6, 18.6, 3.0, 3.5, 24.28, 'ECO DE COLORADO', { fondo: 0x23282c, tinta: 0xf0f0f0 });
  // access ramp and landing
  caja(24.2, 24.78, 0, 0.95, 14.8, 19.6, 'ladrillo', GRIS);
  cuad([24.2, 0.3, 9.8], [24.78, 0.3, 9.8], [24.78, 0.95, 14.8], [24.2, 0.95, 14.8], 'concreto', 0x8a6a5c);
  cuad([24.78, 0, 9.8], [24.78, 0, 14.8], [24.78, 0.95, 14.8], [24.78, 0.3, 9.8], 'ladrillo', GRIS);
  cuad([24.2, 0, 9.8], [24.78, 0, 9.8], [24.78, 0.3, 9.8], [24.2, 0.3, 9.8], 'ladrillo', GRIS);
  baranda('der', 14.8, 19.6, 0.95, 24.72, { alto: 0.9, color: METAL, cada: 0.8 });

  // garage: recessed gates between columns
  const rejas = (a, b) => {
    pano('der', a, b, 0, 4.0, 23.02, 'liso', 0x25282a);
    for (let k = 0; k < 11; k++) {
      caja(23, 23.1, 0.25 + k * 0.33, 0.39 + k * 0.33, a, b, 'metal', 0xa7a59c);
    }
  };
  rejas(20.2, 25.4);
  caja(23, 23.14, 0, 3.95, 22.75, 22.87, 'metal', 0xa7a59c);
  D(0, 25.4, 26.1, 0, 4.0, 24.3, 'concreto', 0xb0b1ae);
  rejas(26.1, 30.6);
  D(0, 30.6, 31.3, 0, 4.0, 24.3, 'concreto', 0xb0b1ae);
  rejas(31.3, 35.4);
  D(0, 35.4, 36.1, 0, 4.0, 24.3, 'concreto', 0xb0b1ae);

  D(O, 36.1, 59.8, 0, 4.0, 24.2, 'ladrillo', GRIS);
  for (let k = 0; k < 5; k++) {
    const a = 37 + k * 4.5;
    ventana('der', a, a + 3.4, 1.3, 3.6, 24.2 + O, { vidrio: VIDO, marco: MARCO, nx: 3 });
  }

  // ---------- Left side: party walls, light well ----------
  pano('izq', 1.5, 5.3, 0, R, 0.08, 'ladrillo', GRIS);
  pano('izq', 10.3, 59.8, 0, R, 4.13, 'concreto', 0xb4b6b5);
  for (let i = 0; i < 4; i++) {
    ventana('izq', 6.2, 7.6, L[i] + 0.7, L[i] + 2.2, 5.7, win(2));
    ventana('izq', 8.1, 9.5, L[i] + 0.7, L[i] + 2.2, 5.7, win(2));
    for (let k = 0; k < 7; k++) {
      const a = 14 + k * 6.4;
      ventana('izq', a, a + 2.2, L[i] + 0.7, L[i] + 2.2, 4.13, win(2));
    }
  }

  // ---------- Back ----------
  pano('fondo', 4.15, 24.1, 0, R, 59.82, 'ladrillo', GRIS);
  rejilla(5, 23.5, 4.0, 14.4, 5, 4, (a, b, y0, y1) => {
    ventana('fondo', a, b, y0, y1, 59.82, win(3));
  }, { margenX: 0.7, margenY: 0.5 });
  ventana('fondo', 6, 9, 1.2, 3.2, 59.82, win(3));
  ventana('fondo', 18, 21, 1.2, 3.2, 59.82, win(3));

  // ---------- Roof and parapets ----------
  caja(0.1, 26, T, R, 0.05, 1.5, 'ladrillo', GRIS);
  caja(24.6, 26, T, R, 1.5, 4.8, 'ladrillo', GRIS);
  caja(23, 24.6, T, R, 4.8, 36.1, 'ladrillo', GRIS);
  caja(24.1, 25.7, T, R, 36.1, 59.8, 'ladrillo', GRIS);
  techo(0.1, 26, 0.05, 4.8, R + 0.02, 'concreto', TECHO);
  techo(0.1, 24.6, 4.8, 5.3, R + 0.02, 'concreto', TECHO);
  techo(5.7, 24.6, 5.3, 10.3, R + 0.02, 'concreto', TECHO);
  techo(4.15, 24.6, 10.3, 36.1, R + 0.02, 'concreto', TECHO);
  techo(4.15, 25.7, 36.1, 59.8, R + 0.02, 'concreto', TECHO);
  const par = (x0, x1, z0, z1) => {
    caja(x0, x1, R, P - 0.06, z0, z1, 'ladrillo', GRIS);
    caja(x0, x1, P - 0.06, P, z0, z1, 'metal', GRISO);
  };
  par(0.1, 26, 0.05, 0.3);
  par(25.75, 26, 0.3, 4.8);
  par(24.35, 25.75, 4.55, 4.8);
  par(24.35, 24.6, 4.8, 36.1);
  par(24.35, 25.7, 36.1, 36.35);
  par(25.45, 25.7, 36.35, 59.8);
  par(4.15, 25.45, 59.55, 59.8);
  par(4.15, 4.4, 10.55, 59.55);
  par(4.15, 5.95, 10.3, 10.55);
  par(5.7, 5.95, 5.3, 10.3);
  par(0.1, 5.95, 5.05, 5.3);
  par(0.1, 0.35, 0.3, 5.05);

  // stair and lift heads, skylights, set well back from the streets
  caja(11.5, 15.5, R, 16.2, 16, 21, 'concreto', 0xa9abaa);
  caja(11.5, 15.5, R, 16.2, 44, 49, 'concreto', 0xa9abaa);
  pano('der', 17.5, 18.5, R, 16.1, 15.52, 'metal', 0x5b6064);
  pano('der', 45.5, 46.5, R, 16.1, 15.52, 'metal', 0x5b6064);
  for (let k = 0; k < 4; k++) {
    const z = 25 + k * 4.2;
    caja(12, 15, R, 14.75, z, z + 2.4, 'liso', BLANCO);
    techo(12.15, 14.85, z + 0.15, z + 2.25, 14.77, 'vidrio', VID);
  }
}
