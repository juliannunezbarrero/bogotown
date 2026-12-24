export const medidas = { ancho: 9.0, fondo: 19.9, alto: 6.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e5e2, SOMBRA = 0xcfcfcd, CEMENTO = 0x8f8e88, MUGRE = 0x68675f;
  const VID = 0x39434a, MARCO = 0x2b2c2e, NEGRO = 0x17181a, CUB = 0x8a8882, REJA = 0x37383a;

  // ---------- Massing ----------
  // left, recessed body
  caja(0, 3, 0, 5.9, 1.6, 13.6, 'liso', BLANCO);
  caja(3, 4, 0, 5.9, 1.6, 14.8, 'liso', BLANCO);
  // right body: ground floor recessed under the projecting upper floor
  caja(4, 4.7, 0, 5.9, 2.1, 14.8, 'liso', BLANCO);
  caja(4.7, 8.9, 0, 5.9, 2.1, 19.9, 'liso', BLANCO);
  caja(4, 8.98, 2.65, 5.9, 0.85, 2.1, 'liso', BLANCO);
  // ground floor side piers carrying the projection
  caja(8.68, 8.98, 0, 2.65, 0.95, 2.1, 'liso', 0xd8cfb4);
  caja(4, 4.2, 0, 2.65, 1.6, 2.1, 'liso', BLANCO);

  // ---------- Roof slab edges and weathered coping ----------
  // left body
  caja(0, 4, 5.6, 6.08, 1.22, 1.75, 'liso', BLANCO);
  caja(0, 4, 6.08, 6.26, 1.18, 1.75, 'concreto', CEMENTO);
  // right body, with chamfered right corner
  caja(3.92, 8.6, 5.65, 6.16, 0.45, 1.1, 'liso', BLANCO);
  caja(3.92, 8.6, 6.16, 6.36, 0.42, 1.1, 'concreto', CEMENTO);
  caja(8.6, 8.98, 5.65, 6.16, 0.85, 1.1, 'liso', BLANCO);
  caja(8.6, 8.98, 6.16, 6.36, 0.85, 1.1, 'concreto', CEMENTO);
  cuad([8.6, 5.65, 0.45], [8.98, 5.65, 0.82], [8.98, 6.16, 0.82], [8.6, 6.16, 0.45], 'liso', SOMBRA);
  cuad([8.6, 6.16, 0.42], [8.98, 6.16, 0.8], [8.98, 6.36, 0.8], [8.6, 6.36, 0.42], 'concreto', CEMENTO);
  cuad([8.6, 6.36, 0.42], [8.98, 6.36, 0.8], [8.98, 6.36, 0.86], [8.6, 6.36, 0.86], 'concreto', CEMENTO);
  cuad([8.6, 5.65, 0.45], [8.98, 5.65, 0.82], [8.98, 5.65, 0.86], [8.6, 5.65, 0.86], 'liso', SOMBRA);
  // return of the projecting eave towards the left body
  caja(3.92, 4.12, 5.9, 6.36, 1.1, 1.8, 'concreto', CEMENTO);

  // dark weathering patches on the coping
  for (let i = 0; i < 11; i++) {
    const a = 4.0 + i * 0.41, w = 0.13 + ((i * 7) % 5) * 0.045;
    pano('frente', a, a + w, 6.18 + ((i * 3) % 4) * 0.025, 6.35, 0.41, 'concreto', MUGRE);
  }
  for (let i = 0; i < 8; i++) {
    const a = 0.12 + i * 0.47, w = 0.12 + ((i * 5) % 4) * 0.05;
    pano('frente', a, a + w, 6.1 + ((i * 3) % 4) * 0.02, 6.25, 1.17, 'concreto', MUGRE);
  }

  // side and rear parapets
  const par = (x0, x1, z0, z1) => {
    caja(x0, x1, 5.9, 6.18, z0, z1, 'liso', SOMBRA);
    caja(x0, x1, 6.18, 6.26, z0, z1, 'concreto', CEMENTO);
  };
  par(0, 0.15, 1.75, 13.6);
  par(0.15, 3, 13.45, 13.6);
  par(3, 4.7, 14.65, 14.8);
  par(4.7, 4.85, 14.8, 19.9);
  par(4.85, 8.75, 19.75, 19.9);
  par(8.75, 8.9, 1.1, 19.9);

  // roof surfaces
  techo(0.15, 3, 1.75, 13.45, 5.92, 'concreto', CUB);
  techo(3, 4.7, 1.75, 14.65, 5.92, 'concreto', CUB);
  techo(4.7, 8.75, 1.1, 19.75, 5.92, 'concreto', CUB);
  // skylight and small vent, low and set back
  caja(3.4, 5.4, 5.9, 6.25, 8, 10, 'liso', SOMBRA);
  techo(3.5, 5.3, 8.1, 9.9, 6.27, 'vidrio', 0x71818a);
  caja(7.2, 7.5, 5.9, 6.6, 11, 11.3, 'concreto', CEMENTO);
  // TV antenna
  caja(2.2, 2.24, 5.9, 6.88, 3, 3.04, 'metal', 0x55585a);
  caja(1.9, 2.54, 6.76, 6.79, 3, 3.03, 'metal', 0x55585a);
  caja(2.0, 2.44, 6.6, 6.63, 3, 3.03, 'metal', 0x55585a);

  // ---------- Upper floor, main facade ----------
  // large window of the projecting volume: wide pane, narrow right casement
  ventana('frente', 4.75, 6.95, 3.6, 5.4, 0.85, {vidrio: VID, marco: MARCO, grosor: 0.08});
  ventana('frente', 6.95, 7.65, 3.6, 5.4, 0.85, {vidrio: VID, marco: MARCO, grosor: 0.08});
  caja(4.65, 7.75, 3.5, 3.6, 0.74, 0.87, 'liso', 0xd9d8d4);
  // left window: narrow, wide, narrow
  ventana('frente', 0.3, 0.75, 3.55, 5.35, 1.6, {vidrio: VID, marco: MARCO});
  ventana('frente', 0.75, 1.75, 3.55, 5.35, 1.6, {vidrio: VID, marco: MARCO});
  ventana('frente', 1.75, 2.2, 3.55, 5.35, 1.6, {vidrio: VID, marco: MARCO});
  caja(0.2, 2.3, 3.46, 3.55, 1.49, 1.62, 'liso', 0xd9d8d4);
  // small high window beside the projection
  ventana('frente', 2.65, 3.75, 4.5, 5.35, 1.6, {vidrio: VID, marco: MARCO, nx: 2});
  caja(2.57, 3.83, 4.42, 4.5, 1.5, 1.62, 'liso', 0xd9d8d4);

  // ---------- Ground floor, main facade ----------
  // dark glazing with transom under the left body
  ventana('frente', 0.3, 2.6, 1.95, 2.5, 1.6, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 0.3, 2.6, 0.55, 1.95, 1.6, {vidrio: VID, marco: MARCO, nx: 3});
  caja(0.2, 2.7, 0.45, 0.55, 1.5, 1.62, 'liso', SOMBRA);
  // entrance door
  caja(2.85, 3.8, 0, 2.5, 1.53, 1.62, 'metal', MARCO);
  pano('frente', 2.93, 3.72, 0.08, 2.0, 1.52, 'liso', 0x3b3835);
  pano('frente', 2.93, 3.72, 2.08, 2.43, 1.52, 'vidrio', VID);
  caja(3.58, 3.63, 0.85, 1.2, 1.47, 1.54, 'metal', 0xa5a7a8);

  // wide garage, dark, closed by vertical bars
  pano('frente', 4.2, 8.68, 0, 2.65, 2.08, 'liso', NEGRO);
  caja(4.2, 8.68, 2.45, 2.65, 1.94, 2.1, 'metal', REJA);
  caja(4.2, 8.68, 0.04, 0.14, 1.97, 2.1, 'metal', REJA);
  caja(4.2, 8.68, 1.2, 1.28, 1.97, 2.1, 'metal', REJA);
  for (let i = 0; i <= 32; i++) {
    const x = 4.2 + i * 0.138;
    caja(x, x + 0.045, 0, 2.5, 1.96, 2.02, 'metal', REJA);
  }
  for (const x of [4.2, 5.65, 7.1, 8.58]) {
    caja(x, x + 0.1, 0, 2.5, 1.93, 2.1, 'metal', 0x2c2d2f);
  }

  // grey base course
  caja(0, 2.85, 0, 0.3, 1.56, 1.62, 'concreto', 0x96938c);
  // hairline shadow under the eaves
  pano('frente', 4.02, 8.96, 5.55, 5.65, 0.84, 'liso', SOMBRA);
  pano('frente', 0.02, 3.98, 5.5, 5.6, 1.59, 'liso', SOMBRA);

  // ---------- Rear facades ----------
  ventana('fondo', 5.3, 6.6, 3.6, 5.1, 19.82, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.08});
  ventana('fondo', 7.1, 8.4, 3.6, 5.1, 19.82, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.08});
  pano('fondo', 5.3, 6.6, 3.6, 5.1, 19.9, 'vidrio', VID);
  pano('fondo', 7.1, 8.4, 3.6, 5.1, 19.9, 'vidrio', VID);
  pano('fondo', 5.3, 7.2, 0.9, 2.3, 19.9, 'vidrio', VID);
  pano('fondo', 7.5, 8.4, 0.05, 2.2, 19.9, 'metal', MARCO);
  ventana('fondo', 0.7, 2.3, 3.6, 5.1, 13.6, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 0.7, 2.3, 0.9, 2.3, 13.6, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 3.4, 4.3, 3.9, 5.1, 14.8, {vidrio: VID, marco: MARCO});
  // windows onto the rear patio
  ventana('izq', 16.4, 18.2, 3.6, 5.1, 4.7, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('izq', 16.4, 18.2, 0.9, 2.3, 4.7, {vidrio: VID, marco: MARCO, nx: 2});
  // both long side facades remain blank party walls
}
