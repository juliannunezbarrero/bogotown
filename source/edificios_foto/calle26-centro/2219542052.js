export const medidas = { ancho: 8.0, fondo: 23.5, alto: 4.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // The photos show a windowless perimeter wall: cream render, brick panels, cross medallion.
  // The glazed low pavilion behind it is INFERRED (not visible in any photo): it stays below the coping.
  const CREMA = 0xf3ece1, ZOCALO = 0xece3d6, LADR = 0xb87768, LADR2 = 0xad6c5e;
  const OCRE = 0xc8935c, REMATE = 0xe2d8c9, MANCHA = 0xb99f86;
  const H = 4.2;

  // Round medallion with a flared brick cross, on a wall facing the street
  function medallon(cx, cy, r, p){
    const n = 32, zf = p - 0.08, zc = p - 0.092;
    const pt = (i, z) => {
      const a = i * Math.PI * 2 / n;
      return [cx + r * Math.cos(a), cy + r * Math.sin(a), z];
    };
    for (let i = 0; i < n; i += 2)
      cuad([cx, cy, zf], pt(i, zf), pt(i + 1, zf), pt(i + 2, zf), 'liso', 0xfaf6ee);
    for (let i = 0; i < n; i++)
      cuad(pt(i, p), pt(i + 1, p), pt(i + 1, zf), pt(i, zf), 'liso', CREMA);
    const w = t => r * (0.12 + 0.33 * t * t);
    const c = r * 0.12;
    pano('frente', cx - c, cx + c, cy - c, cy + c, zc, 'ladrillo', LADR);
    const dirs = [[1, 0], [0, 1], [-1, 0], [0, -1]];
    const pasos = 5, r0 = r * 0.12, r1 = r * 0.66;
    for (const [dx, dy] of dirs){
      const q = (d, s) => [cx + dx * d - dy * s, cy + dy * d + dx * s, zc];
      for (let k = 0; k < pasos; k++){
        const t0 = k / pasos, t1 = (k + 1) / pasos;
        const d0 = r0 + (r1 - r0) * t0, d1 = r0 + (r1 - r0) * t1;
        cuad(q(d0, -w(t0)), q(d1, -w(t1)), q(d1, w(t1)), q(d0, w(t0)), 'ladrillo', LADR);
      }
      // curved outer end of the arm
      const e = w(1);
      cuad(q(r1, -e), q(r * 0.76, -e * 0.45), q(r * 0.76, e * 0.45), q(r1, e), 'ladrillo', LADR);
    }
  }

  // Stepped brick panel: tall centre plus lower side arms
  function panel(x0, x1, paso, p){
    caja(x0 + paso, x1 - paso, 1.4, 3.47, p - 0.03, p + 0.02, 'ladrillo', LADR);
    caja(x0, x0 + paso, 1.84, 3.03, p - 0.03, p + 0.02, 'ladrillo', LADR);
    caja(x1 - paso, x1, 1.84, 3.03, p - 0.03, p + 0.02, 'ladrillo', LADR);
  }

  function pilastra(x0, x1, p){
    caja(x0, x1, 0.95, 3.72, p - 0.07, p + 0.02, 'ladrillo', LADR2);
    caja(x0, x1, 3.72, 3.84, p - 0.09, p + 0.02, 'liso', CREMA);
    caja(x0, x1, 0, 0.95, p - 0.11, p + 0.02, 'liso', ZOCALO);
  }

  // Street-facing wall: body, plinth, mouldings and coping
  function muro(x0, x1, p){
    caja(x0, x1, 0, 4.0, p, p + 0.35, 'liso', CREMA);
    caja(x0, x1, 0, 0.78, p - 0.06, p + 0.02, 'liso', ZOCALO);
    caja(x0, x1, 0.78, 0.86, p - 0.035, p + 0.02, 'liso', CREMA);
    caja(x0, x1, 3.84, 3.93, p - 0.07, p + 0.02, 'liso', OCRE);
    caja(x0, x1, 3.93, 4.02, p - 0.1, p + 0.02, 'liso', CREMA);
    caja(x0, x1, 4.02, H, p - 0.12, p + 0.38, 'concreto', REMATE);
  }

  // ---- Front wall ----
  muro(3.1, 6.6, 0);
  pilastra(3.1, 3.48, 0);
  pilastra(6.22, 6.6, 0);
  panel(3.66, 6.04, 0.3, 0);
  medallon(4.85, 2.45, 0.64, 0);
  // weathering on the coping
  for (let i = 0; i < 9; i++){
    const a = 3.16 + i * 0.38;
    pano('frente', a, a + 0.12 + (i % 3) * 0.06, 4.11 - (i % 2) * 0.03, 4.19, -0.126, 'concreto', MANCHA);
  }

  // ---- Set-back stretches that follow the lot outline ----
  muro(6.6, 8.0, 3.62);
  pilastra(7.62, 8.0, 3.62);
  caja(6.6, 7.12, 1.4, 3.47, 3.59, 3.64, 'ladrillo', LADR);
  caja(7.12, 7.4, 1.84, 3.03, 3.59, 3.64, 'ladrillo', LADR);

  muro(0, 3.1, 6.62);
  pilastra(0, 0.38, 6.62);
  panel(0.55, 2.85, 0.28, 6.62);
  medallon(1.7, 2.45, 0.62, 6.62);

  // ---- Side and back walls ----
  // return walls beside the front stretch
  caja(3.1, 3.45, 0, 4.02, 0.35, 6.62, 'liso', CREMA);
  caja(3.1, 3.48, 4.02, H, 0.38, 6.62, 'concreto', REMATE);
  caja(6.25, 6.6, 0, 4.02, 0.35, 3.97, 'liso', CREMA);
  caja(6.22, 6.6, 4.02, H, 0.38, 3.97, 'concreto', REMATE);
  // long side walls
  caja(0.08, 0.42, 0, 4.02, 6.97, 23.42, 'liso', CREMA);
  caja(0, 0.46, 4.02, H, 7.0, 23.5, 'concreto', REMATE);
  caja(7.58, 7.92, 0, 4.02, 3.97, 23.42, 'liso', CREMA);
  caja(7.54, 8.0, 4.02, H, 4.0, 23.5, 'concreto', REMATE);
  // back wall
  caja(0.42, 7.58, 0, 4.02, 23.08, 23.42, 'liso', CREMA);
  caja(0.46, 7.54, 4.02, H, 23.04, 23.5, 'concreto', REMATE);

  // plinth, ochre line, pilasters and panels on the long sides
  caja(0.02, 0.1, 0, 0.78, 6.97, 23.42, 'liso', ZOCALO);
  caja(0.03, 0.1, 3.84, 3.93, 6.97, 23.42, 'liso', OCRE);
  caja(7.9, 7.98, 0, 0.78, 3.97, 23.42, 'liso', ZOCALO);
  caja(7.9, 7.97, 3.84, 3.93, 3.97, 23.42, 'liso', OCRE);
  for (let i = 0; i < 4; i++){
    const z = 7.1 + i * 5.25;
    caja(0.01, 0.1, 0, 3.84, z, z + 0.5, 'ladrillo', LADR2);
    caja(7.9, 7.99, 0, 3.84, z, z + 0.5, 'ladrillo', LADR2);
    if (i < 3){
      for (const [xa, xb] of [[0.05, 0.1], [7.9, 7.95]]){
        caja(xa, xb, 1.4, 3.47, z + 1.55, z + 4.2, 'ladrillo', LADR);
        caja(xa, xb, 1.84, 3.03, z + 1.0, z + 1.55, 'ladrillo', LADR);
        caja(xa, xb, 1.84, 3.03, z + 4.2, z + 4.75, 'ladrillo', LADR);
      }
    }
  }
  // back face
  caja(0.08, 7.92, 0, 0.78, 23.4, 23.48, 'liso', ZOCALO);
  caja(0.08, 7.92, 3.84, 3.93, 23.4, 23.47, 'liso', OCRE);
  for (const x of [0.08, 3.75, 7.42])
    caja(x, x + 0.5, 0, 3.84, 23.4, 23.49, 'ladrillo', LADR2);
  for (const x of [0.95, 4.62]){
    caja(x + 0.4, x + 2.03, 1.4, 3.47, 23.4, 23.45, 'ladrillo', LADR);
    caja(x, x + 0.4, 1.84, 3.03, 23.4, 23.45, 'ladrillo', LADR);
    caja(x + 2.03, x + 2.43, 1.84, 3.03, 23.4, 23.45, 'ladrillo', LADR);
  }

  // ---- Courtyard floor inside the enclosure ----
  caja(3.45, 6.25, 0, 0.06, 0.35, 3.97, 'concreto', 0xa9a294);
  caja(3.45, 7.58, 0, 0.06, 3.97, 6.97, 'concreto', 0xa9a294);
  caja(0.42, 7.58, 0, 0.06, 6.97, 10.0, 'concreto', 0xa9a294);

  // ---- Inferred low pavilion, hidden behind the wall ----
  caja(0.42, 7.58, 0, 3.2, 10.0, 23.08, 'liso', CREMA);
  caja(0.42, 7.58, 3.2, 3.4, 9.7, 23.08, 'concreto', 0xb9b1a3);
  rejilla(0.6, 7.4, 0.5, 2.9, 4, 1, (a0, a1, y0, y1, i) => {
    if (i === 2) ventana('frente', a0, a1, 0.08, y1, 10.0, {vidrio: 0x5f7480, marco: 0xe8e0d2, nx: 2, ny: 1});
    else ventana('frente', a0, a1, y0, y1, 10.0, {vidrio: 0x5f7480, marco: 0xe8e0d2, nx: 2, ny: 2});
  }, {margenX: 0.12, margenY: 0});
}
