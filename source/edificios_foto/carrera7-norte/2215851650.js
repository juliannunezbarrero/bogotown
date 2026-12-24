export const medidas = { ancho: 6.6, fondo: 20.2, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8674a, PLUM = 0x4b3c3f, CREMA = 0xc9c1ab, GRIS = 0x99958c;
  const VERDE = 0x23603a, VERDE2 = 0x2c7045, VERDEO = 0x184529, NEGRO = 0x25252a;
  const BLANCO = 0xc3c7ca, MARCO = 0xb9bab4, OXIDO = 0x4f3630;

  // ---------- massing ----------
  caja(0.7, 6.6, 0, 6.6, 0.9, 11.1, 'ladrillo', LAD);
  caja(0, 6.6, 0, 6.6, 11.1, 19.7, 'ladrillo', LAD);
  // oblique back wedge
  cuad([0, 0, 20.2], [6.6, 0, 19.7], [6.6, 7.2, 19.7], [0, 7.2, 20.2], 'ladrillo', LAD);
  cuad([0, 0, 19.7], [0, 0, 20.2], [0, 7.2, 20.2], [0, 7.2, 19.7], 'ladrillo', LAD);
  cuad([0, 7.2, 19.7], [6.6, 7.2, 19.7], [6.6, 7.2, 19.7], [0, 7.2, 20.2], 'concreto', GRIS);

  // parapets around the roof
  caja(0.7, 0.88, 6.6, 7.2, 0.9, 11.1, 'ladrillo', LAD);
  caja(0, 0.18, 6.6, 7.2, 11.1, 19.7, 'ladrillo', LAD);
  caja(0.18, 0.88, 6.6, 7.2, 11.1, 11.28, 'ladrillo', LAD);
  caja(6.42, 6.6, 6.6, 7.2, 0.9, 19.7, 'ladrillo', LAD);
  caja(0.18, 6.42, 6.6, 7.2, 19.52, 19.7, 'ladrillo', LAD);
  // low-pitched sheet roof
  inclinado(0.88, 6.42, 7.02, 0.9, 6.84, 11.28, 'metal', 0x8b8d8b);
  inclinado(0.18, 6.42, 6.84, 11.28, 6.68, 19.52, 'metal', 0x858785);
  for (let i = 0; i < 9; i++) {
    const x = 1.2 + i * 0.6;
    inclinado(x, x + 0.06, 7.04, 0.9, 6.7, 19.52, 'metal', 0x6f7271);
  }

  // ---------- upper storey, projecting over the pavement ----------
  caja(0.72, 6.6, 4.5, 7.5, -0.4, 0.9, 'liso', PLUM);
  caja(0.67, 1.0, 4.45, 7.5, -0.45, 0.95, 'liso', CREMA);
  caja(1.0, 6.6, 4.43, 4.5, -0.42, 0.9, 'liso', 0xb5ad98);
  caja(0.67, 6.6, 7.5, 7.6, -0.48, 0.95, 'liso', 0x3c3033);

  // window band: narrow / wide / wide / narrow
  const F = -0.4, y0 = 5.6, y1 = 7.12, yt = 6.62;
  const op = c => ({ vidrio: c, marco: MARCO, grosor: 0.05, saliente: 0.05 });
  ventana('frente', 1.4, 2.0, y0, yt, F, op(0x4a5058));
  ventana('frente', 1.4, 2.0, yt, y1, F, op(0x5c646b));
  ventana('frente', 2.0, 3.85, y0, y1, F, op(0x50545e));
  ventana('frente', 3.85, 5.75, y0, y1, F, op(0xa39285));
  ventana('frente', 5.75, 6.5, y0, yt, F, op(0x81766e));
  ventana('frente', 5.75, 6.5, yt, y1, F, op(0x565c62));
  caja(1.35, 6.55, 5.53, 5.6, -0.48, -0.4, 'liso', 0x5b4a4c);

  // ---------- ground floor ----------
  caja(0.7, 1.15, 0, 4.45, 0.4, 0.9, 'liso', CREMA);
  caja(5.9, 6.6, 0, 3.0, 0.38, 0.9, 'liso', NEGRO);
  caja(5.9, 6.6, 3.0, 4.45, 0.4, 0.9, 'liso', PLUM);
  caja(1.15, 5.9, 3.3, 4.45, 0.5, 0.9, 'liso', BLANCO);
  caja(1.15, 5.9, 3.84, 3.88, 0.47, 0.5, 'liso', 0x9a9ea1);
  caja(1.15, 5.9, 0, 0.08, 0.42, 0.9, 'concreto', 0x8d8478);

  // green double garage door
  const D = 0.72;
  caja(1.15, 5.9, 0.08, 3.3, D, 0.9, 'metal', VERDE);
  const hojas = [[1.2, 3.5], [3.56, 5.85]];
  for (const [a, b] of hojas) {
    // fixed top panel
    caja(a + 0.05, b - 0.05, 2.78, 3.24, D - 0.02, D, 'metal', VERDEO);
    // embossed diamond panel
    caja(a, b, 2.08, 2.7, D - 0.03, D, 'metal', VERDE);
    const m = (a + b) / 2, z = D - 0.035, zc = D - 0.1;
    cuad([a + 0.06, 2.66, z], [b - 0.06, 2.66, z], [m, 2.4, zc], [m, 2.4, zc], 'metal', VERDE2);
    cuad([a + 0.06, 2.66, z], [m, 2.4, zc], [m, 2.4, zc], [a + 0.06, 2.12, z], 'metal', 0x276a40);
    cuad([b - 0.06, 2.66, z], [m, 2.4, zc], [m, 2.4, zc], [b - 0.06, 2.12, z], 'metal', 0x1f5634);
    cuad([a + 0.06, 2.12, z], [b - 0.06, 2.12, z], [m, 2.4, zc], [m, 2.4, zc], 'metal', VERDEO);
    // vertical ribs
    const n = 14, w = (b - a - 0.12) / n;
    for (let i = 0; i < n; i++) {
      const x = a + 0.06 + i * w;
      caja(x + w * 0.2, x + w * 0.8, 0.18, 2.0, D - 0.035, D, 'metal', VERDE2);
    }
    // leaf frame
    caja(a, b, 2.0, 2.08, D - 0.05, D, 'metal', VERDEO);
    caja(a, b, 0.08, 0.18, D - 0.05, D, 'metal', VERDEO);
    caja(a, a + 0.06, 0.08, 3.3, D - 0.05, D, 'metal', VERDEO);
    caja(b - 0.06, b, 0.08, 3.3, D - 0.05, D, 'metal', VERDEO);
  }
  caja(1.15, 5.9, 2.7, 2.78, D - 0.06, D, 'metal', VERDEO);
  caja(3.48, 3.58, 0.08, 3.3, D - 0.07, D, 'metal', 0x14301f);
  caja(3.62, 3.7, 1.0, 1.2, D - 0.09, D, 'metal', 0x202020);
  // small lamp on the pillar
  caja(6.12, 6.32, 3.55, 3.63, 0.2, 0.4, 'liso', 0xe2e2dc);

  // ---------- sagging dark awning on a rusty pipe frame ----------
  const N = 8, ax0 = 0.75, ax1 = 6.55;
  for (let i = 0; i < N; i++) {
    const t0 = i / N, t1 = (i + 1) / N;
    const xa = ax0 + (ax1 - ax0) * t0, xb = ax0 + (ax1 - ax0) * t1;
    const s0 = 0.28 * Math.sin(Math.PI * t0), s1 = 0.28 * Math.sin(Math.PI * t1);
    const c = i % 2 ? 0x30292b : 0x383033;
    cuad([xa, 4.1, 0.42], [xb, 4.1, 0.42], [xb, 3.98 - s1, -0.5], [xa, 3.98 - s0, -0.5], 'liso', c);
    cuad([xa, 3.98 - s0, -0.5], [xb, 3.98 - s1, -0.5], [xb, 3.88, -1.38], [xa, 3.88, -1.38], 'liso', c);
  }
  caja(0.72, 6.58, 3.84, 3.92, -1.42, -1.34, 'metal', OXIDO);
  caja(0.72, 6.58, 4.06, 4.14, 0.34, 0.52, 'metal', OXIDO);
  caja(0.72, 0.79, 0, 3.88, -1.42, -1.35, 'metal', OXIDO);
  caja(6.51, 6.58, 0, 3.88, -1.42, -1.35, 'metal', OXIDO);

  // ---------- left party wall: brick with concrete frame ----------
  caja(0.66, 0.7, 0, 7.2, 0.9, 1.7, 'concreto', GRIS);
  for (const z of [4.6, 7.8, 10.8]) caja(0.66, 0.7, 0, 7.2, z, z + 0.28, 'concreto', GRIS);
  caja(0.66, 0.7, 3.0, 3.25, 1.7, 11.1, 'concreto', GRIS);
  // pale metal flashing where the neighbour's roof meets the wall
  caja(0.62, 0.7, 5.3, 5.55, 1.7, 11.1, 'metal', 0xbcc2c5);
  // side wall of the deeper back part (kept inside the lot line)
  for (const z of [11.12, 14.0, 16.9, 19.4]) pano('izq', z, z + 0.28, 0, 7.2, 0.004, 'concreto', GRIS);
  pano('izq', 11.4, 19.7, 3.0, 3.25, 0.003, 'concreto', GRIS);
  // concrete coping
  caja(0.68, 0.9, 7.2, 7.26, 0.95, 11.1, 'concreto', 0x85817a);
  caja(0, 0.2, 7.2, 7.26, 11.1, 19.7, 'concreto', 0x85817a);
  caja(6.4, 6.6, 7.2, 7.26, 0.95, 19.7, 'concreto', 0x85817a);

  // ---------- back: plain brick with modest windows ----------
  const zb = x => 20.2 - 0.5 * x / 6.6;
  const q = (a, b, c, d, e, mat, col) =>
    cuad([a, c, zb(a) - e], [b, c, zb(b) - e], [b, d, zb(b) - e], [a, d, zb(a) - e], mat, col);
  q(0, 6.6, 3.0, 3.25, -0.004 + 0.004, 'concreto', GRIS);
  for (const [a, b, c, d] of [[0.9, 2.3, 4.4, 5.7], [4.2, 5.6, 4.4, 5.7], [4.2, 5.6, 1.1, 2.3]]) {
    q(a - 0.07, b + 0.07, c - 0.07, d + 0.07, -0.02, 'metal', MARCO);
    q(a, (a + b) / 2 - 0.025, c, d, -0.035, 'vidrio', 0x4a5058);
    q((a + b) / 2 + 0.025, b, c, d, -0.035, 'vidrio', 0x4a5058);
  }
  q(1.1, 2.1, 0, 2.2, -0.02, 'metal', VERDE);
}
