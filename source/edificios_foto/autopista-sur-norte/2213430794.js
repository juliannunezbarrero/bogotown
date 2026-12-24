export const medidas = { ancho: 69.2, fondo: 37.2, alto: 13.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd8d1ae, CREMA2 = 0xc6bf9c, VERDE = 0x5f8b4d, VERDE2 = 0x4d7440;
  const TEJA = 0x8f9394, ALERO = 0xb4b6b0, MARCO = 0xd0d2ca, ZOCALO = 0x8b8877;
  const VIDRIOS = [0x4c585e, 0x7d898c, 0x5a676c, 0x9aa5a6, 0x47525a, 0x6b777b];
  const H = 12.6, CUMBRE = 13.6, PISO = 2.45, PISOS = 5;

  // Solid bar with a low gable roof, ridge parallel to the street
  function barra(x0, x1, z0, z1){
    const zm = (z0 + z1) / 2, e = 0.22, ex = 0.08;
    caja(x0, x1, 0, H, z0, z1, 'liso', CREMA);
    caja(x0 - 0.03, x1 + 0.03, 0, 0.35, z0 - 0.04, z1 + 0.04, 'concreto', ZOCALO);
    // eave slab
    caja(x0 - ex, x1 + ex, H, H + 0.16, z0 - e, z1 + e, 'liso', ALERO);
    const yb = H + 0.16;
    inclinado(x0 - ex, x1 + ex, yb, z0 - e, CUMBRE, zm, 'concreto', TEJA);
    inclinado(x0 - ex, x1 + ex, CUMBRE, zm, yb, z1 + e, 'concreto', TEJA);
    // gable ends
    for (const x of [x0 - ex + 0.02, x1 + ex - 0.02]) {
      cuad([x, yb, zm], [x, yb, z1 + e], [x, CUMBRE, zm], [x, yb, z0 - e], 'liso', CREMA);
    }
    // ridge cap
    caja(x0 - ex, x1 + ex, CUMBRE - 0.08, CUMBRE + 0.08, zm - 0.15, zm + 0.15, 'concreto', 0x7d8182);
    // faint slab joints on the blank end walls
    for (let j = 1; j < PISOS; j++) {
      const y = 0.35 + j * PISO;
      pano('izq', z0, z1, y, y + 0.05, x0 - 0.015, 'liso', CREMA2);
      pano('der', z0, z1, y, y + 0.05, x1 + 0.015, 'liso', CREMA2);
    }
  }

  // Module rhythm: cream window | green bay with two windows | cream window
  // libre(a, b) tells whether that stretch of wall is exposed
  function fachada(cara, x0, x1, p, n, libre, puertas){
    const s = cara === 'frente' ? -1 : 1;
    const w = (x1 - x0) / n, k = w / 17.1;
    const bloque = (a, b, y0, y1, d, mat, col) =>
      caja(a, b, y0, y1, Math.min(p, p + s * d), Math.max(p, p + s * d), mat, col);
    for (let m = 0; m < n; m++) {
      const o = x0 + m * w;
      // cream bays
      const vanos = [[1.5, 4.25], [12.85, 15.6]];
      for (let v = 0; v < 2; v++) {
        const a = o + vanos[v][0] * k, b = o + vanos[v][1] * k;
        if (!libre(a, b)) continue;
        for (let j = 0; j < PISOS; j++) {
          const y = 0.95 + j * PISO;
          bloque(a - 0.06, b + 0.06, y - 0.36, y, 0.07, 'liso', VERDE);
          pano(cara, a - 0.06, b + 0.06, y + 1.42, y + 1.54, p + s * 0.02, 'liso', VERDE2);
          ventana(cara, a, b, y, y + 1.42, p, {
            vidrio: VIDRIOS[(m * 5 + v * 3 + j * 7) % 6], marco: MARCO,
            grosor: 0.06, saliente: 0.06, nx: 3, ny: 1
          });
        }
      }
      // green bay
      const g0 = o + 5.05 * k, g1 = o + 12.05 * k;
      if (libre(g0, g1)) {
        const d = 0.12, pg = p + s * d;
        bloque(g0, g1, 0, H, d, 'liso', VERDE);
        const ws = [[5.85, 8.05], [9.05, 11.25]];
        for (let v = 0; v < 2; v++) {
          const a = o + ws[v][0] * k, b = o + ws[v][1] * k;
          for (let j = 0; j < PISOS; j++) {
            const y = 0.8 + j * PISO;
            ventana(cara, a, b, y, y + 1.62, pg, {
              vidrio: VIDRIOS[(m * 3 + v * 4 + j * 5 + 1) % 6], marco: MARCO,
              grosor: 0.06, saliente: 0.06, nx: 2, ny: 1
            });
          }
        }
        for (let j = 1; j < PISOS; j++) {
          pano(cara, g0, g1, 0.3 + j * PISO, 0.38 + j * PISO, pg + s * 0.012, 'liso', VERDE2);
        }
        if (puertas) {
          const c = (g0 + g1) / 2;
          pano(cara, c - 0.45, c + 0.45, 0, 2.15, pg + s * 0.02, 'metal', 0x4a5048);
        }
      }
      // expansion joint and downpipe between modules
      if (m > 0 && libre(o - 0.3, o + 0.3)) {
        pano(cara, o - 0.22, o - 0.16, 0.35, H, p + s * 0.015, 'liso', 0x9b9579);
        bloque(o + 0.02, o + 0.12, 0, H, 0.1, 'liso', CREMA2);
      }
    }
  }

  // ---- Front left bar
  const A = { x0: 0.3, x1: 34.25, z0: 1.45, z1: 9.3 };
  // ---- Long middle bar, set back on the right half
  const B = { x0: 0.6, x1: 68.75, z0: 14.55, z1: 22.35 };
  // ---- Rear right bar
  const C = { x0: 35.1, x1: 68.85, z0: 27.95, z1: 35.55 };
  barra(A.x0, A.x1, A.z0, A.z1);
  barra(B.x0, B.x1, B.z0, B.z1);
  barra(C.x0, C.x1, C.z0, C.z1);

  // ---- Lower links between bars (stairs and services), flat roofed
  const L1 = { x0: 1.2, x1: 27.0, z0: 9.2, z1: 14.65 };
  const L2 = { x0: 42.3, x1: 61.3, z0: 22.25, z1: 28.05 };
  for (const L of [L1, L2]) {
    caja(L.x0, L.x1, 0, 12.2, L.z0, L.z1, 'liso', CREMA2);
    techo(L.x0, L.x1, L.z0, L.z1, 12.22, 'concreto', 0x8a8b86);
    const c = (L.z0 + L.z1) / 2;
    for (let j = 0; j < PISOS; j++) {
      const y = 0.95 + j * PISO;
      if (j > 0) {
        ventana('izq', c - 0.8, c + 0.8, y, y + 1.3, L.x0, { vidrio: VIDRIOS[j % 6], marco: MARCO, nx: 2 });
        ventana('der', c - 0.8, c + 0.8, y, y + 1.3, L.x1, { vidrio: VIDRIOS[(j + 2) % 6], marco: MARCO, nx: 2 });
      }
    }
    pano('izq', c - 0.6, c + 0.6, 0, 2.2, L.x0 - 0.02, 'metal', 0x4a5048);
    pano('der', c - 0.6, c + 0.6, 0, 2.2, L.x1 + 0.02, 'metal', 0x4a5048);
  }

  const todo = () => true;
  const fuera = L => (a, b) => b < L.x0 - 0.1 || a > L.x1 + 0.1;

  fachada('frente', A.x0, A.x1, A.z0, 2, todo, false);
  fachada('fondo', A.x0, A.x1, A.z1, 2, fuera(L1), false);
  fachada('frente', B.x0, B.x1, B.z0, 4, fuera(L1), false);
  fachada('fondo', B.x0, B.x1, B.z1, 4, fuera(L2), true);
  fachada('frente', C.x0, C.x1, C.z0, 2, fuera(L2), false);
  fachada('fondo', C.x0, C.x1, C.z1, 2, todo, true);
}
