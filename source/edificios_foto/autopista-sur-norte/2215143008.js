export const medidas = { ancho: 11.0, fondo: 22.2, alto: 15.5 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NAR = 0xd98b38, NAR2 = 0xc97c2e, GRIS = 0x63676b, GRISO = 0x4a4d51;
  const VID = 0x8fa3ad, MARCO = 0xd5d7d6, TECHO = 0x77787a, ZOC = 0x57585a;
  const N = 5, H = 2.75, R = N * H, P = 14.2;

  // ---------- main volumes ----------
  caja(1.3, 9.7, 0, R, 0.25, 22.1, 'liso', NAR);
  caja(0.1, 1.3, 0, R, 5.3, 16.4, 'liso', GRIS);

  // projecting blank orange wall and corner fins of the main facade
  caja(2.6, 8.1, 0, P, 0, 0.25, 'liso', NAR);
  caja(9.5, 9.7, 0, P, 0, 0.25, 'liso', NAR);
  caja(1.3, 1.45, 0, P, 0, 0.25, 'liso', NAR);

  // ---------- main facade: recessed grey strips with windows ----------
  const strips = [[1.45, 2.6], [8.1, 9.5]];
  for (let s = 0; s < 2; s++) {
    const a = strips[s][0], b = strips[s][1];
    pano('frente', a, b, 0, R, 0.235, 'liso', GRIS);
    for (let j = 0; j < N; j++) {
      const y = j * H;
      if (s === 1 && j === 0) {
        ventana('frente', a + 0.12, b - 0.12, 0.05, 2.35, 0.235, {vidrio: VID, marco: GRISO, nx: 2, ny: 1});
        caja(a, b, 2.45, 2.6, -0.5, 0.25, 'concreto', GRISO);
      } else {
        ventana('frente', a + 0.1, b - 0.1, y + 1.0, y + 2.4, 0.235, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
        caja(a, b, y + 0.1, y + 0.9, 0.08, 0.25, 'liso', GRISO);
      }
    }
  }
  // fine joints and base on the blank wall
  for (let j = 1; j < N; j++) pano('frente', 2.6, 8.1, j * H - 0.02, j * H + 0.02, -0.012, 'liso', NAR2);
  caja(2.6, 8.1, 0, 0.45, -0.05, 0, 'concreto', ZOC);

  // set-back grey wing at the left, facing the street
  for (let j = 0; j < N; j++) {
    const y = j * H;
    ventana('frente', 0.25, 1.15, y + 1.0, y + 2.4, 5.3, {vidrio: VID, marco: MARCO, nx: 1, ny: 1});
  }

  // ---------- right side, front part: orange bands and wide windows ----------
  for (let j = 0; j < N; j++) {
    const y = j * H;
    ventana('der', 0.8, 5.3, y + 1.0, y + 2.4, 9.7, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
    ventana('der', 17.7, 21.4, y + 1.0, y + 2.4, 9.7, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    if (j > 0) {
      pano('der', 0.25, 5.9, y - 0.05, y + 0.05, 9.712, 'liso', NAR2);
      pano('der', 17.0, 22.1, y - 0.05, y + 0.05, 9.712, 'liso', NAR2);
    }
  }

  // ---------- right side, oblique middle bay ----------
  const cara2 = (xa, za, xb, zb, pared, paneles) => {
    const dx = xb - xa, dz = zb - za, L = Math.sqrt(dx * dx + dz * dz);
    const nx = dz / L, nz = -dx / L;
    const q = (t0, t1, y0, y1, o, mat, col) => {
      const x0 = xa + dx * t0 / L + nx * o, z0 = za + dz * t0 / L + nz * o;
      const x1 = xa + dx * t1 / L + nx * o, z1 = za + dz * t1 / L + nz * o;
      cuad([x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], mat, col);
    };
    q(0, L, 0, P, 0, 'liso', pared);
    for (let j = 0; j < N; j++) {
      const y = j * H;
      if (j > 0) q(0, L, y - 0.05, y + 0.05, 0.015, 'liso', paneles);
      const a = 0.6, b = L - 0.6, m = 4;
      q(a, b, y + 1.0, y + 2.4, 0.02, 'metal', MARCO);
      const w = (b - a) / m;
      for (let i = 0; i < m; i++) {
        q(a + i * w + 0.05, a + (i + 1) * w - 0.05, y + 1.07, y + 2.33, 0.045, 'vidrio', VID);
      }
    }
    q(0, L, P - 0.18, P, 0.03, 'liso', GRISO);
  };
  cara2(9.7, 5.9, 10.9, 11.6, GRIS, GRISO);
  cara2(10.9, 11.6, 9.7, 17.0, NAR, NAR2);
  cuad([10.9, R, 11.6], [9.7, R, 17.0], [9.7, R, 11.6], [9.7, R, 5.9], 'concreto', TECHO);

  // ---------- left side: grey wing with window bands and sill boxes ----------
  for (let j = 0; j < N; j++) {
    const y = j * H;
    rejilla(5.6, 16.1, y + 1.0, y + 2.4, 3, 1, (a0, a1, y0, y1) => {
      ventana('izq', a0, a1, y0, y1, 0.1, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    }, {margenX: 0.3, margenY: 0});
    caja(0.02, 0.1, y + 0.1, y + 0.9, 5.6, 16.1, 'liso', GRISO);
    ventana('izq', 1.8, 3.8, y + 1.0, y + 2.4, 1.3, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('izq', 18.2, 20.6, y + 1.0, y + 2.4, 1.3, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }

  // ---------- back ----------
  pano('fondo', 4.7, 6.3, 0, R, 22.112, 'liso', GRIS);
  for (let j = 0; j < N; j++) {
    const y = j * H;
    ventana('fondo', 1.9, 4.3, y + 1.0, y + 2.4, 22.1, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    ventana('fondo', 6.7, 9.1, y + 1.0, y + 2.4, 22.1, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    if (j > 0) ventana('fondo', 5.0, 6.0, y + 1.3, y + 2.4, 22.112, {vidrio: VID, marco: MARCO, nx: 1, ny: 1});
  }
  ventana('fondo', 4.95, 6.05, 0.05, 2.3, 22.112, {vidrio: VID, marco: GRISO, nx: 1, ny: 1});

  // ---------- parapets and flat roof ----------
  techo(1.3, 9.7, 0.25, 22.1, R + 0.015, 'concreto', TECHO);
  techo(0.1, 1.3, 5.3, 16.4, R + 0.015, 'concreto', TECHO);
  caja(1.3, 9.7, R, P, 0.25, 0.45, 'liso', GRIS);
  caja(1.3, 9.7, R, P, 21.9, 22.1, 'liso', GRIS);
  caja(9.5, 9.7, R, P, 0.45, 5.9, 'liso', GRIS);
  caja(9.5, 9.7, R, P, 17.0, 21.9, 'liso', GRIS);
  caja(1.3, 1.5, R, P, 0.45, 5.3, 'liso', GRIS);
  caja(1.3, 1.5, R, P, 16.4, 21.9, 'liso', GRIS);
  caja(0.1, 0.3, R, P, 5.3, 16.4, 'liso', GRIS);
  caja(0.3, 1.3, R, P, 5.3, 5.5, 'liso', GRIS);
  caja(0.3, 1.3, R, P, 16.2, 16.4, 'liso', GRIS);
  // light metal coping along the street facade
  caja(1.3, 9.7, P, P + 0.08, -0.04, 0.47, 'metal', 0x8b8d8e);

  // ---------- dark grey top volume with its slanted roof (higher at the left) ----------
  const x0 = 1.6, x1 = 9.2, z0 = 3.0, z1 = 16.0, yb = 14.6, yt = 15.42;
  caja(x0, x1, R, yb, z0, z1, 'liso', GRIS);
  cuad([x0, yb, z0], [x1, yb, z0], [x1, yb + 0.02, z0], [x0, yt, z0], 'liso', GRIS);
  cuad([x0, yb, z1], [x1, yb, z1], [x1, yb + 0.02, z1], [x0, yt, z1], 'liso', GRIS);
  cuad([x0, yb, z0], [x0, yb, z1], [x0, yt, z1], [x0, yt, z0], 'liso', GRIS);
  cuad([x0 - 0.12, yt + 0.05, z0 - 0.15], [x1 + 0.12, yb + 0.05, z0 - 0.15],
       [x1 + 0.12, yb + 0.05, z1 + 0.15], [x0 - 0.12, yt + 0.05, z1 + 0.15], 'metal', GRISO);
  cuad([x0 - 0.12, yt - 0.07, z0 - 0.15], [x1 + 0.12, yb - 0.07, z0 - 0.15],
       [x1 + 0.12, yb + 0.05, z0 - 0.15], [x0 - 0.12, yt + 0.05, z0 - 0.15], 'metal', GRISO);
}
