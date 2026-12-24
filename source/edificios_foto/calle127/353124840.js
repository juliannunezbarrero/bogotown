export const medidas = { ancho: 13, fondo: 20.5, alto: 8.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13, D = 20.5;
  const NEGRO = 0x35373b, JUNTA = 0x292b2e, MARCO = 0x25272a, VID = 0x3d4a52;
  const MURO = 0x8d8c88, BLANCO = 0xdcdedd, NARANJA = 0xf0562f, AZUL = 0x24468f;
  const G = 0.5;   // glass line, set back below the fascia
  const R = 2.6;   // back of the entrance recess
  const E0 = 4.3, E1 = 8.6;

  // ---- Massing ----
  caja(0, W, 0, 8.2, R, D, 'concreto', MURO);
  caja(0, E0, 0, 4.2, G, R, 'liso', 0x45474a);
  caja(E1, W, 0, 4.2, G, R, 'liso', 0x45474a);
  caja(0, W, 4.2, 8.2, G, R, 'liso', 0x45474a);

  // Dark fascia and its return along the sides
  caja(0, W, 5.75, 8.8, 0, G, 'liso', NEGRO);
  caja(0, W, 8.2, 8.8, G, 0.75, 'liso', NEGRO);
  for (let i = 1; i < 26; i++) {
    const x = i * 0.5;
    caja(x - 0.012, x + 0.012, 5.78, 8.72, -0.02, 0, 'liso', JUNTA);
  }
  caja(0, W, 8.72, 8.82, -0.05, 0.8, 'metal', 0x2b2d30);
  caja(0, W, 5.68, 5.78, -0.04, G, 'metal', 0x2b2d30);

  // Edge fins and structural columns
  caja(0, 0.35, 0, 8.9, -0.12, 0.7, 'liso', 0x2c2e31);
  caja(12.72, W, 0, 5.75, 0, G, 'liso', 0x3b3d40);
  caja(E0 - 0.14, E0 + 0.1, 0, 5.75, 0.2, G + 0.1, 'liso', 0x303236);
  caja(10.92, 11.14, 0, 5.75, 0.2, G + 0.1, 'liso', 0x303236);

  // ---- Clerestory ----
  ventana('frente', 0.4, 4.14, 4.42, 5.68, G, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  ventana('frente', 4.42, 10.9, 4.42, 5.68, G, {vidrio: VID, marco: MARCO, nx: 5, ny: 1});
  ventana('frente', 11.16, 12.7, 4.42, 5.68, G, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  caja(0.35, 12.72, 4.16, 4.42, 0.3, G, 'metal', 0x2f3134);

  // ---- Ground floor glazing ----
  ventana('frente', 0.4, 2.05, 0.15, 4.14, G, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  ventana('frente', 2.08, 4.14, 0.15, 4.14, G, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', E1 + 0.05, 10.9, 0.15, 4.14, G, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 11.16, 12.7, 0.15, 4.14, G, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  caja(0.35, E0 - 0.14, 0, 0.15, 0.4, G, 'concreto', 0x77777a);
  caja(E1, 12.72, 0, 0.15, 0.4, G, 'concreto', 0x77777a);

  // White patterned panels in the upper part of the shopfront
  const panel = (a, b) => {
    const y0 = 2.75, y1 = 4.1, z = 0.4;
    caja(a, b, y0, y1, z, G, 'liso', BLANCO);
    rejilla(a, b, y0, y1, 8, 5, (x0, x1, h0, h1) => {
      const cx = (x0 + x1) / 2, cy = (h0 + h1) / 2, rx = 0.075, ry = 0.075;
      cuad([cx - rx, cy, z - 0.012], [cx, cy - ry, z - 0.012],
           [cx + rx, cy, z - 0.012], [cx, cy + ry, z - 0.012], 'liso', 0xb9bdbe);
    }, {margenX: 0, margenY: 0});
  };
  panel(2.15, 4.1);
  panel(8.72, 10.85);

  // ---- Recessed entrance ----
  techo(E0, E1, G, R, 0.03, 'concreto', 0x9b9a96);
  ventana('frente', E0 + 0.05, E1 - 0.05, 3.0, 4.1, R, {vidrio: 0x2c353b, marco: MARCO, nx: 4, ny: 1});
  ventana('frente', E0 + 0.05, 5.4, 0.05, 2.95, R, {vidrio: 0x2c353b, marco: MARCO});
  ventana('frente', 5.45, 7.45, 0.05, 2.95, R, {vidrio: 0x262e33, marco: 0x4a4d50, nx: 2, ny: 1});
  ventana('frente', 7.5, E1 - 0.05, 0.05, 2.95, R, {vidrio: 0x2c353b, marco: MARCO});
  ventana('der', G + 0.15, R - 0.1, 0.1, 4.1, E0, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('izq', G + 0.15, R - 0.1, 0.1, 4.1, E1, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  caja(E1 - 0.12, E1 + 0.06, 0, 4.2, 0.3, G, 'liso', 0x303236);

  // Small yellow notices
  caja(0.75, 1.1, 1.75, 2.15, 0.4, G, 'liso', 0xe5c52e);
  caja(12.2, 12.55, 2.3, 2.7, 0.4, G, 'liso', 0xe5c52e);

  // ---- MOTOR YA sign ----
  aviso('frente', 3.45, 7.3, 6.62, 7.55, -0.05, 'MOTOR', {fondo: NEGRO, tinta: AZUL});
  aviso('frente', 3.6, 7.3, 6.28, 6.56, -0.05, 'COMPRA Y VENTA DE VEHÍCULOS', {fondo: NEGRO, tinta: AZUL});

  // Raised orange YA emblem, extruded from the fascia
  const letra = (p) => {
    const zf = -0.16;
    const f = p.map(q => [q[0], q[1], zf]);
    cuad(f[0], f[1], f[2], f[3], 'liso', NARANJA);
    for (let i = 0; i < 4; i++) {
      const a = p[i], b = p[(i + 1) % 4];
      cuad([a[0], a[1], zf], [b[0], b[1], zf], [b[0], b[1], 0], [a[0], a[1], 0], 'liso', 0xb83f22);
    }
  };
  letra([[7.0, 7.85], [7.5, 7.85], [8.08, 7.1], [7.8, 6.8]]);   // left arm of the Y
  letra([[7.5, 6.25], [7.92, 6.25], [8.62, 7.95], [8.2, 7.95]]); // shared diagonal
  letra([[8.2, 7.95], [8.62, 7.95], [9.4, 6.25], [8.92, 6.25]]); // right leg of the A
  letra([[8.02, 6.5], [8.13, 6.77], [8.75, 6.77], [8.86, 6.5]]); // crossbar

  // ---- Side party walls ----
  for (let i = 1; i < 5; i++) {
    const z = R + i * (D - R) / 5;
    pano('izq', z - 0.03, z + 0.03, 0, 8.2, 0, 'liso', 0x73726f);
    pano('der', z - 0.03, z + 0.03, 0, 8.2, W, 'liso', 0x73726f);
  }

  // ---- Parapets ----
  caja(0, 0.2, 8.2, 8.7, 0.75, D, 'concreto', 0x7d7c79);
  caja(W - 0.2, W, 8.2, 8.7, 0.75, D, 'concreto', 0x7d7c79);
  caja(0.2, W - 0.2, 8.2, 8.6, D - 0.2, D, 'concreto', 0x7d7c79);

  // ---- Roof: low metal gable behind the parapet ----
  const x0 = 0.2, x1 = W - 0.2, z0 = 0.8, z1 = D - 0.2, zm = (z0 + z1) / 2;
  const yb = 8.23, yt = 8.68;
  inclinado(x0, x1, yb, z0, yt, zm, 'metal', 0x9a9ea0);
  inclinado(x0, x1, yt, zm, yb, z1, 'metal', 0x9a9ea0);
}
