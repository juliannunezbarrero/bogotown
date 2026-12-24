export const medidas = { ancho: 21.9, fondo: 26.0, alto: 27.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0xad6e4d, L2 = 0xa06343, BL = 0xd2d0c8, MA = 0xb4b3ac, OSC = 0x2a2826, GR = 0x8b8780;
  const VC = 0xa9b0b0, VM = 0x7d878b, VO = 0x3d464c;
  const nivel = [3.65, 6.35, 9.05, 11.75];
  const ALT = 1.3;
  const bandas = [[2.2, 3.65], [4.95, 6.35], [7.65, 9.05], [10.35, 11.75], [13.05, 14.3]];
  const T = 13.1;

  // bar made of two crossed strips
  function barra(p, q, w, color){
    const dx = Math.abs(p[0]-q[0]), dy = Math.abs(p[1]-q[1]), dz = Math.abs(p[2]-q[2]);
    let u, v;
    if (dy >= dx && dy >= dz) { u = [w,0,0]; v = [0,0,w]; }
    else if (dx >= dz) { u = [0,w,0]; v = [0,0,w]; }
    else { u = [0,w,0]; v = [w,0,0]; }
    for (const o of [u, v]) {
      const h = o.map(n => n/2);
      cuad([p[0]-h[0],p[1]-h[1],p[2]-h[2]], [p[0]+h[0],p[1]+h[1],p[2]+h[2]],
           [q[0]+h[0],q[1]+h[1],q[2]+h[2]], [q[0]-h[0],q[1]-h[1],q[2]-h[2]], 'metal', color);
    }
  }

  // ---------- main volumes ----------
  const bahias = [[3.3, 6.7, 0.72], [6.7, 9.7, 1.96], [10.6, 13.7, 2.95], [13.7, 16.4, 5.22]];
  for (const [x0, x1, z] of bahias) {
    caja(x0, x1, 0, 2.2, z + 1.0, 15.5, 'ladrillo', L);
    caja(x0, x1, 2.2, T, z + 0.12, 15.5, 'ladrillo', L);
  }
  caja(8.6, 19.4, 0, T, 15.5, 22, 'ladrillo', L);
  caja(16.4, 19.4, 0, T, 7.4, 15.5, 'ladrillo', L);
  caja(16.4, 19.4, 0, 16.9, 5.8, 7.4, 'ladrillo', L);
  caja(9.7, 10.6, 0, 16.9, 2.2, 5.2, 'ladrillo', L);
  caja(9.7, 10.6, 0, T, 5.2, 15.5, 'ladrillo', L);
  // vents at the top of the blank tower and the pier
  for (const x of [16.7, 17.25]) pano('frente', x, x + 0.35, 16.4, 16.62, 5.785, 'liso', OSC);
  for (const z of [2.6, 3.2, 3.8, 4.4]) pano('der', z, z + 0.35, 16.45, 16.65, 10.615, 'liso', OSC);
  caja(16.35, 19.45, 16.9, 16.98, 5.79, 7.45, 'concreto', GR);
  caja(9.66, 10.64, 16.9, 16.98, 2.18, 5.24, 'concreto', GR);

  // ---------- front bays: bands and window strips ----------
  const tonos = [[VO, VO, VO, VM], [VO, VO, VC, VC], [VC, VO, VO, VC], [VC, VC, VC, VC]];
  bahias.forEach(([x0, x1, z], b) => {
    bandas.forEach(([y0, y1], k) => {
      caja(x0, x1, y0, y1, z, z + (k === 4 ? 0.22 : 0.4), 'ladrillo', L);
      caja(x0, x1, y0 - 0.02, y0 + 0.06, z - 0.015, z + 0.3, 'ladrillo', L2);
    });
    nivel.forEach((y, f) => {
      const a = x0 + 0.06, c = x1 - 0.06, zp = z + 0.12;
      const corte = (b + f) % 2 ? a + (c - a) * 0.4 : a + (c - a) * 0.34;
      ventana('frente', a, corte, y, y + ALT, zp, {vidrio: tonos[f][b], marco: MA, nx: 2, ny: 1, grosor: 0.05});
      ventana('frente', corte, c, y, y + ALT, zp, {vidrio: (f === 3 && b === 1) || (f === 2 && b === 1) ? VC : tonos[f][b], marco: MA, nx: b === 3 ? 1 : 2, ny: 1, grosor: 0.05});
      // sill
      caja(x0, x1, y - 0.04, y + 0.03, z - 0.02, zp, 'concreto', GR);
      if (f === 0) {
        if (b < 3) {
          const n = 15;
          for (let i = 1; i < n; i++) {
            const x = a + (c - a) * i / n;
            caja(x - 0.012, x + 0.012, y, y + ALT, z + 0.02, zp, 'metal', 0xc9c8c0);
          }
          for (const h of [0.4, 0.88]) caja(a, c, y + h, y + h + 0.025, z + 0.02, zp, 'metal', 0xc9c8c0);
        } else {
          // diagonal lattice
          const n = 9, w = (c - a) / n, zz = z + 0.04, g = 0.025;
          for (let i = 0; i < n; i++) for (let j = 0; j < 4; j++) {
            const X = a + i * w, Y = y + j * ALT / 4, H = ALT / 4;
            cuad([X, Y, zz], [X + g, Y, zz], [X + w, Y + H, zz], [X + w - g, Y + H, zz], 'metal', 0xd6d5ce);
            cuad([X + w - g, Y, zz], [X + w, Y, zz], [X + g, Y + H, zz], [X, Y + H, zz], 'metal', 0xd6d5ce);
          }
          caja(a, c, y, y + 0.04, z + 0.02, zp, 'metal', 0xd6d5ce);
        }
      }
    });
  });
  // parapet returns of the stepped facade and terrace edges
  caja(3.3, 3.5, T, 14.3, 0.9, 15.5, 'ladrillo', L);
  caja(6.5, 6.7, T, 14.3, 0.9, 2.0, 'ladrillo', L);
  caja(13.5, 13.7, T, 14.3, 3.1, 5.3, 'ladrillo', L);
  caja(3.5, 8.6, T, 14.3, 15.3, 15.5, 'ladrillo', L);
  caja(8.6, 8.8, T, 14.3, 15.3, 22, 'ladrillo', L);
  caja(8.8, 18.6, T, 14.3, 21.8, 22, 'ladrillo', L);

  // ---------- ground floor, front ----------
  const barrotes = (x0, x1, y0, y1, z) => {
    const n = Math.round((x1 - x0) / 0.2);
    for (let i = 1; i < n; i++) {
      const x = x0 + (x1 - x0) * i / n;
      caja(x - 0.01, x + 0.01, y0, y1, z - 0.09, z, 'metal', 0xc4c2ba);
    }
  };
  const bajos = [[3.65, 6.45, 1.72, 4, VM], [7.05, 9.5, 2.96, 4, VM], [11.55, 13.5, 3.95, 3, VO], [14.8, 15.8, 6.22, 2, VC]];
  for (const [a, c, z, n, v] of bajos) {
    ventana('frente', a, c, 0.9, 2.1, z, {vidrio: v, marco: MA, nx: n, ny: 1, grosor: 0.05});
    caja(a - 0.05, c + 0.05, 0.82, 0.9, z - 0.1, z, 'concreto', GR);
    barrotes(a, c, 0.9, 2.1, z);
  }
  ventana('frente', 10.75, 11.25, 0.9, 2.1, 3.95, {vidrio: VO, marco: MA, nx: 1, ny: 2});
  barrotes(10.75, 11.25, 0.9, 2.1, 3.95);
  // side walls that frame the ground recesses
  caja(6.5, 6.7, 0, 2.2, 1.2, 1.8, 'ladrillo', L);
  caja(13.5, 13.7, 0, 2.2, 3.4, 4.0, 'ladrillo', L);
  caja(13.7, 14.3, 0, 2.2, 5.5, 6.3, 'ladrillo', L);

  // ---------- single-storey wing on the left ----------
  caja(0.12, 3.3, 0, 3.4, 1.65, 15.5, 'ladrillo', L);
  caja(0.11, 3.3, 3.4, 3.48, 1.62, 15.52, 'concreto', GR);
  ventana('frente', 0.65, 2.5, 0.95, 2.1, 1.65, {vidrio: VC, marco: MA, nx: 4, ny: 1});
  caja(0.6, 2.55, 0.87, 0.95, 1.55, 1.65, 'concreto', GR);
  barrotes(0.65, 2.5, 0.95, 2.1, 1.65);

  // ---------- right facade: long balconies ----------
  bandas.forEach(([y0, y1]) => {
    caja(19.4, 20.45, y0, y1, 7.2, 21.4, 'ladrillo', L);
    pano('der', 7.2, 21.4, y0, y0 + 0.08, 20.46, 'ladrillo', L2);
    // openwork brick corner
    for (let i = 0; i < 6; i++) {
      const y = y0 + 0.14 + i * 0.19;
      pano('der', 7.5, 7.6, y, y + 0.09, 20.462, 'liso', 0x4a2c20);
      pano('der', 7.74, 7.84, y, y + 0.09, 20.462, 'liso', 0x4a2c20);
    }
  });
  nivel.forEach((y, f) => {
    // recessed balcony, front end
    ventana('der', 7.7, 10.3, y - 0.0, y + ALT, 19.4, {vidrio: f % 2 ? VM : VO, marco: MA, nx: 3, ny: 1});
    // projecting enclosed part
    caja(19.4, 20.3, y, y + ALT, 10.6, 18.2, 'ladrillo', L);
    ventana('frente', 19.5, 20.22, y, y + ALT, 10.6, {vidrio: VO, marco: MA, nx: 1, ny: 1});
    ventana('der', 10.7, 14.1, y, y + ALT, 20.3, {vidrio: VC, marco: MA, nx: 3, ny: 1});
    ventana('der', 14.5, 16.0, y + 0.05, y + ALT, 20.3, {vidrio: f === 1 ? VO : VM, marco: MA, nx: 2, ny: 1});
    ventana('der', 16.4, 17.9, y + 0.05, y + ALT, 20.3, {vidrio: VC, marco: MA, nx: 2, ny: 1});
    // recessed balcony, back end
    ventana('der', 18.5, 21.0, y, y + ALT, 19.4, {vidrio: VO, marco: MA, nx: 3, ny: 1});
    if (f === 0) for (let i = 0; i < 8; i++) {
      const z = 10.75 + i * 0.47;
      caja(20.3, 20.4, y, y + ALT, z, z + 0.02, 'metal', 0xc9c8c0);
    }
  });
  caja(18.6, 20.0, 0, 16.3, 21.4, 22.05, 'ladrillo', L);

  // ground floor, right side: entrance with steps
  ventana('der', 8.1, 10.2, 1.0, 2.1, 19.4, {vidrio: VO, marco: MA, nx: 3, ny: 1});
  ventana('der', 15.7, 17.0, 1.0, 2.1, 19.4, {vidrio: VO, marco: MA, nx: 2, ny: 1});
  ventana('der', 18.2, 20.4, 1.0, 2.1, 19.4, {vidrio: VO, marco: MA, nx: 3, ny: 1});
  for (const [a, c] of [[8.1, 10.2], [15.7, 17.0], [18.2, 20.4]]) {
    const n = Math.round((c - a) / 0.2);
    for (let i = 1; i < n; i++) {
      const z = a + (c - a) * i / n;
      caja(19.4, 19.49, 1.0, 2.1, z - 0.01, z + 0.01, 'metal', 0xc4c2ba);
    }
  }
  pano('der', 11.7, 14.9, 0.45, 2.2, 19.415, 'liso', 0xc9c6bc);
  ventana('der', 12.2, 13.5, 0.45, 2.15, 19.42, {vidrio: VM, marco: 0xdedcd4, nx: 2, ny: 1});
  ventana('der', 13.6, 14.7, 0.45, 2.15, 19.42, {vidrio: VO, marco: 0xdedcd4, nx: 1, ny: 1});
  caja(19.4, 19.85, 0, 0.45, 11.5, 15.1, 'concreto', GR);
  caja(19.85, 20.15, 0, 0.3, 11.5, 15.1, 'concreto', GR);
  caja(20.15, 20.45, 0, 0.15, 11.5, 15.1, 'concreto', GR);
  caja(19.4, 20.45, 0, 0.7, 7.4, 11.5, 'ladrillo', L2);
  baranda('der', 7.5, 11.4, 0.7, 20.38, {alto: 0.85, color: 0xb9bab8, cada: 0.9});

  // ---------- low rear wing ----------
  caja(8.7, 20.6, 0, 6.0, 22, 25.9, 'ladrillo', L);
  caja(8.68, 20.63, 6.0, 6.1, 22, 25.92, 'concreto', GR);
  for (const y of [1.0, 3.7]) {
    ventana('der', 22.8, 25.1, y, y + 1.2, 20.6, {vidrio: VO, marco: MA, nx: 3, ny: 1});
    for (let i = 0; i < 4; i++)
      ventana('fondo', 9.5 + i * 2.8, 11.4 + i * 2.8, y, y + 1.2, 25.9, {vidrio: VM, marco: MA, nx: 2, ny: 1});
  }

  // ---------- back and left sides (inferred) ----------
  nivel.forEach((y, f) => {
    if (f > 0) for (let i = 0; i < 3; i++)
      ventana('fondo', 9.4 + i * 3.1, 11.6 + i * 3.1, y, y + ALT, 22, {vidrio: VM, marco: MA, nx: 3, ny: 1});
    ventana('fondo', 4.4, 7.4, y, y + ALT, 15.5, {vidrio: VM, marco: MA, nx: 3, ny: 1});
    ventana('izq', 17.2, 19.6, y, y + ALT, 8.6, {vidrio: VO, marco: MA, nx: 3, ny: 1});
    ventana('izq', 6.0, 7.4, y, y + ALT, 3.3, {vidrio: VO, marco: MA, nx: 2, ny: 1});
    ventana('izq', 10.4, 11.8, y, y + ALT, 3.3, {vidrio: VM, marco: MA, nx: 2, ny: 1});
  });

  // ---------- set-back penthouse and roofs ----------
  techo(3.5, 9.7, 2.2, 15.3, T + 0.02, 'concreto', 0x8e857b);
  techo(8.8, 14.8, 13.5, 21.8, T + 0.03, 'concreto', 0x8e857b);
  // left
  caja(4.9, 9.7, T, 15.5, 3.2, 12, 'ladrillo', L);
  caja(4.7, 9.7, 15.5, 16.1, 2.9, 12.2, 'concreto', BL);
  ventana('frente', 5.2, 7.3, 13.9, 15.45, 3.2, {vidrio: VC, marco: MA, nx: 3, ny: 1});
  ventana('frente', 7.7, 9.6, 13.9, 15.45, 3.2, {vidrio: VO, marco: MA, nx: 3, ny: 1});
  ventana('izq', 4.2, 7.0, 13.9, 15.45, 4.9, {vidrio: VO, marco: MA, nx: 3, ny: 1});
  // centre
  caja(10.6, 13.6, T, 15.4, 4.4, 6.5, 'ladrillo', L);
  caja(10.6, 13.7, 15.4, 16.05, 4.1, 6.5, 'concreto', BL);
  ventana('frente', 10.8, 13.4, 13.9, 15.35, 4.4, {vidrio: VO, marco: MA, nx: 3, ny: 1});
  // tall core that carries the mast
  caja(10.3, 14.8, T, 18.2, 6.5, 13.5, 'ladrillo', L);
  caja(10.25, 14.85, 18.2, 18.3, 6.45, 13.55, 'concreto', 0x77716a);
  ventana('frente', 13.75, 14.6, 16.4, 17.0, 6.5, {vidrio: VO, marco: MA, nx: 2, ny: 1});
  // right
  caja(14.8, 18.9, T, 15.5, 8.0, 21.4, 'ladrillo', L);
  caja(14.8, 19.4, 15.5, 16.1, 7.4, 21.4, 'concreto', BL);
  caja(13.7, 16.4, 15.5, 15.95, 6.0, 7.4, 'concreto', BL);
  ventana('frente', 14.9, 16.35, 13.6, 15.45, 8.0, {vidrio: VO, marco: MA, nx: 2, ny: 1});
  for (let i = 0; i < 5; i++)
    ventana('der', 8.2 + i * 2.6, 10.6 + i * 2.6, 13.9, 15.45, 18.9, {vidrio: i % 2 ? VO : VM, marco: MA, nx: 2, ny: 1});

  // ---------- caged ladder beside the core ----------
  const AZ = 0x5c6873;
  for (const z of [7.0, 7.5]) caja(14.8, 14.86, 15.9, 19.5, z, z + 0.05, 'metal', AZ);
  for (let i = 0; i < 11; i++) caja(14.8, 14.85, 16.1 + i * 0.31, 16.13 + i * 0.31, 7.0, 7.55, 'metal', AZ);
  for (let i = 0; i < 5; i++) {
    const y = 16.5 + i * 0.72;
    barra([14.83, y, 7.02], [15.5, y, 7.02], 0.045, AZ);
    barra([15.5, y, 7.02], [15.5, y, 7.53], 0.045, AZ);
    barra([15.5, y, 7.53], [14.83, y, 7.53], 0.045, AZ);
  }
  for (const z of [7.02, 7.53]) barra([15.5, 16.5, z], [15.5, 19.38, z], 0.045, AZ);

  // ---------- telecom mast ----------
  const cx = 12.5, cz = 8.8, Y0 = 18.25, H = 6.9, N = 8;
  const esq = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
  const r = t => 0.68 - 0.3 * t;
  const pt = (k, i) => {
    const t = i / N, e = esq[k % 4];
    return [cx + e[0] * r(t), Y0 + H * t, cz + e[1] * r(t)];
  };
  for (let i = 0; i < N; i++) {
    const col = i % 2 ? 0xc9c7c2 : 0x9a4a3c;
    for (let k = 0; k < 4; k++) {
      barra(pt(k, i), pt(k, i + 1), 0.09, col);
      barra(pt(k, i + 1), pt(k + 1, i + 1), 0.05, col);
      barra(pt(k, i), pt(k + 1, i + 1), 0.05, col);
      barra(pt(k + 1, i), pt(k, i + 1), 0.05, col);
    }
  }
  caja(cx - 0.38, cx + 0.38, Y0 + H - 0.05, Y0 + H, cz - 0.38, cz + 0.38, 'metal', 0x8a8c8c);
  caja(cx - 0.025, cx + 0.025, Y0 + H - 0.05, 27.15, cz - 0.025, cz + 0.025, 'metal', 0x6d7073);
  // sector antennas and side dipoles
  for (const s of [-1, 1]) {
    for (const h of [5.75, 6.55]) barra([cx + s * 0.38, Y0 + h, cz], [cx + s * 0.95, Y0 + h, cz], 0.06, 0x7c8286);
    caja(cx + s * 0.95 - 0.13, cx + s * 0.95 + 0.13, Y0 + 5.6, Y0 + 6.75, cz - 0.12, cz + 0.12, 'liso', 0xd9dbd8);
    for (const h of [2.6, 4.3]) {
      const X = cx + s * 1.15;
      barra([X, Y0 + h, cz], [X, Y0 + h + 1.15, cz], 0.06, 0x66727c);
      for (const d of [0.12, 1.02]) barra([cx + s * 0.4, Y0 + h + d, cz], [X, Y0 + h + d, cz], 0.05, 0x66727c);
      // tie into the lattice faces
      for (const d of [0.12, 1.02]) barra([cx + s * 0.45, Y0 + h + d, cz - 0.6], [cx + s * 0.45, Y0 + h + d, cz + 0.6], 0.05, 0x66727c);
    }
  }
}
