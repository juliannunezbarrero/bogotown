export const medidas = { ancho: 44.9, fondo: 66.7, alto: 21.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 44.9, XL = 0.06, XR = 44.84;
  const Y0 = 6.0, ROOF = 18.6, ZB = 22;
  const CONC = 0xa09a8d, CONC2 = 0x8b867b, SIDE = 0xb9b4a8, JOINT = 0x78746b;
  const DARK = 0x35383c, SLAT = 0x7d8187, METAL = 0x858b93, GLASS = 0x2b3138, BRONZE = 0x4c443e;

  // ---------- helpers ----------
  const soffit = (x0, x1, y, z0, z1, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'concreto', col);
  const slats = (x0, x1, y0, y1, p, pitch, h, col) => {
    const n = Math.floor((y1 - y0) / pitch);
    for (let i = 0; i < n; i++) {
      const y = y0 + (i + 0.3) * pitch;
      pano('frente', x0, x1, y, y + h, p - 0.03, 'metal', col);
    }
  };

  // ---------- main front block ----------
  caja(XL, 18.6, 0, ROOF, 0, ZB, 'concreto', SIDE);
  caja(26.3, XR, 0, ROOF, 0, ZB, 'concreto', SIDE);
  caja(18.6, 26.3, 0, ROOF, 1.0, ZB, 'concreto', CONC2);
  techo(XL, XR, 1.0, ZB, ROOF + 0.02, 'concreto', 0x6d6d6a);

  // ---------- wings (mirrored about the centre) ----------
  const panels = [
    [0.06, 2.5, -0.9, 19.3],
    [2.9, 5.2, -0.95, 19.3],
    [5.9, 8.5, -1.1, 19.3],
    [8.95, 10.7, -1.0, 19.2],
    [10.7, 12.4, -0.78, 19.0],
    [12.75, 14.9, -0.62, 18.9]
  ];
  const gaps = [[2.5, 2.9, 0], [5.2, 5.9, 1], [8.5, 8.95, 0], [12.4, 12.75, 0]];

  for (let s = 0; s < 2; s++) {
    const m = (u0, u1) => s === 0 ? [u0, u1] : [W - u1, W - u0];
    // recessed wall seen in the vertical slots
    const w = m(0.06, 14.9);
    caja(w[0], w[1], Y0, 18.8, -0.3, 0.3, 'concreto', CONC);
    soffit(w[0], w[1], Y0, -0.3, 0, CONC2);

    // louvred panels
    for (const q of panels) {
      const a = m(q[0], q[1]);
      caja(a[0], a[1], Y0 - 0.05, q[3], q[2], 0.1, 'metal', DARK);
      soffit(a[0], a[1], Y0 - 0.05, q[2], 0, CONC2);
      slats(a[0] + 0.03, a[1] - 0.03, Y0, q[3], q[2], 0.2, 0.11, SLAT);
    }

    // slots with one window per upper storey
    for (const g of gaps) {
      const a = m(g[0], g[1]);
      if (g[2]) {
        const col = s === 0 ? 0xa9b0b8 : 0xa8a193;
        caja(a[0], a[1], Y0, 19.1, -0.62, 0.1, 'concreto', col);
        soffit(a[0], a[1], Y0, -0.62, 0, CONC2);
      }
      const p = g[2] ? -0.62 : -0.3;
      for (let f = 0; f < 4; f++) {
        const yc = 8.5 + f * 3.0;
        ventana('frente', a[0] + 0.01, a[1] - 0.01, yc - 0.82, yc + 0.82, p,
          { vidrio: GLASS, marco: 0x3b3e42, grosor: 0.05, saliente: 0.05 });
      }
    }
    // small lamps under the overhang
    for (const u of [1.5, 4.5, 7.4, 10.4, 13.4]) {
      const a = m(u - 0.15, u + 0.15);
      caja(a[0], a[1], Y0 - 0.2, Y0 - 0.05, -0.5, -0.25, 'liso', 0xb8b6ae);
    }
  }

  // ---------- left ground floor: louvred plinth + bronze glazing ----------
  caja(XL, 14.9, 0, 2.7, -0.1, 0, 'metal', 0x4a4e53);
  slats(XL, 14.9, 0.05, 2.7, -0.1, 0.17, 0.1, 0x8d9299);
  for (let i = 0; i <= 5; i++) {
    const x = Math.min(14.8, XL + i * 2.95);
    caja(x, x + 0.06, 0, 2.72, -0.16, 0, 'metal', 0x3d4146);
  }
  caja(XL, 14.9, 2.7, 2.82, -0.18, 0, 'metal', METAL);
  pano('frente', XL, 14.9, 2.82, Y0, -0.02, 'metal', 0x55585b);
  for (let g = 0; g < 3; g++) {
    const gx = 0.1 + g * 4.95;
    caja(gx, gx + 0.22, 2.8, Y0, -0.24, 0, 'metal', 0xa3a8ad);
    for (let i = 0; i < 5; i++) {
      const x = gx + 0.22 + i * 0.936;
      pano('frente', x + 0.06, x + 0.9, 2.88, 5.85, -0.06, 'vidrio', BRONZE);
      caja(x + 0.88, x + 0.96, 2.8, Y0, -0.22, 0, 'metal', 0xa3a8ad);
    }
  }

  // ---------- right ground floor: full-height louvres + dark brick pier ----------
  caja(30, 43.9, 0, 5.95, -0.1, 0, 'metal', 0x484d53);
  slats(30, 43.9, 0.05, 5.95, -0.1, 0.18, 0.105, 0x858b92);
  for (let i = 0; i <= 5; i++) {
    const x = 30 + i * 2.77;
    caja(x, x + 0.05, 0, 5.95, -0.15, 0, 'metal', 0x5c6268);
  }
  caja(43.9, XR, 0, Y0, -0.14, 0, 'ladrillo', 0x43474b);

  // ---------- concrete towers ----------
  for (let s = 0; s < 2; s++) {
    // v = 0 at the outer edge, 3.7 at the edge next to the entrance bay
    const m = (v0, v1) => s === 0 ? [14.9 + v0, 14.9 + v1] : [30 - v1, 30 - v0];
    const t = m(0, 3.7);
    caja(t[0], t[1], 2.0, 19.4, -0.95, 1.2, 'concreto', CONC);
    soffit(t[0], t[1], 2.0, -1.45, 0, CONC2);
    // inner pier
    const a = m(2.0, 3.7);
    caja(a[0], a[1], 2.0, 19.6, -1.45, 1.2, 'concreto', 0xaaa496);
    // cap and foot
    caja(t[0], t[1], 18.2, 19.6, -1.45, 1.2, 'concreto', CONC);
    caja(t[0], t[1], 2.0, 3.6, -1.45, 0, 'concreto', CONC);
    // dark recessed channel
    const d = m(0, 2.0);
    pano('frente', d[0], d[1], 3.6, 18.2, -0.98, 'metal', 0x25282c);
    const e = m(0, 0.12);
    caja(e[0], e[1], 3.6, 18.2, -1.4, -0.9, 'metal', 0x2a2d31);
    // three vertical tubes
    for (let i = 0; i < 3; i++) {
      const b = m(0.5 + i * 0.52, 0.68 + i * 0.52);
      caja(b[0], b[1], 3.3, 18.5, -1.5, -0.95, 'metal', 0x7f8b98);
    }
    // small brackets on the dark panel
    for (let i = 0; i < 8; i++) {
      const b = m(0.2, 0.3);
      caja(b[0], b[1], 4.6 + i * 1.7, 4.7 + i * 1.7, -1.1, -0.95, 'metal', 0xb5b8ba);
    }
    // casting joints
    for (let i = 1; i < 11; i++) {
      const y = 2 + i * 1.6;
      pano('frente', a[0], a[1], y, y + 0.035, -1.47, 'concreto', JOINT);
      pano(s === 0 ? 'der' : 'izq', -1.45, -0.5, y, y + 0.035,
        s === 0 ? 18.62 : 26.28, 'concreto', JOINT);
    }
    // wall below the tower
    pano('frente', t[0], t[1], 0, 2.0, -0.03, 'metal', 0x5b6066);
    slats(t[0], t[1], 0.05, 2.0, -0.03, 0.18, 0.1, 0x7f858c);
  }

  // ---------- central bay: dark louvres ----------
  caja(18.6, 26.3, 5.6, 18.9, -0.45, 1.2, 'metal', 0x17181a);
  soffit(18.6, 26.3, 5.6, -0.45, 1.0, 0x55534e);
  for (let i = 0; i < 53; i++) {
    const y = 5.65 + i * 0.25;
    caja(18.6, 26.3, y, y + 0.1, -0.52, -0.45, 'metal', 0x37383a);
  }

  // round logo
  {
    const cx = 22.45, cy = 15.9, N = 28, z = -0.72, R = 1.35, r = 1.1;
    const P = (rad, i, zz) => {
      const a = i / N * Math.PI * 2;
      return [cx + rad * Math.cos(a), cy + rad * Math.sin(a), zz];
    };
    for (let i = 0; i < N; i++) {
      cuad(P(r, i, z), P(R, i, z), P(R, i + 1, z), P(r, i + 1, z), 'liso', 0xe2e2de);
      cuad(P(R, i, z), P(R, i, -0.45), P(R, i + 1, -0.45), P(R, i + 1, z), 'liso', 0xb9b9b5);
    }
    for (let i = 0; i < N; i += 2) {
      cuad([cx, cy, -0.66], P(r, i, -0.66), P(r, i + 1, -0.66), P(r, i + 2, -0.66), 'liso', 0x5d6062);
    }
    const q = (a, b, c, d) => cuad(
      [cx + a[0], cy + a[1], z], [cx + b[0], cy + b[1], z],
      [cx + c[0], cy + c[1], z], [cx + d[0], cy + d[1], z], 'liso', 0xe6e6e2);
    // two slanted strokes with curved feet
    q([-0.62, -0.62], [-0.36, -0.62], [0.08, 0.92], [-0.08, 0.92]);
    q([-0.62, -0.62], [-0.02, -0.82], [0.02, -0.62], [-0.36, -0.5]);
    q([0.02, -0.4], [0.24, -0.4], [0.42, 0.68], [0.28, 0.72]);
    q([0.02, -0.4], [0.62, -0.58], [0.7, -0.36], [0.24, -0.24]);
  }

  // ---------- recessed entrance gates ----------
  pano('frente', 18.6, 26.3, 0, 5.6, 0.97, 'metal', 0x4e545a);
  caja(22.15, 22.75, 0, 5.6, 0.3, 1.0, 'concreto', CONC);
  for (const g of [[18.7, 22.1], [22.8, 26.2]]) {
    const mid = (g[0] + g[1]) / 2;
    for (const l of [[g[0], mid - 0.03], [mid + 0.03, g[1]]]) {
      caja(l[0], l[1], 0.05, 5.45, 0.88, 1.0, 'metal', 0x7c858f);
      for (const r of [[0.3, 1.9], [2.1, 3.6], [3.8, 5.2]]) {
        pano('frente', l[0] + 0.14, l[1] - 0.14, r[0], r[1], 0.85, 'metal', 0x5f6871);
        for (let k = 1; k < 5; k++) {
          const x = l[0] + 0.14 + k * (l[1] - l[0] - 0.28) / 5;
          pano('frente', x - 0.04, x + 0.04, r[0], r[1], 0.82, 'metal', 0x89929b);
        }
      }
    }
    // white notice on each gate
    pano('frente', mid + 0.35, mid + 1.0, 1.5, 2.4, 0.78, 'liso', 0xe9e8e4);
    pano('frente', mid + 0.5, mid + 0.85, 1.85, 2.2, 0.75, 'liso', 0xb8433c);
  }

  // ---------- side walls: large pale panels ----------
  for (const c of ['izq', 'der']) {
    const p = c === 'izq' ? 0.03 : W - 0.03;
    for (let i = 1; i < 12; i++) {
      pano(c, 0.1, ZB, i * 1.55, i * 1.55 + 0.04, p, 'concreto', JOINT);
    }
    for (let j = 1; j < 5; j++) {
      pano(c, j * 4.4, j * 4.4 + 0.04, 0, ROOF, p, 'concreto', JOINT);
    }
  }
  pano('der', -0.88, 0.1, Y0, 19.25, W - 0.03, 'ladrillo', 0x55443d);

  // ---------- roof of the front block ----------
  caja(XL, XL + 0.25, ROOF, 19.2, 0.1, ZB, 'concreto', SIDE);
  caja(XR - 0.25, XR, ROOF, 19.2, 0.1, ZB, 'concreto', SIDE);
  caja(XL, XR, ROOF, 19.2, ZB - 0.25, ZB, 'concreto', SIDE);
  caja(19.5, 25.4, ROOF, 21.5, 12, 18, 'concreto', CONC2);
  techo(19.4, 25.5, 11.9, 18.1, 21.55, 'concreto', 0x66665f);
  pano('frente', 21.8, 22.8, ROOF, 20.8, 11.96, 'metal', 0x5b6066);
  for (const x of [6, 10, 32, 36]) {
    caja(x, x + 2, ROOF, 19.9, 10, 12, 'metal', 0x9a9d9e);
    pano('frente', x + 0.2, x + 1.8, 18.8, 19.7, 9.96, 'metal', 0x55585a);
  }

  // ---------- back face of the front block ----------
  for (let f = 0; f < 3; f++) {
    rejilla(1.5, 43.4, 10.9 + f * 2.6, 12.5 + f * 2.6, 9, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0 + 0.35, a1 - 0.35, y0, y1, ZB,
        { vidrio: 0x3a444d, marco: 0x6e7378, nx: 3, ny: 1 });
    });
  }

  // ---------- rear hall ----------
  const ZE = 65.0, H = 8.0, RISE = 1.6, NB = 3, D = (ZE - ZB) / NB;
  caja(XL, XR, 0, H, ZB, ZE, 'concreto', 0xa8a498);
  for (let b = 0; b < NB; b++) {
    const z0 = ZB + b * D, zm = z0 + D / 2, z1 = z0 + D;
    inclinado(XL, XR, H + 0.02, z0, H + RISE, zm, 'metal', 0x8d9294);
    inclinado(XL, XR, H + RISE, zm, H + 0.02, z1, 'metal', 0x858a8c);
    for (const x of [XL, XR]) {
      cuad([x, H, z0], [x, H, zm], [x, H, z1], [x, H + RISE, zm], 'concreto', 0xa8a498);
    }
    for (let k = 0; k < 5; k++) {
      const x = 4 + k * 8.4;
      const ya = H + RISE * 0.3 + 0.06, yb = H + RISE * 0.75 + 0.06;
      inclinado(x, x + 1.4, ya, z0 + D * 0.15, yb, z0 + D * 0.375, 'liso', 0xc3cbcb);
    }
  }
  for (const c of ['izq', 'der']) {
    const p = c === 'izq' ? 0.03 : W - 0.03;
    for (let j = 1; j < 8; j++) {
      const z = ZB + j * 5.375;
      pano(c, z - 0.15, z + 0.15, 0, H, p, 'concreto', 0x8e8a80);
    }
  }
  for (let i = 0; i <= 6; i++) {
    const x = Math.min(XR - 0.4, XL + i * 7.4);
    caja(x, x + 0.4, 0, H, ZE, ZE + 0.12, 'concreto', 0x8e8a80);
  }
  for (let i = 0; i < 6; i++) {
    const x = XL + i * 7.4;
    ventana('fondo', x + 1.2, x + 6.4, 5.4, 6.9, ZE,
      { vidrio: 0x3a444d, marco: 0x6e7378, nx: 4, ny: 1 });
    if (i === 1 || i === 4) {
      pano('fondo', x + 1.6, x + 6.0, 0, 4.4, ZE + 0.04, 'metal', 0x70777e);
      for (let k = 1; k < 9; k++) {
        pano('fondo', x + 1.6, x + 6.0, k * 0.48, k * 0.48 + 0.05, ZE + 0.07, 'metal', 0x50565c);
      }
    }
  }
}
