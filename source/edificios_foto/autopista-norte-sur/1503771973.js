export const medidas = { ancho: 15.0, fondo: 20.4, alto: 9.0 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd9dadb, BASE = 0xc6c9cd, JUNTA = 0xa9adb1, REMATE = 0x85898d;
  const NARANJA = 0xf26a2e, TEAL = 0x3f9d92, MARCO = 0x596066, METAL = 0xb4babd;
  const W = 11.18, B = 20.3, H = 9.0;      // main volume
  const A = 4.15, C = 10.3;                // bay with shopfront, window and sign
  const Y1 = 2.7, Y2 = 4.0, Y3 = 6.2, Y4 = 7.5;
  const ZR = 0.5;                          // recess of the shopfront

  // ---------- main massing ----------
  caja(0, W, 0, 8.5, ZR, B, 'concreto', BLANCO);
  caja(0, A, 0, 8.5, 0, ZR, 'concreto', BLANCO);
  caja(C, W, 0, 8.5, 0, ZR, 'concreto', BLANCO);
  caja(A, C, Y1, Y2, 0, ZR, 'concreto', BLANCO);
  caja(A, C, Y3, 8.5, 0, ZR, 'concreto', BLANCO);
  caja(A, C, Y2, Y3, 0.2, ZR, 'concreto', BLANCO);

  // parapet, coping and flat roof
  caja(0, W, 8.5, 8.94, 0, 0.25, 'concreto', BLANCO);
  caja(0, W, 8.5, 8.94, B - 0.25, B, 'concreto', BLANCO);
  caja(0, 0.25, 8.5, 8.94, 0.25, B - 0.25, 'concreto', BLANCO);
  caja(W - 0.25, W, 8.5, 8.94, 0.25, B - 0.25, 'concreto', BLANCO);
  caja(0, W, 8.94, H, -0.03, 0.28, 'metal', REMATE);
  caja(0, W, 8.94, H, B - 0.28, B, 'metal', REMATE);
  caja(0, 0.28, 8.94, H, 0.28, B - 0.28, 'metal', REMATE);
  caja(W - 0.28, W, 8.94, H, 0.28, B - 0.28, 'metal', REMATE);
  techo(0.25, W - 0.25, 0.25, B - 0.25, 8.52, 'concreto', 0x8d8f90);

  // ---------- low rear wing on the wider part of the lot ----------
  caja(W, 14.95, 0, 3.2, 6.4, B, 'concreto', BLANCO);
  caja(W, 14.95, 3.2, 3.3, 6.4, B, 'concreto', REMATE);
  techo(W, 14.95, 6.4, B, 3.32, 'concreto', 0x8d8f90);

  // ---------- slightly greyer lower panels ----------
  pano('frente', C, W, 0, 3.4, -0.006, 'concreto', BASE);
  pano('der', 0, 6.4, 0, 3.4, W + 0.005, 'concreto', BASE);

  // ---------- panel joints ----------
  const juntas = [1.15, 2.3, 3.4, 4.5, 5.4, 6.3, 7.2, 8.1];
  for (const y of juntas) {
    pano('frente', 0, A, y, y + 0.025, -0.012, 'liso', JUNTA);
    pano('frente', C, W, y, y + 0.025, -0.012, 'liso', JUNTA);
    if (y > Y4) pano('frente', A, C, y, y + 0.025, -0.012, 'liso', JUNTA);
    if (y > Y1 && y < Y2) pano('frente', A, C, y, y + 0.025, -0.012, 'liso', JUNTA);
    pano('der', y < 3.3 ? 0 : 0, y < 3.3 ? 6.4 : B, y, y + 0.025, W + 0.012, 'liso', JUNTA);
  }
  for (let z = 3.2; z < B - 1; z += 3.2) {
    pano('der', z, z + 0.02, z < 6.4 ? 0 : 3.35, 8.94, W + 0.012, 'liso', JUNTA);
  }
  pano('frente', 2.1, 2.12, 0, 8.94, -0.012, 'liso', JUNTA);
  pano('frente', 7.2, 7.22, Y4, 8.94, -0.012, 'liso', JUNTA);
  for (const y of [1.15, 2.3]) {
    pano('frente', W, 14.95, y, y + 0.025, 6.388, 'liso', JUNTA);
    pano('der', 6.4, B, y, y + 0.025, 14.962, 'liso', JUNTA);
  }

  // ---------- upper strip window ----------
  ventana('frente', A + 0.02, C - 0.02, Y2 + 0.02, Y3, 0.2, {vidrio: 0x3b454c, marco: MARCO, grosor: 0.06, saliente: 0.06, nx: 4, ny: 1});
  caja(A, C, Y2 - 0.04, Y2 + 0.02, -0.03, 0.2, 'metal', 0xc2c5c7);

  // ---------- orange sign band ----------
  const ZS = -0.12;
  caja(A, C + 0.03, Y3, Y4, ZS, 0, 'liso', NARANJA);
  aviso('frente', 5.6, 7.2, 6.47, 7.23, ZS - 0.012, 'Banco', {fondo: NARANJA, tinta: 0xffffff});
  const cx = 7.68, cy = 6.85, r = 0.45, n = 12;
  const pt = (k, rad, z) => {
    const t = k * Math.PI / n;
    return [cx + rad * Math.cos(t), cy + rad * Math.sin(t), z];
  };
  for (let k = 0; k < n; k++) {
    cuad([cx, cy, ZS - 0.02], pt(2 * k, r, ZS - 0.02), pt(2 * k + 1, r, ZS - 0.02), pt(2 * k + 2, r, ZS - 0.02), 'liso', TEAL);
  }
  // rounded white "w"
  const w = [[-0.25, 0.17], [-0.25, -0.06], [-0.2, -0.15], [-0.125, -0.18], [-0.05, -0.15], [0, -0.06], [0, 0.13],
             [0, -0.06], [0.05, -0.15], [0.125, -0.18], [0.2, -0.15], [0.25, -0.06], [0.25, 0.17]];
  for (let i = 0; i < w.length - 1; i++) {
    const [ax, ay] = w[i], [bx, by] = w[i + 1];
    const L = Math.hypot(bx - ax, by - ay);
    const ux = (bx - ax) / L * 0.02, uy = (by - ay) / L * 0.02;
    const nx = -uy * 2.1, ny = ux * 2.1, z = ZS - 0.032;
    cuad([cx + ax - ux + nx, cy + ay - uy + ny, z], [cx + bx + ux + nx, cy + by + uy + ny, z],
         [cx + bx + ux - nx, cy + by + uy - ny, z], [cx + ax - ux - nx, cy + ay - uy - ny, z], 'liso', 0xffffff);
  }

  // ---------- recessed ground-floor shopfront ----------
  const VID = 0x46595a;
  // left double glass door
  ventana('frente', A, 5.8, 0.04, Y1, ZR, {vidrio: VID, marco: METAL, grosor: 0.07, nx: 2, ny: 1});
  caja(5.8, 5.95, 0, Y1, 0.3, ZR, 'metal', 0x8c9394);
  // fixed window over a low white wall
  caja(5.95, 7.9, 0, 0.45, 0.3, ZR, 'concreto', BLANCO);
  ventana('frente', 5.95, 7.9, 0.45, Y1, ZR, {vidrio: VID, marco: METAL, grosor: 0.06, nx: 2, ny: 1});
  // glazed panel, entrance door and end panel
  ventana('frente', 7.9, 8.8, 0.04, Y1, ZR, {vidrio: VID, marco: METAL, grosor: 0.06});
  ventana('frente', 8.8, 9.88, 0.04, 2.3, ZR, {vidrio: 0x2f383b, marco: METAL, grosor: 0.08, nx: 2, ny: 1});
  ventana('frente', 8.8, 9.88, 2.3, Y1, ZR, {vidrio: VID, marco: METAL, grosor: 0.05});
  ventana('frente', 9.88, C, 0.04, Y1, ZR, {vidrio: VID, marco: METAL, grosor: 0.05});
  // frosted vertical stripes on the glazing
  const rayas = (a0, a1, cada) => {
    for (let x = a0; x < a1; x += cada) pano('frente', x, x + 0.045, 0.12, 2.6, ZR - 0.03, 'liso', 0xa9b5b4);
  };
  rayas(4.3, 4.9, 0.14);
  rayas(5.1, 5.7, 0.14);
  rayas(8.02, 8.72, 0.14);
  rayas(9.97, 10.22, 0.11);
  // door pulls
  caja(4.9, 4.94, 0.9, 1.6, ZR - 0.12, ZR, 'metal', 0xd0d4d6);
  caja(5.02, 5.06, 0.9, 1.6, ZR - 0.12, ZR, 'metal', 0xd0d4d6);
  caja(9.24, 9.28, 0.9, 1.6, ZR - 0.12, ZR, 'metal', 0xd0d4d6);
  // advertising poster
  pano('frente', 6.05, 6.87, 0.55, 2.55, ZR - 0.07, 'liso', 0xe9e7e4);
  pano('frente', 6.05, 6.87, 1.9, 2.55, ZR - 0.08, 'liso', NARANJA);
  pano('frente', 6.17, 6.75, 2.28, 2.34, ZR - 0.09, 'liso', 0xffffff);
  pano('frente', 6.22, 6.7, 2.12, 2.18, ZR - 0.09, 'liso', 0xffffff);
  pano('frente', 6.18, 6.38, 0.75, 1.6, ZR - 0.09, 'liso', 0x77706c);
  pano('frente', 6.5, 6.8, 1.2, 1.32, ZR - 0.09, 'liso', NARANJA);
  // small blue notices and the orange machine by the door
  pano('frente', 8.02, 8.34, 1.65, 1.9, ZR - 0.07, 'liso', 0x2583c4);
  pano('frente', 8.4, 8.72, 1.65, 1.9, ZR - 0.07, 'liso', 0x2583c4);
  pano('frente', 9.38, 9.76, 0.6, 1.15, ZR - 0.07, 'liso', NARANJA);
  // threshold
  caja(A, C, 0, 0.04, 0.02, ZR, 'concreto', 0x9a9b99);

  // ---------- small facade elements ----------
  // barred meter cabinet on the left
  caja(0.3, 1.35, 1.0, 1.95, -0.05, 0, 'metal', 0x9da1a2);
  pano('frente', 0.37, 1.28, 1.07, 1.88, -0.058, 'liso', 0x55595a);
  for (let i = 0; i < 7; i++) {
    const x = 0.44 + i * 0.125;
    pano('frente', x, x + 0.03, 1.07, 1.88, -0.066, 'metal', 0xc3c6c6);
  }
  pano('frente', 0.37, 1.28, 1.46, 1.5, -0.07, 'metal', 0xc3c6c6);
  pano('frente', 0.35, 1.3, 0.3, 0.7, -0.015, 'liso', 0xb3b6b8);
  // number plate
  caja(10.55, 10.85, 3.48, 3.62, -0.03, 0, 'liso', 0x4b4e50);
  // small lamp above the shopfront
  caja(7.6, 7.75, 3.05, 3.2, -0.16, 0, 'metal', 0x6b6f72);

  // ---------- back (inferred) ----------
  rejilla(1.0, W - 1.0, 4.3, 6.2, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B, {vidrio: 0x46525a, marco: MARCO, nx: 2});
  }, {margenX: 0.5, margenY: 0.1});
  ventana('fondo', 1.5, 4.0, 1.1, 2.4, B, {vidrio: 0x46525a, marco: MARCO, nx: 2});
  pano('fondo', 6.2, 7.2, 0, 2.2, B + 0.015, 'metal', 0x70767a);
  for (const y of juntas) {
    if (y < 4 || y > 6.25) pano('fondo', 0, W, y, y + 0.025, B + 0.01, 'liso', JUNTA);
  }
}
