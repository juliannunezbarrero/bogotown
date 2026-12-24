export const medidas = { ancho: 37.4, fondo: 19.0, alto: 7.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa96b50, BR2 = 0xb5775a, RED = 0x7b3a36, RED2 = 0x6a302d;
  const MARCO = 0x2b2826, PIPE = 0xa3936f;
  const TEJAS = [0xb98468, 0xa8735a, 0xc29075, 0xb07a5e, 0x9c6a54];
  const D = 18.9;            // the rear row mirrors the front row: z -> D - z
  const RIDGE = 5.2, H = 7.8, S = 0.442;
  const Y = z => H - Math.abs(z - RIDGE) * S;
  const ALERO = 5.9;

  // ---------- Main volumes ----------
  caja(0.7, 36.5, 0, ALERO, 0.9, 6.0, 'ladrillo', BR);
  caja(3.4, 34.9, 0, ALERO, 5.9, 13.0, 'ladrillo', BR);
  caja(0.8, 36.6, 0, ALERO, 12.9, 18.0, 'ladrillo', BR);

  // ---------- Long facades (front and rear) ----------
  const P = (35.8 - 0.6) / 6;
  const VID = [0x59636a, 0xb4b9b6, 0x737c7f, 0xa9afac, 0x4b555b, 0xc0c2bb, 0x858d8e];

  function fachada(atras) {
    const ox = atras ? 0.8 : 0.7;
    const cara = atras ? 'fondo' : 'frente';
    const Z = z => atras ? D - z : z;
    const c = (x0, x1, y0, y1, z0, z1, m, col) =>
      caja(x0, x1, y0, y1, Math.min(Z(z0), Z(z1)), Math.max(Z(z0), Z(z1)), m, col);

    // red rendered wall behind the brick elements
    c(ox + 0.05, ox + 35.75, 0, ALERO, 0.84, 1.0, 'liso', RED);

    // brick pilasters
    for (let i = 0; i <= 6; i++) {
      const x = ox + i * P;
      c(x, x + 0.6, 0, 6.0, 0, 1.2, 'ladrillo', BR);
      c(x, x + 0.6, 6.0, 6.1, 0, 1.2, 'ladrillo', BR2);
    }

    for (let i = 0; i < 6; i++) {
      const a = ox + i * P + 0.6;
      const b = ox + (i + 1) * P;
      const w = 1.36;
      const pa = a + w, pb = b - w;

      // wide brick panel with bevelled top
      c(pa, pb, 0, 5.3, 0.35, 0.9, 'ladrillo', BR);
      pano(cara, pa, pb, 5.3, 5.38, Z(0.35), 'ladrillo', BR2);
      cuad([pa, 5.38, Z(0.35)], [pb, 5.38, Z(0.35)], [pb, 5.6, Z(0.84)], [pa, 5.6, Z(0.84)], 'ladrillo', BR2);
      for (const x of [pa, pb]) {
        cuad([x, 5.3, Z(0.35)], [x, 5.38, Z(0.35)], [x, 5.6, Z(0.84)], [x, 5.3, Z(0.84)], 'ladrillo', BR);
      }

      // windows either side of the panel, on both storeys
      for (let s = 0; s < 2; s++) {
        const x0 = (s === 0 ? a : pb) + 0.03;
        const x1 = (s === 0 ? pa : b) - 0.03;
        for (let k = 0; k < 2; k++) {
          const y0 = k ? 3.2 : 0.6, y1 = k ? 4.95 : 2.35;
          const col = VID[(i * 3 + s * 2 + k * 4 + (atras ? 1 : 0)) % VID.length];
          ventana(cara, x0, x1, y0, y1, Z(0.84), { vidrio: col, marco: MARCO, grosor: 0.06, saliente: 0.06 });
          const xm = x0 + (x1 - x0) * (s === 0 ? 0.35 : 0.65);
          c(xm - 0.025, xm + 0.025, y0, y1, 0.78, 0.85, 'metal', MARCO);
          c(x0, x1, y0 + 0.55, y0 + 0.61, 0.78, 0.85, 'metal', MARCO);
        }
      }

      // tall flue pipes, in mirrored pairs
      if (!atras) {
        const px = i % 2 === 0 ? pb - 0.62 : pa + 0.42;
        c(px, px + 0.18, 0, 7.3, 0.17, 0.36, 'metal', PIPE);
        c(px + 0.03, px + 0.15, 7.3, 7.42, 0.2, 0.33, 'metal', 0x2a2826);
        c(px - 0.01, px + 0.19, 7.42, 7.5, 0.16, 0.37, 'metal', 0x6d6553);
        c(px - 0.02, px + 0.2, 3.9, 3.98, 0.15, 0.36, 'metal', 0x8b7d5e);
      }
    }
  }
  fachada(false);
  fachada(true);

  // ---------- Clay tile roofs ----------
  function tejas(xa, xb, za, zb, atras, ondas) {
    const Z = z => atras ? D - z : z;
    const ya = Y(za) + 0.03, yb = Y(zb) + 0.03;
    cuad([xa, ya, Z(za)], [xb, ya, Z(za)], [xb, yb, Z(zb)], [xa, yb, Z(zb)], 'liso', 0x94634e);
    if (!ondas) return;
    const n = Math.max(1, Math.round((xb - xa) / 0.33));
    const d = (xb - xa) / n;
    for (let i = 0; i < n; i++) {
      const x0 = xa + i * d, xm = x0 + d / 2, x1 = x0 + d;
      const col = TEJAS[(i * 7 + (i % 3) * 2) % 5];
      cuad([x0, ya + 0.01, Z(za)], [xm, ya + 0.09, Z(za)], [xm, yb + 0.09, Z(zb)], [x0, yb + 0.01, Z(zb)], 'liso', col);
      cuad([xm, ya + 0.09, Z(za)], [x1, ya + 0.01, Z(za)], [x1, yb + 0.01, Z(zb)], [xm, yb + 0.09, Z(zb)], 'liso', col);
    }
  }

  for (const atras of [false, true]) {
    const Z = z => atras ? D - z : z;
    const xl = atras ? 0.8 : 0.7, xr = atras ? 36.6 : 36.5;
    const rl = atras ? 0.74 : 0.63, rr = atras ? 36.68 : 36.6;
    tejas(rl, rr, 0.65, RIDGE, atras, true);
    tejas(3.36, 34.94, RIDGE, 9.45, atras, true);
    tejas(rl, 3.36, RIDGE, 6.0, atras, true);
    tejas(34.94, rr, RIDGE, 6.0, atras, true);
    // ridge tiles
    caja(rl, rr, H - 0.04, H + 0.14, Math.min(Z(5.07), Z(5.33)), Math.max(Z(5.07), Z(5.33)), 'liso', 0xa8735a);

    // red gables on the wings
    for (const x of [xl, xr]) {
      cuad([x, ALERO - 0.03, Z(0.9)], [x, H + 0.02, Z(RIDGE)], [x, Y(6.0) + 0.02, Z(6.0)], [x, ALERO - 0.03, Z(6.0)], 'liso', RED);
    }
    // gable remainder above the recessed centre
    for (const x of [3.4, 34.9]) {
      cuad([x, ALERO - 0.03, Z(6.0)], [x, Y(6.0) + 0.02, Z(6.0)], [x, ALERO + 0.04, Z(9.45)], [x, ALERO - 0.03, Z(9.45)], 'liso', RED);
    }
    // wing return walls under the roof
    const cr = atras ? 'frente' : 'fondo';
    pano(cr, xl, 3.4, ALERO - 0.03, Y(6.0) + 0.02, Z(6.0), 'liso', RED);
    pano(cr, 34.9, xr, ALERO - 0.03, Y(6.0) + 0.02, Z(6.0), 'liso', RED);
  }

  // ---------- Side facades ----------
  function lateral(cara, x, s, atras) {
    // s: outward direction in x
    const Z = z => atras ? D - z : z;
    const zr = (a, b) => [Math.min(Z(a), Z(b)), Math.max(Z(a), Z(b))];
    const cx = (d0, d1, y0, y1, a, b, m, col) => {
      const q = zr(a, b), u = x + s * d0, v = x + s * d1;
      caja(Math.min(u, v), Math.max(u, v), y0, y1, q[0], q[1], m, col);
    };
    const v = (a, b, y0, y1, op) => {
      const q = zr(a, b);
      ventana(cara, q[0], q[1], y0, y1, x, op);
    };
    // balcony
    cx(-0.05, 0.42, 2.65, 2.88, 4.25, 5.8, 'liso', RED);
    cx(0.34, 0.42, 2.88, 3.85, 4.25, 5.0, 'liso', RED);
    cx(-0.05, 0.42, 2.88, 3.85, 4.25, 4.33, 'liso', RED);
    cx(-0.05, 0.42, 2.88, 3.85, 5.72, 5.8, 'liso', RED);
    const q = zr(5.0, 5.72);
    baranda(cara, q[0], q[1], 2.88, x + s * 0.38, { alto: 0.95, color: 0x2b2826, cada: 0.12 });
    // balcony door, small window and entrance below
    v(4.4, 5.15, 2.9, 5.0, { vidrio: 0x4b555b, marco: MARCO, nx: 2 });
    v(5.35, 5.68, 4.05, 4.8, { vidrio: 0x737c7f, marco: MARCO });
    cx(-0.03, 0.05, 0, 2.2, 4.4, 5.3, 'liso', RED2);
    v(5.42, 5.7, 1.3, 2.1, { vidrio: 0x4b555b, marco: MARCO });
    // narrow ground-floor window
    v(3.3, 3.85, 0.7, 2.3, { vidrio: 0x858d8e, marco: MARCO, ny: 2 });
  }
  lateral('izq', 0.7, -1, false);
  lateral('izq', 0.8, -1, true);
  lateral('der', 36.5, 1, false);
  lateral('der', 36.6, 1, true);

  // recessed centre of each side
  for (const [cara, x] of [['izq', 3.4], ['der', 34.9]]) {
    for (const [a, b] of [[7.1, 8.3], [10.6, 11.8]]) {
      ventana(cara, a, b, 3.2, 4.95, x, { vidrio: 0xa9afac, marco: MARCO, nx: 2, ny: 2 });
      ventana(cara, a, b, 0.6, 2.35, x, { vidrio: 0x59636a, marco: MARCO, nx: 2, ny: 2 });
    }
  }
}
