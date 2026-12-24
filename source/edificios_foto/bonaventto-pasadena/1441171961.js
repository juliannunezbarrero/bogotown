export const medidas = { ancho: 8.9, fondo: 24.3, alto: 7.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xc6b798, BEIGE2 = 0xb5a685, CLARO = 0xd9d0bb, BLANCO = 0xe4e2da;
  const GRIS = 0x77726a, OSCURO = 0x2b2523, VID = 0x59636a, LOSA = 0x99948a, TEJA = 0x80695a;
  const X0 = 0.32, X1 = 8.88;
  const ZF = 2.8;  // upper facade plane
  const ZB = 3.7;  // recessed ground floor plane

  // ---- main volumes ----
  caja(X0, X1, 0, 2.75, ZB, 18.0, 'liso', CLARO);
  caja(X0, X1, 2.75, 5.65, ZF, 18.0, 'liso', BEIGE);
  caja(4.85, X1, 0, 3.0, 18.0, 24.2, 'liso', BEIGE2);
  caja(4.85, X1, 3.0, 3.15, 18.0, 24.2, 'concreto', LOSA);

  // party walls supporting the overhang
  caja(X0, X0 + 0.2, 0, 2.75, ZF, ZB, 'liso', BEIGE2);
  caja(X1 - 0.2, X1, 0, 2.75, ZF, ZB, 'liso', BEIGE2);

  // front yard paving
  caja(X0, X1, 0, 0.08, 0.26, ZB, 'concreto', LOSA);

  // ---- upper floor facade ----
  // slab band and eave
  caja(X0, X1, 2.68, 2.9, ZF - 0.08, ZF, 'liso', BEIGE2);
  caja(X0, X1, 5.55, 5.68, 2.3, ZF + 0.1, 'liso', CLARO);
  caja(X0, X1, 5.68, 5.95, 2.25, 2.45, 'metal', GRIS);
  caja(X0, X1, 5.65, 5.75, 2.45, 18.0, 'concreto', 0x8b867c);

  // wide window: narrow left section with transom, then large panes
  const wy0 = 3.65, wy1 = 5.2;
  ventana('frente', 0.95, 1.85, wy0, 4.8, ZF, {vidrio: VID, marco: BLANCO, nx: 1, ny: 1});
  ventana('frente', 0.95, 1.85, 4.8, wy1, ZF, {vidrio: VID, marco: BLANCO, nx: 1, ny: 1});
  ventana('frente', 1.85, 5.0, wy0, wy1, ZF, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
  ventana('frente', 5.0, 8.15, wy0, wy1, ZF, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
  // white security grille
  for (let i = 1; i < 5; i++) {
    const y = wy0 + i * (wy1 - wy0) / 5;
    caja(1.85, 8.15, y - 0.012, y + 0.012, ZF - 0.08, ZF, 'metal', BLANCO);
  }
  for (let i = 1; i < 21; i++) {
    const x = 1.85 + i * 0.3;
    caja(x - 0.01, x + 0.01, wy0, wy1, ZF - 0.08, ZF, 'metal', BLANCO);
  }
  // sill
  caja(0.85, 8.25, 3.53, 3.65, ZF - 0.14, ZF, 'concreto', 0x8f8674);

  // ---- ground floor facade ----
  // garage door, white metal
  pano('frente', 0.75, 3.5, 0.08, 2.35, ZB - 0.02, 'metal', 0xcfccc2);
  for (let i = 0; i <= 11; i++) {
    const x = 0.75 + i * 0.25;
    caja(x - 0.02, x + 0.02, 0.08, 2.35, ZB - 0.06, ZB, 'metal', BLANCO);
  }
  caja(0.7, 3.55, 2.35, 2.45, ZB - 0.07, ZB, 'metal', BLANCO);
  // entrance door
  caja(4.0, 5.0, 0.08, 0.2, ZB - 0.35, ZB, 'concreto', LOSA);
  caja(4.0, 5.0, 0.2, 2.35, ZB - 0.05, ZB, 'liso', 0x5a4030);
  ventana('frente', 5.0, 5.4, 0.2, 2.35, ZB, {vidrio: VID, marco: BLANCO, ny: 3});
  // living room window
  ventana('frente', 5.95, 8.35, 0.85, 2.3, ZB, {vidrio: VID, marco: BLANCO, nx: 3, ny: 1});
  caja(5.85, 8.45, 0.75, 0.85, ZB - 0.1, ZB, 'concreto', 0x8f8674);

  // ---- street enclosure ----
  const F0 = 0.26, F1 = 0.48;
  caja(X0, 0.55, 0, 2.45, F0, F1, 'liso', CLARO);
  caja(3.45, 3.75, 0, 2.45, F0, F1, 'liso', CLARO);
  caja(8.6, X1, 0, 2.45, F0, F1, 'liso', CLARO);
  // white barred gate
  baranda('frente', 0.55, 3.45, 0.08, 0.36, {alto: 2.2, color: BLANCO, cada: 0.14});
  caja(0.55, 3.45, 0.08, 0.5, 0.33, 0.39, 'metal', BLANCO);
  caja(0.55, 3.45, 1.2, 1.28, 0.33, 0.39, 'metal', BLANCO);
  caja(1.96, 2.04, 0.08, 2.28, 0.33, 0.39, 'metal', BLANCO);
  // low wall with dark horizontal slats
  caja(3.75, 8.6, 0, 0.7, F0, F1, 'liso', BEIGE);
  caja(3.75, 8.6, 0.7, 0.77, F0 - 0.02, F1 + 0.02, 'concreto', CLARO);
  for (let i = 0; i < 10; i++) {
    const y = 0.84 + i * 0.16;
    caja(3.75, 8.6, y, y + 0.1, 0.33, 0.37, 'metal', OSCURO);
  }
  for (let i = 0; i <= 4; i++) {
    const x = 3.78 + i * 1.1975;
    caja(x - 0.03, x + 0.03, 0.77, 2.42, 0.37, 0.43, 'metal', OSCURO);
  }
  // side walls of the front yard
  caja(X0, X0 + 0.15, 0, 2.2, F1, ZF, 'liso', BEIGE2);
  caja(X1 - 0.15, X1, 0, 2.2, F1, ZF, 'liso', BEIGE2);

  // ---- roof ----
  // parapets
  caja(X0, X0 + 0.15, 5.75, 6.0, 2.45, 18.0, 'liso', BEIGE2);
  caja(X1 - 0.15, X1, 5.75, 6.0, 2.45, 18.0, 'liso', BEIGE2);
  caja(X0, X1, 5.75, 6.0, 17.85, 18.0, 'liso', BEIGE2);
  // set-back rooftop room with pitched roof
  const rx0 = 2.2, rx1 = 8.0, rz0 = 7.0, rz1 = 12.6, rm = 9.8, ry = 6.45, rt = 7.35;
  caja(rx0, rx1, 5.75, ry, rz0, rz1, 'liso', BEIGE2);
  inclinado(rx0 - 0.15, rx1 + 0.15, ry - 0.02, rz0 - 0.2, rt, rm, 'ladrillo', TEJA);
  inclinado(rx0 - 0.15, rx1 + 0.15, rt, rm, ry - 0.02, rz1 + 0.2, 'ladrillo', TEJA);
  for (const x of [rx0, rx1]) {
    cuad([x, ry, rz0], [x, ry, rz1], [x, rt, rm], [x, rt, rm], 'liso', BEIGE2);
  }
  ventana('frente', 3.0, 5.0, 5.9, 6.35, rz0, {vidrio: VID, marco: BLANCO, nx: 3});
  // chimney
  caja(5.9, 6.3, 5.75, 7.6, 7.9, 8.3, 'liso', BEIGE);
  caja(5.83, 6.37, 7.6, 7.72, 7.83, 8.37, 'concreto', GRIS);

  // ---- back facades ----
  ventana('fondo', 0.9, 2.3, 3.7, 5.0, 18.0, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('fondo', 2.9, 4.3, 3.7, 5.0, 18.0, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('fondo', 5.6, 8.0, 3.8, 5.0, 18.0, {vidrio: VID, marco: BLANCO, nx: 3});
  ventana('fondo', 0.9, 3.3, 0.1, 2.3, 18.0, {vidrio: VID, marco: BLANCO, nx: 3});
  ventana('fondo', 5.7, 8.0, 0.9, 2.2, 24.2, {vidrio: VID, marco: BLANCO, nx: 3});
  ventana('izq', 19.3, 21.0, 0.9, 2.2, 4.85, {vidrio: VID, marco: BLANCO, nx: 2});
  pano('izq', 22.0, 22.9, 0, 2.2, 4.83, 'metal', BLANCO);
}
