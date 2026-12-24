export const medidas = { ancho: 13.3, fondo: 24.7, alto: 5.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdededa, REMATE = 0xc9c8c2, GRIS = 0x74787d, JUNTA = 0x5f6368;
  const AZUL = 0x163a94, AZUL2 = 0x1747c4, OSCURO = 0x3b3436, MARCO = 0xa6a8a8;
  const PERFIL = 0xe6e8ea, VOSC = 0x2b2326, VCLARO = 0x8fa3a6, LOSA = 0x8d8b86, PISO = 0xb5b2aa;
  const FONDO = 0xcfcdc6;

  // roof surface plus a parapet ring with coping
  function cubierta(x0, x1, z0, z1, y, top, color){
    const t = 0.2, m = top - 0.08;
    techo(x0 + t, x1 - t, z0 + t, z1 - t, y + 0.015, 'concreto', LOSA);
    caja(x0, x1, y, m, z0, z0 + t, 'concreto', color);
    caja(x0, x1, y, m, z1 - t, z1, 'concreto', color);
    caja(x0, x0 + t, y, m, z0 + t, z1 - t, 'concreto', color);
    caja(x1 - t, x1, y, m, z0 + t, z1 - t, 'concreto', color);
    caja(x0, x1, m, top, z0 - 0.04, z0 + t + 0.03, 'liso', REMATE);
    caja(x0, x1, m, top, z1 - t, z1, 'liso', REMATE);
    caja(x0, x0 + t + 0.03, m, top, z0 + t + 0.03, z1 - t, 'liso', REMATE);
    caja(x1 - t - 0.03, x1, m, top, z0 + t + 0.03, z1 - t, 'liso', REMATE);
  }

  // ---------- LEFT FRONT VOLUME (tallest parapet) ----------
  caja(0, 5.2, 0, 4.4, 2.2, 7.9, 'concreto', BLANCO);
  cubierta(0, 5.2, 2.2, 7.9, 4.4, 5.75, BLANCO);
  // grey panelled ground floor
  caja(0, 4.65, 0, 3.3, 2.14, 2.2, 'liso', GRIS);
  for (const x of [0.8, 1.5, 4.32]) pano('frente', x, x + 0.02, 0.15, 3.3, 2.13, 'liso', JUNTA);
  for (const y of [1.1, 2.2]) {
    pano('frente', 0, 1.5, y, y + 0.02, 2.13, 'liso', JUNTA);
    pano('frente', 4.32, 4.65, y, y + 0.02, 2.13, 'liso', JUNTA);
  }
  // wide dark shop window
  ventana('frente', 1.6, 4.25, 0.3, 3.08, 2.14, {vidrio: VOSC, marco: MARCO, grosor: 0.12, saliente: 0.08, nx: 2, ny: 1});
  pano('frente', 1.75, 4.1, 0.98, 1.01, 2.09, 'metal', 0x4a4546);
  // bright blue pillar
  caja(4.65, 5.24, 0, 3.3, 2.04, 2.5, 'liso', AZUL2);
  for (const y of [1.1, 2.2]) pano('frente', 4.65, 5.24, y, y + 0.02, 2.03, 'liso', AZUL);
  // blue fascia
  caja(0, 5.24, 3.3, 3.92, 2.02, 2.2, 'liso', AZUL);
  caja(0, 5.24, 3.92, 3.96, 2.0, 2.2, 'metal', 0x8c97b5);
  aviso('frente', 1.95, 3.55, 3.38, 3.85, 2.005, 'BBVA', {fondo: AZUL, tinta: 0xffffff});
  caja(0, 4.65, 0, 0.14, 2.02, 2.14, 'concreto', PISO);

  // ---------- MIDDLE VOLUME (recessed glazed entrance) ----------
  caja(5.2, 10.6, 0, 4.1, 2.95, 7.9, 'concreto', BLANCO);
  caja(5.2, 10.6, 3.2, 4.1, 2.45, 2.95, 'concreto', BLANCO);
  cubierta(5.2, 10.6, 2.45, 7.9, 4.1, 4.75, BLANCO);
  caja(5.24, 10.6, 3.27, 3.92, 2.27, 2.45, 'liso', AZUL);
  caja(5.24, 10.6, 3.92, 3.96, 2.25, 2.45, 'metal', 0x8c97b5);
  aviso('frente', 6.95, 8.55, 3.37, 3.83, 2.255, 'BBVA', {fondo: AZUL, tinta: 0xffffff});
  // entrance platform
  caja(5.24, 10.6, 0, 0.14, 2.2, 2.95, 'concreto', PISO);
  // dark fixed pane
  ventana('frente', 5.26, 6.62, 0.14, 3.18, 2.95, {vidrio: VOSC, marco: 0x6c6e70, grosor: 0.06, nx: 1, ny: 1});
  // white entrance portal with doors
  for (const x of [6.64, 7.68, 8.72]) caja(x, x + 0.1, 0.14, 3.2, 2.7, 2.95, 'metal', PERFIL);
  caja(6.74, 8.72, 3.05, 3.2, 2.7, 2.95, 'metal', PERFIL);
  ventana('frente', 6.75, 7.67, 0.14, 2.5, 2.95, {vidrio: 0x5d6b6c, marco: PERFIL, grosor: 0.07, nx: 1, ny: 1});
  ventana('frente', 7.79, 8.71, 0.14, 2.5, 2.95, {vidrio: 0x5d6b6c, marco: PERFIL, grosor: 0.07, nx: 1, ny: 1});
  ventana('frente', 6.75, 7.67, 2.5, 3.05, 2.95, {vidrio: VCLARO, marco: PERFIL, grosor: 0.05});
  ventana('frente', 7.79, 8.71, 2.5, 3.05, 2.95, {vidrio: VCLARO, marco: PERFIL, grosor: 0.05});
  caja(7.54, 7.58, 0.9, 1.6, 2.84, 2.95, 'metal', 0xc4c8cb);
  caja(7.88, 7.92, 0.9, 1.6, 2.84, 2.95, 'metal', 0xc4c8cb);
  pano('frente', 8.08, 8.45, 1.7, 2.1, 2.88, 'liso', 0x2a6fd0);
  // large clear window with poster
  ventana('frente', 8.84, 10.56, 0.14, 3.18, 2.95, {vidrio: VCLARO, marco: 0xb9bcbc, grosor: 0.06, nx: 1, ny: 1});
  pano('frente', 9.25, 9.95, 1.3, 2.6, 2.88, 'liso', 0xc3dce2);
  pano('frente', 9.32, 9.88, 1.4, 1.75, 2.87, 'liso', 0x5a9fc0);

  // ---------- RIGHT FRONT VOLUME (dark tiled) ----------
  caja(10.6, 13.2, 0, 4.2, 2.2, 7.9, 'concreto', BLANCO);
  cubierta(10.6, 13.2, 2.2, 7.9, 4.2, 4.98, BLANCO);
  caja(10.56, 10.92, 0, 3.27, 2.06, 2.5, 'liso', AZUL2);
  caja(10.92, 13.2, 0, 3.27, 2.12, 2.2, 'liso', OSCURO);
  for (let i = 1; i < 4; i++) {
    const x = 10.92 + i * 0.57;
    pano('frente', x - 0.01, x + 0.01, 0, 3.27, 2.11, 'liso', 0x625a5b);
  }
  for (let j = 1; j < 8; j++) {
    const y = j * 0.41;
    pano('frente', 10.92, 13.2, y - 0.01, y + 0.01, 2.108, 'liso', 0x625a5b);
  }
  caja(10.56, 13.2, 3.27, 3.92, 2.02, 2.2, 'liso', AZUL);
  caja(10.56, 13.2, 3.92, 3.96, 2.0, 2.2, 'metal', 0x8c97b5);
  aviso('frente', 11.25, 12.75, 3.38, 3.83, 2.005, 'BBVA', {fondo: AZUL, tinta: 0xffffff});
  // fascia return on the left side, over the recess
  pano('izq', 2.02, 2.27, 3.27, 3.92, 10.55, 'liso', AZUL);

  // ---------- CENTRAL BODY beside the side patio ----------
  caja(0, 10.3, 0, 3.8, 7.9, 17.6, 'concreto', FONDO);
  cubierta(0, 10.3, 7.94, 17.6, 3.8, 4.3, FONDO);
  for (let i = 0; i < 4; i++) {
    const z = 8.6 + i * 2.3;
    ventana('der', z, z + 1.5, 1.0, 2.6, 10.3, {vidrio: 0x4a585e, marco: PERFIL, nx: 2, ny: 1});
  }
  ventana('fondo', 11.1, 12.6, 1.0, 2.6, 7.9, {vidrio: 0x4a585e, marco: PERFIL, nx: 2, ny: 1});

  // ---------- REAR BODY with small back notch ----------
  caja(0, 13.2, 0, 3.8, 17.6, 23.0, 'concreto', FONDO);
  cubierta(0, 13.2, 17.64, 23.0, 3.8, 4.3, FONDO);
  caja(0, 3.1, 0, 3.8, 23.0, 24.6, 'concreto', FONDO);
  cubierta(0, 3.1, 23.04, 24.6, 3.8, 4.3, FONDO);
  caja(5.8, 13.2, 0, 3.8, 23.0, 24.55, 'concreto', FONDO);
  cubierta(5.8, 13.2, 23.04, 24.55, 3.8, 4.3, FONDO);
  ventana('fondo', 0.8, 2.3, 1.1, 2.5, 24.6, {vidrio: 0x4a585e, marco: PERFIL, nx: 2, ny: 1});
  rejilla(6.2, 12.8, 1.1, 2.5, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 24.55, {vidrio: 0x4a585e, marco: PERFIL, nx: 2, ny: 1});
  }, {margenX: 0.3, margenY: 0});
  // service door in the back notch
  caja(3.9, 4.9, 0, 2.2, 23.0, 23.05, 'metal', 0x7d8286);

  // ---------- ROOF EQUIPMENT ----------
  caja(6.8, 8.0, 3.8, 4.7, 11.0, 12.0, 'metal', 0xb4b8ba);
  caja(6.8, 8.0, 3.8, 4.7, 12.8, 13.8, 'metal', 0xb4b8ba);
  pano('frente', 6.95, 7.85, 3.95, 4.6, 10.98, 'metal', 0x6a6f72);
  pano('frente', 6.95, 7.85, 3.95, 4.6, 12.78, 'metal', 0x6a6f72);
  // skylight
  caja(2.2, 4.4, 3.8, 4.1, 11.0, 14.0, 'liso', REMATE);
  techo(2.3, 4.3, 11.1, 13.9, 4.115, 'vidrio', 0x8fa9b5);
}
