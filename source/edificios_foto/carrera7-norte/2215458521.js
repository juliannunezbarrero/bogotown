export const medidas = { ancho: 5.9, fondo: 8.0, alto: 3.42 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x9196a6, JUNTA = 0x666b7a, ZOCALO = 0x70747f;
  const ROJO = 0xa9282e, ROJO2 = 0x7f1f25, MARCO = 0xd3d6da, VID = 0x5d6c70;
  const H = 3.0, B = 2.98, T = 3.36, C = 3.42;

  // Massing: projecting shop volume and set-back left wing
  caja(2.06, 5.84, 0, H, 0.06, 7.94, 'liso', GRIS);
  caja(0.06, 2.06, 0, H, 5.16, 7.94, 'liso', GRIS);

  // Flat roof behind the parapet
  techo(2.2, 5.7, 0.2, 7.8, H + 0.02, 'concreto', 0x85868a);
  techo(0.2, 2.2, 5.3, 7.8, H + 0.02, 'concreto', 0x85868a);

  // Red parapet band with darker metal coping
  const banda = (x0, x1, z0, z1) => {
    caja(x0, x1, B, T, z0, z1, 'liso', ROJO);
    caja(x0, x1, T, C, z0, z1, 'metal', ROJO2);
  };
  banda(2.0, 5.9, 0, 0.2);
  banda(2.0, 2.2, 0.2, 5.1);
  banda(0, 2.2, 5.1, 5.3);
  banda(0, 0.2, 5.3, 7.8);
  banda(0, 5.9, 7.8, 8.0);
  banda(5.7, 5.9, 0.2, 7.8);

  // Dark plinth
  pano('frente', 2.06, 5.84, 0, 0.14, 0.045, 'concreto', ZOCALO);
  pano('frente', 0.06, 2.06, 0, 0.14, 5.145, 'concreto', ZOCALO);
  pano('izq', 0.06, 5.16, 0, 0.14, 2.045, 'concreto', ZOCALO);
  pano('izq', 5.16, 7.94, 0, 0.14, 0.045, 'concreto', ZOCALO);
  pano('der', 0.06, 7.94, 0, 0.14, 5.855, 'concreto', ZOCALO);
  pano('fondo', 0.06, 5.84, 0, 0.14, 7.955, 'concreto', ZOCALO);

  // Horizontal panel joints
  const g = 0.03;
  for (const y of [0.55, 1.03, 1.51, 1.99, 2.47]) {
    pano('frente', 0.06, 2.06, y, y + g, 5.148, 'liso', JUNTA);
    pano('izq', 5.16, 5.95, y, y + g, 0.048, 'liso', JUNTA);
    pano('izq', 7.5, 7.94, y, y + g, 0.048, 'liso', JUNTA);
    pano('der', 0.06, 7.94, y, y + g, 5.852, 'liso', JUNTA);
    pano('fondo', 0.06, 5.84, y, y + g, 7.952, 'liso', JUNTA);
    if (y < 2.4) {
      pano('frente', 2.06, 2.5, y, y + g, 0.048, 'liso', JUNTA);
      pano('frente', 5.54, 5.84, y, y + g, 0.048, 'liso', JUNTA);
      pano('izq', 0.06, 0.4, y, y + g, 2.048, 'liso', JUNTA);
      pano('izq', 3.22, 3.55, y, y + g, 2.048, 'liso', JUNTA);
    }
  }

  // Main shop window, three large panes
  ventana('frente', 2.52, 5.52, 0.22, 2.45, 0.06, {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: 3, ny: 1});
  // Notices on the glass
  pano('frente', 2.86, 3.34, 1.62, 1.95, 0.005, 'liso', 0xe8ecec);
  pano('frente', 2.9, 3.3, 1.84, 1.92, 0.001, 'liso', 0x3a78b0);
  pano('frente', 2.64, 3.4, 1.24, 1.56, 0.005, 'liso', 0xd9d3a4);

  // Side glazing facing the forecourt
  ventana('izq', 0.42, 3.2, 0.2, 2.45, 2.06, {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: 3, ny: 1});
  pano('izq', 0.6, 0.86, 1.68, 1.95, 2.005, 'liso', 0x2f8a4c);
  pano('izq', 1.0, 1.22, 1.75, 2.1, 2.005, 'liso', 0xe9ebe8);
  pano('izq', 2.6, 2.88, 1.6, 1.95, 2.005, 'liso', 0xe9ebe8);

  // Glazed entrance door and narrow sidelight beside the inner corner
  ventana('izq', 3.58, 4.48, 0.06, 2.45, 2.06, {vidrio: 0x4b585e, marco: 0xb9bec5, grosor: 0.08, saliente: 0.05, nx: 1, ny: 1});
  ventana('izq', 4.5, 5.04, 0.95, 2.45, 2.06, {vidrio: 0x4b585e, marco: 0xb9bec5, grosor: 0.06, saliente: 0.05, nx: 1, ny: 1});
  caja(1.98, 2.06, 0.95, 1.3, 3.7, 3.74, 'metal', 0xdadde0);
  pano('izq', 3.85, 4.15, 1.6, 1.9, 2.005, 'liso', 0xe9ebe8);

  // Louvred metal service doors on the far left side
  caja(0.02, 0.06, 0.05, 2.45, 5.98, 7.47, 'metal', 0x7b808c);
  for (let i = 0; i < 2; i++) {
    const z0 = 6.05 + i * 0.71;
    for (let k = 0; k < 14; k++) {
      const y = 0.2 + k * 0.155;
      pano('izq', z0, z0 + 0.64, y, y + 0.06, 0.012, 'metal', 0x4f535d);
    }
  }
  pano('izq', 6.71, 6.74, 0.05, 2.45, 0.01, 'metal', 0x3c4048);
  // White notice / meter box
  caja(0.01, 0.06, 1.0, 1.55, 5.4, 5.75, 'liso', 0xdcdedc);

  // Floodlight under the parapet near the front corner
  caja(1.86, 2.06, 2.72, 2.78, 0.9, 0.96, 'metal', 0x8a8d92);
  caja(1.74, 1.9, 2.64, 2.84, 0.8, 1.06, 'metal', 0xa9acb0);
  pano('izq', 0.83, 1.03, 2.67, 2.81, 1.735, 'liso', 0xe6e8e4);

  // Security camera at the left wing corner
  caja(0.12, 0.17, 2.7, 2.75, 4.92, 5.16, 'metal', 0xc9ccd0);
  caja(0.08, 0.21, 2.66, 2.79, 4.78, 4.98, 'metal', 0xe2e4e6);
}
