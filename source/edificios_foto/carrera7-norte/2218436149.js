export const medidas = { ancho: 13.0, fondo: 20.6, alto: 6.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xb5ab98, GRIS = 0x99958c, CLARO = 0xc6bfae, LOSA = 0x807d76;
  const LADR = 0x9c6549, NARANJA = 0xc77a35, VID = 0x35424a, MARCO = 0x5b5d5c;
  const PUERTA = 0x59605f, CUB = 0x77756f;

  // parapet around a flat roof
  function pretil(x0, x1, z0, z1, y, h, col){
    const t = 0.16;
    caja(x0, x1, y, y + h, z0, z0 + t, 'concreto', col);
    caja(x0, x1, y, y + h, z1 - t, z1, 'concreto', col);
    caja(x0, x0 + t, y, y + h, z0 + t, z1 - t, 'concreto', col);
    caja(x1 - t, x1, y, y + h, z0 + t, z1 - t, 'concreto', col);
  }
  // metal roller shutter with slats
  function cortina(a0, a1, y1, p){
    caja(a0 - 0.08, a1 + 0.08, y1, y1 + 0.22, p - 0.08, p, 'metal', MARCO);
    pano('frente', a0, a1, 0.02, y1, p - 0.02, 'metal', 0x858b8b);
    for (let y = 0.25; y < y1 - 0.05; y += 0.25)
      caja(a0, a1, y, y + 0.03, p - 0.045, p, 'metal', 0x666c6d);
  }

  // ---- Volumes ----
  // low left wing with terrace
  caja(0.12, 5.2, 0, 3.2, 1.8, 5.6, 'concreto', GRIS);
  caja(2.95, 5.2, 0, 3.2, 5.6, 9.3, 'ladrillo', LADR);
  caja(1.7, 5.2, 0, 3.2, 9.3, 14.75, 'ladrillo', LADR);
  // two-storey central body, set back
  caja(5.2, 8.75, 0, 6.2, 1.8, 14.7, 'concreto', BEIGE);
  // two-storey right body, advanced to the street
  caja(8.75, 12.92, 0, 5.8, 0.18, 13.7, 'concreto', CLARO);
  // low rear wing
  caja(6.05, 11.12, 0, 3.0, 14.7, 19.5, 'ladrillo', LADR);
  caja(8.75, 11.12, 0, 3.0, 13.7, 14.7, 'ladrillo', LADR);

  // ---- Roofs ----
  techo(0.12, 5.2, 1.8, 5.6, 3.22, 'concreto', CUB);
  techo(2.95, 5.2, 5.6, 9.3, 3.22, 'concreto', CUB);
  techo(1.7, 5.2, 9.3, 14.75, 3.22, 'concreto', CUB);
  techo(5.2, 8.75, 1.8, 14.7, 6.22, 'concreto', CUB);
  techo(8.75, 12.92, 0.18, 13.7, 5.82, 'concreto', CUB);
  pretil(5.2, 8.75, 1.8, 14.7, 6.2, 0.5, BEIGE);
  pretil(8.75, 12.92, 0.18, 13.7, 5.8, 0.45, CLARO);
  // corrugated rear roof
  inclinado(6.05, 11.12, 3.35, 14.7, 3.04, 19.5, 'metal', 0x8b8f8e);
  caja(6.05, 11.12, 3.0, 3.35, 14.7, 14.8, 'concreto', GRIS);
  for (let x = 6.2; x < 11.1; x += 0.6)
    inclinado(x, x + 0.08, 3.39, 14.7, 3.07, 19.5, 'metal', 0x6d7171);

  // ---- Slab edges, plinths, pilasters ----
  caja(0.12, 5.2, 2.95, 3.25, 1.72, 1.8, 'concreto', LOSA);
  caja(5.2, 8.75, 2.95, 3.2, 1.72, 1.8, 'concreto', LOSA);
  caja(8.75, 12.92, 2.95, 3.2, 0.08, 0.18, 'concreto', LOSA);
  caja(5.2, 8.75, 6.62, 6.74, 1.74, 1.98, 'concreto', LOSA);
  caja(8.75, 12.92, 6.2, 6.32, 0.1, 0.36, 'concreto', LOSA);
  caja(5.2, 5.42, 0, 6.62, 1.73, 1.8, 'concreto', GRIS);
  caja(8.75, 8.97, 0, 6.2, 0.1, 0.18, 'concreto', GRIS);
  caja(12.7, 12.92, 0, 6.2, 0.1, 0.18, 'concreto', GRIS);

  // ---- Orange terrace railings ----
  baranda('frente', 0.17, 5.18, 3.2, 1.87, {alto: 1.05, color: NARANJA, cada: 0.28});
  baranda('izq', 1.87, 5.55, 3.2, 0.19, {alto: 1.05, color: NARANJA, cada: 0.28});
  baranda('fondo', 0.19, 2.95, 3.2, 5.53, {alto: 1.05, color: NARANJA, cada: 0.28});
  for (let i = 0; i < 4; i++){
    const x = 0.17 + i * 1.64;
    caja(x, x + 0.08, 3.2, 4.3, 1.83, 1.91, 'metal', NARANJA);
  }

  // ---- Main facade: ground floor ----
  cortina(0.5, 2.7, 2.4, 1.8);
  ventana('frente', 3.2, 4.8, 1.05, 2.4, 1.8, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  caja(3.1, 4.9, 0.95, 1.05, 1.7, 1.8, 'concreto', LOSA);
  caja(5.65, 6.6, 0, 2.25, 1.74, 1.8, 'metal', PUERTA);
  ventana('frente', 5.65, 6.6, 2.3, 2.75, 1.8, {vidrio: VID, marco: MARCO});
  ventana('frente', 6.95, 8.4, 1.0, 2.5, 1.8, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  cortina(9.2, 11.3, 2.45, 0.18);
  caja(11.65, 12.5, 0, 2.2, 0.12, 0.18, 'metal', PUERTA);
  ventana('frente', 11.65, 12.5, 2.28, 2.75, 0.18, {vidrio: VID, marco: MARCO});

  // ---- Main facade: upper floor ----
  rejilla(5.5, 8.65, 4.1, 5.5, 2, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 1.8, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    caja(a0 - 0.08, a1 + 0.08, y0 - 0.1, y0, 1.7, 1.8, 'concreto', LOSA);
  }, {margenX: 0.22, margenY: 0});
  rejilla(9.0, 12.68, 4.0, 5.3, 2, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.18, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    caja(a0 - 0.08, a1 + 0.08, y0 - 0.1, y0, 0.08, 0.18, 'concreto', LOSA);
  }, {margenX: 0.25, margenY: 0});

  // ---- Left side ----
  ventana('izq', 3.0, 4.4, 1.2, 2.3, 0.12, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('izq', 6.7, 8.1, 1.2, 2.3, 2.95, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('izq', 11.2, 12.8, 1.2, 2.3, 1.7, {vidrio: VID, marco: MARCO, nx: 2});
  // terrace door and upper windows seen above the low wing
  caja(5.14, 5.2, 3.2, 5.3, 2.5, 3.4, 'metal', PUERTA);
  for (let i = 0; i < 3; i++){
    const z = 4.6 + i * 3.2;
    ventana('izq', z, z + 1.4, 4.2, 5.4, 5.2, {vidrio: VID, marco: MARCO, nx: 2});
    caja(5.1, 5.2, 4.1, 4.2, z - 0.08, z + 1.48, 'concreto', LOSA);
  }
  caja(5.14, 5.2, 2.98, 3.32, 5.6, 14.7, 'concreto', LOSA);

  // ---- Back ----
  ventana('fondo', 2.6, 4.2, 1.2, 2.3, 14.75, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 6.7, 8.1, 1.1, 2.2, 19.5, {vidrio: VID, marco: MARCO, nx: 2});
  caja(9.2, 10.1, 0, 2.1, 19.5, 19.55, 'metal', PUERTA);
  ventana('fondo', 6.2, 7.8, 4.3, 5.4, 14.7, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 9.8, 11.4, 4.1, 5.2, 13.7, {vidrio: VID, marco: MARCO, nx: 2});

  // ---- Right side: blank party wall with exposed structure ----
  caja(12.92, 12.96, 2.95, 3.2, 0.18, 13.7, 'concreto', LOSA);
  for (let i = 0; i < 4; i++){
    const z = 0.18 + i * 4.42;
    caja(12.92, 12.96, 0, 5.8, z, z + 0.25, 'concreto', GRIS);
  }
}
