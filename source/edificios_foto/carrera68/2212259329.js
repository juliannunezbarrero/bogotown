export const medidas = { ancho: 13.2, fondo: 9.7, alto: 4.85 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xc23a44, ROJO2 = 0xa8303a, GRIS = 0xb3afa9, BLANCO = 0xe6e5e2;
  const NEGRO = 0x24262a, VID = 0x46545e, LOSA = 0x8b8a86, LETRA = 0xe4e2de;

  // Red fascia / parapet ring around a roof
  function anillo(x0, x1, z0, z1, y0, y1, g) {
    caja(x0, x1, y0, y1, z0, z0 + g, 'liso', ROJO);
    caja(x0, x1, y0, y1, z1 - g, z1, 'liso', ROJO);
    caja(x0, x0 + g, y0, y1, z0 + g, z1 - g, 'liso', ROJO);
    caja(x1 - g, x1, y0, y1, z0 + g, z1 - g, 'liso', ROJO);
  }

  // ---------- LEFT PAVILION: glazed sales room ----------
  caja(2.2, 4.5, 0, 3.12, 0.35, 3.8, 'liso', NEGRO);
  caja(2.2, 4.6, 0, 3.12, 3.8, 7.15, 'concreto', GRIS);
  // roof slab, its underside is the soffit of the overhang
  caja(2.15, 4.85, 3.13, 4.2, 0.05, 7.15, 'liso', LOSA);
  anillo(2.1, 4.9, 0, 7.2, 3.1, 4.5, 0.15);
  // white base under the glass
  caja(2.2, 4.54, 0, 0.35, 0.29, 0.36, 'liso', BLANCO);
  caja(4.49, 4.56, 0, 0.2, 0.29, 3.8, 'liso', NEGRO);

  // front glazing: tall panes with transom lights
  const nf = 4, wf = (4.5 - 2.2) / nf;
  for (let i = 0; i < nf; i++) {
    const a = 2.2 + i * wf;
    ventana('frente', a, a + wf, 0.35, 2.55, 0.35, {vidrio: VID, marco: NEGRO, grosor: 0.05});
    ventana('frente', a, a + wf, 2.55, 3.1, 0.35, {vidrio: 0x66747d, marco: NEGRO, grosor: 0.05});
  }
  // right side glazing
  const ns = 5, ws = (3.8 - 0.35) / ns;
  for (let i = 0; i < ns; i++) {
    const a = 0.35 + i * ws;
    ventana('der', a, a + ws, 0.2, 2.55, 4.5, {vidrio: VID, marco: NEGRO, grosor: 0.05});
    ventana('der', a, a + ws, 2.55, 3.1, 4.5, {vidrio: 0x66747d, marco: NEGRO, grosor: 0.05});
  }
  // corner posts
  caja(4.42, 4.57, 0, 3.12, 0.28, 0.43, 'metal', NEGRO);
  caja(2.14, 2.26, 0, 3.12, 0.28, 0.42, 'metal', NEGRO);
  // white return wall between glazing and left wing
  caja(2.12, 2.21, 0, 3.12, 0.42, 2.05, 'liso', BLANCO);
  // red cladding dropping below the fascia on the solid part of the side
  caja(4.58, 4.88, 2.2, 3.12, 3.8, 7.15, 'liso', ROJO);

  // fascia panel joints
  pano('frente', 3.49, 3.505, 3.1, 4.5, -0.01, 'liso', ROJO2);
  pano('der', 2.42, 2.435, 3.1, 4.5, 4.91, 'liso', ROJO2);
  // signs
  aviso('frente', 2.25, 4.75, 3.5, 4.05, -0.03, 'SALA DE NEGOCIOS', {fondo: ROJO, tinta: LETRA});
  caja(4.88, 4.94, 3.15, 4.47, 0.1, 2.3, 'liso', 0xdcdad8);
  caja(4.93, 4.96, 3.45, 4.15, 0.25, 0.9, 'liso', 0x8f2a35);
  caja(4.95, 4.975, 3.58, 4.02, 0.38, 0.77, 'liso', 0xdcdad8);
  caja(4.97, 4.99, 3.58, 3.84, 0.5, 0.77, 'liso', 0x8f2a35);
  aviso('der', 1.0, 2.2, 3.55, 4.05, 4.955, 'OSPINAS', {fondo: 0xdcdad8, tinta: 0x55504f});
  aviso('der', 2.7, 6.7, 3.45, 4.15, 4.93, 'SALA DE VENTAS', {fondo: ROJO, tinta: LETRA});

  // ---------- LEFT WING: white wall with project logo ----------
  caja(0.2, 2.25, 0, 3.12, 2.0, 7.1, 'liso', BLANCO);
  caja(0.15, 2.2, 3.13, 4.2, 1.95, 7.1, 'liso', LOSA);
  anillo(0.1, 2.25, 1.9, 7.17, 3.1, 4.5, 0.15);
  caja(0.17, 2.12, 0, 0.3, 1.96, 2.01, 'liso', 0x3a3b3e);
  aviso('frente', 0.45, 1.9, 1.75, 2.25, 1.97, 'SALITRE', {fondo: BLANCO, tinta: 0xb02a38});
  aviso('frente', 0.55, 1.8, 1.42, 1.66, 1.97, 'APARTAMENTOS', {fondo: BLANCO, tinta: 0x2c3550});
  ventana('izq', 3.2, 4.2, 1.2, 2.4, 0.2, {vidrio: VID, marco: NEGRO, nx: 2});
  ventana('izq', 5.2, 6.2, 1.2, 2.4, 0.2, {vidrio: VID, marco: NEGRO, nx: 2});
  ventana('fondo', 0.7, 1.7, 1.6, 2.4, 7.1, {vidrio: VID, marco: NEGRO, nx: 2});

  // ---------- REAR SERVICE BLOCK of the pavilion ----------
  caja(2.45, 4.6, 0, 3.7, 7.1, 9.55, 'concreto', GRIS);
  anillo(2.4, 4.65, 7.1, 9.6, 2.7, 3.95, 0.12);
  ventana('fondo', 3.0, 4.0, 1.4, 2.3, 9.55, {vidrio: VID, marco: NEGRO, nx: 2});

  // ---------- LOW DARK LINK at the back of the courtyard ----------
  caja(4.55, 7.6, 0, 2.4, 8.3, 9.5, 'liso', 0x34363b);
  caja(4.6, 7.55, 2.38, 2.48, 8.24, 9.55, 'metal', NEGRO);
  aviso('frente', 4.9, 7.2, 1.55, 1.95, 8.27, 'APARTAMENTOS DE', {fondo: 0x34363b, tinta: 0xc9c7c4});
  aviso('frente', 4.9, 7.2, 0.95, 1.5, 8.27, '75M² Y 94M²', {fondo: 0x34363b, tinta: 0xf0efec});

  // ---------- RIGHT BUILDING: grey walls, red crown, two offset volumes ----------
  caja(7.55, 10.4, 0, 3.75, 3.25, 9.55, 'concreto', GRIS);
  caja(10.35, 13.0, 0, 3.85, 2.87, 9.55, 'concreto', GRIS);
  anillo(7.5, 10.45, 3.2, 9.6, 2.7, 4.0, 0.15);
  anillo(10.3, 13.05, 2.82, 9.6, 2.7, 4.1, 0.15);
  // dark base line
  caja(7.52, 10.36, 0, 0.12, 3.21, 3.3, 'liso', 0x77746f);
  caja(10.32, 13.03, 0, 0.12, 2.83, 2.9, 'liso', 0x77746f);

  // small street-facing window beside the step
  ventana('frente', 10.65, 11.25, 1.55, 2.5, 2.87, {vidrio: 0x3b464c, marco: NEGRO, nx: 2});

  // courtyard face: glazed entrance and tall windows
  ventana('izq', 3.55, 4.55, 0.05, 2.55, 7.55, {vidrio: VID, marco: NEGRO, nx: 2});
  ventana('izq', 4.8, 5.8, 0.05, 2.55, 7.55, {vidrio: VID, marco: NEGRO, nx: 2});
  ventana('izq', 6.5, 7.5, 1.2, 2.4, 7.55, {vidrio: VID, marco: NEGRO, nx: 2});

  // right side: narrow vertical windows and a pale service door
  ventana('der', 3.7, 4.05, 1.1, 2.4, 13.0, {vidrio: 0x3b464c, marco: 0x55565a, grosor: 0.05});
  ventana('der', 5.3, 5.65, 1.1, 2.4, 13.0, {vidrio: 0x3b464c, marco: 0x55565a, grosor: 0.05});
  caja(12.98, 13.05, 0, 2.35, 6.3, 7.3, 'metal', 0x8b8984);
  caja(13.0, 13.07, 0.03, 2.27, 6.38, 7.22, 'liso', 0xd6d3cd);
  caja(13.05, 13.1, 1.0, 1.12, 7.02, 7.14, 'metal', NEGRO);
  ventana('der', 8.1, 8.45, 1.1, 2.4, 13.0, {vidrio: 0x3b464c, marco: 0x55565a, grosor: 0.05});

  // back windows
  rejilla(8.0, 12.6, 1.4, 2.4, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 9.55, {vidrio: VID, marco: NEGRO, nx: 2});
  }, {margenX: 0.3, margenY: 0});

  // ---------- ROOFS: membrane and low equipment ----------
  techo(2.25, 4.75, 0.15, 7.05, 4.22, 'concreto', 0x9a9894);
  techo(0.25, 2.1, 2.05, 7.02, 4.22, 'concreto', 0x9a9894);
  techo(2.52, 4.53, 7.22, 9.48, 3.72, 'concreto', 0x9a9894);
  techo(7.65, 10.3, 3.35, 9.45, 3.77, 'concreto', 0x9a9894);
  techo(10.45, 12.9, 2.97, 9.45, 3.87, 'concreto', 0x9a9894);
  caja(3.0, 3.9, 4.2, 4.8, 5.4, 6.2, 'metal', 0xb9bab8);
  caja(11.2, 12.1, 3.85, 4.5, 7.3, 8.1, 'metal', 0xb9bab8);
  caja(8.6, 9.3, 3.75, 4.3, 7.4, 8.1, 'metal', 0xb9bab8);
}
