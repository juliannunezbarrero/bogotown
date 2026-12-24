export const medidas = { ancho: 10, fondo: 11.4, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb8a27c, LADC = 0xc9b590, CREMA = 0xcfc3a4, REV = 0xa99c84;
  const GRIS = 0x85837d, BLANCO = 0xe4e2da, NEGRO = 0x26272a, TEJA = 0x77766f;
  const W = 10, F = 11.4;

  // ---- main volumes ----
  caja(0, W, 0, 6.7, 0.2, F, 'concreto', REV);
  caja(0, W, 0, 3.7, 0, 0.2, 'liso', 0x8d877a);
  caja(0, W, 3.7, 6.7, 0, 0.2, 'ladrillo', LAD);

  // ---- parapets, coping and roof ----
  caja(0, W, 6.7, 7.05, 0, 0.2, 'ladrillo', LADC);
  caja(0, W, 7.05, 7.2, -0.1, 0.25, 'concreto', CREMA);
  caja(0, 0.18, 6.7, 7.05, 0.2, F, 'concreto', REV);
  caja(W - 0.18, W, 6.7, 7.05, 0.2, F, 'concreto', REV);
  caja(0.18, W - 0.18, 6.7, 7.05, F - 0.18, F, 'concreto', REV);
  techo(0.18, W - 0.18, 0.2, F - 0.18, 6.72, 'concreto', 0x8b8880);
  // rooftop hatch and slab joints
  caja(7.4, 8.8, 6.7, 7.15, 7.6, 9.0, 'concreto', 0x99958b);
  caja(7.5, 8.7, 7.15, 7.2, 7.7, 8.9, 'metal', 0x6f7476);
  for (let i = 1; i < 4; i++) caja(0.2, W - 0.2, 6.7, 6.76, i * 2.8, i * 2.8 + 0.08, 'concreto', 0x74726c);

  // black water tank on its plinth
  caja(4.3, 5.7, 6.7, 7.25, 4.8, 6.2, 'concreto', 0x8f897c);
  const tambor = (cx, cz, r0, r1, y0, y1, col) => {
    const n = 12;
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      cuad([cx + r0 * Math.cos(a), y0, cz + r0 * Math.sin(a)],
           [cx + r0 * Math.cos(b), y0, cz + r0 * Math.sin(b)],
           [cx + r1 * Math.cos(b), y1, cz + r1 * Math.sin(b)],
           [cx + r1 * Math.cos(a), y1, cz + r1 * Math.sin(a)], 'liso', col);
    }
  };
  tambor(5, 5.5, 0.5, 0.58, 7.25, 8.2, 0x202225);
  tambor(5, 5.5, 0.62, 0.62, 8.15, 8.27, 0x2b2d30);
  tambor(5, 5.5, 0.62, 0.22, 8.27, 8.5, 0x202225);
  caja(4.82, 5.18, 8.46, 8.6, 5.32, 5.68, 'liso', 0x2b2d30);

  // ---- upper floor relief ----
  caja(0, W, 6.38, 6.5, -0.07, 0, 'concreto', CREMA);
  caja(0, W, 4.36, 4.48, -0.09, 0, 'concreto', CREMA);
  const pil = [[0, 0.35], [2.88, 3.24], [5.98, 6.36], [9.84, 10]];
  for (const [a, b] of pil) caja(a, b, 4.48, 6.38, -0.05, 0, 'ladrillo', LADC);
  for (let k = 0; k < 3; k++) pano('frente', 0, W, 3.88 + k * 0.16, 3.9 + k * 0.16, -0.012, 'liso', 0x94805f);

  // ---- upper windows, white frames ----
  const y0 = 4.52, y1 = 6.24;
  const mont = (a, b, c, d) => caja(a, b, c, d, -0.07, 0, 'metal', BLANCO);
  // left: two leaves with orange curtains
  ventana('frente', 0.45, 1.55, y0, y1, 0, {vidrio: 0x9c8f86, marco: BLANCO});
  ventana('frente', 1.55, 2.75, y0, y1, 0, {vidrio: 0xc08e70, marco: BLANCO});
  aviso('frente', 0.62, 1.38, 4.72, 5.42, -0.075, 'SE ARRIENDA', {fondo: 0xf0eeea, tinta: 0xc22a26});
  caja(0.6, 1.4, 4.7, 5.44, -0.07, 0, 'liso', 0xf0eeea);
  // centre: large leaf, plus a leaf with transom
  ventana('frente', 3.36, 5.86, y0, y1, 0, {vidrio: 0x7b8584, marco: BLANCO, grosor: 0.08});
  mont(4.58, 4.65, y0, y1);
  mont(3.4, 5.82, 5.0, 5.05);
  mont(5.22, 5.27, 5.05, y1);
  // right: wide, narrow, wide
  ventana('frente', 6.48, 7.65, y0, y1, 0, {vidrio: 0xa9aaa5, marco: BLANCO});
  ventana('frente', 7.65, 8.6, y0, y1, 0, {vidrio: 0x8b9594, marco: BLANCO});
  ventana('frente', 8.6, 9.76, y0, y1, 0, {vidrio: 0xb3aaa2, marco: BLANCO});
  mont(7.7, 8.55, 5.42, 5.48);

  // ---- ground floor wall behind the fence ----
  ventana('frente', 0.5, 2.6, 0.95, 2.6, 0, {vidrio: 0x3b4245, marco: BLANCO, nx: 3});
  caja(3.1, 4.1, 0, 2.5, -0.06, 0, 'metal', 0x4a4038);
  ventana('frente', 4.6, 6.5, 0.95, 2.6, 0, {vidrio: 0x3b4245, marco: BLANCO, nx: 3});
  caja(6.95, 7.9, 0, 2.5, -0.06, 0, 'metal', 0xc9c6bd);
  ventana('frente', 8.2, 9.6, 0.95, 2.6, 0, {vidrio: 0x3b4245, marco: BLANCO, nx: 2});

  // ---- sloping grey canopy over the front yard ----
  inclinado(0, W, 3.02, -1.45, 3.78, 0, 'metal', TEJA);
  inclinado(0, W, 2.95, -1.42, 3.7, 0, 'liso', 0x55544f);
  caja(0, W, 2.86, 3.03, -1.48, -1.4, 'metal', 0x62625e);
  caja(0, W, 3.72, 3.82, -0.06, 0, 'metal', 0x6a6963);
  for (let i = 0; i <= 25; i++) {
    const a = i * 0.398;
    inclinado(a, a + 0.05, 3.045, -1.45, 3.805, 0, 'metal', i % 5 === 0 ? 0x5d5c57 : 0x908e86);
  }
  for (const x of [0.01, W - 0.01])
    cuad([x, 2.86, -1.44], [x, 3.02, -1.44], [x, 3.78, 0], [x, 2.86, 0], 'metal', 0x6d6c66);

  // ---- front fence: low wall, white slats, dark bars ----
  const zf = -1.3;
  caja(0, W, 0, 0.42, zf - 0.08, zf + 0.08, 'concreto', GRIS);
  techo(0, W, zf + 0.08, 0, 0.04, 'concreto', 0x807c73);
  caja(0, W, 0.5, 0.57, zf - 0.03, zf + 0.03, 'metal', NEGRO);
  caja(0, W, 2.55, 2.63, zf - 0.03, zf + 0.03, 'metal', BLANCO);
  for (const x of [0, 2.45, 4.95, 7.4, 9.9])
    caja(x, x + 0.1, 0.42, 2.95, zf - 0.05, zf + 0.05, 'metal', NEGRO);
  const n = 30, paso = 9.8 / n;
  for (let i = 0; i < n; i++) {
    const x = 0.12 + i * paso;
    caja(x + 0.05, x + 0.2, 0.42, 2.76, zf - 0.045, zf + 0.02, 'metal', BLANCO);
    caja(x + 0.25, x + 0.275, 0.42, 2.72, zf - 0.015, zf + 0.015, 'metal', NEGRO);
  }
  // gate frame
  caja(6.55, 6.63, 0.42, 2.8, zf - 0.07, zf + 0.03, 'metal', NEGRO);
  caja(7.5, 7.58, 0.42, 2.8, zf - 0.07, zf + 0.03, 'metal', NEGRO);
  caja(6.63, 7.5, 1.45, 1.55, zf - 0.07, zf + 0.03, 'metal', NEGRO);
  // dark panel with pale graffiti strokes
  caja(4.95, 6.5, 0.42, 1.08, zf - 0.09, zf + 0.03, 'metal', 0x222a38);
  for (let i = 0; i < 7; i++) {
    const x = 5.06 + i * 0.19, d = i % 2 ? 0.13 : -0.02, z = zf - 0.096;
    cuad([x, 0.58, z], [x + 0.035, 0.58, z], [x + d + 0.055, 0.94, z], [x + d + 0.02, 0.94, z], 'liso', 0xcdd6df);
    pano('frente', x, x + 0.14, i % 3 ? 0.9 : 0.72, i % 3 ? 0.93 : 0.75, z, 'liso', 0xcdd6df);
  }
  // fence returns at both sides
  for (const x of [0, W - 0.06]) {
    caja(x, x + 0.06, 0, 2.86, zf, 0, 'concreto', 0x98907f);
  }

  // ---- party walls: slab lines and patched render ----
  pano('izq', 0.2, F, 3.4, 3.62, -0 + 0.0, 'concreto', 0x918674);
  pano('der', 0.2, F, 3.4, 3.62, W, 'concreto', 0x918674);

  // ---- rear facade ----
  rejilla(0.5, 9.5, 4.3, 6.1, 3, 1, (a0, a1, b0, b1) => {
    ventana('fondo', a0, a1, b0, b1, F, {vidrio: 0x6f7a7a, marco: BLANCO, nx: 2});
  }, {margenX: 0.45, margenY: 0.1});
  ventana('fondo', 1, 3.2, 1, 2.5, F, {vidrio: 0x5b6666, marco: BLANCO, nx: 2});
  ventana('fondo', 6.6, 8.8, 1, 2.5, F, {vidrio: 0x5b6666, marco: BLANCO, nx: 2});
  pano('fondo', 4.4, 5.4, 0, 2.3, F, 'metal', 0x5a5147);
}
