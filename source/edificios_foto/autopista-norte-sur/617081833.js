export const medidas = { ancho: 16.0, fondo: 17.3, alto: 8.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const B = 0xe9e9eb, B2 = 0xdcdde0, G = 0x45464b, N = 0x24262a, V = 0x39444a, R = 0x9a9b9b, AZ = 0x2559a3;
  const zi = 1.0;   // front plane of the left block
  const zc = 1.7;   // back of the left recesses
  const zr = 1.8;   // back of the entrance recess

  // ---------- MAIN VOLUMES ----------
  caja(0, 7.75, 0, 7.15, zc, 17.2, 'liso', B);            // left body
  caja(7.75, 10.5, 0, 8.0, zr, 8.0, 'liso', B);           // taller central body
  caja(7.75, 11.3, 0, 7.15, 8.0, 17.2, 'liso', B);        // central rear
  caja(10.5, 16, 0, 7.4, zr, 8.0, 'liso', B);             // right body
  caja(11.3, 16, 0, 7.15, 8.0, 11.5, 'liso', B);          // right rear
  caja(11.3, 15.9, 0, 3.2, 14.9, 17.2, 'liso', B2);       // low volume behind the patio

  // ---------- LEFT BLOCK: front layer with recesses ----------
  caja(0, 7.75, 6.9, 7.5, zi, zc, 'liso', B);
  caja(0, 7.4, 5.75, 6.9, zi, zc, 'liso', B);
  caja(0, 0.72, 3.5, 5.75, zi, zc, 'liso', B);
  caja(0, 3.85, 2.35, 3.5, zi, zc, 'liso', B);
  caja(0, 0.4, 0, 2.35, zi, zc, 'liso', B);
  caja(0.4, 3.85, 0, 0.2, zi, zc, 'liso', B);
  caja(3.85, 4.25, 0, 5.75, zi, zc, 'liso', B);
  caja(7.0, 7.4, 0, 5.75, zi, zc, 'liso', B);
  caja(4.25, 7.0, 4.65, 5.75, zi, zc, 'liso', B);
  caja(4.25, 7.0, 0, 0.12, zi, zc, 'liso', B2);

  // upper recess: dark panel with a low strip window
  pano('frente', 0.72, 3.85, 3.5, 5.75, zc - 0.02, 'liso', G);
  pano('der', zi + 0.02, zc, 3.5, 5.75, 0.73, 'liso', G);
  pano('izq', zi + 0.02, zc, 3.5, 5.75, 3.84, 'liso', G);
  ventana('frente', 0.8, 3.3, 3.55, 4.65, zc - 0.03, {vidrio: 0x59636a, marco: N, nx: 2, ny: 1, grosor: 0.05});
  pano('frente', 0.95, 1.98, 4.12, 4.55, zc - 0.07, 'liso', 0xc9cac6);
  pano('frente', 2.12, 3.18, 4.12, 4.55, zc - 0.07, 'liso', 0xc9cac6);

  // ground floor window
  pano('frente', 0.4, 3.85, 0.2, 2.35, zc - 0.02, 'liso', G);
  pano('izq', zi + 0.02, zc, 0.2, 2.35, 3.84, 'liso', G);
  ventana('frente', 0.42, 3.2, 0.22, 2.3, zc - 0.03, {vidrio: V, marco: N, nx: 2, ny: 1, grosor: 0.05});
  pano('frente', 0.55, 1.75, 1.85, 2.2, zc - 0.07, 'liso', 0xb9bab6);
  pano('frente', 1.88, 3.08, 1.85, 2.2, zc - 0.07, 'liso', 0xb9bab6);

  // double-height shop window
  caja(4.25, 7.0, 0.12, 4.65, zi + 0.3, zc, 'liso', N);
  ventana('frente', 4.27, 6.98, 0.12, 4.63, zi + 0.28, {vidrio: V, marco: N, nx: 2, ny: 3, grosor: 0.06});
  caja(4.3, 6.95, 2.62, 2.72, zi + 0.18, zi + 0.3, 'metal', 0x8b9294);

  // logo
  aviso('frente', 4.55, 7.15, 6.0, 7.0, zi - 0.03, 'KVO', {fondo: B, tinta: AZ});
  aviso('frente', 4.55, 7.15, 5.68, 5.98, zi - 0.03, 'ILUMINACION LED - TAIWAN', {fondo: B, tinta: AZ});

  // dark vertical slit between the two blocks
  pano('frente', 7.4, 7.75, 0, 6.9, zc - 0.02, 'vidrio', 0x25282c);
  pano('der', zi + 0.02, zc, 0, 6.9, 7.41, 'liso', N);

  // ---------- CENTRAL WALL, turning into the entrance recess ----------
  caja(7.75, 9.05, 0, 8.2, 0, zr, 'liso', B);
  cuad([9.05, 0, 0], [10.5, 0, zr], [10.5, 8.2, zr], [9.05, 8.2, 0], 'liso', B);
  cuad([9.05, 8.2, 0], [10.5, 8.2, zr], [9.8, 8.2, zr], [9.05, 8.2, zr], 'liso', B2);

  // ---------- RIGHT PIER WITH ITS THREE WINDOWS ----------
  caja(12.25, 16, 0, 7.7, 0, zr, 'liso', B);
  ventana('frente', 12.9, 14.05, 0.65, 2.5, -0.01, {vidrio: V, marco: N, nx: 1, ny: 2, grosor: 0.05});
  ventana('frente', 12.9, 14.05, 3.1, 4.95, -0.01, {vidrio: V, marco: N, nx: 1, ny: 2, grosor: 0.05});
  ventana('frente', 12.9, 14.05, 5.6, 6.95, -0.01, {vidrio: V, marco: N, nx: 1, ny: 2, grosor: 0.05});

  // ---------- ENTRANCE RECESS AND BALCONIES ----------
  caja(9.0, 12.25, 2.42, 2.8, 0.03, zr, 'liso', B);
  caja(9.0, 12.25, 4.97, 5.25, 0.03, zr, 'liso', B);
  caja(10.5, 12.25, 7.0, 7.7, zr - 0.15, zr + 0.1, 'liso', B);
  caja(9.0, 12.25, 0, 0.15, 0.03, zr, 'concreto', 0x77787a);
  ventana('frente', 10.55, 11.8, 5.27, 6.98, zr - 0.02, {vidrio: 0x30383d, marco: N, nx: 2, ny: 1, grosor: 0.05});
  ventana('frente', 10.55, 11.8, 2.82, 4.95, zr - 0.02, {vidrio: 0x30383d, marco: N, nx: 2, ny: 1, grosor: 0.05});
  baranda('frente', 9.2, 12.25, 2.8, 0.1, {alto: 0.92, color: 0x3a3c40, cada: 0.6});
  for (let k = 1; k <= 3; k++)
    caja(9.2, 12.25, 2.8 + k * 0.22, 2.825 + k * 0.22, 0.09, 0.115, 'metal', 0x3a3c40);

  // front door and side grille
  caja(10.55, 11.6, 0.15, 2.4, zr - 0.08, zr, 'liso', 0x3b332e);
  caja(10.62, 11.53, 0.2, 2.32, zr - 0.11, zr - 0.08, 'liso', 0x51463e);
  caja(11.38, 11.43, 0.95, 1.4, zr - 0.16, zr - 0.11, 'metal', 0xb0b2b4);
  ventana('frente', 11.62, 12.2, 0.17, 2.4, zr - 0.02, {vidrio: 0x30383d, marco: N, grosor: 0.05});
  pano('izq', 0.45, 1.5, 0.15, 2.4, 12.23, 'liso', 0x2c2e32);
  for (let k = 0; k < 7; k++)
    caja(12.18, 12.25, 0.15, 2.4, 0.45 + k * 0.168, 0.485 + k * 0.168, 'metal', 0x6a6d70);

  // ---------- ROOF ----------
  const t = 0.18;
  techo(t, 7.75, zc, 17.0, 7.17, 'concreto', R);
  techo(7.75, 11.12, 8.0, 17.0, 7.17, 'concreto', R);
  techo(11.3, 15.82, 8.0, 11.32, 7.17, 'concreto', R);
  techo(10.5, 15.82, zr, 8.0, 7.42, 'concreto', R);
  techo(7.95, 10.3, zr, 7.8, 8.02, 'concreto', R);
  techo(11.3, 15.7, 15.1, 17.0, 3.22, 'concreto', R);
  // parapets
  caja(0, t, 7.15, 7.5, zc, 17.2, 'liso', B);
  caja(t, 11.3, 7.15, 7.5, 17.02, 17.2, 'liso', B);
  caja(11.12, 11.3, 7.15, 7.5, 11.5, 17.02, 'liso', B);
  caja(11.12, 16, 7.15, 7.5, 11.32, 11.5, 'liso', B);
  caja(15.82, 16, 7.15, 7.7, 8.0, 11.32, 'liso', B);
  caja(15.82, 16, 7.4, 7.7, zr, 8.0, 'liso', B);
  caja(7.75, 7.93, 8.0, 8.2, zr, 8.0, 'liso', B);
  caja(10.32, 10.5, 8.0, 8.2, zr, 8.0, 'liso', B);
  caja(7.93, 10.32, 8.0, 8.2, 7.82, 8.0, 'liso', B);
  caja(9.05, 10.5, 8.0, 8.2, zr, zr + t, 'liso', B);
  // metal flashing on the front edges
  caja(0, 7.75, 7.5, 7.54, zi, zi + 0.25, 'metal', 0xa9abad);
  caja(12.25, 16, 7.7, 7.74, 0, 0.25, 'metal', 0xa9abad);
  // skylight
  caja(3.0, 5.4, 7.15, 7.42, 8.5, 11.5, 'metal', 0x8a8d90);
  techo(3.1, 5.3, 8.6, 11.4, 7.44, 'vidrio', 0x5a6a72);

  // ---------- REAR AND PATIO ----------
  rejilla(0.6, 10.7, 0.6, 6.8, 4, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.4, y1 - 0.4, 17.21, {vidrio: V, marco: G, nx: 2, ny: 1});
  }, {margenX: 0.45, margenY: 0.2});
  rejilla(11.6, 15.7, 0.3, 6.9, 2, 3, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.2, y1 - 0.2, 11.51, {vidrio: V, marco: G, nx: 2, ny: 1});
  }, {margenX: 0.3, margenY: 0.2});
  ventana('der', 12.2, 14.2, 3.9, 5.6, 11.31, {vidrio: V, marco: G, nx: 2, ny: 1});
  ventana('der', 12.2, 14.2, 0.1, 2.4, 11.31, {vidrio: V, marco: G, nx: 2, ny: 1});
  ventana('fondo', 12.4, 14.8, 1.1, 2.4, 17.21, {vidrio: V, marco: G, nx: 3, ny: 1});
}
