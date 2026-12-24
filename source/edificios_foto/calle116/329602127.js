export const medidas = { ancho: 11.2, fondo: 17.1, alto: 7.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdcdcda, JUNTA = 0xc6c7c6, GRIS = 0x9b9c9d, GRIS2 = 0x85878a;
  const VID = 0x39434a, MARCO = 0x55595c, ROJO = 0xc8343a, ZOC = 0xa9aaa8;
  const H = 6.35, TOP = 7.2;
  const op = (nx, ny) => ({ vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.06, nx, ny });

  // ---------- Volumes: L-shaped plan with a recessed entrance on the left ----------
  caja(2.2, 11.0, 0, H, 0.2, 3.8, 'liso', BLANCO);
  caja(1.5, 11.0, 0, H, 3.8, 16.9, 'liso', BLANCO);
  caja(0.2, 1.5, 0, H, 3.8, 8.3, 'liso', BLANCO);
  caja(0.2, 1.5, 3.3, H, 8.3, 12.1, 'liso', BLANCO);
  caja(0.2, 1.5, 0, H, 12.1, 16.9, 'liso', BLANCO);

  // ---------- Grey metal fascia, flat roof and parapet ----------
  caja(0.05, 11.15, H, 6.98, 3.6, 17.05, 'metal', GRIS);
  caja(2.05, 11.15, H, 6.98, 0.03, 3.6, 'metal', GRIS);
  techo(0.25, 10.95, 3.8, 16.85, 6.99, 'concreto', 0x8f8f8b);
  techo(2.25, 10.95, 0.23, 3.8, 6.99, 'concreto', 0x8f8f8b);
  caja(2.05, 11.15, 6.98, TOP, 0.03, 0.23, 'metal', GRIS);
  caja(10.95, 11.15, 6.98, TOP, 0.23, 17.05, 'metal', GRIS);
  caja(0.05, 10.95, 6.98, TOP, 16.85, 17.05, 'metal', GRIS);
  caja(0.05, 0.25, 6.98, TOP, 3.6, 16.85, 'metal', GRIS);
  caja(0.25, 2.25, 6.98, TOP, 3.6, 3.8, 'metal', GRIS);
  caja(2.05, 2.25, 6.98, TOP, 0.23, 3.6, 'metal', GRIS);

  // ---------- AUTOEXPO lettering on the fascia ----------
  const letras = { fondo: GRIS, tinta: ROJO };
  aviso('frente', 3.9, 8.5, 6.4, 7.16, 0.01, 'AUTOEXPO', letras);
  aviso('der', 7.4, 11.5, 6.4, 7.16, 11.17, 'AUTOEXPO', letras);
  aviso('izq', 11.9, 15.7, 6.4, 7.16, 0.03, 'AUTOEXPO', letras);

  // ---------- Front: large blank panelled wall ----------
  for (let i = 1; i < 6; i++) {
    const x = 2.2 + i * 8.8 / 6;
    pano('frente', x - 0.015, x + 0.015, 0.25, H, 0.19, 'liso', JUNTA);
  }
  for (const y of [2.1, 4.2]) {
    pano('frente', 2.2, 11.0, y - 0.015, y + 0.015, 0.188, 'liso', JUNTA);
  }
  caja(2.2, 11.0, 0, 0.25, 0.16, 0.2, 'concreto', ZOC);
  // small green plate by the left edge
  caja(2.45, 2.95, 3.3, 3.55, 0.15, 0.2, 'liso', 0x2f6b55);
  // downpipe
  caja(2.26, 2.34, 0, H, 0.12, 0.2, 'metal', 0xb9bbbb);

  // Set-back part of the front: tall glazing on both storeys
  ventana('frente', 0.4, 2.05, 3.7, 6.2, 3.8, op(2, 3));
  ventana('frente', 0.4, 2.05, 0.7, 3.15, 3.8, op(2, 3));

  // ---------- Right side ----------
  const D = 11.0;
  // upper storey
  ventana('der', 2.1, 4.32, 3.75, 6.25, D, op(3, 2));
  ventana('der', 4.38, 6.6, 3.75, 6.25, D, op(3, 2));
  ventana('der', 7.1, 9.1, 4.05, 6.25, D, op(2, 2));
  ventana('der', 9.5, 10.8, 5.85, 6.25, D, op(2, 1));
  ventana('der', 11.0, 12.3, 5.85, 6.25, D, op(2, 1));
  ventana('der', 12.9, 15.8, 3.9, 6.25, D, op(4, 2));
  // lower storey
  ventana('der', 2.1, 4.32, 0.85, 3.3, D, op(3, 2));
  ventana('der', 4.38, 6.6, 0.85, 3.3, D, op(3, 2));
  ventana('der', 9.3, 10.7, 2.1, 3.1, D, op(2, 1));
  ventana('der', 12.2, 15.8, 0.95, 3.3, D, op(5, 2));
  // low openings at the base
  ventana('der', 2.1, 4.3, 0.2, 0.55, D, op(3, 1));
  ventana('der', 4.4, 6.6, 0.2, 0.55, D, op(3, 1));
  // floor line
  pano('der', 0.2, 16.9, 3.5, 3.54, D + 0.01, 'liso', JUNTA);
  // small top-hung awning sash, open
  cuad([D + 0.01, 3.12, 9.3], [D + 0.01, 3.12, 10.7], [D + 0.15, 2.7, 10.7], [D + 0.15, 2.7, 9.3], 'metal', MARCO);
  // louvred vent
  caja(D, D + 0.04, 0.8, 1.4, 7.1, 7.8, 'metal', 0xb4b6b6);
  for (let i = 0; i < 5; i++) {
    pano('der', 7.16, 7.74, 0.87 + i * 0.1, 0.91 + i * 0.1, D + 0.05, 'metal', 0x6c6f71);
  }
  // utility meter cabinets
  for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) {
    const z = 8.2 + i * 0.42, y = 0.7 + j * 0.42;
    caja(D, D + 0.06, y, y + 0.36, z, z + 0.36, 'metal', 0xa9abaa);
    pano('der', z + 0.1, z + 0.26, y + 0.12, y + 0.26, D + 0.07, 'liso', 0x4b4e50);
  }
  // green plate near the front corner
  caja(D, D + 0.05, 3.3, 3.55, 0.5, 0.95, 'liso', 0x2f6b55);

  // ---------- Left side: showroom glazing and entrance ----------
  const I = 0.2;
  const tramos = [[4.2, 7.9], [8.5, 11.9], [12.5, 16.2]];
  for (const [a, b] of tramos) ventana('izq', a, b, 3.75, 6.25, I, op(4, 2));
  ventana('izq', 4.2, 7.9, 0.75, 3.25, I, op(4, 2));
  ventana('izq', 12.5, 16.2, 0.75, 3.25, I, op(4, 2));
  pano('izq', 3.8, 16.9, 3.5, 3.54, I - 0.01, 'liso', JUNTA);
  // recessed entrance with brick steps
  caja(0.95, 1.5, 0, 0.6, 8.3, 12.1, 'ladrillo', 0x8d5a48);
  caja(0.6, 0.95, 0, 0.4, 8.3, 12.1, 'ladrillo', 0x8d5a48);
  caja(0.25, 0.6, 0, 0.2, 8.3, 12.1, 'ladrillo', 0x8d5a48);
  ventana('izq', 8.45, 9.3, 0.62, 3.2, 1.5, op(1, 2));
  ventana('izq', 9.35, 11.05, 0.62, 3.2, 1.5, op(2, 1));
  ventana('izq', 11.1, 11.95, 0.62, 3.2, 1.5, op(1, 2));
  caja(1.4, 1.44, 1.4, 2.0, 10.08, 10.12, 'metal', 0xc4c6c7);
  caja(1.4, 1.44, 1.4, 2.0, 10.28, 10.32, 'metal', 0xc4c6c7);
  caja(1.4, 1.5, 1.68, 1.72, 10.08, 10.12, 'metal', 0xc4c6c7);
  caja(1.4, 1.5, 1.68, 1.72, 10.28, 10.32, 'metal', 0xc4c6c7);

  // ---------- Back: inferred, plain wall with service openings ----------
  const F = 16.9;
  ventana('fondo', 1.6, 4.0, 4.3, 5.9, F, op(3, 1));
  ventana('fondo', 7.2, 9.6, 4.3, 5.9, F, op(3, 1));
  ventana('fondo', 7.2, 9.6, 1.1, 2.8, F, op(3, 1));
  caja(2.2, 3.2, 0, 2.2, F, F + 0.05, 'metal', GRIS2);
  pano('fondo', 0.2, 11.0, 3.5, 3.54, F + 0.01, 'liso', JUNTA);

  // ---------- Concrete plinth on the sides ----------
  caja(D, D + 0.03, 0, 0.18, 0.2, 16.9, 'concreto', ZOC);
  caja(I - 0.03, I, 0, 0.25, 3.8, 8.3, 'concreto', ZOC);
  caja(I - 0.03, I, 0, 0.25, 12.1, 16.9, 'concreto', ZOC);
}
