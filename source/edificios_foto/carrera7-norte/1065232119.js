export const medidas = { ancho: 207.1, fondo: 36.0, alto: 22.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb5633f, BR2 = 0xa65838, CREMA = 0xcfc3aa, TEJA = 0x8a3e2b;
  const MARCO = 0xc9c5bb, OSC = 0x3a3533, GRIS = 0x99938a;
  const VID = [0x46545e, 0x5d6a70, 0x39444c, 0x74808a];
  const H = 2.85, N = 6, NL = 5;
  const X0 = 0.2, XF = 185.3, M = 8, W = (XF - X0) / M, T = 12.6;

  const zf = x => x < 70.7 ? 7.7 - 0.0693 * x : 2.8 - 0.0244 * (x - 70.7);

  // front window with a central mullion
  function vent(a0, a1, y0, y1, p, k){
    ventana('frente', a0, a1, y0, y1, p, {vidrio: VID[k % 4], marco: MARCO});
    const c = (a0 + a1) / 2;
    pano('frente', c - 0.035, c + 0.035, y0, y1, p - 0.05, 'metal', MARCO);
  }
  // inexpensive window for the back and sides
  function simple(cara, a0, a1, y0, y1, p, k){
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    pano(cara, a0 - 0.08, a1 + 0.08, y0 - 0.08, y1 + 0.08, p + s * 0.03, 'liso', MARCO);
    pano(cara, a0, a1, y0, y1, p + s * 0.06, 'vidrio', VID[k % 4]);
  }

  let lastP = 0;
  for (let m = 0; m < M; m++){
    const x0 = X0 + m * W, xt = x0 + T, x1 = x0 + W;
    const p = zf(x0) + 1.0;
    const zb = (m <= 2 ? 27.7 - 0.0328 * Math.min(x1, 67.1) : 26.7 - 0.0234 * (x1 - 71.4)) - 0.4;
    const pl = p + 1.6;
    lastP = pl;
    const HT = 18.4, HL = 15.3;
    const r0 = x0 + 5.0, r1 = x0 + 9.1;

    // main tower with a recessed balcony bay
    caja(x0, xt, 0, HT, p + 1.3, zb, 'ladrillo', BR);
    caja(x0, r0, 0, HT, p, p + 1.3, 'ladrillo', BR);
    caja(r1, xt, 0, HT, p, p + 1.3, 'ladrillo', BR);
    caja(r0, r1, N * H, HT, p, p + 1.3, 'ladrillo', BR);
    caja(x0 - 0.1, xt + 0.1, HT, HT + 0.14, p - 0.1, zb + 0.1, 'concreto', BR2);
    techo(x0 + 0.3, xt - 0.3, p + 0.3, zb - 0.3, HT + 0.17, 'concreto', GRIS);

    // lower set-back link
    caja(xt, x1, 0, HL, pl, zb, 'ladrillo', BR2);
    caja(xt, x1, HL, HL + 0.14, pl - 0.1, zb + 0.1, 'concreto', BR2);
    techo(xt + 0.3, x1 - 0.3, pl + 0.3, zb - 0.3, HL + 0.17, 'concreto', GRIS);

    // tower floors
    for (let f = 0; f < N; f++){
      const y = f * H;
      vent(x0 + 1.9, x0 + 4.0, y + 0.95, y + 2.4, p, m + f);
      vent(x0 + 9.7, x0 + 11.7, y + 0.95, y + 2.4, p, m * 3 + f * 2 + 1);
      const q = p + 1.3;
      pano('frente', r0 + 0.15, r1 - 0.15, y + 0.2, y + 2.5, q - 0.03, 'vidrio', VID[(m + f * 3) % 4]);
      for (let i = 1; i < 3; i++){
        const c = r0 + (r1 - r0) * i / 3;
        pano('frente', c - 0.04, c + 0.04, y + 0.2, y + 2.5, q - 0.06, 'metal', MARCO);
      }
      if (f > 0){
        const b0 = r0 - 0.2, b1 = r1 + 0.2, zo = p - 0.8;
        caja(r0, r1, y - 0.1, y + 0.1, p - 0.01, q, 'concreto', CREMA);
        caja(b0, b1, y - 0.1, y + 0.1, zo, p, 'concreto', CREMA);
        caja(b0, b1, y + 0.1, y + 1.1, zo, zo + 0.15, 'concreto', CREMA);
        for (const b of [b0 + 0.02, b1 - 0.02])
          cuad([b, y + 0.1, zo + 0.1], [b, y + 0.1, p], [b, y + 1.1, p], [b, y + 1.1, zo + 0.1], 'concreto', CREMA);
      }
    }
    // small vent window below the parapet
    simple('frente', x0 + 7.9, x0 + 8.6, HT - 0.85, HT - 0.45, p, 2);

    // penthouse with projecting red roof
    const a0 = x0 + 1.9, a1 = x0 + 8.5, za = p + 0.25, zc = p + 9.5;
    caja(a0, a1, HT + 0.1, 21.5, za, zc, 'ladrillo', BR);
    vent(a0 + 0.7, a0 + 3.1, 19.2, 20.75, za, m);
    vent(a0 + 3.5, a1 - 0.7, 19.2, 20.75, za, m + 1);
    simple('der', za + 1.5, za + 4.0, 19.2, 20.75, a1, m);
    simple('izq', za + 1.5, za + 4.0, 19.2, 20.75, a0, m + 2);
    simple('fondo', a0 + 1.5, a1 - 1.5, 19.2, 20.75, zc, m);
    caja(a0 - 0.35, a1 + 0.35, 21.5, 21.75, za - 0.4, zc + 0.4, 'liso', TEJA);
    caja(a0 - 0.65, a1 + 0.65, 21.75, 22.05, za - 0.75, zc + 0.7, 'liso', TEJA);
    // service volume on the roof
    caja(x0 + 8.9, x0 + 11.9, HT + 0.1, 20.6, zb - 8, zb - 4, 'ladrillo', BR2);
    caja(x0 + 8.7, x0 + 12.1, 20.6, 20.8, zb - 8.2, zb - 3.8, 'concreto', GRIS);

    // link windows and entrance
    const lw = (x1 - xt) / 3;
    for (let f = 0; f < NL; f++){
      for (let i = 0; i < 3; i++){
        const c = xt + lw * (i + 0.5), y = f * H;
        if (f === 0 && i === 1){
          pano('frente', c - 1.35, c + 1.35, 0, 2.5, pl - 0.03, 'metal', OSC);
          pano('frente', c - 1.2, c - 0.04, 0.1, 2.35, pl - 0.06, 'vidrio', VID[2]);
          pano('frente', c + 0.04, c + 1.2, 0.1, 2.35, pl - 0.06, 'vidrio', VID[2]);
          caja(c - 1.9, c + 1.9, 2.55, 2.8, pl - 1.4, pl, 'concreto', CREMA);
        } else {
          vent(c - 1.0, c + 1.0, y + 0.95, y + 2.4, pl, m + f + i * 2);
        }
      }
    }

    // rear facade
    for (let f = 0; f < N; f++){
      const y = f * H;
      for (let i = 0; i < 3; i++){
        const c = x0 + T * (i + 0.5) / 3;
        simple('fondo', c - 1.05, c + 1.05, y + 0.95, y + 2.4, zb, m + f + i);
      }
      if (f < NL) for (let i = 0; i < 2; i++){
        const c = xt + (x1 - xt) * (i + 0.5) / 2;
        simple('fondo', c - 1.1, c + 1.1, y + 0.95, y + 2.4, zb, m + f * 2 + i);
      }
    }

    // exposed left end
    if (m === 0){
      for (let f = 0; f < N; f++) for (let i = 0; i < 3; i++){
        const c = p + (zb - p) * (i + 0.5) / 3;
        simple('izq', c - 0.9, c + 0.9, f * H + 0.95, f * H + 2.4, x0, f + i);
      }
    }
  }

  // exposed right end in front of the oblique wing
  for (let f = 0; f < NL; f++) for (let i = 0; i < 2; i++){
    const c = lastP + (11.4 - lastP) * (i + 0.5) / 2;
    simple('der', c - 0.9, c + 0.9, f * H + 0.95, f * H + 2.4, XF, f + i);
  }

  // oblique right wing following the lot
  const P = [[185.3, 11.6], [205.3, 23.1], [206.3, 34.8], [185.3, 23.0]];
  const HW = 15.3;
  const nw = [6, 3, 6];
  for (let s = 0; s < 3; s++){
    const A = P[s], B = P[s + 1];
    const dx = B[0] - A[0], dz = B[1] - A[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L;
    const quad = (a, b, y0, y1, o, mat, col) => {
      const q = (d, y) => [A[0] + ux * d + uz * o, y, A[1] + uz * d - ux * o];
      cuad(q(a, y0), q(b, y0), q(b, y1), q(a, y1), mat, col);
    };
    quad(0, L, 0, HW, 0, 'ladrillo', BR);
    quad(0.05, L - 0.05, HW - 0.2, HW, 0.03, 'concreto', BR2);
    for (let f = 0; f < NL; f++) for (let i = 0; i < nw[s]; i++){
      const c = L * (i + 0.5) / nw[s], y = f * H;
      if (s === 0 && f === 0 && i === 2){
        quad(c - 1.3, c + 1.3, 0, 2.5, 0.03, 'metal', OSC);
        quad(c - 1.15, c + 1.15, 0.1, 2.35, 0.06, 'vidrio', VID[2]);
        continue;
      }
      quad(c - 1.05, c + 1.05, y + 0.87, y + 2.48, 0.03, 'liso', MARCO);
      quad(c - 0.97, c + 0.97, y + 0.95, y + 2.4, 0.06, 'vidrio', VID[(f + i * 3 + s) % 4]);
      if (s === 0) quad(c - 0.035, c + 0.035, y + 0.95, y + 2.4, 0.08, 'metal', MARCO);
    }
  }
  const r = i => [P[i][0], HW, P[i][1]];
  cuad(r(0), r(3), r(2), r(1), 'concreto', GRIS);
}
