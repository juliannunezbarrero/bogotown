export const medidas = { ancho: 20.9, fondo: 24.6, alto: 10.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROSA = 0xc4a899, ROSA2 = 0xb39787, PIZ = 0x596069, PIZ2 = 0x474d56, CLARO = 0x8d949b;
  const CONC = 0xa7a49b, BASE = 0x6f665f, VID = 0x46565e, MARCO = 0x3b4249, LOSA = 0x85837d;
  const V = (nx, ny) => ({ vidrio: VID, marco: MARCO, nx: nx, ny: ny, grosor: 0.08 });

  // ---------- recessed ground floor ----------
  caja(1.3, 15, 0, 2.95, 3.2, 20.1, 'concreto', BASE);

  // ---------- overhanging pink storey ----------
  caja(0.25, 15, 2.9, 7.0, 2.0, 20.0, 'concreto', ROSA);
  caja(0.22, 15, 2.8, 2.95, 1.97, 20.0, 'liso', 0x4a4643);
  // back body, down to the ground
  caja(1.1, 15, 0, 7.0, 20.0, 23.5, 'concreto', ROSA2);
  // oblique right-hand wedge
  const A = [15, 6.4], B = [20.6, 24.0], C = [15, 23.5];
  cuad([A[0], 0, A[1]], [B[0], 0, B[1]], [B[0], 7.4, B[1]], [A[0], 7.4, A[1]], 'concreto', ROSA2);
  cuad([B[0], 0, B[1]], [C[0], 0, C[1]], [C[0], 7.4, C[1]], [B[0], 7.4, B[1]], 'concreto', ROSA2);
  cuad([A[0], 7.0, A[1]], [B[0], 7.0, B[1]], [C[0], 7.0, C[1]], [15, 7.0, 15], 'concreto', LOSA);

  // roof surface and parapets
  techo(0.45, 14.8, 2.2, 20, 7.02, 'concreto', LOSA);
  caja(0.25, 0.45, 7.0, 7.4, 2.0, 20.0, 'concreto', ROSA);
  caja(0.45, 15, 7.0, 7.4, 2.0, 2.2, 'concreto', ROSA);
  caja(14.8, 15, 7.0, 7.4, 2.2, 6.4, 'concreto', ROSA);
  caja(0.25, 1.3, 7.0, 7.4, 19.8, 20.0, 'concreto', ROSA);
  caja(1.1, 1.3, 7.0, 7.4, 20.0, 23.5, 'concreto', ROSA2);
  caja(1.3, 15, 7.0, 7.4, 23.3, 23.5, 'concreto', ROSA2);
  // pale coping
  caja(0.2, 0.5, 7.4, 7.47, 1.95, 10.3, 'concreto', 0xc9c4ba);
  caja(0.5, 15, 7.4, 7.47, 1.95, 2.25, 'concreto', 0xc9c4ba);

  // ---------- concrete tower at the corner ----------
  caja(1.15, 3.7, 0, 10.5, 0.45, 3.4, 'concreto', CONC);
  caja(1.12, 3.73, 10.5, 10.6, 0.42, 3.43, 'concreto', 0x8f8c84);
  for (let i = 1; i < 5; i++) caja(1.13, 3.72, i * 2.1, i * 2.1 + 0.04, 0.43, 3.4, 'concreto', 0x918e86);

  // ---------- left facade ----------
  ventana('izq', 5.1, 6.9, 4.3, 6.1, 0.25, V(1, 2));
  ventana('izq', 8.0, 9.8, 4.3, 6.1, 0.25, V(2, 1));
  ventana('izq', 10.8, 13.25, 4.3, 6.1, 0.25, V(3, 1));
  // slate fins crossing the pink wall
  caja(0.06, 0.6, 2.9, 9.9, 13.35, 13.8, 'liso', PIZ);
  caja(0.06, 0.6, 6.1, 10.1, 10.25, 10.6, 'liso', PIZ);
  // panel joints
  for (const z of [4.0, 7.45, 16.0, 18.0]) pano('izq', z, z + 0.04, 2.95, 7.0, 0.235, 'liso', 0x9c8376);
  // ground floor, in shadow
  rejilla(4.2, 19.4, 0.8, 2.5, 6, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 1.3, V(2, 1));
  }, { margenX: 0.3, margenY: 0 });

  // ---------- main facade ----------
  // projecting concrete volume with a high ribbon window
  caja(3.7, 7.6, 2.9, 5.6, 1.0, 2.0, 'concreto', CONC);
  caja(3.7, 7.6, 6.2, 6.45, 0.9, 2.0, 'concreto', 0x918e86);
  caja(3.8, 7.5, 5.6, 6.2, 1.15, 2.0, 'liso', PIZ2);
  ventana('frente', 3.85, 7.45, 5.63, 6.17, 1.15, V(4, 1));
  ventana('frente', 8.3, 10.2, 4.3, 6.1, 2.0, V(2, 1));
  ventana('frente', 11.0, 12.6, 4.3, 6.1, 2.0, V(1, 2));
  ventana('frente', 13.2, 14.6, 4.3, 6.1, 2.0, V(1, 2));
  // ground floor and entrance
  ventana('frente', 4.2, 6.4, 0.8, 2.5, 3.2, V(3, 1));
  ventana('frente', 7.4, 9.6, 0.05, 2.5, 3.2, V(2, 1));
  caja(7.1, 9.9, 2.55, 2.75, 2.2, 3.2, 'liso', PIZ);
  caja(7.1, 9.9, 0, 0.12, 2.5, 3.2, 'concreto', LOSA);
  ventana('frente', 10.6, 14.2, 0.8, 2.5, 3.2, V(4, 1));
  caja(14.6, 15, 0, 2.9, 2.05, 3.2, 'concreto', CONC);

  // ---------- set-back third storey, slate volumes ----------
  // terrace block with glazing and overhanging slab
  caja(2.1, 13.2, 7.0, 9.4, 4.6, 7.9, 'liso', PIZ2);
  caja(0.9, 13.6, 9.4, 9.85, 3.5, 7.9, 'liso', PIZ);
  ventana('izq', 4.8, 7.7, 7.2, 9.2, 2.1, V(3, 1));
  ventana('frente', 4.4, 8.2, 7.2, 9.2, 4.6, V(4, 1));
  ventana('frente', 9.0, 12.8, 7.2, 9.2, 4.6, V(4, 1));
  baranda('izq', 2.3, 7.8, 7.47, 0.35, { alto: 0.5, color: 0xc8c8c4, cada: 0.5 });
  baranda('frente', 3.8, 14.8, 7.47, 2.1, { alto: 0.5, color: 0xc8c8c4, cada: 0.6 });
  // planter behind the parapet
  caja(0.45, 0.95, 7.0, 7.65, 7.9, 10.2, 'liso', 0x5f7040);

  // blind slate boxes rising above the left facade
  caja(0.95, 11.5, 7.0, 10.1, 7.9, 10.6, 'liso', PIZ);
  caja(0.35, 10.5, 7.0, 9.8, 10.6, 13.8, 'liso', PIZ);
  caja(0.92, 11.55, 10.1, 10.16, 7.87, 10.63, 'metal', PIZ2);

  // sawtooth roofs falling toward the back
  const diente = (x0, x1, z0, z1, h) => {
    inclinado(x0, x1, h, z0, 7.0, z1, 'metal', CLARO);
    for (const x of [x0, x1])
      cuad([x, 7.0, z0], [x, 7.0, z1], [x, (h + 7) / 2, (z0 + z1) / 2], [x, h, z0], 'liso', PIZ);
  };
  diente(0.5, 10.5, 13.8, 17.4, 9.8);
  caja(2.0, 12.5, 7.0, 9.2, 17.4, 17.7, 'liso', PIZ);
  diente(2.0, 12.5, 17.7, 21.2, 9.2);
  // skylight on the upright of the second tooth
  ventana('frente', 3.0, 11.5, 8.1, 9.0, 17.4, V(7, 1));
  // lower slate volume on the right
  caja(11.5, 14.4, 7.0, 8.8, 7.9, 13.0, 'liso', PIZ2);
  ventana('der', 8.6, 12.2, 7.5, 8.5, 14.4, V(4, 1));

  // chimney and roof equipment
  caja(0.7, 1.6, 7.0, 9.0, 18.0, 19.0, 'concreto', CONC);
  caja(0.62, 1.68, 9.0, 9.12, 17.92, 19.08, 'concreto', 0x85827a);
  caja(13.0, 14.2, 7.0, 8.0, 20.5, 22.0, 'metal', 0x9a9d9e);

  // ---------- right side ----------
  ventana('der', 3.6, 5.6, 4.3, 6.1, 15, V(2, 1));
  // point on the oblique wall, pushed slightly outward
  const q = (t, y, d) => [A[0] + (B[0] - A[0]) * t + 0.953 * d, y, A[1] + (B[1] - A[1]) * t - 0.303 * d];
  const obl = (t0, t1, y0, y1) => {
    const f = 0.005;
    cuad(q(t0 - f, y0 - 0.09, 0.02), q(t1 + f, y0 - 0.09, 0.02), q(t1 + f, y1 + 0.09, 0.02), q(t0 - f, y1 + 0.09, 0.02), 'liso', MARCO);
    cuad(q(t0, y0, 0.04), q(t1, y0, 0.04), q(t1, y1, 0.04), q(t0, y1, 0.04), 'vidrio', VID);
    const m = (t0 + t1) / 2;
    cuad(q(m - 0.002, y0, 0.055), q(m + 0.002, y0, 0.055), q(m + 0.002, y1, 0.055), q(m - 0.002, y1, 0.055), 'liso', MARCO);
  };
  for (let i = 0; i < 5; i++) {
    const t = 0.09 + i * 0.18;
    obl(t, t + 0.1, 4.3, 6.1);
    obl(t, t + 0.1, 1.0, 2.5);
  }

  // ---------- back ----------
  rejilla(1.8, 14.4, 4.3, 6.1, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 23.5, V(2, 1));
  }, { margenX: 0.4, margenY: 0 });
  rejilla(1.8, 11.9, 1.0, 2.5, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 23.5, V(2, 1));
  }, { margenX: 0.4, margenY: 0 });
  pano('fondo', 12.5, 13.6, 0, 2.3, 23.52, 'metal', PIZ2);
}
