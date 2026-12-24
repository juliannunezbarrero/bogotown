export const medidas = { ancho: 41.0, fondo: 31.6, alto: 57.2 };
export default function edificio({caja, pano, ventana, baranda}){
  const S = { frente: -1, izq: -1, fondo: 1, der: 1 };
  // Columnas de ventanas: una tira de vidrio por columna y una franja de muro por piso encima
  const ventanas = (c, p, cols, y0, n, h, ant, hv, vid, mat, col) => {
    const s = S[c];
    let a = 1e9, b = -1e9;
    cols.forEach(([m, w]) => {
      pano(c, m - w / 2, m + w / 2, y0 + ant, y0 + (n - 1) * h + ant + hv, p + s * 0.06, 'vidrio', vid);
      a = Math.min(a, m - w / 2); b = Math.max(b, m + w / 2);
    });
    for (let i = 1; i < n; i++) pano(c, a - 0.1, b + 0.1, y0 + i * h - (h - ant - hv), y0 + i * h + ant, p + s * 0.14, mat, col);
  };
  // Planta en cruz: u es el eje largo (puntas angostas), v el corto (puntas anchas)
  const L = 41.0, C = 31.6, um = L / 2, vm = C / 2;
  const M = { u0: 'izq', u1: 'der', v0: 'frente', v1: 'fondo' };
  const vol = (u0, u1, y0, y1, v0, v1, m, k) => caja(u0, u1, y0, y1, v0, v1, m, k);
  const LAD = 0x9c5238, GRI = 0x6f7063, VID = 0x55636c, OSC = 0x35302d, CON = 0x8d8a80;
  const Y0 = 3.6, H = 2.75, N = 18, YB = Y0 + N * H + 0.6, YA = YB + 2.6;
  const e = 0.2;

  // Volumenes: brazo largo con punta de 8 m, brazo corto con punta de 10,7 m
  vol(3.2, L - 3.2, 0, YB, vm - 6, vm + 6, 'ladrillo', LAD);
  vol(um - 8.2, um + 8.2, 0, YB, 2.2, C - 2.2, 'ladrillo', LAD);
  vol(e, L - e, 0, YA, vm - 4, vm + 4, 'ladrillo', LAD);
  vol(um - 5.3, um + 5.3, 0, YA - 1, e, C - e, 'ladrillo', LAD);
  vol(um - 4, um + 4, YA, YA + 1.0, vm - 3, vm + 3, 'concreto', CON);
  // Zocalo de tres pisos, mas ancho, en las puntas largas
  [[1.2, 3.2], [L - 3.2, L - 1.2]].forEach(([a, b]) => vol(a, b, 0, Y0 + 2 * H, vm - 5.6, vm + 5.6, 'ladrillo', LAD));

  const gris = (c, p, a0, a1, y0, y1) => pano(c, a0, a1, y0, y1, p + S[c] * 0.03, 'liso', GRI);
  // Puntas largas: pano gris entre dos machones, dos ventanas por piso
  [['u0', e], ['u1', L - e]].forEach(([k, p]) => {
    const c = M[k];
    gris(c, p, vm - 2.7, vm + 2.7, Y0, YA - 0.8);
    ventanas(c, p, [[vm - 1.45, 1.9], [vm + 1.45, 1.9]], Y0, N, H, 0.8, 1.45, VID, 'liso', GRI);
    [1, 5, 9, 13, 17].forEach(j => pano(c, vm - 2.7, vm + 2.7, Y0 + j * H - 0.45, Y0 + j * H + 0.7, p + S[c] * 0.2, 'ladrillo', LAD));
  });
  // Puntas cortas: ventanal de sala al centro y franjas grises lisas a los lados
  [['v0', e, 2.2], ['v1', C - e, C - 2.2]].forEach(([k, p, q]) => {
    const c = M[k];
    gris(c, p, um - 3.2, um + 3.2, Y0, YA - 1.8);
    ventanas(c, p, [[um - 1.55, 2.6], [um + 1.55, 2.6]], Y0, N, H, 0.6, 1.7, VID, 'liso', GRI);
    [4, 9, 14].forEach(j => pano(c, um - 3.2, um + 3.2, Y0 + j * H - 0.45, Y0 + j * H + 0.5, p + S[c] * 0.2, 'ladrillo', LAD));
    [-1, 1].forEach(s => gris(c, q, um + s * 6.75 - 1.2, um + s * 6.75 + 1.2, Y0, YB - 1.2));
  });
  // Costados de cada brazo: marco de ladrillo, relleno gris con dos ventanas y balcones en el rincon
  [['v0', vm - 6, 1], ['v1', vm + 6, 1]].forEach(([k, p]) => [-1, 1].forEach(s => {
    const c = M[k], m = um + s * 13;
    gris(c, p, m - 2.6, m + 2.6, Y0, YB - 0.9);
    ventanas(c, p, [[m - 1.35, 1.3], [m + 1.35, 1.3]], Y0, N, H, 0.95, 1.2, VID, 'liso', GRI);
    [4, 8, 12, 16].forEach(j => pano(c, m - 2.6, m + 2.6, Y0 + j * H - 0.5, Y0 + j * H + 0.85, p + S[c] * 0.2, 'ladrillo', LAD));
    // Patio de balcones oscuro contra el brazo corto
    const b0 = um + s * 9.3;
    pano(c, b0 - 1, b0 + 1, Y0, YB - 0.4, p + S[c] * 0.05, 'vidrio', OSC);
    for (let i = 0; i < N; i++) {
      const y = Y0 + i * H, q = [p, p + S[c] * 1.0].sort((x, z) => x - z);
      vol(b0 - 1.05, b0 + 1.05, y - 0.12, y + 0.75, q[0], q[1], 'liso', i % 2 ? OSC : 0x4a4540);
    }
  }));
  [['u0', um - 8.2], ['u1', um + 8.2]].forEach(([k, p]) => [-1, 1].forEach(s => {
    const c = M[k], m = vm + s * 9.6;
    gris(c, p, m - 2.1, m + 2.1, Y0, YB - 0.9);
    ventanas(c, p, [[m - 1.05, 1.1], [m + 1.05, 1.1]], Y0, N, H, 0.95, 1.2, VID, 'liso', GRI);
  }));
  // Primer piso
  const f = 'frente', a = um;
  ventana(f, a - 1.6, a + 1.6, 0.1, 2.7, 0.2, { vidrio: VID, marco: OSC, nx: 4 });
  baranda(f, a - 3, a + 3, YA - 1, 0.6, { alto: 0.9, color: OSC, vidrio: VID });
}
