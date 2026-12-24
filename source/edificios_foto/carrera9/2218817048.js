export const medidas = { ancho: 9.9, fondo: 61.5, alto: 15.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.9, D = 61.5;
  const R = 0.6;              // recess of the brick bays behind the white walls
  const N = 5, H = 2.6;       // storeys and storey height
  const TOP = N * H;          // 13.0
  const BLANCO = 0xe4e3de, BLANCO2 = 0xd2d1cc, LADRILLO = 0xa9573a;
  const ZOCALO = 0x77716a, VIDRIO = 0x3d4a54, MARCO = 0xd9d9d6;
  const TECHO = 0x8f8c86, OSCURO = 0x3b3d40;

  // Main brick volume
  caja(R, W - R, 0, TOP, R, D - R, 'ladrillo', LADRILLO);
  techo(R + 0.2, W - R - 0.2, R + 0.2, D - R - 0.2, TOP + 0.02, 'concreto', TECHO);

  // Parapet
  const PT = TOP + 0.6;
  caja(R, W - R, TOP, PT, R, R + 0.2, 'liso', BLANCO);
  caja(R, W - R, TOP, PT, D - R - 0.2, D - R, 'liso', BLANCO);
  caja(R, R + 0.2, TOP, PT, R + 0.2, D - R - 0.2, 'liso', BLANCO);
  caja(W - R - 0.2, W - R, TOP, PT, R + 0.2, D - R - 0.2, 'liso', BLANCO);

  // White blank corner volumes
  const PW = 2.6, CX = 3.4, CT = TOP + 0.75;
  for (const z0 of [0, D - PW]) {
    for (const x0 of [0, W - CX]) {
      caja(x0, x0 + CX, 0, CT, z0, z0 + PW, 'liso', BLANCO);
    }
  }

  // Front and back: central recessed brick strip with stacked windows
  const c0 = CX, c1 = W - CX;
  for (let f = 0; f < N; f++) {
    const y = f * H;
    if (f > 0) {
      caja(c0, c1, y - 0.1, y + 0.1, R - 0.12, R, 'concreto', BLANCO2);
      caja(c0, c1, y - 0.1, y + 0.1, D - R, D - R + 0.12, 'concreto', BLANCO2);
    }
    ventana('frente', c0 + 0.3, c1 - 0.3, y + 0.85, y + 2.25, R,
      {vidrio: VIDRIO, marco: MARCO, nx: 3, ny: 1});
    ventana('fondo', c0 + 0.3, c1 - 0.3, y + 0.85, y + 2.25, D - R,
      {vidrio: VIDRIO, marco: MARCO, nx: 3, ny: 1});
  }
  caja(c0, c1, 0, 0.4, R - 0.08, R, 'concreto', ZOCALO);
  caja(c0, c1, 0, 0.4, D - R, D - R + 0.08, 'concreto', ZOCALO);

  // Long sides: white projecting walls alternating with brick window bays
  const M = 6, step = (D - PW) / M;
  for (let k = 1; k < M; k++) {
    const z = k * step;
    caja(0, R, 0, CT, z, z + PW, 'liso', BLANCO);
    caja(W - R, W, 0, CT, z, z + PW, 'liso', BLANCO);
  }
  for (let k = 0; k < M; k++) {
    const a0 = k * step + PW, a1 = (k + 1) * step;
    const cw = (a1 - a0) / 3;
    const acceso = k % 2 === 0;

    caja(W - R, W - R + 0.08, 0, 0.4, a0, a1, 'concreto', ZOCALO);
    if (acceso) {
      caja(R - 0.08, R, 0, 0.4, a0, a0 + cw, 'concreto', ZOCALO);
      caja(R - 0.08, R, 0, 0.4, a1 - cw, a1, 'concreto', ZOCALO);
    } else {
      caja(R - 0.08, R, 0, 0.4, a0, a1, 'concreto', ZOCALO);
    }

    for (let f = 0; f < N; f++) {
      const y = f * H;
      if (f > 0) {
        caja(R - 0.12, R, y - 0.1, y + 0.1, a0, a1, 'concreto', BLANCO2);
        caja(W - R, W - R + 0.12, y - 0.1, y + 0.1, a0, a1, 'concreto', BLANCO2);
      }
      for (let i = 0; i < 3; i++) {
        const w0 = a0 + i * cw + 0.32, w1 = a0 + (i + 1) * cw - 0.32;
        const op = {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1};
        ventana('der', w0, w1, y + 0.9, y + 2.2, W - R, op);
        if (acceso && i === 1 && f === 0) {
          // Stairwell entrance with canopy
          ventana('izq', w0, w1, 0.05, 2.15, R,
            {vidrio: VIDRIO, marco: OSCURO, nx: 2, ny: 1});
          caja(0.02, R, 2.25, 2.4, w0 - 0.2, w1 + 0.2, 'concreto', BLANCO2);
        } else {
          ventana('izq', w0, w1, y + 0.9, y + 2.2, R, op);
        }
      }
    }
  }

  // Roof: stair heads, water tank housings and vents
  for (let k = 0; k < M; k += 2) {
    const zc = k * step + PW + (step - PW) / 2;
    caja(3.3, 6.6, TOP, 15.2, zc - 2, zc + 2, 'liso', BLANCO2);
    caja(3.15, 6.75, 15.2, 15.4, zc - 2.15, zc + 2.15, 'concreto', TECHO);
    pano('der', zc - 0.45, zc + 0.45, TOP + 0.05, TOP + 2, 6.62, 'metal', OSCURO);
  }
  for (let k = 1; k < M; k += 2) {
    const zc = k * step + PW + (step - PW) / 2;
    caja(2.4, 3.1, TOP, TOP + 0.9, zc - 0.35, zc + 0.35, 'ladrillo', LADRILLO);
    caja(6.8, 7.5, TOP, TOP + 0.9, zc - 0.35, zc + 0.35, 'ladrillo', LADRILLO);
  }
}
