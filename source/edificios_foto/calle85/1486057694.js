export const medidas = { ancho: 20.1, fondo: 35.5, alto: 28.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xaba08f, BANDA = 0xbdb3a3, PIER = 0x978c7c, BLANCO = 0xdcdcd8;
  const GRIS = 0x9dabb8, JUNTA = 0x7f8c98, LADR = 0x9a7a5c, FIN = 0x7a5a42;
  const AZUL = 0x2c5486, AZUL2 = 0x5f93bd, OSC = 0x25303c, TECHO = 0x8b8883;
  const L = 0.3, R = 18.9, F = 5, B = 34.9;
  const PB = 3.4, H = 3.1, N = 7, TOP = PB + N * H; // 25.1
  const yp = i => PB + i * H;

  // ---------- main volumes ----------
  caja(L, R, 0, TOP, F, 9, 'concreto', CON);
  caja(L, R, 0, TOP, 9, 19, 'concreto', CON);
  caja(L, R, 0, TOP, 19, 24, 'concreto', CON);
  caja(L, R, 0, TOP, 24, B, 'concreto', CON);

  // tall white party wall / core on the right side
  caja(12.5, R + 0.05, TOP, 27.8, 9, 19, 'liso', BLANCO);
  caja(13.5, R + 0.05, TOP, 26.8, 19, 24, 'liso', 0xc9c4ba);
  techo(12.5, R, 9, 19, 27.82, 'concreto', TECHO);
  techo(13.5, R, 19, 24, 26.82, 'concreto', TECHO);

  // ---------- front facade ----------
  for (let i = 0; i <= N; i++) {
    const y = yp(i);
    caja(L, R + 0.12, y - 0.3, y + 0.3, F - 0.3, F + 0.05, 'concreto', BANDA);
    caja(R - 0.05, R + 0.12, y - 0.3, y + 0.3, F, 9, 'concreto', BANDA);
  }
  const vanos = [[3.1, 4.6, 1], [5.6, 8.0, 2], [9.0, 10.5, 1], [11.5, 13.7, 2]];
  for (let i = 0; i < N; i++) {
    const y0 = yp(i) + 0.32, y1 = yp(i + 1) - 0.32;
    // light glazed left corner
    ventana('frente', L + 0.05, 2.3, y0, y1, F, {vidrio: AZUL2, marco: OSC, nx: 2});
    ventana('izq', F + 0.05, F + 2.2, y0, y1, L, {vidrio: AZUL2, marco: OSC, nx: 2, saliente: 0.04});
    for (const v of vanos)
      ventana('frente', v[0], v[1], y0, y1, F, {vidrio: AZUL, marco: OSC, nx: v[2]});
    // piers standing slightly proud between the windows
    for (const q of [[2.4, 3.0], [4.75, 5.45], [8.15, 8.85], [10.65, 11.35], [13.85, 14.25]])
      caja(q[0], q[1], y0 - 0.05, y1 + 0.05, F - 0.15, F + 0.05, 'concreto', PIER);

    if (i < 3) {
      // projecting bay with chamfered left end
      const a = 14.4, b = 15.2, zf = F - 0.95, ya = yp(i), yb = yp(i + 1);
      caja(b, R, ya - 0.3, yb + 0.3, zf, F + 0.05, 'concreto', CON);
      ventana('frente', b + 0.06, R - 0.06, y0, y1, zf, {vidrio: AZUL, marco: OSC, nx: 3});
      ventana('der', zf + 0.06, F + 1.6, y0, y1, R, {vidrio: AZUL, marco: OSC, nx: 2});
      cuad([a, y0, F], [b, y0, zf], [b, y1, zf], [a, y1, F], 'vidrio', AZUL);
      for (const y of [ya, yb]) {
        caja(b, R + 0.12, y - 0.3, y + 0.3, zf - 0.12, F, 'concreto', BANDA);
        cuad([a, y - 0.32, F], [b, y - 0.32, zf - 0.12], [b, y + 0.32, zf - 0.12], [a, y + 0.32, F], 'concreto', BANDA);
        for (const h of [y - 0.32, y + 0.32])
          cuad([a, h, F], [b, h, zf - 0.12], [b + 0.05, h, zf - 0.12], [b + 0.05, h, F], 'concreto', BANDA);
      }
    } else {
      ventana('frente', 14.6, R - 0.06, y0, y1, F, {vidrio: AZUL, marco: OSC, nx: 3});
      ventana('der', F + 0.06, F + 1.6, y0, y1, R, {vidrio: AZUL, marco: OSC, nx: 1});
    }
    // second window on the front stretch of the right side
    ventana('der', 7.3, 8.6, y0, y1, R, {vidrio: AZUL, marco: OSC});
  }
  // ground floor behind the hoarding
  ventana('frente', 1.0, 4.6, 0.15, 2.9, F, {vidrio: AZUL, marco: OSC, nx: 3});
  ventana('frente', 5.6, 8.0, 0.15, 2.9, F, {vidrio: AZUL, marco: OSC, nx: 2});
  pano('frente', 9.2, 14.0, 0.1, 2.8, F - 0.03, 'metal', 0x4a4b4c);
  ventana('frente', 15.0, 18.4, 0.5, 2.9, F, {vidrio: AZUL, marco: OSC, nx: 3});

  // ---------- right side: party wall ----------
  caja(R - 0.05, R + 0.08, 5.6, 27.8, 9, 19, 'liso', BLANCO);
  // blue-grey panelled cladding with stepped top
  const px = R + 0.1;
  const pasos = [[9.1, 12.4, 23.2], [12.4, 15.7, 21.6], [15.7, 18.9, 20.0]];
  for (const s of pasos) {
    pano('der', s[0], s[1], 5.6, s[2], px, 'liso', GRIS);
    for (let y = 6.8; y < s[2]; y += 1.2)
      pano('der', s[0], s[1], y, y + 0.035, px + 0.01, 'liso', JUNTA);
    for (let k = 0; k < 3; k++) {
      const z = s[0] + k * 1.1;
      pano('der', z, z + 0.035, 5.6, s[2], px + 0.01, 'liso', JUNTA);
    }
  }
  // small windows high in the white wall
  for (const z of [15.2, 17.2])
    ventana('der', z, z + 0.8, 24.6, 25.9, R + 0.08, {vidrio: AZUL, marco: OSC, saliente: 0.04});
  // perforated brick base
  caja(R - 0.05, R + 0.2, 0, 5.6, 9, 19, 'ladrillo', LADR);
  rejilla(14.2, 18.8, 2.9, 5.4, 12, 8, (a0, a1, y0, y1, i, j) => {
    if ((i + j) % 2 === 0) pano('der', a0, a1, y0, y1, R + 0.215, 'liso', 0x4e3d30);
  }, {margenX: 0.08, margenY: 0.07});

  // beige core with small windows
  for (let i = 0; i < N; i++) {
    const y = yp(i);
    ventana('der', 19.7, 20.7, y + 0.9, y + 2.4, R, {vidrio: 0x7f98ab, marco: 0xd5d3cd});
    ventana('der', 21.9, 22.9, y + 0.9, y + 2.4, R, {vidrio: 0x7f98ab, marco: 0xd5d3cd});
    pano('der', 19, 24, y - 0.06, y + 0.06, R + 0.02, 'liso', PIER);
  }
  // tall brown fin
  caja(R - 0.05, 19.75, 0, 27.3, 24, 24.5, 'metal', FIN);

  // rear stretch: blue glass and projecting balconies
  for (let i = 0; i < N; i++) {
    const y = yp(i);
    ventana('der', 24.7, 29.4, y + 0.2, y + 2.75, R, {vidrio: AZUL, marco: OSC, nx: 4});
    ventana('der', 30.1, 34.6, y + 0.2, y + 2.75, R, {vidrio: AZUL, marco: OSC, nx: 4});
    caja(R - 0.05, 19.95, y - 0.2, y + 0.15, 25.2, 29.2, 'concreto', BANDA);
    caja(R - 0.05, 19.95, y - 0.2, y + 0.15, 30.6, 34.6, 'concreto', BANDA);
    baranda('der', 25.25, 29.15, y + 0.15, 19.88, {alto: 0.95, color: OSC, vidrio: AZUL2});
    baranda('der', 30.65, 34.55, y + 0.15, 19.88, {alto: 0.95, color: OSC, vidrio: AZUL2});
  }
  caja(R - 0.05, 19.95, TOP - 0.2, TOP + 0.15, 24.5, 34.8, 'concreto', BANDA);

  // ---------- left side: mostly blank ----------
  for (let i = 0; i < N; i++) {
    const y = yp(i);
    for (const z of [10.5, 16, 21.5, 27, 31.5])
      ventana('izq', z, z + 1.4, y + 0.9, y + 2.5, L, {vidrio: AZUL, marco: OSC, saliente: 0.04});
    pano('izq', 7.3, B, y - 0.08, y + 0.08, L - 0.015, 'liso', PIER);
  }

  // ---------- back ----------
  for (let i = 0; i < N; i++) {
    const y = yp(i);
    caja(L, R, y - 0.25, y + 0.2, B - 0.05, B + 0.15, 'concreto', BANDA);
    rejilla(0.8, 18.4, y + 0.35, y + 2.75, 6, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, B, {vidrio: AZUL, marco: OSC, nx: 2});
    }, {margenX: 0.4, margenY: 0});
  }

  // ---------- roof ----------
  techo(L, R, F, B, TOP + 0.02, 'concreto', TECHO);
  const P = TOP + 0.85;
  caja(L, R, TOP, P, F, F + 0.2, 'concreto', BANDA);
  caja(L, L + 0.2, TOP, P, F, B, 'concreto', BANDA);
  caja(L, R, TOP, P, B - 0.2, B, 'concreto', BANDA);
  caja(R - 0.2, R, TOP, P, F, 9, 'concreto', BANDA);
  caja(R - 0.2, R, TOP, P, 24, B, 'concreto', BANDA);
  caja(14, 17.5, 27.8, 28.8, 11, 15, 'liso', BLANCO);
  caja(4, 7, TOP, TOP + 1.3, 20, 23, 'metal', 0xa3a5a5);
  caja(8, 9.6, TOP, TOP + 1.1, 27, 29, 'metal', 0xa3a5a5);
  pano('frente', 13.4, 14.3, TOP + 0.1, TOP + 2.2, 8.97, 'metal', 0x5b5f62);

  // ---------- street edge: glazed gatehouse ----------
  const GT = 0xb39a80;
  caja(L, 7.6, 0, 2.95, 0.3, 3.6, 'ladrillo', GT);
  caja(L - 0.05, 7.75, 2.95, 3.3, 0.05, 3.7, 'liso', 0xc4b39c);
  techo(L, 7.7, 0.1, 3.65, 3.32, 'concreto', 0xb5b1a8);
  ventana('frente', 0.7, 2.7, 0.12, 2.8, 0.3, {vidrio: 0x3b4a50, marco: 0x2b2927, nx: 2});
  ventana('frente', 2.8, 4.5, 0.05, 2.8, 0.3, {vidrio: 0x3b4a50, marco: 0x2b2927, nx: 2});
  ventana('frente', 4.6, 6.6, 0.12, 2.8, 0.3, {vidrio: 0x3b4a50, marco: 0x2b2927, nx: 2});
  caja(6.75, 7.65, 0, 2.95, 0.15, 0.4, 'ladrillo', GT);
  caja(L, L + 0.2, 0, 2.7, 3.6, F, 'concreto', BANDA);

  // beige panelled hoarding
  const VZ = 1.25, VC = 0xb2a899;
  caja(7.55, 20.0, 0, 2.9, VZ, VZ + 0.15, 'liso', VC);
  for (let k = 1; k < 4; k++)
    pano('frente', 7.75, 20.0, k * 0.72, k * 0.72 + 0.03, VZ - 0.015, 'liso', 0x847b6e);
  for (let k = 0; k < 5; k++) {
    const x = 7.8 + k * 3.02;
    caja(x, x + 0.08, 0, 2.93, VZ - 0.05, VZ + 0.02, 'metal', 0x90877a);
  }
  // grey block boundary wall on the right
  caja(19.8, 20.0, 0, 3.0, VZ, 9, 'concreto', 0x8c8b87);
  caja(R - 0.05, 20.0, 0, 3.0, 8.8, 9.05, 'concreto', 0x8c8b87);
  // forecourt slab
  caja(L, 19.9, 0, 0.06, VZ + 0.05, F + 0.05, 'concreto', 0x9a968e);
}
