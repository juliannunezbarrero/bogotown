export const medidas = { ancho: 11.7, fondo: 31.0, alto: 12.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe8e8e5, CO = 0x99948b, CO2 = 0x7d7a74, OSC = 0x24272a;
  const VID = 0x3b484e, VCL = 0x7f958f, VERDE = 0xa9beb4, LAD = 0x96523b, ROJO = 0xd23a30, NAR = 0xe0512f;
  const X0 = 0.8, X1 = 11.3;

  // ---------- Main volumes ----------
  caja(X0, X1, 0, 4.0, 0.6, 30.8, 'concreto', CO);
  caja(X0, X1, 4.0, 7.65, 0.4, 30.8, 'concreto', CO);
  caja(1.3, 11.0, 7.6, 10.6, 2.4, 24, 'concreto', CO2);
  // white upper crown
  caja(X0, X1, 10.5, 11.6, 1.6, 24.3, 'liso', BL);
  caja(X0, X1, 11.55, 12, 1.6, 1.8, 'liso', BL);
  caja(X0, X1, 11.55, 12, 24.1, 24.3, 'liso', BL);
  caja(X0, X0 + 0.2, 11.55, 12, 1.8, 24.1, 'liso', BL);
  caja(X1 - 0.2, X1, 11.55, 12, 1.8, 24.1, 'liso', BL);
  techo(1.0, 11.1, 1.8, 24.1, 11.63, 'concreto', 0x85837e);

  // projecting slabs
  caja(0.6, 11.25, 3.95, 4.35, -0.4, 8.0, 'concreto', 0x8b867e);
  caja(0.6, 11.25, 7.45, 7.85, -1.0, 8.0, 'concreto', 0xa39e95);

  // white wall at the right end and brick party pillar
  caja(10.85, 11.35, 0, 10.6, 0.0, 3.0, 'liso', BL);
  caja(11.35, 11.65, 0, 10.2, 0.25, 2.2, 'ladrillo', LAD);

  // third floor white parapet and tall corner block
  caja(0.6, 3.2, 7.8, 10.2, 0.2, 2.45, 'liso', BL);
  caja(0.6, 0.85, 7.8, 9.0, 2.4, 8.0, 'liso', BL);
  caja(0.6, 1.4, 7.8, 9.0, 7.8, 8.0, 'liso', BL);

  // ---------- Ground floor, front ----------
  ventana('frente', 1.25, 6.0, 0.35, 3.0, 0.6, {vidrio: VID, marco: OSC, nx: 4, ny: 1});
  ventana('frente', 6.05, 7.95, 0.05, 3.0, 0.6, {vidrio: VID, marco: OSC, nx: 2, ny: 1, grosor: 0.09});
  ventana('frente', 8.0, 10.8, 0.15, 3.0, 0.6, {vidrio: VID, marco: OSC, nx: 3, ny: 1});
  ventana('frente', 1.25, 10.8, 3.05, 3.92, 0.6, {vidrio: VERDE, marco: 0x59635f, nx: 9, ny: 1});
  caja(6.88, 6.92, 0.9, 1.8, 0.45, 0.62, 'metal', 0xc4c7c8);
  caja(7.08, 7.12, 0.9, 1.8, 0.45, 0.62, 'metal', 0xc4c7c8);
  caja(0.9, 5.9, 0, 0.35, -0.1, 0.62, 'ladrillo', LAD);
  caja(5.9, 8.1, 0, 0.06, 0.0, 0.62, 'concreto', CO);

  // ---------- Second floor, front ----------
  ventana('frente', 1.15, 10.8, 4.4, 7.42, 0.4, {vidrio: VID, marco: OSC, nx: 8, ny: 1});
  caja(3.05, 3.2, 4.35, 7.45, 0.2, 0.42, 'metal', OSC);
  caja(7.4, 7.55, 4.35, 7.45, 0.2, 0.42, 'metal', OSC);

  // large black slatted sign RUNNING BALBOA
  caja(3.1, 7.3, 4.2, 7.8, -1.2, -0.95, 'liso', 0x202124);
  for (let i = 0; i < 27; i++) {
    const x = 3.18 + i * 0.152;
    pano('frente', x, x + 0.045, 4.25, 7.75, -1.21, 'liso', 0x34363a);
  }
  aviso('frente', 4.75, 7.1, 5.45, 5.95, -1.235, 'RUNNING', {fondo: 0x202124, tinta: 0xf2f2f2});
  aviso('frente', 4.75, 7.1, 4.75, 5.45, -1.235, 'BALBOA', {fondo: 0x202124, tinta: 0xffffff});

  // stylised runner logo
  const corredor = (x, y, s, z, col) => {
    const q = (a, b, c, d) => cuad(
      [x + a[0] * s, y + a[1] * s, z], [x + b[0] * s, y + b[1] * s, z],
      [x + c[0] * s, y + c[1] * s, z], [x + d[0] * s, y + d[1] * s, z], 'liso', col);
    q([0.42, 0.84], [0.58, 0.84], [0.58, 1.0], [0.42, 1.0]);
    q([0.3, 0.42], [0.52, 0.42], [0.62, 0.8], [0.36, 0.8]);
    q([0.55, 0.68], [0.9, 0.52], [0.94, 0.62], [0.6, 0.8]);
    q([0.36, 0.8], [0.05, 0.64], [0.1, 0.54], [0.38, 0.68]);
    q([0.38, 0.46], [0.52, 0.42], [0.82, 0.08], [0.66, 0.04]);
    q([0.3, 0.46], [0.44, 0.42], [0.2, 0.0], [0.05, 0.05]);
  };
  corredor(3.4, 4.75, 1.45, -1.235, ROJO);
  corredor(1.35, 8.35, 1.45, 0.175, NAR);

  // ---------- Third floor, front: terrace ----------
  ventana('frente', 3.3, 10.8, 7.9, 10.4, 2.4, {vidrio: 0x333d43, marco: OSC, nx: 6, ny: 1});
  baranda('frente', 0.65, 11.2, 7.85, -0.92, {alto: 1.05, color: 0xb5babb, vidrio: 0xa9b9bd});
  baranda('izq', -0.92, 0.2, 7.85, 0.68, {alto: 1.05, color: 0xb5babb, vidrio: 0xa9b9bd});
  baranda('der', -0.92, 0.0, 7.85, 11.18, {alto: 1.05, color: 0xb5babb, vidrio: 0xa9b9bd});

  // Orangetheory Fitness sign, in front of the white crown
  caja(4.7, 9.5, 10.2, 11.9, 1.1, 1.65, 'liso', 0xf0f0ee);
  aviso('frente', 4.85, 9.35, 10.85, 11.75, 1.075, 'orangetheory', {fondo: 0xf0f0ee, tinta: ROJO});
  aviso('frente', 6.2, 9.2, 10.32, 10.82, 1.075, 'F I T N E S S', {fondo: 0xf0f0ee, tinta: 0x2c2c2e});

  // ---------- Exposed left side ----------
  ventana('izq', 1.0, 2.5, 0.1, 3.0, X0, {vidrio: VID, marco: OSC, nx: 2, ny: 1});
  ventana('izq', 2.6, 4.2, 0.05, 3.0, X0, {vidrio: 0x2b3439, marco: OSC, nx: 2, ny: 1, grosor: 0.1});
  ventana('izq', 1.0, 4.2, 3.05, 3.9, X0, {vidrio: VCL, marco: OSC, nx: 4, ny: 1});
  caja(0.68, 0.82, 0, 2.6, 4.35, 8.0, 'ladrillo', LAD);
  ventana('izq', 4.4, 7.9, 2.7, 3.9, X0, {vidrio: VID, marco: OSC, nx: 4, ny: 1});
  // entrance banners
  caja(0.66, 0.82, 2.3, 3.4, 1.1, 2.4, 'liso', 0xf1f1ef);
  aviso('izq', 1.15, 2.35, 2.35, 2.75, 0.635, 'orangetheory', {fondo: 0xf1f1ef, tinta: NAR});
  pano('izq', 1.55, 1.95, 2.85, 3.25, 0.635, 'liso', NAR);
  caja(0.68, 0.82, 0.5, 3.0, 4.2, 4.6, 'liso', 0x1d2430);

  // second floor: large five-pane window
  ventana('izq', 0.95, 7.85, 4.45, 7.4, X0, {vidrio: VID, marco: OSC, nx: 5, ny: 1});
  // third floor: recessed horizontal strip
  ventana('izq', 2.6, 8.0, 8.7, 10.4, 1.3, {vidrio: 0x333d43, marco: OSC, nx: 5, ny: 1});
  rejilla(9, 23.5, 8.9, 10.3, 5, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 1.3, {vidrio: VID, marco: OSC, nx: 2, ny: 1});
    ventana('der', a0, a1, y0, y1, 11.0, {vidrio: VID, marco: OSC, nx: 2, ny: 1});
  }, {margenX: 0.4, margenY: 0.05});

  // ---------- Party walls ----------
  pano('izq', 8.3, 30.7, 0, 7.6, 0.78, 'ladrillo', LAD);
  pano('der', 3.0, 30.7, 0, 7.6, 11.32, 'ladrillo', LAD);

  // ---------- Back ----------
  rejilla(1.2, 10.9, 4.7, 7.0, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 30.8, {vidrio: VID, marco: OSC, nx: 2, ny: 1});
  }, {margenX: 0.25, margenY: 0.05});
  ventana('fondo', 1.6, 5.2, 0.9, 3.2, 30.8, {vidrio: VID, marco: OSC, nx: 3, ny: 1});
  ventana('fondo', 8.6, 9.8, 0.05, 2.4, 30.8, {vidrio: 0x2b3439, marco: OSC});
  ventana('fondo', 2.2, 10.1, 7.9, 10.2, 24, {vidrio: VID, marco: OSC, nx: 5, ny: 1});
  // parapet of the rear terrace
  caja(X0, X1, 7.6, 8.5, 30.6, 30.8, 'liso', BL);
  caja(X0, X0 + 0.2, 7.6, 8.5, 24, 30.6, 'liso', BL);
  caja(X1 - 0.2, X1, 7.6, 8.5, 24, 30.6, 'liso', BL);
  techo(1.0, 11.1, 24.0, 30.6, 7.68, 'concreto', 0x8a8780);

  // ---------- Rooftop equipment ----------
  caja(3.0, 4.6, 11.6, 12.35, 12, 13.4, 'metal', 0xa9adad);
  caja(5.2, 6.8, 11.6, 12.35, 12, 13.4, 'metal', 0xa9adad);
  caja(7.6, 9.6, 11.6, 12.4, 17, 20, 'concreto', 0xb3b0a9);
  caja(3.4, 4.6, 11.6, 11.85, 6, 8, 'vidrio', VCL);
}
