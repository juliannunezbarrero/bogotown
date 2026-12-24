export const medidas = { ancho: 60.9, fondo: 23.7, alto: 16.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9623f, SOL = 0x95492f, BRD = 0x7d4630, GR = 0x2e3b3f, CL = 0x83847a;
  const MAR = 0xb9bab4, NEG = 0x17191b, OSC = 0x1b1a1a, ROOF = 0x77756f;
  const PB = 2.9, H = 2.62, YR = 13.7, YP = 14.2, YT = 16.4;
  const X0 = 0.2, X1 = 60.8, ZC = 2.2, ZG = 5;
  const glass = [0x8fa0ab, 0xb9bfbf, 0x5f7180, 0xa7adac, 0x74858f, 0xc4c6c0, 0x56636c];

  // front line of the lot
  const zo = (x) => x < 17 ? 0.1 - (x - 0.2) * 0.1 / 16.8
    : x < 54.3 ? (x - 17) * 0.7 / 37.3
    : 0.7 - (x - 54.3) * 0.7 / 6.6;

  // ---------- main masses ----------
  caja(X0, X1, 0, PB, ZG, 11.4, 'ladrillo', BR);
  caja(X0, X1, PB, YR, ZC, 11.4, 'ladrillo', BR);
  caja(3.9, 57, 0, YR, 11.4, 14.6, 'ladrillo', BR);
  caja(X0, X1, 0, YR, 14.6, 23.6, 'ladrillo', BR);
  techo(X0, X1, 1.2, 11.4, YR + 0.02, 'concreto', ROOF);
  techo(3.9, 57, 11.4, 14.6, YR + 0.02, 'concreto', ROOF);
  techo(X0, X1, 14.6, 23.6, YR + 0.02, 'concreto', ROOF);

  // parapets
  caja(X0, X0 + 0.2, YR, YP, 0.6, 11.4, 'ladrillo', BR);
  caja(X1 - 0.2, X1, YR, YP, 0.7, 11.4, 'ladrillo', BR);
  caja(X0, X0 + 0.2, YR, YP, 14.6, 23.6, 'ladrillo', BR);
  caja(X1 - 0.2, X1, YR, YP, 14.6, 23.6, 'ladrillo', BR);
  caja(X0, X1, YR, YP, 23.4, 23.6, 'ladrillo', BR);
  caja(X0, 3.9, YR, YP, 11.2, 11.4, 'ladrillo', BR);
  caja(57, X1, YR, YP, 11.2, 11.4, 'ladrillo', BR);
  caja(X0, 3.9, YR, YP, 14.6, 14.8, 'ladrillo', BR);
  caja(57, X1, YR, YP, 14.6, 14.8, 'ladrillo', BR);
  caja(3.9, 4.1, YR, YP, 11.4, 14.6, 'ladrillo', BR);
  caja(56.8, 57, YR, YP, 11.4, 14.6, 'ladrillo', BR);

  // ---------- helpers ----------
  const ventanaFachada = (a, b, y, p, k) => {
    const s = y + 0.85, m = s + 0.45, t = y + 2.5;
    pano('frente', a - 0.15, b + 0.15, t, t + 0.36, p - 0.015, 'ladrillo', SOL);
    pano('frente', a - 0.15, b + 0.15, s - 0.32, s, p - 0.015, 'ladrillo', SOL);
    ventana('frente', a, b, m, t, p, { vidrio: glass[k % 7], marco: MAR, grosor: 0.05, nx: 2 });
    ventana('frente', a, b, s, m, p, { vidrio: glass[(k * 3 + 2) % 7], marco: MAR, grosor: 0.05 });
  };

  const cuerpo = (a, b, z, nv, id) => {
    const p = z + 0.1;
    caja(a, b, PB, YR, p, ZC, 'ladrillo', BR);
    caja(a, b, YR, YP, p, p + 0.25, 'ladrillo', BR);
    caja(a, b, YP, YP + 0.07, p - 0.03, p + 0.28, 'liso', 0x5c4338);
    pano('frente', a, b, PB, PB + 0.5, p - 0.012, 'ladrillo', SOL);
    pano('frente', a, b, YP - 0.36, YP, p - 0.012, 'ladrillo', SOL);
    for (let f = 0; f < 4; f++) {
      const y = PB + f * H;
      if (nv === 2) {
        ventanaFachada(a + 0.8, a + 2.55, y, p, id * 2 + f * 3);
        ventanaFachada(b - 2.55, b - 0.8, y, p, id * 2 + f * 3 + 1);
      } else {
        const c = (a + b) / 2;
        ventanaFachada(c - 0.95, c + 0.95, y, p, id * 2 + f * 3);
      }
    }
  };

  const balcon = (a, b, z, id) => {
    const w = z + 1.2, f0 = z + 0.12;
    caja(a, b, PB, YR, w, ZC, 'ladrillo', BR);
    for (let f = 0; f < 4; f++) {
      const y = PB + f * H;
      caja(a, b, y, y + 0.65, f0, w, 'liso', GR);
      cuad([a, y - 0.005, f0], [b, y - 0.005, f0], [b, y - 0.005, w], [a, y - 0.005, w], 'liso', GR);
      baranda('frente', a + 0.03, b - 0.03, y + 0.65, f0 + 0.08, { alto: 0.7, color: 0x59605c, cada: 0.25 });
      ventana('frente', a + 0.25, b - 0.2, y + 0.65, y + 2.3, w,
        { vidrio: glass[(id + f * 2) % 7], marco: MAR, grosor: 0.05, nx: 2 });
    }
    // dark attic beam
    caja(a, b, PB + 4 * H - 0.12, YP - 0.2, z + 0.3, w + 0.1, 'liso', GR);
    cuad([a, 13.255, z + 0.3], [b, 13.255, z + 0.3], [b, 13.255, w], [a, 13.255, w], 'liso', GR);
  };

  const torre = (a, b, z) => {
    const zf = z + 0.03, zb = 4.4, n = 0.44;
    caja(a + 0.02, b - 0.02, 0, YR, zf, ZC, 'liso', GR);
    caja(a + 0.02, b - 0.02, YR, YT, zf, zb, 'liso', GR);
    caja(a, b, 0, PB, ZC, ZG, 'ladrillo', BRD);
    for (let y = 0.92; y + n < YT - 0.3; y += 2 * n) {
      caja(a, b, y, y + n, z + 0.01, y > YR - n ? zb + 0.02 : ZC, 'liso', CL);
    }
    const c = (a + b) / 2;
    for (let i = 0; i < 4; i++) {
      const y = YT - 0.42 - i * 0.44;
      pano('frente', c - 0.13, c + 0.13, y, y + 0.22, z - 0.005, 'liso', i % 2 ? 0x15191b : 0x596165);
    }
    for (let i = 0; i < 7; i++) {
      const q = z + 0.4 + i * 0.5;
      pano('izq', q, q + 0.22, YT - 0.42, YT - 0.2, a - 0.008, 'liso', 0x11161a);
      pano('der', q, q + 0.22, YT - 0.42, YT - 0.2, b + 0.008, 'liso', 0x11161a);
    }
  };

  // ---------- facade sequence ----------
  const seq = [
    ['A', 3.4], ['b', 2.35], ['t', 1.15], ['B', 6.55], ['t', 1.15], ['b', 2.35],
    ['C', 6.55], ['b', 2.35], ['t', 1.15], ['D', 6.6], ['t', 1.15], ['b', 2.35],
    ['E', 6.55], ['b', 2.35], ['t', 1.15], ['F', 6.55], ['t', 1.15], ['b', 2.35], ['G', 3.4]
  ];
  let x = X0, nb = 0, nc = 0;
  const S = {};
  for (let i = 0; i < seq.length; i++) {
    const k = seq[i][0], a = x, b = i === seq.length - 1 ? X1 : x + seq[i][1];
    let z = Math.max(zo(a), zo(b), 0);
    if (a < 54.3 && b > 54.3) z = 0.7;
    if (k === 't') torre(a, b, z);
    else if (k === 'b') { balcon(a, b, z, nb); S['b' + nb] = [a, b, z]; nb++; }
    else { cuerpo(a, b, z, (k === 'A' || k === 'G') ? 1 : 2, nc); S[k] = [a, b, z]; nc++; }
    // soffit
    if (k !== 't') {
      const hondo = (k === 'A' || k === 'B' || (k === 'b' && nb === 1)) ? ZG : z + 1.2;
      const s0 = k === 'b' ? z + 1.2 : z + 0.1;
      if (hondo > s0 + 0.01)
        cuad([a, PB - 0.008, s0], [b, PB - 0.008, s0], [b, PB - 0.008, hondo], [a, PB - 0.008, hondo], 'liso', 0x8b8a84);
    }
    x = b;
  }

  // ---------- ground floor ----------
  const muro = (s) => caja(s[0], s[1], 0, PB, s[2] + 1.2, ZG, 'ladrillo', BR);
  const pilar = (a, b, z) => caja(a, b, 0, PB, z + 0.4, z + 1.3, 'liso', GR);
  const local = (a, b, y0, y1, z, col, nx) =>
    ventana('frente', a, b, y0, y1, z + 1.2, { vidrio: col, marco: 0x8b8d89, grosor: 0.05, nx: nx || 1 });

  // A and first balcony: car entrance
  {
    const a = S.A[0], b = S.b0[1], z = S.A[2];
    caja(a, a + 1.2, 0, PB, z + 0.35, ZG, 'ladrillo', BR);
    pano('frente', a + 1.2, b, 0, PB, ZG - 0.02, 'liso', OSC);
  }
  // B: covered parking, wall with small window at the back
  {
    const a = S.B[0], b = S.B[1], z = S.B[2];
    caja(a, a + 1.0, 0, PB, z + 0.5, ZG, 'ladrillo', BR);
    pano('frente', a + 1.0, b - 2.7, 0, PB, ZG - 0.02, 'liso', OSC);
    caja(b - 2.7, b, 0, PB, ZG - 0.7, ZG, 'ladrillo', BRD);
    ventana('frente', b - 1.9, b - 0.7, 1.5, 2.6, ZG - 0.7, { vidrio: 0x3c464b, marco: 0x6d6f6c, nx: 2 });
    caja(b - 0.95, b - 0.1, 0, 1.1, ZG - 1.05, ZG - 0.65, 'metal', 0x52626a);
  }
  // second balcony: brick wall with window
  {
    const s = S.b1; muro(s);
    local(s[0] + 0.3, s[1] - 0.15, 1.2, 2.65, s[2], 0x8d9a9f, 2);
  }
  // C
  {
    const s = S.C, a = s[0], b = s[1], z = s[2]; muro(s);
    pilar(a, a + 1.0, z);
    local(a + 1.15, a + 2.75, 1.25, 2.7, z, 0x8d9a9f, 2);
    pilar(a + 2.85, a + 3.5, z);
    local(a + 3.55, b - 1.2, 0.55, 2.8, z, 0x3d484d, 2);
    pilar(b - 1.15, b - 0.05, z);
    const d = S.b2; muro(d);
    local(d[0] + 0.05, d[1] - 0.1, 0.55, 2.8, d[2], 0x3d484d, 2);
  }
  // D: main entrance with black pergola canopy
  {
    const s = S.D, a = s[0], b = s[1], z = s[2]; muro(s);
    ventana('frente', a + 0.75, b - 0.75, 0.05, 2.75, z + 1.2,
      { vidrio: 0x2b3338, marco: NEG, grosor: 0.09, nx: 6, ny: 2 });
    caja(a + 2.3, a + 2.42, 0, 2.75, z + 1.08, z + 1.2, 'metal', NEG);
    caja(b - 2.42, b - 2.3, 0, 2.75, z + 1.08, z + 1.2, 'metal', NEG);
    caja(a, b, 0, 0.12, z + 0.1, z + 1.2, 'ladrillo', 0x9a5a42);
    const ca = a + 0.05, cb = b - 0.05, zf = -1.45, zt = z + 0.15;
    caja(ca, cb, 2.8, 3.15, zf, zf + 0.14, 'metal', NEG);
    caja(ca, cb, 2.8, 3.15, zt - 0.14, zt, 'metal', NEG);
    for (let i = 0; i <= 10; i++) {
      const q = ca + (cb - ca - 0.12) * i / 10;
      caja(q, q + 0.12, 2.84, 3.12, zf + 0.1, zt - 0.1, 'metal', NEG);
    }
    techo(ca, cb, zf, zt, 3.17, 'vidrio', 0x30383c);
    caja(ca, ca + 0.2, 0, 2.85, zf, zf + 0.2, 'metal', NEG);
    caja(cb - 0.2, cb, 0, 2.85, zf, zf + 0.2, 'metal', NEG);
  }
  // E and its two balconies
  {
    const d = S.b3; muro(d);
    local(d[0] + 0.1, d[1] - 0.05, 0.55, 2.8, d[2], 0x3d484d, 2);
    const s = S.E, a = s[0], b = s[1], z = s[2]; muro(s);
    pilar(a, a + 0.95, z);
    local(a + 1.0, a + 2.7, 0.5, 2.8, z, 0x3d484d, 1);
    pilar(a + 2.75, a + 3.4, z);
    local(a + 3.45, b - 1.25, 1.65, 2.8, z, 0x4a555a, 1);
    local(a + 3.45, b - 1.25, 0.5, 1.65, z, 0xb4bbbd, 1);
    pilar(b - 1.2, b, z);
    caja(a, b, 0, 0.18, z + 0.1, z + 1.2, 'ladrillo', 0xa9644a);
    const e = S.b4; muro(e);
    local(e[0] + 0.2, e[1] - 0.2, 1.2, 2.65, e[2], 0x59656a, 2);
  }
  // F: brick wall with three glazed openings
  {
    const s = S.F, a = s[0], z = s[2]; muro(s);
    local(a + 0.4, a + 1.7, 0.9, 2.7, z, 0x4b565a, 1);
    local(a + 1.8, a + 3.9, 0.1, 2.7, z, 0x4b565a, 2);
    local(a + 4.0, a + 5.3, 0.9, 2.7, z, 0x4b565a, 1);
    const d = S.b5; muro(d);
    local(d[0] + 0.25, d[1] - 0.2, 1.0, 2.65, d[2], 0x59656a, 2);
  }
  // G
  {
    const s = S.G, a = s[0], b = s[1], z = s[2]; muro(s);
    pilar(a, a + 0.75, z);
    local(a + 0.85, b - 0.85, 1.0, 2.7, z, 0x8d9a9f, 2);
    pilar(b - 0.75, b, z);
  }

  // ---------- back facade ----------
  rejilla(X0 + 0.6, X1 - 0.6, PB, PB + 4 * H, 11, 4, (a0, a1, y0, y1, i, j) => {
    const c = (a0 + a1) / 2;
    ventana('fondo', c - 1.05, c + 1.05, y0 + 0.85, y0 + 2.4, 23.6,
      { vidrio: glass[(i * 2 + j * 3) % 7], marco: MAR, nx: 2 });
  }, { margenX: 0, margenY: 0 });
  for (let f = 1; f < 5; f++)
    pano('fondo', X0, X1, PB + (f - 1) * H, PB + (f - 1) * H + 0.3, 23.615, 'ladrillo', SOL);
  for (let i = 0; i < 6; i++) {
    const c = 5.6 + i * 9.95;
    ventana('fondo', c - 1, c + 1, 1, 2.4, 23.6, { vidrio: 0x59656a, marco: MAR, nx: 2 });
  }

  // side light wells
  for (let f = 0; f < 5; f++) {
    const y = f === 0 ? 0.95 : PB + (f - 1) * H + 0.9;
    ventana('izq', 12.2, 13.8, y, y + 1.4, 3.9, { vidrio: 0x7b8a91, marco: MAR });
    ventana('der', 12.2, 13.8, y, y + 1.4, 57, { vidrio: 0x7b8a91, marco: MAR });
  }

  // ---------- roof equipment ----------
  const nucleos = [10.5, 30.5, 50.5];
  for (let i = 0; i < 3; i++) {
    const c = nucleos[i];
    caja(c - 2, c + 2, YR, YR + 2.1, 10.8, 15, 'ladrillo', BRD);
    techo(c - 2, c + 2, 10.8, 15, YR + 2.12, 'concreto', ROOF);
    pano('fondo', c - 0.45, c + 0.45, YR + 0.05, YR + 1.95, 15.02, 'metal', 0x4b5254);
  }
  for (let i = 0; i < 4; i++) {
    const c = 16 + i * 9.6;
    caja(c - 0.9, c + 0.9, YR, YR + 0.35, 7, 8.8, 'concreto', 0x8f8d86);
    techo(c - 0.8, c + 0.8, 7.1, 8.7, YR + 0.37, 'vidrio', 0x8fa0a8);
  }
}
