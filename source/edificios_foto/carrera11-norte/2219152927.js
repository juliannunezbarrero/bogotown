export const medidas = { ancho: 40, fondo: 22.1, alto: 37 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe4e6e8, W2 = 0xd8dbde, DK = 0x24282c, FR = 0x2b2f33;
  const GL = [0x55616b, 0x4a555f, 0x65717a, 0x505b64];
  const RAIL = 0xc9cdd0, ROOF = 0x8c8f91;
  const Y = f => 1.4 + 2.8 * f; // floor level, 11 storeys
  const N = 11;

  // ---- mirrored helpers: s = side (1 right, -1 left), t = depth (1 front, -1 back)
  const X = (s, x) => s > 0 ? x : 40 - x;
  const Z = (t, z) => t > 0 ? z : 22.2 - z;
  const bx = (s, t, x0, x1, y0, y1, z0, z1, m, c) => {
    const a = X(s, x0), b = X(s, x1), d = Z(t, z0), e = Z(t, z1);
    caja(Math.min(a, b), Math.max(a, b), y0, y1, Math.min(d, e), Math.max(d, e), m, c);
  };
  const vx = (s, t, x0, x1, y0, y1, z, o) => {
    const a = X(s, x0), b = X(s, x1);
    ventana(t > 0 ? 'frente' : 'fondo', Math.min(a, b), Math.max(a, b), y0, y1, Z(t, z), o);
  };
  const vz = (s, t, z0, z1, y0, y1, x, o) => {
    const a = Z(t, z0), b = Z(t, z1);
    ventana(s > 0 ? 'der' : 'izq', Math.min(a, b), Math.max(a, b), y0, y1, X(s, x), o);
  };

  // ---- main volumes
  caja(1.7, 38.3, 0, 0.6, 2.6, 19.6, 'liso', 0x303336);        // dark plinth
  caja(2.2, 37.8, 0, 32.2, 5.2, 17, 'liso', ROOF);             // transverse core
  caja(7, 33, 0, 3.7, 2.25, 19.95, 'liso', DK);                // recessed ground floor
  caja(7.05, 32.95, 3.65, 32.4, 0.25, 21.85, 'liso', W2);      // projecting centre block
  techo(7.9, 32.1, 0.35, 21.75, 32.43, 'concreto', ROOF);

  // ---- centre block: white grid with double-height windows, front and back
  const pitch = 26 / 3;
  caja(7, 7.9, 3.65, 32.9, 0, 22.1, 'liso', W);
  caja(32.1, 33, 3.65, 32.9, 0, 22.1, 'liso', W);
  for (const t of [1, -1]) {
    const z0 = t > 0 ? 0 : 21.8, z1 = t > 0 ? 0.3 : 22.1;
    const p = t > 0 ? 0.25 : 21.85, pm = t > 0 ? 0.2 : 21.9;
    const cara = t > 0 ? 'frente' : 'fondo';
    for (let i = 1; i < 3; i++) {
      const c = 7 + pitch * i;
      caja(c - 0.45, c + 0.45, 3.65, 32.9, z0, z1, 'liso', W);
    }
    for (let k = 0; k <= 5; k++) {
      const y = 3.65 + 5.6 * k;
      caja(7.9, 32.1, y, k === 5 ? 32.9 : y + 0.75, z0, z1, 'liso', W);
    }
    for (let i = 0; i < 3; i++) {
      const a = i === 0 ? 7.9 : 7 + pitch * i + 0.45;
      const b = i === 2 ? 32.1 : 7 + pitch * (i + 1) - 0.45;
      const w = b - a;
      for (let k = 0; k < 5; k++) {
        const y0 = 4.4 + 5.6 * k, y1 = y0 + 4.85, h = 4.85;
        ventana(cara, a, b, y0, y1, p, { vidrio: GL[(i + k * 2) % 4], marco: FR, grosor: 0.08 });
        const r1 = y1 - 0.30 * h, r2 = y1 - 0.56 * h, r3 = y1 - 0.86 * h;
        for (const r of [r1, r2, r3]) pano(cara, a, b, r - 0.04, r + 0.04, pm, 'liso', FR);
        for (const q of [0.06, 0.49, 0.93]) pano(cara, a + w * q - 0.04, a + w * q + 0.04, y0, y1, pm, 'liso', FR);
        pano(cara, a + w * 0.41 - 0.03, a + w * 0.41 + 0.03, r1, y1, pm, 'liso', FR);
        pano(cara, a + w * 0.41 - 0.03, a + w * 0.41 + 0.03, r3, r2, pm, 'liso', FR);
      }
    }
    // ground floor under the overhang
    for (const s of [1, -1]) {
      bx(s, t, 27.5, 33, 0, 2.25, 2.1, 2.4, 'liso', W);
      vx(s, t, 27.6, 33, 2.25, 3.62, 2.25, { vidrio: 0x3f484f, marco: FR, nx: 2 });
    }
    for (let i = 0; i < 5; i++) {
      ventana(cara, 12.5 + 3 * i, 15.5 + 3 * i, 0.08, 3.6, Z(t, 2.25),
        { vidrio: 0x2f373d, marco: FR, nx: i === 2 ? 2 : 1, ny: 2 });
    }
  }

  // ---- four end corners with wrap-around ribbon windows
  for (const s of [1, -1]) for (const t of [1, -1]) {
    const hueco = f => t > 0 && (s > 0 ? (f === 2 || f === 3 || f === 9) : (f === 5 || f === 8));
    bx(s, t, 33, 38.45, 0.5, 32, 3.6, 4.5, 'liso', W2);
    bx(s, t, 36, 38.45, 0.5, 32, 2.25, 3.6, 'liso', DK);
    bx(s, t, 33, 38.6, 0, 32.7, 4.4, 5.3, 'liso', W);          // blank pier
    for (let f = 0; f <= N; f++) {
      const y0 = f === 0 ? 0.4 : Y(f) - 0.55;
      const y1 = f === N ? 32.7 : Y(f) + 0.85;
      bx(s, t, 33, 38.6, y0, y1, 2.1, 4.4, 'liso', W);
      if (f === N) continue;
      const w0 = Y(f) + 0.85, w1 = Y(f) + 2.25;
      const g = GL[(f * 3 + (s > 0 ? 0 : 1)) % 4];
      if (hueco(f)) {
        vx(s, t, 33.4, 34.6, w0, w1 - 0.2, 3.6, { vidrio: 0x30383e, marco: FR });
        vx(s, t, 34.85, 35.95, w0, w1 - 0.2, 3.6, { vidrio: 0x30383e, marco: FR });
      } else {
        bx(s, t, 33, 36, w0 - 0.05, w1 + 0.05, 2.25, 3.6, 'liso', DK);
        vx(s, t, 33.02, 36, w0, w1, 2.25, { vidrio: GL[(f + 1) % 4], marco: FR, nx: t > 0 ? 2 : 1 });
      }
      vx(s, t, 36, 38.45, w0, w1, 2.25, { vidrio: g, marco: FR });
      vz(s, t, 2.25, 4.4, w0, w1, 38.45, { vidrio: g, marco: FR });
      if (t > 0 && f > 0) bx(s, t, 34.6, 34.76, Y(f) - 0.2, Y(f) - 0.04, 1.96, 2.12, 'liso', 0x55585b);
    }
  }

  // ---- side facades: curved balconies sweeping out to two tall fins
  const SEG = 5;
  const cx = u => 38.6 + 1.15 * Math.sin(u * Math.PI / 2);
  const cz = u => 5.3 + 3.6 * u;
  for (const s of [1, -1]) {
    for (const t of [1, -1]) {
      const P = (x, y, z) => [X(s, x), y, Z(t, z)];
      // fin with its sloping crest
      bx(s, t, 36.5, 39.9, 0, 33, 8.9, 9.5, 'liso', W);
      bx(s, t, 39.2, 39.9, 33, 34.6, 8.9, 9.5, 'liso', W);
      for (const z of [8.9, 9.5])
        cuad(P(36.6, 32.7, z), P(39.2, 32.7, z), P(39.2, 34.5, z), P(36.6, 33.1, z), 'liso', W);
      cuad(P(36.6, 33.1, 8.9), P(39.2, 34.5, 8.9), P(39.2, 34.5, 9.5), P(36.6, 33.1, 9.5), 'liso', W2);

      for (let f = 0; f <= N; f++) {
        const y0 = Y(f) - 0.55, y1 = f === N ? 32.7 : Y(f) + 0.4;
        for (let i = 0; i < SEG; i++) {
          const u = i / SEG, v = (i + 1) / SEG;
          const xa = cx(u), xb = cx(v), za = cz(u), zb = cz(v);
          cuad(P(xa, y0, za), P(xb, y0, zb), P(xb, y1, zb), P(xa, y1, za), 'liso', W);
          cuad(P(37.7, y1, za), P(xa, y1, za), P(xb, y1, zb), P(37.7, y1, zb), 'liso', W2);
          cuad(P(37.7, y0, za), P(xa, y0, za), P(xb, y0, zb), P(37.7, y0, zb), 'liso', W2);
          if (f > 0 && f < N) {
            for (const r of [0.24, 0.5])
              cuad(P(xa - 0.08, y1 + r, za), P(xb - 0.08, y1 + r, zb),
                P(xb - 0.08, y1 + r + 0.06, zb), P(xa - 0.08, y1 + r + 0.06, za), 'metal', RAIL);
          }
        }
        if (f === N) continue;
        for (let i = 0; i < 3; i++) {
          const u = i / 3, v = (i + 1) / 3;
          cuad(P(cx(u) - 0.65, y1 - 0.05, cz(u)), P(cx(v) - 0.65, y1 - 0.05, cz(v)),
            P(cx(v) - 0.65, Y(f) + 2.3, cz(v)), P(cx(u) - 0.65, Y(f) + 2.3, cz(u)),
            'vidrio', GL[(f * 2 + i) % 4]);
        }
        if (f > 0) for (const i of [2, 4]) {
          const u = i / SEG, x = cx(u) - 0.08, z = cz(u);
          bx(s, t, x - 0.025, x + 0.025, y1 - 0.02, y1 + 0.56, z - 0.025, z + 0.025, 'metal', RAIL);
        }
      }
      // full-height mullions, passing through the slabs
      for (const u of [0.02, 1 / 3, 2 / 3, 0.985]) {
        const x = cx(u) - 0.65, z = cz(u);
        bx(s, t, x - 0.04, x + 0.05, 1.2, 32, z - 0.04, z + 0.04, 'liso', FR);
      }
    }

    // flat bay between the fins
    bx(s, 1, 37.5, 39.05, 0.6, 32, 9.5, 12.7, 'liso', DK);
    for (let f = 0; f <= N; f++) {
      const y0 = Y(f) - 0.55, y1 = f === N ? 32.7 : Y(f) + 0.4;
      bx(s, 1, 37.5, 39.65, y0, y1, 9.5, 12.7, 'liso', W);
      if (f === N) continue;
      vz(s, 1, 9.5, 12.7, y1, Y(f) + 2.25, 39.05, { vidrio: GL[(f * 3 + 2) % 4], marco: FR, nx: 2 });
      if (f > 0) {
        for (const r of [0.24, 0.5])
          bx(s, 1, 39.52, 39.57, y1 + r, y1 + r + 0.06, 9.5, 12.7, 'metal', RAIL);
        bx(s, 1, 39.52, 39.57, y1 - 0.02, y1 + 0.54, 11.07, 11.13, 'metal', RAIL);
      }
    }
  }

  // ---- roof: machine room and mast
  caja(16, 24, 32.3, 34.7, 8.2, 14, 'liso', W2);
  techo(16.1, 23.9, 8.3, 13.9, 34.73, 'concreto', ROOF);
  caja(18, 19, 32.3, 34.3, 8.12, 8.3, 'liso', 0x6d7174);
  caja(0.4, 0.48, 34.5, 37, 9.15, 9.23, 'metal', 0x6d7174);
}
