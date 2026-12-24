export const medidas = { ancho: 60.9, fondo: 56.9, alto: 43.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9e614e, BR2 = 0x7f4b3d, BE = 0xb9ae95, BE2 = 0xa59a82, MAR = 0xc9cdc8;
  const GL = 0x86a6b6, GL2 = 0x5f7f90, GV = 0x31605c, OSC = 0x20262a;
  const OX = 4.45, OZ = 3, L = 52, W = 18.2, H2 = L - W, C = 1.7;
  const Y0 = 10, FH = 3.3, N = 9, YB = Y0 + 8 * FH + 2.0, YT = 40.6, R = 11.5;
  const lados = ['frente', 'fondo', 'izq', 'der'];

  // u = along the facade, d = depth inwards from the tower plane
  const eje = s => s === 'frente' || s === 'fondo';
  const U = (s, u) => (eje(s) ? OX : OZ) + u;
  const D = (s, d) => s === 'frente' ? OZ + d : s === 'fondo' ? OZ + L - d : s === 'izq' ? OX + d : OX + L - d;
  const bloque = (s, u0, u1, y0, y1, d0, d1, m, c) => {
    const a = Math.min(D(s, d0), D(s, d1)), b = Math.max(D(s, d0), D(s, d1));
    if (eje(s)) caja(U(s, u0), U(s, u1), y0, y1, a, b, m, c);
    else caja(a, b, y0, y1, U(s, u0), U(s, u1), m, c);
  };
  const plano = (s, u0, u1, y0, y1, d, m, c) => pano(s, U(s, u0), U(s, u1), y0, y1, D(s, d), m, c);
  const vent = (s, u0, u1, y0, y1, d, o) => ventana(s, U(s, u0), U(s, u1), y0, y1, D(s, d), o);
  const pt = (s, u, y, d) => eje(s) ? [U(s, u), y, D(s, d)] : [D(s, d), y, U(s, u)];

  // light window made of flat panes; sg = outward direction of the plane coordinate
  const ligera = (cara, a0, a1, y0, y1, p, sg, vid, det) => {
    pano(cara, a0, a1, y0, y1, p + sg * 0.03, 'metal', MAR);
    pano(cara, a0 + 0.07, a1 - 0.07, y0 + 0.07, y1 - 0.07, p + sg * 0.055, 'vidrio', vid);
    pano(cara, a0, a1, y1 - 0.47, y1 - 0.41, p + sg * 0.08, 'metal', MAR);
    if (det) {
      pano(cara, a0 + 0.35, a0 + 0.41, y0, y1, p + sg * 0.08, 'metal', MAR);
      pano(cara, a1 - 0.41, a1 - 0.35, y0, y1, p + sg * 0.08, 'metal', MAR);
    }
  };
  const sgn = s => (s === 'frente' || s === 'izq') ? -1 : 1;

  // curved projecting band
  const arco = (s, u0, u1, y0, y1, d, f, m, c, tapas) => {
    const n = 6, um = (u0 + u1) / 2, h = (u1 - u0) / 2;
    const dd = u => d - 0.15 - f * (1 - ((u - um) / h) * ((u - um) / h));
    for (let i = 0; i < n; i++) {
      const a = u0 + (u1 - u0) * i / n, b = u0 + (u1 - u0) * (i + 1) / n;
      cuad(pt(s, a, y0, dd(a)), pt(s, b, y0, dd(b)), pt(s, b, y1, dd(b)), pt(s, a, y1, dd(a)), m, c);
      if (tapas) {
        cuad(pt(s, a, y1, d), pt(s, b, y1, d), pt(s, b, y1, dd(b)), pt(s, a, y1, dd(a)), m, c);
        cuad(pt(s, a, y0, d), pt(s, b, y0, d), pt(s, b, y0, dd(b)), pt(s, a, y0, dd(a)), m, c);
      }
    }
    for (const u of [u0, u1])
      cuad(pt(s, u, y0, d), pt(s, u, y0, d - 0.15), pt(s, u, y1, d - 0.15), pt(s, u, y1, d), m, c);
  };

  // ---------- plinth, podium ----------
  caja(0, 60.9, 0, 1.2, 0, 56.9, 'ladrillo', BR2);
  techo(0.4, 60.5, 0.4, 56.5, 1.215, 'ladrillo', 0x8d6355);
  caja(OX + 2.3, OX + L - 2.3, 1.2, 7.7, OZ + 2.3, OZ + L - 2.3, 'ladrillo', BR);
  caja(OX - 1.5, OX + L + 1.5, 7.7, 10, OZ - 1.5, OZ + L + 1.5, 'concreto', 0xbfb9aa);
  techo(OX - 1.2, OX + L + 1.2, OZ - 1.2, OZ + L + 1.2, 10.015, 'concreto', 0x8c8880);

  // front steps with brick cheek walls
  for (let i = 0; i < 4; i++)
    caja(18.45, 28.45, 0, 1.2 - 0.24 * (i + 1), -0.34 * (i + 1), 0, 'ladrillo', i % 2 ? BR : 0x8f5747);
  caja(17.75, 18.45, 0, 1.55, -1.45, 0.6, 'ladrillo', BR);
  caja(28.45, 29.15, 0, 1.55, -1.45, 0.6, 'ladrillo', BR);

  const PC = 10.72;
  for (const s of lados) {
    for (let k = 0; k < 6; k++) {
      const u = -0.8 + PC * k;
      bloque(s, u - 0.75, u + 0.75, 1.2, 10.05, -1.65, -0.2, 'ladrillo', BR);
    }
    plano(s, -1.4, L + 1.4, 8.83, 8.87, -1.52, 'liso', 0x9a9486);
    for (let k = 0; k < 5; k++) {
      const a = Math.max(2.8, -0.8 + PC * k + 1.1), b = Math.min(L - 2.8, -0.8 + PC * (k + 1) - 1.1);
      if (s === 'frente' && k === 1) {
        // main entrance: glass doors in the brick wall, two-storey glazing beside
        vent(s, a + 0.1, a + 3.5, 1.25, 4.2, 2.3, {vidrio: OSC, marco: 0xb8bcba, nx: 4, ny: 1});
        vent(s, a + 4.1, b, 1.5, 4.3, 2.3, {vidrio: GL2, marco: 0x4a4f50, nx: 2, ny: 1});
        vent(s, a + 4.1, b, 5.1, 7.5, 2.3, {vidrio: GL2, marco: 0x4a4f50, nx: 2, ny: 1});
        bloque(s, a + 3.8, b + 0.2, 4.35, 5.05, 1.7, 2.35, 'liso', 0xd9dad6);
      } else if (s === 'der' && k === 1) {
        plano(s, a, b, 1.2, 4.4, 2.27, 'metal', 0x25292c);
        for (let j = 0; j < 7; j++)
          plano(s, a, b, 1.5 + j * 0.4, 1.56 + j * 0.4, 2.24, 'metal', 0x4b5256);
      } else if (s === 'fondo' || s === 'der') {
        ligera(s, U(s, a + 1), U(s, b - 1), 5, 7.2, D(s, 2.3), sgn(s), GL2, true);
        plano(s, a + 1, a + 2.2, 1.2, 3.5, 2.26, 'metal', 0x4c5552);
      } else {
        vent(s, a, b, 1.5, 4.0, 2.3, {vidrio: GL2, marco: 0x4a4f50, nx: 4, ny: 1});
        vent(s, a, b, 5.0, 7.5, 2.3, {vidrio: GL2, marco: 0x4a4f50, nx: 3, ny: 1});
        bloque(s, a - 0.1, b + 0.1, 4.05, 4.95, 1.9, 2.35, 'liso', s === 'frente' && k === 2 ? 0x24211e : 0xd0d0ca);
      }
    }
  }
  // restaurant sign
  {
    const a = OX - 0.8 + PC * 2 + 1.1;
    aviso('frente', a + 0.3, a + 1.1, 4.1, 4.9, OZ + 1.87, 'C', {fondo: 0x24211e, tinta: 0xd8b36a});
    aviso('frente', a + 1.3, a + 7.6, 4.12, 4.88, OZ + 1.87, 'Restaurante El Candil', {fondo: 0x24211e, tinta: 0xf0ece0});
  }

  // ---------- four corner towers with chamfered outer corners ----------
  const torre = (cx, cz, sx, sz) => {
    const X = v => cx + sx * v, Z = v => cz + sz * v;
    const b = (u0, u1, y0, y1, w0, w1, m, c) => caja(
      Math.min(X(u0), X(u1)), Math.max(X(u0), X(u1)), y0, y1,
      Math.min(Z(w0), Z(w1)), Math.max(Z(w0), Z(w1)), m, c);
    for (const [y0, y1, m, c] of [[Y0, YB, 'ladrillo', BR], [YB, YT, 'concreto', BE]]) {
      b(C, W, y0, y1, 0, W, m, c);
      b(0, C, y0, y1, C, W, m, c);
      cuad([X(C), y0, Z(0)], [X(0), y0, Z(C)], [X(0), y1, Z(C)], [X(C), y1, Z(0)], m, c);
    }
    cuad([X(C), YT, Z(0)], [X(C), YT, Z(C)], [X(0), YT, Z(C)], [X(C / 2), YT, Z(C / 2)], 'concreto', BE);
    techo(Math.min(X(C + 0.3), X(W - 0.4)), Math.max(X(C + 0.3), X(W - 0.4)),
      Math.min(Z(C + 0.3), Z(W - 0.4)), Math.max(Z(C + 0.3), Z(W - 0.4)), YT + 0.02, 'concreto', 0x77736b);
  };
  torre(OX, OZ, 1, 1);
  torre(OX + L, OZ, -1, 1);
  torre(OX, OZ + L, 1, -1);
  torre(OX + L, OZ + L, -1, -1);

  // ---------- central core ----------
  caja(OX + R, OX + L - R, Y0, YB, OZ + R, OZ + L - R, 'ladrillo', BR);
  caja(OX + R, OX + L - R, YB, 40.4, OZ + R, OZ + L - R, 'concreto', BE);
  techo(OX + W + 0.3, OX + H2 - 0.3, OZ + R + 0.4, OZ + L - R - 0.4, 40.42, 'concreto', 0x77736b);
  caja(OX + 21, OX + 31, 40.3, 42.6, OZ + 21, OZ + 31, 'ladrillo', BR2);
  techo(OX + 21.2, OX + 30.8, OZ + 21.2, OZ + 30.8, 42.62, 'concreto', 0x8c8880);

  // ---------- facades ----------
  for (const s of lados) {
    const sg = sgn(s), frontal = s === 'frente', barata = s === 'fondo';

    // beige corner pilasters, slightly taller than the parapet
    for (const m of [0, 1]) {
      const a = m ? L - 4.8 : 1.8, b = m ? L - 1.8 : 4.8;
      bloque(s, a, b, Y0, 41.1, -0.22, 0.4, 'concreto', BE);
    }

    // outer face windows: pilaster + three brick columns per tower
    for (let i = 0; i < N; i++) {
      const y0 = Y0 + FH * i + 0.75, y1 = y0 + (i === N - 1 ? 2.4 : 2.1);
      for (const m of [0, 1]) {
        for (let j = 0; j < 4; j++) {
          const c0 = [3.3, 7.4, 11.4, 15.4][j], c = m ? L - c0 : c0;
          const h = j === 0 ? 1.08 : 1.15, d = j === 0 ? -0.22 : 0;
          const vid = (i * 3 + j * 5 + m) % 4 === 0 ? 0x9db9c4 : (i + j * 2 + m) % 3 === 0 ? GL2 : GL;
          if (barata) {
            ligera(s, U(s, c - h), U(s, c + h), y0, y1, D(s, d), sg, vid, false);
          } else {
            vent(s, c - h, c + h, y0, y1, d, {vidrio: vid, marco: MAR});
            if (frontal) {
              plano(s, c - h + 0.33, c - h + 0.38, y0, y1, d - 0.065, 'metal', MAR);
              plano(s, c + h - 0.38, c + h - 0.33, y0, y1, d - 0.065, 'metal', MAR);
              plano(s, c - h, c + h, y1 - 0.45, y1 - 0.4, d - 0.065, 'metal', MAR);
              if (j > 0) plano(s, c - h - 0.1, c + h + 0.1, y0 - 0.25, y0 - 0.02, d - 0.03, 'ladrillo', BR2);
            }
          }
        }
      }
    }

    // inner faces of the towers, looking into the recess
    const cl = eje(s) ? 'der' : 'fondo', ch = eje(s) ? 'izq' : 'frente';
    for (let i = 0; i < N; i++) {
      const y0 = Y0 + FH * i + 0.75, y1 = y0 + (i === N - 1 ? 2.4 : 2.1);
      for (let j = 0; j < 3; j++) {
        const dc = 2.3 + 3.6 * j;
        const a = Math.min(D(s, dc - 1.05), D(s, dc + 1.05)), b = Math.max(D(s, dc - 1.05), D(s, dc + 1.05));
        const vid = (i + j) % 3 === 0 ? GL : 0x4d6a72;
        ligera(cl, a, b, y0, y1, U(s, W), 1, vid, frontal);
        ligera(ch, a, b, y0, y1, U(s, H2), -1, vid, frontal);
      }
    }

    // green glass curtain walls either side of the central bay
    const yc = Y0 + 8 * FH;
    for (const [a, b] of [[W, 22.4], [29.6, H2]]) {
      plano(s, a + 0.1, b, Y0, yc, R - 0.04, 'vidrio', GV);
      for (let k = 1; k < 4; k++) {
        const u = a + (b - a) * k / 4;
        plano(s, u - 0.03, u + 0.03, Y0, yc, R - 0.08, 'metal', 0x8da39f);
      }
      for (let k = 1; k <= 16; k++) {
        const y = Y0 + (yc - Y0) * k / 16;
        plano(s, a + 0.1, b, y - 0.035, y + 0.035, R - 0.08, 'metal', k % 2 ? 0x8da39f : 0x5a7470);
      }
      const um = (a + b) / 2;
      ligera(s, U(s, um - 1.1), U(s, um + 1.1), yc + 0.75, yc + 3.15, D(s, R), sg, GL2, frontal);
    }

    // central bay with curved ledges
    const DB = 8.8;
    bloque(s, 22.4, 29.6, Y0, 40.1, DB, R + 0.2, 'ladrillo', BR);
    bloque(s, 22.4, 29.6, 40.1, 41.0, DB, R + 0.6, 'concreto', BE);
    arco(s, 22.9, 29.1, 40.0, 41.0, DB, 0.7, 'concreto', BE, true);
    arco(s, 23.1, 28.9, yc + 0.7, 40.0, DB, 0.55, 'vidrio', GL2, false);
    arco(s, 22.7, 29.3, yc - 0.35, yc + 0.75, DB, 1.0, 'concreto', BE, true);
    for (const n of [2, 4, 6])
      arco(s, 22.6, 29.4, Y0 + FH * n - 0.2, Y0 + FH * n + 0.4, DB, 1.0, 'concreto', BE2, true);
    for (let i = 0; i < 8; i++) {
      const y0 = Y0 + FH * i + 0.75, y1 = y0 + 2.0;
      for (const c of [24.6, 27.4]) {
        if (frontal) {
          vent(s, c - 1.1, c + 1.1, y0, y1, DB, {vidrio: (i + (c > 26 ? 1 : 0)) % 3 ? GL : 0x9db9c4, marco: MAR});
          plano(s, c - 1.1, c + 1.1, y1 - 0.45, y1 - 0.4, DB - 0.065, 'metal', MAR);
        } else {
          ligera(s, U(s, c - 1.1), U(s, c + 1.1), y0, y1, D(s, DB), sg, GL, false);
        }
      }
    }
  }

  // antennas above the front bay
  for (const [u, h] of [[23.4, 1.6], [24.0, 2.1], [24.6, 1.4], [28.3, 1.9]])
    caja(OX + u - 0.05, OX + u + 0.05, 40.9, 41 + h, OZ + 9.6, OZ + 9.7, 'metal', 0x6d7072);
  caja(OX + 23.3, OX + 24.7, 41.9, 41.98, OZ + 9.6, OZ + 9.7, 'metal', 0x6d7072);
}
