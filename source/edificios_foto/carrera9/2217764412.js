export const medidas = { ancho: 8.0, fondo: 17.1, alto: 14.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe4e4df, BL2 = 0xd3d4cf, LAD = 0x94674f, VID = 0x71818a, MARCO = 0xeeeeea;
  const GRIS = 0x9b9b95, OSC = 0x33383b;
  const H = 12.1;

  // ---------- main volumes (following the lot outline) ----------
  caja(2.5, 8.0, 0, H, 0.25, 17.1, 'liso', BL);
  caja(1.7, 2.5, 0, H, 0.25, 9.5, 'liso', BL);
  caja(0.05, 1.7, 0, H, 3.7, 9.5, 'liso', BL);
  caja(0.12, 2.5, 0, H, 10.8, 17.1, 'liso', BL);
  techo(2.55, 7.95, 0.4, 17.0, H + 0.02, 'concreto', GRIS);
  techo(0.2, 2.5, 3.8, 9.4, H + 0.02, 'concreto', GRIS);
  techo(0.2, 2.5, 10.9, 17.0, H + 0.02, 'concreto', GRIS);

  // ---------- main facade: white frame with brick bands ----------
  const bays = [[1.95, 4.75], [5.0, 7.8]];
  caja(1.7, 1.95, 0, 12.35, 0, 0.25, 'liso', BL);
  caja(4.75, 5.0, 0, 12.75, 0, 0.25, 'liso', BL);
  caja(7.8, 8.0, 0, 12.35, 0, 0.25, 'liso', BL);

  const sills = [4.15, 7.0, 9.85];
  for (const [a, b] of bays) {
    for (const s of sills) {
      caja(a, b, s - 1.25, s - 1.1, 0.03, 0.25, 'liso', BL);      // slab edge
      caja(a, b, s - 1.1, s - 0.12, 0.09, 0.25, 'ladrillo', LAD); // brick spandrel
      caja(a, b, s - 0.12, s, 0.03, 0.25, 'liso', BL);            // sill
      // low fixed row and tall sliding row
      ventana('frente', a + 0.03, b - 0.03, s, s + 0.42, 0.25,
        {vidrio: VID, marco: MARCO, grosor: 0.05, nx: 2});
      ventana('frente', a + 0.03, b - 0.03, s + 0.42, s + 1.4, 0.25,
        {vidrio: VID, marco: MARCO, grosor: 0.06, nx: 3});
      // pale curtains behind part of the glazing
      pano('frente', a + 0.12, a + 0.55, s + 0.5, s + 1.32, 0.235, 'vidrio', 0xb9bebb);
    }
    caja(a, b, 11.25, 11.4, 0.03, 0.25, 'liso', BL);
    caja(a, b, 11.4, 12.05, 0.09, 0.25, 'ladrillo', LAD);
    caja(a, b, 12.05, 12.3, 0.03, 0.25, 'liso', BL);
    baranda('frente', a, b, 12.3, 0.14, {alto: 0.6, color: 0xdcdcd8, cada: 0.7});
  }
  aviso('frente', 6.1, 7.4, 7.55, 8.3, 0.17, 'VENDE', {fondo: 0xf0eeea, tinta: 0xc8232b});

  // ---------- ground floor ----------
  // left bay: white wall with a high strip window
  caja(1.95, 4.75, 0, 2.05, 0.09, 0.25, 'liso', BL);
  caja(1.95, 4.75, 2.65, 2.9, 0.09, 0.25, 'liso', BL);
  ventana('frente', 2.0, 4.7, 2.05, 2.65, 0.25, {vidrio: 0x59666c, marco: MARCO, nx: 4});
  // garden planter in front
  caja(1.75, 4.7, 0, 0.55, -0.8, 0.09, 'liso', BL2);
  techo(1.85, 4.6, -0.7, 0.05, 0.56, 'liso', 0x6d7440);

  // right bay: white garage door, solid below and with vertical grille above
  pano('frente', 5.0, 7.8, 0.05, 2.65, 0.235, 'liso', OSC);
  caja(5.0, 7.8, 2.6, 2.9, 0.05, 0.25, 'liso', BL);
  caja(5.0, 7.8, 0, 1.15, 0.12, 0.25, 'metal', 0xe6e6e2);
  caja(5.0, 7.8, 2.42, 2.6, 0.12, 0.25, 'metal', 0xe6e6e2);
  for (let i = 0; i <= 20; i++) {
    const x = 5.02 + i * 0.135;
    caja(x, x + 0.055, 1.15, 2.42, 0.14, 0.2, 'metal', 0xf0f0ec);
  }
  for (let i = 1; i < 3; i++) {
    const x = 5.0 + i * 2.8 / 3;
    pano('frente', x - 0.012, x + 0.012, 0.05, 1.12, 0.112, 'liso', 0x8b8d8b);
  }

  // ---------- recessed entrance and balcony strip on the left ----------
  caja(0.05, 0.2, 0, H, 2.55, 3.7, 'liso', BL);
  caja(0.2, 1.7, 0, 0.16, 2.55, 3.7, 'concreto', GRIS);
  pano('frente', 0.3, 1.6, 0.16, 2.6, 3.68, 'liso', 0x55504a);
  ventana('frente', 0.4, 1.5, 0.16, 2.45, 3.68, {vidrio: 0x3b474d, marco: 0xd8d8d3, nx: 2});
  for (const s of sills) {
    const f = s - 1.1;
    caja(0.2, 1.7, f - 0.2, f, 2.55, 3.7, 'liso', BL);
    ventana('frente', 0.35, 1.55, f + 0.05, f + 2.2, 3.7, {vidrio: VID, marco: MARCO, nx: 2});
    caja(0.2, 1.7, f, f + 0.32, 2.58, 2.7, 'ladrillo', LAD);
    baranda('frente', 0.2, 1.7, f + 0.32, 2.64, {alto: 0.65, color: 0xeeeeea, cada: 0.16});
  }
  // tall white vertical screen on the upper floors
  for (let i = 0; i < 5; i++) {
    const x = 0.24 + i * 0.16;
    caja(x, x + 0.045, 5.9, 11.4, 2.57, 2.62, 'metal', 0xeeeeea);
  }
  caja(0.2, 1.7, 11.4, H, 2.55, 3.7, 'ladrillo', LAD);
  caja(0.05, 1.7, H, 12.3, 2.55, 2.75, 'liso', BL);

  // ---------- roof parapets ----------
  caja(7.85, 8.0, H, 12.45, 0.25, 17.1, 'liso', BL);
  caja(0.05, 0.2, H, 12.45, 2.75, 9.5, 'liso', BL);
  caja(0.12, 0.27, H, 12.45, 10.8, 17.1, 'liso', BL);
  caja(0.27, 7.85, H, 12.45, 16.95, 17.1, 'liso', BL);
  caja(0.2, 2.5, H, 12.45, 9.35, 9.5, 'liso', BL);
  caja(0.27, 2.5, H, 12.45, 10.8, 10.95, 'liso', BL);
  caja(2.5, 2.65, H, 12.45, 9.35, 10.95, 'liso', BL);
  caja(1.7, 1.85, H, 12.45, 0.25, 2.75, 'liso', BL);

  // ---------- set-back penthouse ----------
  caja(2.7, 7.6, H, 14.3, 2.8, 9.2, 'liso', BL);
  caja(2.5, 7.8, 14.3, 14.45, 2.3, 9.4, 'liso', BL2);
  techo(2.6, 7.7, 2.4, 9.3, 14.46, 'concreto', GRIS);
  ventana('frente', 2.9, 5.0, 12.3, 14.1, 2.8, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('frente', 5.25, 7.4, 12.3, 14.1, 2.8, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('izq', 4.0, 6.0, 12.9, 14.0, 2.7, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 3.6, 6.6, 12.9, 14.0, 9.2, {vidrio: VID, marco: MARCO, nx: 3});
  // water tank housing and chimney
  caja(5.6, 7.2, 14.45, 14.9, 6.2, 8.4, 'concreto', 0xb5b3aa);
  caja(3.2, 3.7, 14.45, 14.85, 7.6, 8.1, 'ladrillo', LAD);

  // ---------- light well ----------
  for (const s of [1.3, ...sills]) {
    ventana('izq', 9.75, 10.55, s, s + 1.2, 2.5, {vidrio: VID, marco: MARCO});
  }

  // ---------- back facade ----------
  for (const s of sills) {
    pano('fondo', 0.4, 7.7, s - 1.1, s - 0.12, 17.09 + 0.01, 'ladrillo', LAD);
  }
  for (const s of [1.3, ...sills]) {
    rejilla(0.4, 7.7, s, s + 1.35, 3, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 17.04, {vidrio: VID, marco: MARCO, nx: 2});
    }, {margenX: 0.25, margenY: 0});
  }
}
