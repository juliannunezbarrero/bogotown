export const medidas = { ancho: 24, fondo: 16.5, alto: 22.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8664a, LAD2 = 0x9a5a42, GRIS = 0x9b9c98, GRIS2 = 0x8b8c88, JUNTA = 0x5f605e;
  const ROJO = 0x7e3a40, ROJO2 = 0x5c2626, ROSA = 0xa94f52;
  const VID = 0x2c3640, VCLARO = 0x8f979a, MARCO = 0xa9aaa6, OSC = 0x15171a, METAL = 0x9fa3a5;

  // ---------- main brick body ----------
  caja(0.1, 23.94, 0, 20.2, 1.4, 16.4, 'ladrillo', LAD);
  caja(0.1, 2.9, 0, 20.2, 1.1, 1.5, 'ladrillo', LAD);
  // vertical brick pilasters beside the stair windows
  caja(2.35, 2.9, 0, 20.2, 1.02, 1.2, 'ladrillo', LAD2);
  caja(21.2, 21.65, 0, 20.2, 1.32, 1.5, 'ladrillo', LAD2);

  // roof and parapets
  techo(0.3, 23.7, 1.5, 16.2, 20.23, 'concreto', 0x85837d);
  caja(0.1, 2.9, 20.2, 20.7, 1.1, 1.35, 'ladrillo', LAD);
  caja(21.2, 23.94, 20.2, 20.7, 1.4, 1.65, 'ladrillo', LAD);
  caja(0.1, 0.35, 20.2, 20.7, 1.35, 16.4, 'ladrillo', LAD);
  caja(23.69, 23.94, 20.2, 20.7, 1.65, 16.4, 'liso', ROSA);
  caja(0.35, 23.69, 20.2, 20.7, 16.15, 16.4, 'ladrillo', LAD);
  caja(9.5, 14, 20.2, 22.3, 7, 11.5, 'ladrillo', LAD);
  caja(9.35, 14.15, 22.25, 22.4, 6.85, 11.65, 'concreto', GRIS2);
  pano('frente', 11.2, 12.1, 20.25, 22.1, 6.98, 'metal', 0x55585a);

  // ---------- stair strips: two small windows per storey ----------
  for (let f = 0; f < 6; f++) {
    const b = 3.75 + f * 2.75;
    for (let k = 0; k < 2; k++) {
      const y = b + k * 1.35;
      ventana('frente', 0.55, 1.95, y, y + 0.95, 1.1, {vidrio: 0x4a525a, marco: MARCO});
      caja(0.47, 2.03, y - 0.1, y, 0.98, 1.15, 'concreto', 0x6f6a62);
      ventana('frente', 22.1, 23.4, y, y + 0.95, 1.4, {vidrio: 0x4a525a, marco: MARCO});
      caja(22.02, 23.48, y - 0.1, y, 1.28, 1.45, 'concreto', 0x6f6a62);
    }
  }

  // ---------- right party wall, painted red with slab lines ----------
  pano('der', 1.75, 16.4, 0, 20.7, 23.96, 'liso', ROSA);
  for (let f = 0; f < 7; f++) {
    const y = 3.3 + f * 2.75;
    caja(23.9, 23.99, y, y + 0.1, 1.75, 16.4, 'liso', 0x8d3f43);
  }
  // left party wall slab lines
  for (let f = 0; f < 7; f++) {
    const y = 3.3 + f * 2.75;
    caja(0.05, 0.15, y, y + 0.1, 1.4, 16.4, 'concreto', GRIS2);
  }

  // ---------- back ----------
  for (let f = 0; f < 6; f++) {
    const y = 4.2 + f * 2.75;
    for (let i = 0; i < 6; i++) {
      const x = 1.6 + i * 3.6;
      ventana('fondo', x, x + 2.4, y, y + 1.45, 16.4, {vidrio: VID, marco: MARCO, nx: 2});
    }
    caja(0.1, 23.94, y - 0.95, y - 0.8, 16.3, 16.46, 'concreto', GRIS2);
  }
  ventana('fondo', 5, 7.4, 1, 2.4, 16.4, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 15.5, 17.9, 1, 2.4, 16.4, {vidrio: VID, marco: MARCO, nx: 2});
  pano('fondo', 11.3, 12.5, 0, 2.3, 16.43, 'metal', 0x55585a);

  // ---------- the two lateral grey volumes ----------
  const ala = (x0, x1) => {
    const w = x1 - x0, xm = (x0 + x1) / 2, e = 0.7, c = 0.22;
    // storeys 2 and 3
    caja(x0 + 0.03, x1 - 0.03, 3.14, 3.22, 0.04, 1.45, 'liso', ROJO2);
    caja(x0, x1, 3.2, 8.75, 0.55, 1.5, 'concreto', GRIS);
    caja(x0, x1, 3.2, 4.3, 0, 0.6, 'concreto', GRIS);
    caja(x0, x0 + e, 4.3, 8.75, 0, 0.6, 'concreto', GRIS);
    caja(x1 - e, x1, 4.3, 8.75, 0, 0.6, 'concreto', GRIS);
    caja(xm - c, xm + c, 4.3, 8.75, 0, 0.6, 'concreto', GRIS);
    const vanos = [[x0 + e, xm - c], [xm + c, x1 - e]];
    for (const [a, b] of vanos) {
      const m = (a + b) / 2;
      caja(a, b, 6.1, 7.2, 0.25, 0.6, 'concreto', GRIS);
      caja(a, b, 7.2, 7.28, 0.12, 0.6, 'concreto', GRIS2);
      pano('frente', a, b, 6.7, 6.73, 0.24, 'liso', JUNTA);
      caja(m - 0.17, m + 0.17, 4.3, 7.0, 0.02, 0.6, 'concreto', GRIS);
      ventana('frente', a + 0.02, b - 0.02, 7.3, 8.7, 0.55, {vidrio: VID, marco: MARCO, nx: 2});
      for (const [p, q] of [[a, m - 0.17], [m + 0.17, b]]) {
        ventana('frente', p + 0.02, q - 0.02, 4.38, 6.08, 0.55, {vidrio: VID, marco: MARCO, nx: 2});
        caja(p, q, 4.3, 4.37, -0.05, 0.6, 'concreto', GRIS2);
        caja(p, q, 6.05, 6.1, 0.27, 0.6, 'liso', ROJO2);
      }
    }
    pano('frente', x0, x1, 3.93, 3.96, -0.01, 'liso', JUNTA);
    for (const y of [3.93, 6.7]) {
      pano('izq', 0, 1.1, y, y + 0.03, x0 - 0.01, 'liso', JUNTA);
      pano('der', 0, 1.4, y, y + 0.03, x1 + 0.01, 'liso', JUNTA);
    }
    pano('frente', x0, x0 + e, 6.7, 6.73, -0.01, 'liso', JUNTA);
    pano('frente', x1 - e, x1, 6.7, 6.73, -0.01, 'liso', JUNTA);

    // projecting grey band
    caja(x0 + 0.03, x1 - 0.03, 8.69, 8.77, -0.67, 0.5, 'liso', ROJO2);
    caja(x0, x1, 8.75, 10.3, -0.75, 1.5, 'concreto', GRIS);
    pano('frente', x0, x1, 9.45, 9.48, -0.76, 'liso', JUNTA);
    pano('izq', -0.75, 1.1, 9.45, 9.48, x0 - 0.01, 'liso', JUNTA);
    pano('der', -0.75, 1.4, 9.45, 9.48, x1 + 0.01, 'liso', JUNTA);
    caja(x0 + 0.5, x0 + 0.62, 9.12, 9.24, -0.87, -0.72, 'metal', 0x3a3a3a);

    // tall upper grey section
    caja(x0, x1, 10.3, 14.25, 0.1, 1.5, 'concreto', GRIS);
    caja(x0, x0 + 0.4, 10.3, 14.25, -0.6, 0.2, 'concreto', GRIS);
    caja(x1 - 0.4, x1, 10.3, 14.25, -0.6, 0.2, 'concreto', GRIS);
    caja(xm - 0.18, xm + 0.18, 10.3, 14.25, -0.6, 0.2, 'concreto', GRIS);
    for (const y of [11.6, 12.95]) {
      pano('izq', -0.6, 1.1, y, y + 0.03, x0 - 0.01, 'liso', JUNTA);
      pano('der', -0.6, 1.4, y, y + 0.03, x1 + 0.01, 'liso', JUNTA);
    }
    for (const [a, b] of [[x0 + 0.4, xm - 0.18], [xm + 0.18, x1 - 0.4]]) {
      ventana('frente', a, b, 10.32, 10.98, 0.1, {vidrio: VID, marco: MARCO, nx: 2});
      ventana('frente', a, b, 10.98, 12.55, 0.1, {vidrio: 0x56626a, marco: MARCO, nx: 4});
      ventana('frente', a, b, 12.55, 14.2, 0.1, {vidrio: VCLARO, marco: MARCO, nx: 2});
    }
  };
  ala(2.9, 9.8);
  ala(14.3, 21.2);

  // ---------- central bay ----------
  caja(9.8, 10.9, 2.7, 14.25, 0.2, 1.5, 'ladrillo', LAD);
  caja(13.2, 14.3, 2.7, 14.25, 0.2, 1.5, 'ladrillo', LAD);
  // recessed storey 2 window over the entrance
  ventana('frente', 11.2, 12.9, 3.9, 5.7, 1.4, {vidrio: VID, marco: MARCO, nx: 2});
  caja(10.9, 13.2, 2.7, 3.5, 1.1, 1.5, 'concreto', GRIS);
  aviso('frente', 11.75, 12.35, 2.95, 3.2, 1.08, '20', {fondo: GRIS, tinta: 0x222222});
  // grey hanging bay
  caja(10.93, 13.17, 5.94, 6.02, 0, 1.45, 'liso', ROJO2);
  caja(10.9, 13.2, 6, 9.15, 0.4, 1.5, 'concreto', GRIS);
  caja(10.9, 13.2, 6, 6.85, -0.05, 0.5, 'concreto', GRIS);
  caja(10.9, 13.2, 8.4, 9.15, 0.05, 0.5, 'concreto', GRIS);
  caja(11.88, 12.22, 6.0, 8.9, -0.15, 0.5, 'concreto', GRIS);
  pano('frente', 10.9, 11.88, 6.4, 6.43, -0.06, 'liso', JUNTA);
  pano('frente', 12.22, 13.2, 6.4, 6.43, -0.06, 'liso', JUNTA);
  ventana('frente', 10.95, 11.86, 6.88, 8.38, 0.4, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 12.24, 13.15, 6.88, 8.38, 0.4, {vidrio: VID, marco: MARCO, nx: 2});
  caja(10.9, 13.2, 9.15, 14.25, 0.5, 1.5, 'ladrillo', LAD);
  caja(10.9, 13.2, 9.12, 9.2, -0.02, 0.55, 'concreto', GRIS2);
  ventana('frente', 10.92, 13.18, 9.22, 11.35, 0.5, {vidrio: 0x56626a, marco: MARCO, nx: 2});
  // projecting red box
  caja(10.1, 13.7, 11.4, 13.0, -1.0, 1.45, 'concreto', ROJO);
  caja(10.13, 13.67, 11.35, 11.42, -0.96, 0.6, 'liso', ROJO2);
  pano('frente', 10.1, 13.7, 12.15, 12.18, -1.01, 'liso', ROJO2);
  caja(13.3, 13.42, 11.75, 11.87, -1.12, -0.97, 'metal', 0x3a3a3a);
  ventana('frente', 10.92, 13.18, 13.02, 14.15, 0.5, {vidrio: VID, marco: MARCO, nx: 3});

  // ---------- red crowning frame ----------
  caja(2.93, 21.17, 14.17, 14.27, -1.15, 1.45, 'liso', ROJO2);
  caja(2.9, 21.2, 14.25, 15.6, -1.25, 1.5, 'concreto', ROJO);
  caja(2.9, 21.2, 19.7, 21.0, -1.25, 1.5, 'concreto', ROJO);
  caja(2.9, 3.7, 15.6, 19.7, -1.25, 1.5, 'concreto', ROJO);
  caja(20.4, 21.2, 15.6, 19.7, -1.25, 1.5, 'concreto', ROJO);
  pano('frente', 2.9, 21.2, 14.95, 14.98, -1.26, 'liso', ROJO2);
  for (const y of [14.95, 17.6, 19.8]) {
    pano('izq', -1.25, 1.1, y, y + 0.03, 2.89, 'liso', ROJO2);
    pano('der', -1.25, 1.4, y, y + 0.03, 21.21, 'liso', ROJO2);
  }
  caja(4.2, 4.32, 14.55, 14.67, -1.37, -1.22, 'metal', 0x3a3a3a);
  caja(20.1, 20.22, 14.55, 14.67, -1.37, -1.22, 'metal', 0x3a3a3a);
  // recessed top storeys
  caja(3.7, 20.4, 15.6, 19.7, 0, 1.5, 'ladrillo', LAD);
  for (const x of [6.35, 9.4, 14.7, 17.75]) {
    caja(x - 0.17, x + 0.17, 15.6, 19.7, -0.8, 0.1, 'concreto', GRIS);
  }
  for (const [a, b] of [[3.72, 6.18], [6.52, 9.23], [11.0, 13.4], [14.87, 17.58], [17.92, 20.38]]) {
    ventana('frente', a, b, 15.62, 16.3, 0, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('frente', a, b, 16.3, 17.9, 0, {vidrio: 0x56626a, marco: MARCO, nx: 4});
    ventana('frente', a, b, 17.9, 19.65, 0, {vidrio: VCLARO, marco: MARCO, nx: 2});
  }
  baranda('frente', 3.7, 20.4, 15.6, -0.95, {alto: 0.5, color: MARCO, cada: 1.2});

  // ---------- garage gates ----------
  const porton = (x0, x1, n) => {
    pano('frente', x0, x1, 0, 3.12, 1.37, 'liso', OSC);
    for (let i = 0; i < 9; i++) {
      const y = 0.22 + i * 0.2;
      caja(x0, x1, y, y + 0.035, 1.32, 1.42, 'metal', METAL);
    }
    for (let i = 0; i < 4; i++) {
      const y = 2.3 + i * 0.19;
      caja(x0, x1, y, y + 0.035, 1.32, 1.42, 'metal', METAL);
    }
    caja(x0, x1, 2.03, 2.15, 1.25, 1.42, 'metal', METAL);
    caja(x0, x1, 3.02, 3.14, 1.25, 1.42, 'metal', METAL);
    caja(x0, x1, 0, 0.1, 1.25, 1.42, 'metal', METAL);
    for (let i = 0; i <= n; i++) {
      const x = x0 + 0.05 + (x1 - x0 - 0.1) * i / n;
      caja(x - 0.05, x + 0.05, 0, 3.12, 1.24, 1.42, 'metal', METAL);
    }
  };
  porton(3.1, 9.3, 5);
  porton(14.5, 20.1, 5);
  aviso('frente', 4.5, 5.4, 1.2, 1.85, 1.22, 'ZONA EXCLUSIVA PARA DESCARGUE', {fondo: 0x2277b8, tinta: 0xffffff});
  aviso('frente', 7.15, 7.75, 1.15, 1.5, 1.22, 'PUERTA ELECTRICA', {fondo: 0xe0a92c, tinta: 0x222222});
  aviso('frente', 16.3, 16.9, 1.25, 1.55, 1.22, 'PUERTA ELECTRICA', {fondo: 0xe0a92c, tinta: 0x222222});

  // ---------- entrance ----------
  caja(9.4, 10.9, 0, 2.75, 0.8, 1.5, 'ladrillo', LAD);
  caja(13.2, 14.4, 0, 2.75, 0.8, 1.5, 'ladrillo', LAD);
  ventana('frente', 10.92, 13.18, 0.5, 2.68, 1.4, {vidrio: 0x1d2226, marco: 0x3c3f41, nx: 3});
  for (let i = 0; i < 14; i++) {
    const x = 11.02 + i * 0.158;
    caja(x, x + 0.025, 0.5, 2.7, 1.27, 1.3, 'metal', 0x4a4d50);
  }
  caja(10.9, 13.2, 1.45, 1.52, 1.26, 1.42, 'metal', 0x4a4d50);
  aviso('frente', 11.8, 12.15, 2.35, 2.55, 1.24, '20', {fondo: 0xe8e8e0, tinta: 0x222222});
  caja(13.5, 13.75, 1.35, 1.6, 0.74, 0.85, 'metal', 0xb5b7b8);
  // brick-coloured steps
  caja(9.45, 14.45, 0, 0.17, -1.2, 1.4, 'concreto', 0xa87468);
  caja(9.8, 14.1, 0.17, 0.34, -0.8, 1.4, 'concreto', 0xb07c70);
  caja(10.15, 13.75, 0.34, 0.5, -0.4, 1.4, 'concreto', 0xa87468);
  techo(11.0, 13.1, 0.1, 1.2, 0.51, 'liso', 0x2c2c2e);
}
