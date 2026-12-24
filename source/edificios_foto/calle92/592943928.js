export const medidas = { ancho: 14.2, fondo: 31.6, alto: 13.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe9e8e4, BL2 = 0xdedcd6, LOSA = 0xd3d1ca, SUCIO = 0xa9a69e;
  const MAD = 0x66503f, VID = 0x5d6c74, GRIS = 0x9a9d9c, OSC = 0x2b2d30, JUNTA = 0xb9b7b0;
  const pisos = [1.85, 4.35, 6.85, 9.35];

  // ---------- main volumes ----------
  caja(0.8, 13, 0, 9.35, 1.6, 9.2, 'liso', BL);
  caja(0.8, 9.4, 9.35, 11.9, 1.6, 9.2, 'liso', BL);
  caja(9.4, 13, 9.35, 11.9, 5, 9.2, 'liso', BL);
  caja(1.6, 12.2, 0, 11.9, 9.2, 21.8, 'liso', BL);
  caja(0.8, 12.2, 0, 11.9, 21.8, 30.8, 'liso', BL);

  // ---------- main facade: left pier and window column ----------
  caja(0.8, 2.3, 0, 11.9, 1.2, 1.6, 'liso', BL);
  const antepechos = [[0, 2.85], [4.1, 5.35], [6.6, 7.85], [9.1, 10.35], [11.6, 11.9]];
  for (const [a, b] of antepechos) {
    caja(2.3, 5.3, a, b, 1.27, 1.6, 'liso', BL);
    if (b < 11) caja(2.3, 5.3, b - 0.08, b, 1.17, 1.27, 'concreto', SUCIO);
  }
  for (let i = 0; i < 4; i++) {
    const y = 2.85 + i * 2.5;
    ventana('frente', 2.35, 4.0, y, y + 1.25, 1.6, {vidrio: VID, marco: MAD, nx: 2});
    ventana('frente', 4.1, 5.25, y, y + 1.25, 1.6, {vidrio: VID, marco: MAD});
  }

  // ---------- projecting central bay ----------
  caja(5.3, 9.4, 0, 1.85, 1.2, 1.6, 'liso', BL);
  caja(5.3, 9.4, 1.85, 11.9, 0.75, 1.6, 'liso', BL2);
  for (let i = 0; i < 4; i++) {
    const f = pisos[i];
    // white parapet band
    caja(5.3, 9.4, f - 0.15, f + 1.12, 0.52, 0.75, 'liso', BL);
    const y0 = f + 1.12, y1 = i === 3 ? 11.9 : f + 2.35;
    if (i === 3) {
      // corrugated grey enclosure on the top floor
      pano('frente', 5.3, 9.4, y0, y1, 0.72, 'metal', GRIS);
      caja(5.3, 9.4, y0, y1, 0.7, 0.75, 'metal', GRIS);
      for (let k = 0; k < 20; k++) {
        const x = 5.32 + k * 0.205;
        caja(x, x + 0.09, y0, y1, 0.63, 0.7, 'metal', 0xb0b2af);
      }
    } else {
      ventana('frente', 5.35, 9.35, y0, y1, 0.75, {vidrio: 0x87928f, marco: GRIS, nx: 5});
    }
    ventana('izq', 0.82, 1.2, y0, y1 - 0.05, 5.3, {vidrio: VID, marco: GRIS, grosor: 0.05});
  }

  // ---------- blank right wall and top corner terrace ----------
  caja(9.4, 13, 0, 10.3, 1.2, 1.6, 'liso', BL);
  caja(12.8, 13, 9.35, 10.3, 1.6, 5, 'liso', BL);
  baranda('frente', 9.45, 12.95, 10.3, 1.3, {alto: 0.4, color: OSC, cada: 0.35});
  baranda('der', 1.35, 4.95, 10.3, 12.9, {alto: 0.4, color: OSC, cada: 0.35});
  techo(9.4, 12.8, 1.6, 5, 9.37, 'concreto', 0xa39a8c);
  ventana('frente', 9.7, 12.7, 9.42, 11.6, 5, {vidrio: VID, marco: MAD, nx: 3});
  ventana('der', 2.1, 4.6, 9.42, 11.6, 9.4, {vidrio: VID, marco: MAD, nx: 2});
  // small wall lamp
  caja(11.05, 11.2, 9.0, 9.3, 1.08, 1.2, 'metal', OSC);

  // horizontal joints of the ground floor cladding
  for (let k = 1; k <= 4; k++) {
    const y = k * 0.55;
    caja(5.3, 13, y, y + 0.03, 1.18, 1.2, 'liso', JUNTA);
    caja(13, 13.02, y, y + 0.03, 1.2, 5.6, 'liso', JUNTA);
  }

  // ---------- right side, front part ----------
  ventana('der', 6, 8.6, 2.2, 4.1, 13, {vidrio: VID, marco: MAD, nx: 3});
  for (let i = 1; i < 4; i++) {
    const f = pisos[i];
    ventana('der', 6.4, 8.4, f + 1, f + 2.25, 13, {vidrio: VID, marco: MAD, nx: 2});
  }

  // ---------- right side: long balconies with white parapets ----------
  caja(12.2, 13.5, 0, 11.9, 19.6, 22.4, 'liso', BL);
  const tramos = [[9.2, 19.6], [22.4, 30.8]];
  for (const [za, zb] of tramos) {
    caja(12.2, 13.2, 0, 1.6, za, zb, 'liso', BL2);
    for (let i = 0; i < 4; i++) {
      const f = pisos[i];
      caja(12.2, 13.7, f - 0.25, f, za, zb, 'liso', BL);
      caja(13.55, 13.7, f, f + 0.9, za, zb, 'liso', BL);
      caja(12.2, 13.55, f, f + 0.9, za, za + 0.15, 'liso', BL);
      caja(12.2, 13.55, f, f + 0.9, zb - 0.15, zb, 'liso', BL);
      const n = 3, paso = (zb - za - 0.6) / n;
      for (let k = 0; k < n; k++) {
        const z = za + 0.3 + k * paso;
        ventana('der', z + 0.2, z + paso - 0.2, f + 0.05, f + 2.2, 12.2, {vidrio: VID, marco: MAD, nx: 2});
      }
    }
    // dividing wall between flats
    const zm = (za + zb) / 2;
    caja(12.2, 13.5, 1.6, 11.9, zm - 0.08, zm + 0.08, 'liso', BL2);
  }
  // entrance on the right side
  caja(13.5, 13.56, 0, 2.3, 20.2, 21.8, 'metal', MAD);
  ventana('der', 20.3, 21.7, 0.1, 2.2, 13.56, {vidrio: VID, marco: OSC, nx: 2});
  caja(13.5, 14.15, 2.4, 2.55, 19.9, 22.1, 'concreto', LOSA);

  // ---------- left side ----------
  for (let i = 0; i < 4; i++) {
    const f = pisos[i];
    // almost blank front section with one narrow window per floor
    ventana('izq', 5.4, 6.0, f + 0.9, f + 2.2, 0.8, {vidrio: VID, marco: MAD});
    // light well
    ventana('izq', 10.2, 12.4, f + 1, f + 2.25, 1.6, {vidrio: VID, marco: MAD, nx: 2});
    ventana('izq', 14.6, 15.8, f + 1.2, f + 2.25, 1.6, {vidrio: VID, marco: MAD});
    ventana('izq', 18.2, 20.4, f + 1, f + 2.25, 1.6, {vidrio: VID, marco: MAD, nx: 2});
    // rear section
    ventana('izq', 25.4, 27.2, f + 1, f + 2.25, 0.8, {vidrio: VID, marco: MAD, nx: 2});
  }

  // ---------- back ----------
  rejilla(1.2, 11.8, 1.85, 11.85, 3, 4, (a0, a1, y0) => {
    ventana('fondo', a0 + 0.5, a1 - 0.5, y0 + 1, y0 + 2.25, 30.8, {vidrio: VID, marco: MAD, nx: 3});
  });

  // ---------- thick overhanging roof slab ----------
  const Y0 = 11.9, Y1 = 12.6, Y2 = 13.02, Y3 = 13.1;
  caja(0, 14.2, Y0, Y1, 0, 9.2, 'concreto', LOSA);
  caja(1.6, 14.2, Y0, Y1, 9.2, 21.8, 'concreto', LOSA);
  caja(0, 14.2, Y0, Y1, 21.8, 31.6, 'concreto', LOSA);
  const borde = (x0, x1, z0, z1) => {
    caja(x0, x1, Y1, Y2, z0, z1, 'concreto', LOSA);
    caja(x0, x1, Y2, Y3, z0, z1, 'concreto', SUCIO);
  };
  borde(0, 14.2, 0, 0.25);
  borde(13.95, 14.2, 0.25, 31.35);
  borde(0, 14.2, 31.35, 31.6);
  borde(0, 0.25, 0.25, 9.2);
  borde(0.25, 1.85, 8.95, 9.2);
  borde(1.6, 1.85, 9.2, 21.8);
  borde(0.25, 1.85, 21.8, 22.05);
  borde(0, 0.25, 21.8, 31.35);
  // roof finish and low skylights
  techo(0.25, 13.95, 0.25, 8.95, Y1 + 0.02, 'concreto', 0x8f8c85);
  techo(1.85, 13.95, 8.95, 22.05, Y1 + 0.02, 'concreto', 0x8f8c85);
  techo(0.25, 13.95, 22.05, 31.35, Y1 + 0.02, 'concreto', 0x8f8c85);
  for (const z of [11, 17, 25]) {
    caja(6, 8.2, Y1, 12.95, z, z + 1.8, 'concreto', LOSA);
    techo(6.15, 8.05, z + 0.15, z + 1.65, 12.97, 'vidrio', VID);
  }
}
