export const medidas = { ancho: 22.1, fondo: 24.2, alto: 25.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9654b, BR2 = 0x9c5a43, CR = 0xd2c4a4, CR2 = 0xc2b28f;
  const GL = 0x5f7377, MU = 0xd8dad4, DK = 0x2b2c2e, WH = 0xe6e6e2;
  const X0 = 2.4, X1 = 20.0, Z1 = 23.6;
  const YB = 3.1, YT = 22.0, FH = 3.02;

  // box attached to a face: p = wall plane, d = outward projection
  const bx = (c, a0, a1, y0, y1, p, d, m, col) => {
    const e = 0.03;
    if (c === 'frente') caja(a0, a1, y0, y1, p - d, p + e, m, col);
    else if (c === 'fondo') caja(a0, a1, y0, y1, p - e, p + d, m, col);
    else if (c === 'izq') caja(p - d, p + e, y0, y1, a0, a1, m, col);
    else caja(p - e, p + d, y0, y1, a0, a1, m, col);
  };
  const out = (c, p, d) => (c === 'frente' || c === 'izq') ? p - d : p + d;

  // ---------- main volumes ----------
  caja(X0, X1, YB, YT, 0, Z1, 'ladrillo', BR);
  caja(X0, X1, 0, YB, 2.2, Z1, 'ladrillo', BR2);
  // low side wings
  const AY = 6.0, AZ = 6.0;
  caja(0, X0, YB, AY, 0, AZ, 'ladrillo', BR);
  caja(X1, 22.1, YB, AY, 0, AZ, 'ladrillo', BR);
  caja(0, X0, 0, YB, 2.2, AZ, 'liso', 0x57504a);
  caja(X1, 22.1, 0, YB, 2.2, AZ, 'liso', 0x57504a);
  caja(0, X0, AY, AY + 0.1, 0, AZ, 'concreto', CR2);
  caja(X1, 22.1, AY, AY + 0.1, 0, AZ, 'concreto', CR2);
  // cream band above the ground floor
  bx('frente', 0, 22.1, YB - 0.12, YB + 0.28, 0, 0.1, 'concreto', CR);
  bx('fondo', X0, X1, YB, YB + 0.28, Z1, 0.08, 'concreto', CR);
  bx('izq', AZ, Z1, YB, YB + 0.28, X0, 0.08, 'concreto', CR);
  bx('der', AZ, Z1, YB, YB + 0.28, X1, 0.08, 'concreto', CR);

  // ---------- windows ----------
  const win = (c, m, j, p, rich) => {
    const y0 = 3.58 + FH * j, y1 = y0 + 2.2, a0 = m - 0.92, a1 = m + 0.92;
    ventana(c, a0, a1, y0, y1, p, {vidrio: GL, marco: CR, grosor: 0.21, saliente: 0.12});
    if (!rich) return;
    bx(c, m - 0.03, m + 0.03, y0 + 0.2, y1 - 0.2, p, 0.07, 'metal', MU);
    bx(c, a0 + 0.2, a1 - 0.2, y0 + 1.3, y0 + 1.36, p, 0.07, 'metal', MU);
    bx(c, a0 - 0.12, a1 + 0.12, y1 - 0.24, y1 + 0.03, p, 0.09, 'concreto', CR);
    bx(c, m - 0.17, m + 0.17, y1 - 0.02, y1 + 0.24, p, 0.13, 'concreto', CR);
  };

  // ---------- quoins: dir = direction in which the long blocks extend ----------
  const quoin = (c, a, dir, p, solid) => {
    const y0 = YB + 0.28, n = 30, h = (YT - y0) / n;
    const s = (w) => dir > 0 ? [a, a + w] : [a - w, a];
    const t = s(0.24), u = s(0.46);
    bx(c, t[0], t[1], y0, YT, p, 0.035, 'concreto', CR);
    for (let k = 0; k < n; k++) {
      const b = y0 + k * h;
      if (solid) bx(c, u[0], u[1], b, b + h * 0.52, p, 0.06, 'concreto', CR);
      else pano(c, u[0], u[1], b, b + h * 0.52, out(c, p, 0.05), 'concreto', CR);
    }
  };

  // ---------- main facade ----------
  const fx = [2.1, 6.1, 11.5, 15.5];
  for (const f of fx) for (let j = 0; j < 6; j++) win('frente', X0 + f, j, 0, true);
  // smooth cream pilasters
  const pil = [[3.55, 4.6], [13.0, 14.05]];
  for (const q of pil) {
    bx('frente', X0 + q[0], X0 + q[1], YB, YT, 0, 0.16, 'concreto', CR);
    for (let j = 1; j < 12; j++)
      pano('frente', X0 + q[0], X0 + q[1], YB + j * 1.56, YB + j * 1.56 + 0.03, -0.175, 'concreto', CR2);
  }
  // central bay with round windows
  const C0 = X0 + 7.5, C1 = X0 + 10.1, CX = X0 + 8.8;
  bx('frente', C0, C1, YB + 0.28, YT, 0, 0.12, 'ladrillo', BR);
  quoin('frente', C0, 1, -0.12, true);
  quoin('frente', C1, -1, -0.12, true);
  quoin('frente', X0, 1, 0, true);
  quoin('frente', X1, -1, 0, true);
  const N = 16;
  for (let j = 1; j < 6; j++) {
    const cy = 3.58 + FH * j + 1.65, R = 0.52, r = 0.36;
    const pt = (k, q, z) => {
      const t = k * 2 * Math.PI / N;
      return [CX + q * Math.cos(t), cy + q * Math.sin(t), z];
    };
    for (let k = 0; k < N; k++) {
      cuad(pt(k, r, -0.2), pt(k + 1, r, -0.2), pt(k + 1, R, -0.2), pt(k, R, -0.2), 'concreto', CR);
      cuad(pt(k, R, -0.2), pt(k + 1, R, -0.2), pt(k + 1, R, -0.11), pt(k, R, -0.11), 'concreto', CR2);
    }
    for (let k = 0; k < N; k += 2)
      cuad([CX, cy, -0.15], pt(k, r, -0.15), pt(k + 1, r, -0.15), pt(k + 2, r, -0.15), 'vidrio', GL);
  }

  // ---------- side facades ----------
  const wz = [4.3, 10.0, 15.55, 21.0];
  const pz = [7.2, 12.8, 18.3];
  const sides = [['izq', X0, -1], ['der', X1, 1]];
  for (const [c, p, sg] of sides) {
    for (let i = 0; i < 4; i++) for (let j = 0; j < 6; j++) {
      if (i === 0 && j === 0) continue; // covered by the low wing
      win(c, wz[i], j, p, true);
    }
    for (const z of pz) {
      bx(c, z - 0.85, z + 0.85, YB + 0.28, YT, p, 0.2, 'ladrillo', BR);
      quoin(c, z - 0.85, 1, p + sg * 0.2, false);
      quoin(c, z + 0.85, -1, p + sg * 0.2, false);
    }
    quoin(c, 0, 1, p, false);
    quoin(c, Z1, -1, p, false);

    // vertical HOTEL lettering
    const zc = 1.95, w = 0.95, h = 1.2, t = 0.24;
    const L = (u0, u1, y0, y1) => {
      const a = zc + sg * (u0 - w / 2), b = zc + sg * (u1 - w / 2);
      bx(c, Math.min(a, b), Math.max(a, b), y0, y1, p, 0.16, 'liso', WH);
    };
    for (let k = 0; k < 5; k++) {
      const y = 19.5 - k * 1.6, m = y + h / 2;
      if (k === 0) {
        L(0, t, y, y + h); L(w - t, w, y, y + h); L(t, w - t, m - 0.11, m + 0.11);
      } else if (k === 1) {
        L(0, t, y + 0.12, y + h - 0.12); L(w - t, w, y + 0.12, y + h - 0.12);
        L(0.12, w - 0.12, y, y + 0.22); L(0.12, w - 0.12, y + h - 0.22, y + h);
      } else if (k === 2) {
        L(0, w, y + h - 0.22, y + h); L(w / 2 - t / 2, w / 2 + t / 2, y, y + h - 0.22);
      } else if (k === 3) {
        L(0, t, y, y + h); L(t, w, y, y + 0.22);
        L(t, w - 0.1, m - 0.11, m + 0.11); L(t, w, y + h - 0.22, y + h);
      } else {
        L(0, t, y, y + h); L(t, w, y, y + 0.22);
      }
    }
  }

  // ---------- back facade ----------
  for (const f of fx) for (let j = 0; j < 6; j++) win('fondo', X0 + f, j, Z1, false);
  quoin('fondo', X0, 1, Z1, false);
  quoin('fondo', X1, -1, Z1, false);

  // ---------- cornice ----------
  const cor = [[21.95, 22.2, 0.18], [22.2, 22.48, 0.28], [22.48, 22.7, 0.42]];
  for (const [a, b, d] of cor)
    caja(X0 - d, X1 + d, a, b, -d, Z1 + d, 'concreto', d > 0.2 && d < 0.4 ? CR2 : CR);
  const breaks = [[X0 + 3.45, X0 + 4.7], [C0 - 0.1, C1 + 0.1], [X0 + 12.9, X0 + 14.15]];
  for (const [a, b] of breaks) {
    bx('frente', a, b, 21.75, 22.48, 0, 0.4, 'concreto', CR);
    bx('frente', a - 0.08, b + 0.08, 22.48, 22.72, 0, 0.55, 'concreto', CR);
  }
  for (const [c, p] of sides) for (const z of pz) {
    bx(c, z - 0.95, z + 0.95, 21.75, 22.48, p, 0.42, 'concreto', CR);
    bx(c, z - 1.02, z + 1.02, 22.48, 22.72, p, 0.56, 'concreto', CR);
  }

  // ---------- glazed roof terrace ----------
  const RY = 22.7, TY = 24.15, I = 0.95;
  techo(X0, X1, 0, Z1, RY + 0.02, 'concreto', 0x8b8780);
  caja(X0 + I, X1 - I, RY, TY, I, Z1 - I, 'vidrio', 0x4d5b66);
  caja(X0 + 0.6, X1 - 0.6, TY, TY + 0.15, 0.6, Z1 - 0.6, 'metal', DK);
  const G = {alto: 0.95, color: 0xb9bdbf, vidrio: 0x8fa0aa};
  baranda('frente', X0, X1, RY, -0.1, G);
  baranda('fondo', X0, X1, RY, Z1 + 0.1, G);
  baranda('izq', 0, Z1, RY, X0 - 0.1, G);
  baranda('der', 0, Z1, RY, X1 + 0.1, G);
  for (let i = 0; i <= 6; i++) {
    const x = X0 + I + i * (X1 - X0 - 2 * I - 0.08) / 6;
    caja(x, x + 0.08, RY, TY, I - 0.08, I + 0.02, 'metal', 0xc9cccc);
  }
  for (let i = 0; i <= 8; i++) {
    const z = I + i * (Z1 - 2 * I - 0.08) / 8;
    caja(X0 + I - 0.08, X0 + I + 0.02, RY, TY, z, z + 0.08, 'metal', 0xc9cccc);
    caja(X1 - I - 0.02, X1 - I + 0.08, RY, TY, z, z + 0.08, 'metal', 0xc9cccc);
  }
  // brick lift / stair housing
  caja(8.6, 13.4, TY + 0.1, 25.75, 9.6, 14.2, 'ladrillo', BR);
  caja(8.5, 13.5, 25.75, 25.9, 9.5, 14.3, 'concreto', CR2);

  // ---------- recessed ground floor ----------
  const cols = [0, X0, X0 + 3.75, C0, C1 - 0.6, X0 + 13.2, X1 - 0.6, 21.5];
  for (const x of cols) caja(x, x + 0.6, 0, YB, 0.02, 0.62, 'concreto', 0xb5a78b);
  const D = {vidrio: 0x39444a, marco: DK, grosor: 0.08, saliente: 0.06};
  ventana('frente', X0 + 0.7, X0 + 3.6, 0.4, 2.45, 2.2, {...D, nx: 3, ny: 1});
  ventana('frente', X0 + 4.4, X0 + 7.3, 0.4, 2.45, 2.2, {...D, nx: 3, ny: 1});
  ventana('frente', C0 + 0.35, C1 - 0.35, 0, 2.45, 2.2, {...D, nx: 2, ny: 1});
  ventana('frente', X0 + 10.3, X0 + 13.1, 0.4, 2.45, 2.2, {...D, nx: 3, ny: 1});
  ventana('frente', X0 + 14.0, X0 + 16.9, 0.4, 2.45, 2.2, {...D, nx: 3, ny: 1});
  ventana('frente', 0.7, 2.2, 0, 2.3, 2.2, {...D, nx: 2, ny: 1});
  pano('frente', X1 + 0.15, 21.95, 0, 2.6, 2.15, 'metal', 0x4a4b4c);
  // entrance canopy
  caja(C0 - 0.3, C1 + 0.3, 2.62, 2.8, 0.3, 2.25, 'metal', DK);
  aviso('frente', C0 + 0.5, C1 - 0.5, 2.5, 2.95, 0.27, 'HOTEL', {fondo: DK, tinta: 0xe9dfc6});
  // signs of the wine bar
  aviso('frente', 0.12, 2.3, 4.55, 5.6, -0.04, 'WINE LOVERS', {fondo: BR, tinta: 0xf0e8dc});
  aviso('frente', 0.55, 1.9, 4.05, 4.4, -0.04, 'WINE BAR', {fondo: BR, tinta: 0x2a1d18});
  bx('frente', 0.62, 2.38, 2.42, 2.98, 0.1, 0.06, 'liso', DK);
  caja(0.62, 2.38, 2.9, YB, 0.05, 0.16, 'metal', DK);
  aviso('frente', 0.65, 2.35, 2.45, 2.93, 0.02, 'WINGS', {fondo: 0x1f1d1a, tinta: 0xe0b52e});
}
