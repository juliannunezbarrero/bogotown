export const medidas = { ancho: 12.9, fondo: 25.2, alto: 8.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x9b9ea1, GRIS2 = 0x8d9093, OSC = 0x55595d, NEGRO = 0x24272a;
  const ROJO = 0xc3222b, BLANCO = 0xe9ebec, VID = 0x2c363d;
  const F = 0.9;    // fascia and column plane
  const G = 1.5;    // recessed glazing plane
  const W = 12.8;   // right end
  const H = 8.2;    // parapet top
  const R = 7.5;    // roof level
  const S = 5.6;    // underside of the fascia

  // ---------- Massing ----------
  caja(0, W, 0, R, G, 19.1, 'liso', GRIS);
  caja(9.3, W, 0, R, 19.1, 25.1, 'liso', GRIS);
  // front fascia
  caja(0, W, S, H, F, G, 'liso', GRIS);
  // columns and end walls
  caja(0, 1.7, 0, S, F, G, 'liso', GRIS);
  caja(4.95, 5.25, 0, S, F + 0.15, G, 'liso', GRIS2);
  caja(8.6, 9.2, 0, S, F, G, 'liso', GRIS);
  caja(12.1, W, 0, S, F, G, 'liso', GRIS);
  // low plinth under the shop windows
  caja(1.7, 4.95, 0, 0.25, F + 0.2, G, 'concreto', OSC);
  caja(5.25, 8.6, 0, 0.25, F + 0.2, G, 'concreto', OSC);
  caja(9.2, 12.1, 0, 0.08, F + 0.1, G, 'concreto', 0x77797a);

  // ---------- Parapets and roof ----------
  caja(0, 0.2, R, H, G, 19.1, 'liso', GRIS);
  caja(W - 0.2, W, R, H, G, 25.1, 'liso', GRIS);
  caja(0.2, 9.3, R, H, 18.9, 19.1, 'liso', GRIS);
  caja(9.3, 9.5, R, H, 18.9, 25.1, 'liso', GRIS);
  caja(9.5, W - 0.2, R, H, 24.9, 25.1, 'liso', GRIS);
  techo(0.2, W - 0.2, G, 18.9, R + 0.02, 'metal', 0x858a8d);
  techo(9.5, W - 0.2, 18.9, 24.9, R + 0.02, 'metal', 0x858a8d);
  for (let z = 3.5; z < 18; z += 3) {
    caja(0.2, W - 0.2, R, R + 0.1, z, z + 0.08, 'metal', 0x74797c);
  }
  for (let i = 0; i < 3; i++) {
    caja(2.2 + i * 3.4, 3.4 + i * 3.4, R, R + 0.16, 7, 14, 'liso', 0xc9d0d2);
  }

  // ---------- Main facade glazing ----------
  const op = { vidrio: VID, marco: NEGRO, grosor: 0.08 };
  ventana('frente', 1.7, 4.95, 0.25, 4.3, G, { ...op, nx: 3, ny: 1 });
  ventana('frente', 1.7, 4.95, 4.3, S, G, { ...op, nx: 3, ny: 1 });
  ventana('frente', 5.25, 8.6, 0.25, 4.3, G, { ...op, nx: 3, ny: 1 });
  ventana('frente', 5.25, 8.6, 4.3, S, G, { ...op, nx: 3, ny: 1 });
  // showroom poster in the second bay
  pano('frente', 5.75, 8.2, 2.5, 5.3, G - 0.08, 'liso', 0x59656e);
  pano('frente', 5.75, 8.2, 2.5, 3.1, G - 0.09, 'liso', 0x3b4247);
  pano('frente', 6.1, 7.8, 3.0, 3.45, G - 0.1, 'liso', 0xb4babd);
  pano('frente', 6.5, 7.35, 3.45, 3.8, G - 0.1, 'liso', 0x7f898f);
  // entrance bay
  ventana('frente', 9.2, 12.1, 2.9, S, G, { ...op, nx: 3, ny: 2 });
  ventana('frente', 9.2, 9.9, 0.08, 2.9, G, op);
  ventana('frente', 9.9, 11.4, 0.08, 2.9, G, { ...op, nx: 2, ny: 1 });
  ventana('frente', 11.4, 12.1, 0.08, 2.9, G, op);
  caja(9.2, 12.1, 2.82, 3.0, G - 0.2, G, 'metal', OSC);
  caja(10.52, 10.56, 0.95, 1.65, G - 0.12, G, 'metal', 0xc8cccf);
  caja(10.74, 10.78, 0.95, 1.65, G - 0.12, G, 'metal', 0xc8cccf);
  // small blue plaque on the right column
  caja(12.22, 12.68, 3.0, 3.25, F - 0.03, F, 'liso', 0x2457a6);

  // ---------- Raised letters ----------
  const D = 0.08;
  const bar = (x0, x1, y0, y1, c) => caja(x0, x1, y0, y1, F - D, F, 'liso', c);
  const q = (a, b, c, d, col) => cuad(
    [a[0], a[1], F - 0.06], [b[0], b[1], F - 0.06],
    [c[0], c[1], F - 0.06], [d[0], d[1], F - 0.06], 'liso', col);

  // JMC emblem
  q([0.6, 7.5], [0.6, 6.45], [1.08, 6.45], [1.08, 6.95], ROJO);
  q([1.7, 7.5], [1.7, 6.45], [1.22, 6.45], [1.22, 6.95], ROJO);
  q([1.15, 7.6], [0.93, 7.25], [1.15, 6.98], [1.37, 7.25], ROJO);
  q([0.6, 6.36], [1.7, 6.36], [1.5, 6.0], [0.8, 6.0], ROJO);
  // J
  bar(2.58, 3.0, 6.0, 7.5, ROJO);
  bar(2.0, 2.58, 6.0, 6.38, ROJO);
  bar(2.0, 2.32, 6.38, 6.65, ROJO);
  // M
  bar(3.12, 3.5, 6.0, 7.5, ROJO);
  bar(4.22, 4.6, 6.0, 7.5, ROJO);
  q([3.5, 7.5], [3.5, 6.9], [3.86, 6.25], [3.86, 6.9], ROJO);
  q([4.22, 7.5], [4.22, 6.9], [3.86, 6.25], [3.86, 6.9], ROJO);
  // C
  bar(4.74, 5.14, 6.0, 7.5, ROJO);
  bar(5.14, 6.05, 7.12, 7.5, ROJO);
  bar(5.14, 6.05, 6.0, 6.38, ROJO);
  bar(5.7, 6.05, 6.88, 7.12, ROJO);
  bar(5.7, 6.05, 6.38, 6.62, ROJO);

  // JMEV emblem: slanted strokes forming a rhombus
  q([7.9, 6.75], [8.08, 6.55], [8.55, 7.4], [8.4, 7.65], BLANCO);
  q([8.12, 6.5], [8.27, 6.33], [8.66, 7.0], [8.52, 7.2], BLANCO);
  q([8.3, 6.28], [8.45, 6.0], [8.95, 6.85], [8.78, 7.05], BLANCO);
  q([7.9, 6.75], [8.08, 6.75], [8.5, 6.0], [8.34, 5.95], BLANCO);
  // J
  const b0 = 6.5, b1 = 7.08, t = 0.12;
  bar(9.72, 9.84, b0, b1, BLANCO);
  bar(9.3, 9.72, b0, b0 + t, BLANCO);
  // M
  bar(10.02, 10.14, b0, b1, BLANCO);
  bar(10.68, 10.8, b0, b1, BLANCO);
  q([10.14, b1], [10.14, b1 - 0.18], [10.41, 6.6], [10.41, 6.78], BLANCO);
  q([10.68, b1], [10.68, b1 - 0.18], [10.41, 6.6], [10.41, 6.78], BLANCO);
  // E, three separate bars
  bar(10.98, 11.6, b0, b0 + t, BLANCO);
  bar(10.98, 11.6, 6.73, 6.85, BLANCO);
  bar(10.98, 11.6, b1 - t, b1, BLANCO);
  // V
  q([11.72, b1], [11.88, b1], [12.16, 6.68], [12.1, b0], BLANCO);
  q([12.48, b1], [12.32, b1], [12.04, 6.68], [12.1, b0], BLANCO);

  // ---------- Fascia trims ----------
  caja(0, W, H - 0.06, H, F - 0.04, F, 'metal', 0xb0b3b5);
  caja(0, W, S, S + 0.05, F - 0.02, F, 'metal', OSC);

  // ---------- Party walls: blank with panel joints ----------
  for (let z = 5; z < 19; z += 4.5) {
    pano('izq', z, z + 0.04, 0, H, -0.005 + 0.005, 'liso', GRIS2);
    pano('der', z, z + 0.04, 0, H, W + 0.01, 'liso', GRIS2);
  }

  // ---------- Back ----------
  rejilla(0.6, 8.8, 4.2, 5.8, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 19.1, { vidrio: VID, marco: OSC, nx: 3 });
  }, { margenX: 0.3, margenY: 0.1 });
  caja(3.2, 6.4, 0, 3.4, 19.1, 19.16, 'metal', 0x767b7f);
  for (let y = 0.4; y < 3.3; y += 0.4) {
    caja(3.2, 6.4, y, y + 0.04, 19.16, 19.19, 'metal', OSC);
  }
  ventana('fondo', 10.0, 12.2, 4.2, 5.6, 25.1, { vidrio: VID, marco: OSC, nx: 3 });
  caja(10.5, 11.5, 0, 2.2, 25.1, 25.15, 'metal', OSC);
}
