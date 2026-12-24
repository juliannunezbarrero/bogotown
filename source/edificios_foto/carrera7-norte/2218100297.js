export const medidas = { ancho: 12.7, fondo: 6.0, alto: 6.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LADR = 0xa8674c, LADR2 = 0xb5694a, BLOQUE = 0x8f8b83, CONC = 0xa39e94;
  const TEJA = 0xb0603f, BLANCO = 0xd2d0c9, MARCO = 0xb9bcbb, VID = 0x5d6b73, METAL = 0x6d7476;

  // ---------- Volumes ----------
  // left brick body (shallow: the lot is notched behind it)
  caja(0.1, 1.6, 0, 4.75, 0, 3.5, 'ladrillo', LADR);
  // long grey block body
  caja(1.6, 8.3, 0, 4.6, 0, 6.0, 'concreto', BLOQUE);
  // taller right body
  caja(8.3, 12.6, 0, 6.1, 0, 6.0, 'concreto', BLOQUE);

  // ---------- Left body: sloped tile roof ----------
  inclinado(0.1, 1.6, 4.8, 0, 5.15, 3.5, 'ladrillo', TEJA);
  cuad([0.1, 4.75, 0], [0.1, 4.75, 3.5], [0.1, 5.15, 3.5], [0.1, 4.8, 0], 'ladrillo', LADR);
  cuad([1.6, 4.6, 0], [1.6, 4.6, 3.5], [1.6, 5.15, 3.5], [1.6, 4.8, 0], 'ladrillo', LADR);
  cuad([0.1, 4.75, 3.5], [1.6, 4.75, 3.5], [1.6, 5.15, 3.5], [0.1, 5.15, 3.5], 'ladrillo', LADR);
  caja(0.1, 1.6, 4.68, 4.82, -0.12, 0.05, 'concreto', CONC);

  // ---------- Middle body: parapet and flat roof ----------
  techo(1.6, 8.3, 0, 6.0, 4.62, 'concreto', 0x85827b);
  caja(1.6, 8.3, 4.6, 4.9, 0, 0.15, 'concreto', BLOQUE);
  caja(1.6, 8.3, 4.6, 4.9, 5.85, 6.0, 'concreto', BLOQUE);
  caja(1.6, 1.75, 4.6, 4.9, 0.15, 5.85, 'concreto', BLOQUE);
  caja(1.6, 8.3, 4.9, 4.97, -0.05, 0.2, 'concreto', CONC);

  // ---------- Right body: pale band, brick gable, tile roof ----------
  caja(8.25, 12.6, 6.08, 6.28, -0.12, 6.0, 'liso', BLANCO);
  const xr = 10.45, ye = 6.3, yp = 6.9;
  for (const z of [0, 5.98]) {
    cuad([8.3, 6.26, z], [12.6, 6.26, z], [xr, yp, z], [xr, yp, z], 'ladrillo', LADR2);
  }
  cuad([8.22, ye, -0.15], [xr, yp, -0.15], [xr, yp, 6.0], [8.22, ye, 6.0], 'ladrillo', TEJA);
  cuad([xr, yp, -0.15], [12.6, ye, -0.15], [12.6, ye, 6.0], [xr, yp, 6.0], 'ladrillo', TEJA);
  // roof edge and ridge
  cuad([8.22, ye - 0.06, -0.15], [xr, yp - 0.06, -0.15], [xr, yp + 0.03, -0.15], [8.22, ye + 0.03, -0.15], 'concreto', 0x9a5a40);
  cuad([xr, yp - 0.06, -0.15], [12.6, ye - 0.06, -0.15], [12.6, ye + 0.03, -0.15], [xr, yp + 0.03, -0.15], 'concreto', 0x9a5a40);
  caja(xr - 0.1, xr + 0.1, yp - 0.05, yp + 0.05, -0.15, 6.0, 'ladrillo', 0x9e5538);

  // ---------- Main facade structure ----------
  caja(0.1, 12.6, 0, 0.3, -0.06, 0.05, 'concreto', 0x77746d);
  caja(1.6, 12.6, 2.45, 2.65, -0.05, 0.05, 'concreto', CONC);
  for (const x of [1.6, 4.85, 8.2, 12.35]) {
    caja(x, x + 0.25, 0, x > 8 ? 6.08 : 4.6, -0.05, 0.05, 'concreto', CONC);
  }

  const op = { vidrio: VID, marco: MARCO, nx: 2, ny: 1 };
  function hueco(a0, a1, y0, y1, o) {
    ventana('frente', a0, a1, y0, y1, 0, o || op);
    caja(a0 - 0.08, a1 + 0.08, y0 - 0.1, y0, -0.1, 0.03, 'concreto', CONC);
  }

  // left brick body: tall upper window
  hueco(0.45, 1.2, 2.8, 4.2, { vidrio: VID, marco: MARCO, nx: 2, ny: 2 });
  hueco(0.45, 1.2, 1.0, 2.1, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });

  // middle body
  hueco(2.5, 4.1, 3.1, 4.15);
  hueco(5.8, 7.4, 3.1, 4.15);
  hueco(5.8, 7.4, 1.0, 2.15);

  // metal entrance door
  pano('frente', 2.6, 3.7, 0.02, 2.25, -0.07, 'metal', METAL);
  caja(2.5, 2.6, 0, 2.35, -0.1, 0.03, 'metal', 0x565c5e);
  caja(3.7, 3.8, 0, 2.35, -0.1, 0.03, 'metal', 0x565c5e);
  caja(2.5, 3.8, 2.25, 2.35, -0.1, 0.03, 'metal', 0x565c5e);
  caja(3.13, 3.17, 0.05, 2.25, -0.09, 0.02, 'metal', 0x565c5e);

  // right body
  hueco(9.0, 10.3, 3.3, 4.6);
  hueco(10.75, 12.05, 3.3, 4.6);
  hueco(9.0, 10.3, 1.0, 2.15);
  hueco(10.75, 12.05, 1.0, 2.15);

  // ---------- Back ----------
  ventana('fondo', 2.7, 4.0, 3.1, 4.1, 6.0 - 0.06, { vidrio: VID, marco: MARCO, nx: 2, saliente: 0.06 });
  ventana('fondo', 5.8, 7.1, 3.1, 4.1, 6.0 - 0.06, { vidrio: VID, marco: MARCO, nx: 2, saliente: 0.06 });
  pano('fondo', 2.7, 4.0, 3.1, 4.1, 6.0, 'vidrio', VID);
  pano('fondo', 5.8, 7.1, 3.1, 4.1, 6.0, 'vidrio', VID);
  pano('fondo', 9.8, 11.1, 3.3, 4.4, 6.0, 'vidrio', VID);
  // The side walls remain blank party walls.
}
