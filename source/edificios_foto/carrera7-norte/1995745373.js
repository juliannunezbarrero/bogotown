export const medidas = { ancho: 29.2, fondo: 18.1, alto: 37.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb06c4e, LAD2 = 0xa5634a, CON = 0x9c978c, CON2 = 0x77736b, CHI = 0xb5b0a4;
  const VID = 0x8b9ba3, VID2 = 0xb4bfc2, OSC = 0x39434a, MAR = 0x4a4a48, ROOF = 0x85817a;
  const C = 14.55, F = 2.75, B = 1.0, N = 12;
  const Y = i => B + i * F;
  const TOP = Y(N), T11 = Y(N - 1);
  // offsets measured from the symmetry axis, s = 1 right half, s = -1 left half
  const rg = (s, a, b) => s > 0 ? [C + a, C + b] : [C - b, C - a];
  const cj = (s, a, b, y0, y1, z0, z1, m, c) => { const r = rg(s, a, b); caja(r[0], r[1], y0, y1, z0, z1, m, c); };
  const vf = (s, a, b, y0, y1, p, o) => { const r = rg(s, a, b); ventana('frente', r[0], r[1], y0, y1, p, o); };
  const tono = (i, k) => ((i * 7 + k * 5) % 4 === 0) ? VID2 : VID;

  // vertical prism from a 4 point plan
  const prisma = (p, y0, y1, m, c) => {
    for (let i = 0; i < 4; i++) {
      const a = p[i], b = p[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], m, c);
    }
    cuad([p[0][0], y1, p[0][1]], [p[1][0], y1, p[1][1]], [p[2][0], y1, p[2][1]], [p[3][0], y1, p[3][1]], 'concreto', ROOF);
  };
  // window on a wall of any orientation; (nx, nz) is its outward normal
  const vo = (x0, z0, x1, z1, t0, t1, y0, y1, nx, nz, col) => {
    const L = Math.sqrt((x1 - x0) * (x1 - x0) + (z1 - z0) * (z1 - z0));
    const q = (ta, tb, ya, yb, d, m, c) => {
      const P = (t, y) => [x0 + (x1 - x0) * t + nx * d, y, z0 + (z1 - z0) * t + nz * d];
      cuad(P(ta, ya), P(tb, ya), P(tb, yb), P(ta, yb), m, c);
    };
    const g = 0.07 / L, tm = t0 + (t1 - t0) * 0.68;
    q(t0, t1, y0, y1, 0.03, 'metal', MAR);
    q(t0 + g, t1 - g, y0 + 0.07, y1 - 0.07, 0.06, 'vidrio', col);
    q(tm - g / 2, tm + g / 2, y0 + 0.07, y1 - 0.07, 0.08, 'metal', MAR);
  };

  // ---------- massing ----------
  caja(2.5, 26.6, 0, T11, 2.6, 17.1, 'ladrillo', LAD);
  caja(C - 4.6, C + 4.6, T11, TOP, 4, 17.1, 'ladrillo', LAD);
  techo(C - 4.6, C + 4.6, 4, 17.1, TOP + 0.03, 'concreto', ROOF);
  caja(C - 2.5, C + 2.5, 0, T11, 1.5, 2.6, 'ladrillo', LAD);

  for (const s of [-1, 1]) {
    const X = x => s > 0 ? x : 29.1 - x;
    const zp = s > 0 ? 0.5 : 0.95;
    // upper flank of the core
    cj(s, 4.6, 12.05, T11, TOP, 2.6, 17.1, 'ladrillo', LAD);
    const rr = rg(s, 4.6, 12.05);
    techo(rr[0], rr[1], 2.6, 17.1, TOP + 0.03, 'concreto', ROOF);
    // body behind the bay windows
    cj(s, 4.6, 7.8, 0, TOP + 0.4, 1.5, 2.9, 'ladrillo', LAD);
    // projecting bay, up to the small slab
    cj(s, 5.4, 7.3, 0, Y(10), 1.0, 1.5, 'ladrillo', LAD);
    // concrete strip and tall brick pier
    cj(s, 7.3, 7.8, 0, T11, 0.97, 1.5, 'concreto', CON);
    cj(s, 7.8, 9.3, 0, TOP + 0.4, zp, 2.9, 'ladrillo', LAD);
    // grey back of the front slot
    const sl = rg(s, 9.3, 10.05);
    pano('frente', sl[0], sl[1], 0.5, TOP - 0.2, 2.57, 'concreto', CON2);
    // front wing and rear wing, with oblique side walls
    prisma([[X(24.6), 1.0], [X(27.75), 1.0], [X(28.8), 7.3], [X(24.6), 7.3]], 0, TOP + 0.5, 'ladrillo', LAD);
    prisma([[X(26.5), 10.9], [X(28.9), 10.9], [X(27.85), 17.1], [X(26.5), 17.1]], 0, TOP + 0.5, 'ladrillo', LAD);
    // grey back of the side notch
    const cs = s > 0 ? 'der' : 'izq', ps = s > 0 ? 26.6 : 2.5;
    pano(cs, 8.3, 9.9, 0.5, TOP - 0.2, ps + s * 0.03, 'concreto', CON2);

    // ---------- storeys ----------
    for (let i = 0; i < N; i++) {
      const y = Y(i), a = y + 0.75, b = y + 2.35;
      if (i < N - 1) {
        // large central windows
        vf(s, 0.25, 2.42, a, b, 1.5, { vidrio: tono(i, s + 2), marco: MAR, nx: 2 });
        // recessed balcony: slab, parapet, railing and glass door
        cj(s, 2.5, 4.6, y - 0.25, y + 0.32, 1.0, 2.6, 'concreto', CON);
        const r = rg(s, 2.55, 4.55);
        baranda('frente', r[0], r[1], y + 0.32, 1.06, { alto: 0.65, color: 0x6f716f, cada: 0.35 });
        vf(s, 2.7, 4.4, y + 0.34, y + 2.4, 2.6, { vidrio: OSC, marco: MAR, nx: 2 });
        // bay window
        if (i < 10) {
          vf(s, 5.42, 7.25, a, b, 1.0, { vidrio: tono(i, s + 5), marco: MAR, saliente: 0.05, nx: 2 });
          ventana(s > 0 ? 'izq' : 'der', 1.04, 1.47, a, b, C + s * 5.4, { vidrio: VID, marco: MAR, grosor: 0.05 });
        } else {
          vf(s, 5.42, 7.2, a, b, 1.5, { vidrio: VID, marco: MAR, nx: 2 });
        }
      } else {
        // penthouse: dark set-back glazing and a small window in the tower
        vf(s, 0.25, 4.4, y + 0.2, y + 2.4, 4, { vidrio: OSC, marco: MAR, nx: 4 });
        vf(s, 5.8, 6.9, y + 0.9, y + 2.2, 1.5, { vidrio: VID, marco: MAR });
      }
      // slot window
      vf(s, 9.36, 9.99, a, b, 2.57, { vidrio: tono(i, 3), marco: MAR, grosor: 0.05 });
      // front wing: window reaching the corner and wrapping around it
      vf(s, 11.4, 13.17, a, b, 1.0, { vidrio: tono(i, s + 1), marco: MAR, nx: 2 });
      const nz1 = -0.164, nx1 = s * 0.986;
      vo(X(27.75), 1.0, X(28.8), 7.3, 0.01, 0.2, a, b, nx1, nz1, tono(i, 2));
      vo(X(27.75), 1.0, X(28.8), 7.3, 0.55, 0.82, a, b, nx1, nz1, tono(i, 4));
      // side notch
      ventana(cs, 8.4, 9.8, a, b, ps + s * 0.03, { vidrio: VID, marco: MAR, nx: 2 });
      // rear wing
      const nx2 = s * 0.986, nz2 = 0.167;
      vo(X(28.9), 10.9, X(27.85), 17.1, 0.25, 0.52, a, b, nx2, nz2, tono(i, 1));
      vo(X(28.9), 10.9, X(27.85), 17.1, 0.8, 0.99, a, b, nx2, nz2, tono(i, 3));
      // back facade
      const back = [[0.3, 2.4], [2.9, 4.5], [5.4, 7.3], [9.3, 10], [11.4, 13.2]];
      for (let k = 0; k < back.length; k++) {
        const door = k === 0 && i === 0;
        vo(C + s * back[k][0], 17.1, C + s * back[k][1], 17.1, 0, 1, door ? 0.1 : a, b, 0, 1, door ? OSC : tono(i, k));
      }
    }

    // concrete strips on the back
    const bs = rg(s, 7.5, 8.0);
    pano('fondo', bs[0], bs[1], 0, TOP, 17.13, 'concreto', CON);

    // ---------- crown ----------
    cj(s, 5.1, 7.8, Y(10) - 0.15, Y(10) + 0.3, 0.93, 1.6, 'concreto', CON2);
    cj(s, 2.4, 7.8, T11 - 0.2, T11 + 0.35, 0.93, 2.7, 'concreto', CON2);
    const br = rg(s, 0.1, 4.5);
    baranda('frente', br[0], br[1], T11 + 0.2, 1.2, { alto: 0.95, color: 0x6f716f, cada: 0.5 });
    // brick coping on tower and wing, roof railing
    cj(s, 4.6, 9.3, TOP + 0.4, TOP + 0.52, 1.5, 2.9, 'concreto', CON);
    const wr = rg(s, 10.1, 13.1);
    baranda('frente', wr[0], wr[1], TOP + 0.5, 1.1, { alto: 0.55, color: 0x6f716f, cada: 0.6 });
    // chimney
    cj(s, 6.6, 7.8, TOP, 37.05, 2.95, 4.3, 'concreto', CHI);
    cj(s, 6.55, 7.85, 37.05, 37.2, 2.9, 4.35, 'concreto', CON);
  }

  // central concrete column, beam and back column
  caja(C - 0.2, C + 0.2, 0, T11, 1.15, 1.5, 'concreto', CON);
  caja(C - 2.4, C + 2.4, T11 - 0.2, T11 + 0.2, 1.0, 4, 'concreto', CON);
  for (const s of [-1, 1]) cj(s, 2.4, 4.6, T11 - 0.2, T11 + 0.2, 2.6, 4, 'concreto', CON);
  pano('fondo', C - 0.2, C + 0.2, 2.6, TOP, 17.13, 'concreto', CON);
  // penthouse roof overhang
  caja(C - 4.6, C + 4.6, TOP - 0.1, TOP + 0.25, 3.2, 5, 'concreto', CON2);
  // lift and stair housing
  caja(C - 3, C + 3, TOP, TOP + 1.9, 8, 12, 'ladrillo', LAD2);
  techo(C - 3, C + 3, 8, 12, TOP + 1.93, 'concreto', ROOF);
}
