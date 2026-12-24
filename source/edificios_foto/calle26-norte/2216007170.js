export const medidas = { ancho: 7.5, fondo: 10.8, alto: 9.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xd9d8d2, ZOCALO = 0x8d8c87, BORDE = 0xb9b9b5, LOSA = 0x93938f;
  const ACERO = 0xc9ccca, ACERO2 = 0xaeb3b3, OSCURO = 0x4a4f52, VID = 0x4b5a63, MARCO = 0xe6e6e2;
  const H = 3.2;

  // L-shaped single-storey equipment building
  caja(0.06, 3.38, 0, H, 0.24, 10.45, 'liso', MURO);
  caja(3.38, 7.4, 0, H, 7.2, 10.15, 'liso', MURO);

  // Plinth
  pano('frente', 0.06, 3.38, 0, 0.35, 0.225, 'concreto', ZOCALO);
  pano('frente', 3.38, 7.4, 0, 0.35, 7.185, 'concreto', ZOCALO);
  pano('der', 0.24, 7.2, 0, 0.35, 3.395, 'concreto', ZOCALO);
  pano('der', 7.2, 10.15, 0, 0.35, 7.415, 'concreto', ZOCALO);
  pano('izq', 0.24, 10.45, 0, 0.35, 0.045, 'concreto', ZOCALO);

  // Roof slab and parapets
  techo(0.06, 3.38, 0.24, 10.45, H + 0.02, 'concreto', LOSA);
  techo(3.38, 7.4, 7.2, 10.15, H + 0.02, 'concreto', LOSA);
  const p0 = H - 0.12, p1 = H + 0.3;
  caja(0.03, 3.4, p0, p1, 0.21, 0.39, 'concreto', BORDE);
  caja(0.03, 0.2, p0, p1, 0.39, 10.48, 'concreto', BORDE);
  caja(3.23, 3.4, p0, p1, 0.39, 7.17, 'concreto', BORDE);
  caja(3.23, 7.43, p0, p1, 7.17, 7.34, 'concreto', BORDE);
  caja(7.26, 7.43, p0, p1, 7.34, 10.18, 'concreto', BORDE);
  caja(3.4, 7.26, p0, p1, 10.01, 10.18, 'concreto', BORDE);
  caja(0.2, 3.4, p0, p1, 10.31, 10.48, 'concreto', BORDE);

  // Front windows
  ventana('frente', 0.4, 3.04, 1.0, 2.6, 0.24, {vidrio: VID, marco: MARCO, nx: 3, ny: 2, saliente: 0.05});

  // Courtyard side: door and windows
  caja(3.37, 3.42, 0, 2.3, 1.0, 2.0, 'metal', OSCURO);
  for (let i = 0; i < 3; i++) {
    const z = 2.6 + i * 1.45;
    ventana('der', z, z + 1.05, 1.1, 2.5, 3.38, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.05});
  }

  // Recessed rear wing
  caja(3.9, 4.9, 0, 2.3, 7.15, 7.22, 'metal', OSCURO);
  ventana('frente', 5.3, 7.0, 1.0, 2.5, 7.2, {vidrio: VID, marco: MARCO, nx: 2, ny: 2, saliente: 0.05});

  // Rear and right side
  ventana('fondo', 0.7, 2.5, 1.4, 2.5, 10.45, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.05});
  ventana('fondo', 4.4, 6.2, 1.4, 2.5, 10.15, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.05});
  for (let i = 0; i < 6; i++) {
    caja(7.39, 7.44, 1.5 + i * 0.15, 1.58 + i * 0.15, 8.1, 9.3, 'metal', ACERO2);
  }

  // Rooftop equipment
  caja(0.8, 1.8, H, H + 0.75, 3.0, 3.9, 'metal', ACERO2);
  pano('frente', 0.9, 1.7, H + 0.12, H + 0.62, 2.985, 'metal', OSCURO);
  caja(1.3, 2.3, H, H + 0.6, 5.5, 6.3, 'metal', ACERO);

  // Large parabolic antenna: convex, ribbed side towards the street
  const cx = 4.7, cy = 7.2, cz = 8.7, R = 2.3, D = 0.6;
  const s = Math.sin(35 * Math.PI / 180), c = Math.cos(35 * Math.PI / 180);
  const N = 24;
  const punto = (r, a, extra) => {
    const h = -D * (1 - (r * r) / (R * R)) - extra;
    const u = r * Math.sin(a), v = r * Math.cos(a);
    return [cx + u, cy + v * c + h * s, cz - v * s + h * c];
  };
  const radios = [0.12, 0.9, 1.65, R];
  for (let i = 0; i < N; i++) {
    const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N;
    for (let k = 0; k < 3; k++) {
      cuad(punto(radios[k], a, 0), punto(radios[k], b, 0),
           punto(radios[k + 1], b, 0), punto(radios[k + 1], a, 0),
           'liso', i % 2 ? 0xc4c7c5 : 0xb5b9b8);
      // Radial ribs
      cuad(punto(radios[k], a, 0), punto(radios[k + 1], a, 0),
           punto(radios[k + 1], a, k === 2 ? 0.02 : 0.1), punto(radios[k], a, 0.1),
           'metal', 0x858b8c);
    }
    // Outer rim and intermediate ring
    cuad(punto(R, a, 0), punto(R, b, 0), punto(R, b, 0.07), punto(R, a, 0.07), 'metal', 0xe0e2df);
    cuad(punto(1.65, a, 0), punto(1.65, b, 0), punto(1.65, b, 0.1), punto(1.65, a, 0.1), 'metal', 0x858b8c);
  }

  // Pedestal and hub
  caja(cx - 0.6, cx + 0.6, H, H + 0.25, 7.65, 8.85, 'concreto', BORDE);
  caja(cx - 0.22, cx + 0.22, H + 0.25, 6.2, 8.05, 8.49, 'metal', 0xdadcd8);
  caja(cx - 0.38, cx + 0.38, 6.0, 6.95, 7.98, 8.5, 'metal', ACERO2);

  // Rods made of two crossed plates
  const barra = (a, b, w, col) => {
    cuad([a[0] - w, a[1], a[2]], [a[0] + w, a[1], a[2]], [b[0] + w, b[1], b[2]], [b[0] - w, b[1], b[2]], 'metal', col);
    cuad([a[0], a[1] - w, a[2]], [a[0], a[1] + w, a[2]], [b[0], b[1] + w, b[2]], [b[0], b[1] - w, b[2]], 'metal', col);
  };
  // Support legs
  barra([cx - 1.05, H, 7.7], [cx - 0.2, 6.1, 8.2], 0.06, 0xdadcd8);
  barra([cx + 1.05, H, 7.7], [cx + 0.2, 6.1, 8.2], 0.06, 0xdadcd8);
  barra([cx - 1.05, H, 9.5], [cx - 0.2, 6.1, 8.35], 0.06, 0xdadcd8);
  barra([cx + 1.05, H, 9.5], [cx + 0.2, 6.1, 8.35], 0.06, 0xdadcd8);

  // Feed horn on its tripod
  const foco = [cx, cy + 0.8 * s, cz + 0.8 * c];
  for (let i = 0; i < 3; i++) {
    barra(punto(1.65, i * 2 * Math.PI / 3, 0), foco, 0.03, ACERO2);
  }
  caja(cx - 0.15, cx + 0.15, foco[1] - 0.15, foco[1] + 0.15, foco[2] - 0.18, foco[2] + 0.15, 'metal', 0xe0e2df);
}
