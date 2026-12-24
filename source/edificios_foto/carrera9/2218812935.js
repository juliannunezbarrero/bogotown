export const medidas = { ancho: 35.3, fondo: 88.6, alto: 16.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb37f69, BR2 = 0x9c6652, CO = 0xb7b7a9, CO2 = 0xcac8bd, FR = 0x2b2927, RAIL = 0x2f2b2a, ROOF = 0x8d8a84;
  const GL = [0xdfe4e4, 0x8c9fae, 0xc9d1d3, 0x5f7284, 0xe6e8e5, 0x75889a, 0xb4bfc4];
  const L = 0.1, R = 35.2, CX = 17.65, ZB = 20, WX0 = 0.8, WX1 = 21.5, ZF = 88.5;
  const base = [0.15, 2.9, 5.65, 8.4], TOP = 11.15;
  const g = (i) => GL[((i % 7) + 7) % 7];

  function cil(cx, cz, r, y0, y1, mat, col) {
    const n = 8, p = [];
    for (let i = 0; i < n; i++) {
      const a = (i + 0.5) * Math.PI * 2 / n;
      p.push([cx + r * Math.cos(a), cz + r * Math.sin(a)]);
    }
    for (let i = 0; i < n; i++) {
      const a = p[i], b = p[(i + 1) % n];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    for (const k of [0, 2, 4]) {
      const a = p[k], b = p[k + 1], c = p[k + 2], d = p[(k + 3) % n];
      if (k !== 2) cuad([a[0], y1, a[1]], [b[0], y1, b[1]], [c[0], y1, c[1]], [d[0], y1, d[1]], mat, col);
    }
  }
  // x range at distance a..b from the facade axis, on side s
  const m = (s, a, b) => s > 0 ? [CX + a, CX + b] : [CX - b, CX - a];
  // window with a narrow opening casement at one end
  function vent2(cara, a0, a1, y0, y1, p, col, der) {
    const w = Math.min(0.5, (a1 - a0) * 0.33);
    if (der) {
      ventana(cara, a0, a1 - w, y0, y1, p, { vidrio: col, marco: FR });
      ventana(cara, a1 - w, a1, y0, y1, p, { vidrio: col, marco: FR, ny: 2 });
    } else {
      ventana(cara, a0 + w, a1, y0, y1, p, { vidrio: col, marco: FR });
      ventana(cara, a0, a0 + w, y0, y1, p, { vidrio: col, marco: FR, ny: 2 });
    }
  }
  // light flat window for the walls far from the street: dark frame panel + glass panes
  function vplana(cara, a0, a1, y0, y1, p, col, nx) {
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1, e = 0.07;
    pano(cara, a0, a1, y0, y1, p + s * 0.02, 'metal', FR);
    const w = (a1 - a0 - e) / nx;
    for (let i = 0; i < nx; i++) {
      pano(cara, a0 + e + i * w, a0 + (i + 1) * w, y0 + e, y1 - e, p + s * 0.04, 'vidrio', col);
    }
  }
  // horizontal-bar railings (paso 0 = bars only, no posts)
  function railX(x0, x1, z, y, h, n, paso) {
    if (paso > 0) {
      const k = Math.max(1, Math.round((x1 - x0) / paso));
      for (let i = 0; i <= k; i++) {
        const x = x0 + (x1 - x0 - 0.05) * i / k;
        caja(x, x + 0.05, y, y + h, z, z + 0.05, 'metal', RAIL);
      }
    }
    for (let i = 1; i <= n; i++) caja(x0, x1, y + h * i / n - 0.05, y + h * i / n, z, z + 0.05, 'metal', RAIL);
  }
  function railZ(z0, z1, x, y, h, n, paso) {
    if (paso > 0) {
      const k = Math.max(1, Math.round((z1 - z0) / paso));
      for (let i = 0; i <= k; i++) {
        const z = z0 + (z1 - z0 - 0.05) * i / k;
        caja(x, x + 0.05, y, y + h, z, z + 0.05, 'metal', RAIL);
      }
    }
    for (let i = 1; i <= n; i++) caja(x, x + 0.05, y + h * i / n - 0.05, y + h * i / n, z0, z1, 'metal', RAIL);
  }

  // ---------- MASSING ----------
  const LG = 2.9, LZ = 2.6; // corner loggias
  caja(L + LG, R - LG, 0, TOP, 0, LZ, 'ladrillo', BR);
  caja(L, R, 0, TOP, LZ, ZB, 'ladrillo', BR);
  caja(WX0, WX1, 0, TOP, ZB, ZF, 'ladrillo', BR);
  techo(L, R, LZ, ZB, TOP + 0.01, 'concreto', ROOF);
  techo(L + LG, R - LG, 0, LZ, TOP + 0.01, 'concreto', ROOF);
  techo(WX0, WX1, ZB, ZF, TOP + 0.01, 'concreto', ROOF);

  // parapet and dark brick cornice
  const PY = 11.42;
  caja(L, R, TOP - 0.12, PY, -0.08, 0.2, 'ladrillo', BR2);
  caja(L, L + 0.25, TOP - 0.1, PY, 0.2, ZB, 'ladrillo', BR2);
  caja(R - 0.25, R, TOP - 0.1, PY, 0.2, ZB, 'ladrillo', BR2);
  caja(WX1, R, TOP, PY, ZB - 0.25, ZB, 'ladrillo', BR2);
  caja(WX0, WX0 + 0.25, TOP, PY, ZB, ZF, 'ladrillo', BR2);
  caja(WX1 - 0.25, WX1, TOP, PY, ZB, ZF, 'ladrillo', BR2);
  caja(WX0, WX1, TOP, PY, ZF - 0.25, ZF, 'ladrillo', BR2);
  railX(L, R, 0.02, PY, 0.6, 3, 2.5);
  railZ(0.1, ZB, L + 0.08, PY, 0.6, 2, 2.5);
  railZ(0.1, ZB, R - 0.15, PY, 0.6, 2, 2.5);
  railZ(ZB, ZF - 0.05, WX0 + 0.08, PY, 0.6, 2, 6);
  railZ(ZB, ZF - 0.05, WX1 - 0.15, PY, 0.6, 2, 6);

  // ---------- MAIN FACADE ----------
  for (const s of [-1, 1]) {
    for (let f = 0; f < 4; f++) {
      const b = base[f], y0 = b + 0.55, y1 = b + 2.3, q = f * 3 + (s > 0 ? 2 : 0);
      let r;
      // paired windows with concrete panel between
      r = m(s, 0.65, 1.92); vent2('frente', r[0], r[1], y0, y1, 0, g(q), s > 0);
      r = m(s, 1.92, 2.48); pano('frente', r[0], r[1], y0, y1, -0.025, 'concreto', CO);
      r = m(s, 2.48, 3.3); vent2('frente', r[0], r[1], y0, y1, 0, g(q + 4), s < 0);
      if (f === 3) { r = m(s, 0.65, 3.3); pano('frente', r[0], r[1], y1, y1 + 0.33, -0.025, 'concreto', CO); }
      // single window
      r = m(s, 4.25, 5.95); vent2('frente', r[0], r[1], y0, y1, 0, g(q + 1), s > 0);
      // window + balcony door
      r = m(s, 7.0, 8.15); vent2('frente', r[0], r[1], y0, y1, 0, g(q + 2), s < 0);
      r = m(s, 8.15, 8.45); pano('frente', r[0], r[1], y0, y1, -0.025, 'concreto', CO);
      r = m(s, 8.45, 9.85);
      ventana('frente', r[0], r[1], b + 0.2, y1, 0, { vidrio: g(q + 6), marco: FR, nx: 2 });
      if (f > 0) {
        r = m(s, 8.4, 10.3);
        caja(r[0], r[1], b - 0.45, b + 0.22, -0.9, 0, 'concreto', CO2);
        railX(r[0] + 0.04, r[1] - 0.04, -0.87, b + 0.22, 0.75, 4, 1.8);
        railZ(-0.82, 0, r[0] + 0.04, b + 0.22, 0.75, 4, 0);
        railZ(-0.82, 0, r[1] - 0.09, b + 0.22, 0.75, 4, 0);
      }
      // windows either side of the round column
      r = m(s, 10.8, 12.35); vent2('frente', r[0], r[1], y0, y1, 0, g(q + 3), s < 0);
      r = m(s, 12.75, 14.4); vent2('frente', r[0], r[1], y0, y1, 0, g(q + 5), s > 0);

      // corner loggia
      const x0 = s < 0 ? L : R - LG, x1 = x0 + LG;
      if (f > 0) caja(x0, x1, b - 0.4, b + 0.2, 0, LZ, 'concreto', CO2);
      else caja(x0, x1, 0, 0.2, 0, LZ, 'concreto', CO);
      ventana('frente', x0 + 0.35, x1 - 0.3, b + 0.2, y1, LZ, { vidrio: g(q + 1), marco: FR, nx: 3 });
      ventana(s < 0 ? 'izq' : 'der', 0.5, 2.2, b + 0.2, y1, s < 0 ? x1 : x0, { vidrio: g(q + 3), marco: FR, nx: 2 });
      railX(x0 + 0.04, x1, 0.04, b + 0.2, 0.8, 4, 1.4);
      railZ(0.09, LZ, s < 0 ? x0 + 0.04 : x1 - 0.09, b + 0.2, 0.8, 4, 1.3);
      if (f === 3) caja(x0 + 0.3, x1 - 0.3, b + 0.2, b + 0.95, 0.12, 0.5, 'liso', 0x5d6b3c);
    }
    // loggia lid, corner pillar, round column
    const x0 = s < 0 ? L : R - LG;
    caja(x0, x0 + LG, 10.7, TOP, 0, LZ, 'concreto', CO);
    cil(s < 0 ? L + 0.22 : R - 0.22, 0.22, 0.2, 0, 10.75, 'concreto', CO2);
    cil(CX + s * 12.55, -0.24, 0.25, 0, 10.95, 'concreto', CO);
    // projecting concrete planter crowning the balcony stack
    const c = m(s, 6.95, 10.15);
    caja(c[0], c[1], 10.78, 11.95, -0.95, 0.2, 'concreto', CO);
    railX(c[0] + 0.05, c[1] - 0.05, -0.9, 11.95, 0.45, 2, 1.6);
    railZ(-0.85, 0.2, c[0] + 0.05, 11.95, 0.45, 2, 0);
    railZ(-0.85, 0.2, c[1] - 0.1, 11.95, 0.45, 2, 0);
  }
  // entrance on the axis
  ventana('frente', CX - 0.55, CX + 0.55, 0.05, 2.35, 0, { vidrio: 0x5f7284, marco: FR, nx: 2 });
  caja(CX - 1.0, CX + 1.0, 2.5, 2.7, -1.1, 0, 'concreto', CO2);

  // ---------- PENTHOUSE, FRONT BLOCK ----------
  const PB = 17.5;
  function atico(x0, x1, z0, z1, y1) {
    caja(x0, x1, TOP, y1, z0, z1, 'ladrillo', BR);
    techo(x0 + 0.2, x1 - 0.2, z0 + 0.2, z1 - 0.2, y1 + 0.01, 'concreto', ROOF);
  }
  atico(CX - 14.2, CX - 10.4, 3.2, PB, 13.8);
  atico(CX - 10.4, CX - 6.2, 2.4, PB, 14.1);
  atico(CX - 6.2, CX - 2.1, 1.9, PB, 14.35);
  atico(CX - 2.1, CX + 1.9, 3.1, PB, 13.95);
  atico(CX + 1.9, CX + 6.3, 1.8, PB, 14.6);
  atico(CX + 6.3, CX + 10.6, 2.4, PB, 14.2);
  atico(CX + 10.6, CX + 14.2, 3.2, PB, 13.8);
  const pv = (a, b, y0, y1, z, c, nx) => ventana('frente', CX + a, CX + b, y0, y1, z, { vidrio: c, marco: FR, nx: nx || 1 });
  pv(-13.4, -11.4, 11.95, 13.4, 3.2, GL[1], 2);
  pv(-10.0, -8.9, 11.9, 13.5, 2.4, GL[0]);
  pv(-8.0, -6.7, 11.9, 13.5, 2.4, GL[3], 2);
  pv(-5.4, -2.7, 12.1, 13.6, 1.9, GL[1], 2);
  pv(-1.7, -0.45, 11.25, 13.4, 3.1, GL[5], 2);
  pv(0.15, 1.5, 11.25, 13.4, 3.1, GL[3], 2);
  pv(2.7, 5.3, 12.1, 13.6, 1.8, GL[3], 2);
  pv(7.1, 8.3, 11.9, 13.5, 2.4, GL[2]);
  pv(9.0, 10.2, 11.9, 13.5, 2.4, GL[1]);
  pv(11.4, 13.4, 11.95, 13.4, 3.2, GL[5], 2);
  // brick divider between the central terraces
  caja(CX - 0.4, CX - 0.1, TOP, 12.9, 0.2, 3.1, 'ladrillo', BR);
  // terrace planting boxes seen above the parapet
  caja(CX - 6.5, CX - 3.2, TOP, 11.85, 0.3, 0.75, 'liso', 0x66733f);
  caja(CX - 16.8, CX - 11.5, TOP, 11.95, 0.35, 0.85, 'liso', 0x5b6a3a);
  for (let i = 0; i < 3; i++) {
    const z0 = 4.6 + i * 4.3;
    ventana('izq', z0, z0 + 1.8, 11.95, 13.4, CX - 14.2, { vidrio: g(i), marco: FR, nx: 2 });
    ventana('der', z0, z0 + 1.8, 11.95, 13.4, CX + 14.2, { vidrio: g(i + 3), marco: FR, nx: 2 });
  }
  for (let i = 0; i < 3; i++) {
    const x0 = 22.6 + i * 3;
    vplana('fondo', x0, x0 + 1.6, 11.95, 13.4, PB, g(i + 1), 1);
  }

  // ---------- PENTHOUSE, REAR WING (stepped) ----------
  const seg = [
    [PB, 28, 3.0, 19.4, 14.0], [28, 39, 2.4, 20.0, 14.5], [39, 50, 3.4, 19.0, 13.9],
    [50, 62, 2.4, 20.0, 14.4], [62, 74, 3.2, 19.2, 14.0], [74, 86, 2.6, 19.8, 14.4]
  ];
  seg.forEach((t, i) => {
    atico(t[2], t[3], t[0], t[1], t[4]);
    const zs = i === 0 ? 21 : t[0] + 1.4;
    const n = i === 0 ? 2 : 3;
    for (let k = 0; k < n; k++) {
      const z0 = zs + k * 3.4;
      vplana('izq', z0, z0 + 1.7, 11.95, 13.5, t[2], g(i + k * 2), 1);
      vplana('der', z0, z0 + 1.7, 11.95, 13.5, t[3], g(i * 2 + k), 1);
    }
  });
  for (let i = 0; i < 4; i++) {
    const x0 = 4 + i * 3.9;
    vplana('fondo', x0, x0 + 1.8, 11.95, 13.5, 86, g(i + 2), 1);
  }

  // ---------- CHIMNEYS ----------
  function chimenea(x, z, n) {
    const w = 0.35 + n * 0.3;
    caja(x - w, x + w, TOP, 14.95, z - 0.45, z + 0.45, 'ladrillo', BR);
    for (let i = 0; i < n; i++) cil(x + (i - (n - 1) / 2) * 0.55, z, 0.22, 14.9, 16.25, 'metal', 0x3b3f45);
  }
  chimenea(CX - 13.2, 4.2, 2);
  chimenea(CX - 6.4, 3.0, 1);
  chimenea(CX + 6.5, 3.0, 1);
  chimenea(CX + 13.2, 4.2, 2);
  chimenea(3.6, 27.5, 2);
  chimenea(3.4, 50.5, 2);
  chimenea(3.6, 73.5, 1);
  chimenea(18.6, 39.5, 2);
  chimenea(18.6, 62.5, 2);

  // ---------- SIDES AND BACK ----------
  for (let f = 0; f < 4; f++) {
    const b = base[f], y0 = b + 0.55, y1 = b + 2.3;
    // front block sides
    for (let i = 0; i < 4; i++) {
      const z0 = 3.6 + i * 4.1;
      ventana('izq', z0, z0 + 1.9, y0, y1, L, { vidrio: g(i * 2 + f), marco: FR, nx: 2 });
      ventana('der', z0, z0 + 1.9, y0, y1, R, { vidrio: g(i * 3 + f), marco: FR, nx: 2 });
    }
    // back of the front block
    for (let i = 0; i < 3; i++) {
      const x0 = 23 + i * 4.1;
      vplana('fondo', x0, x0 + 1.9, y0, y1, ZB, g(i + f * 2), 1);
    }
    // long wing sides, a balcony stack every fifth bay
    for (let i = 0; i < 15; i++) {
      const z0 = 21.6 + i * 4.45, balc = i % 5 === 2;
      const yb = balc ? b + 0.2 : y0;
      vplana('izq', z0, z0 + 1.9, yb, y1, WX0, g(i * 3 + f * 2), 2);
      vplana('der', z0, z0 + 1.9, yb, y1, WX1, g(i * 2 + f * 3), 2);
      if (balc && f > 0) {
        const a = z0 - 0.15, c = z0 + 2.05;
        caja(0.05, WX0, b - 0.45, b + 0.2, a, c, 'concreto', CO2);
        railZ(a, c, 0.08, b + 0.2, 0.75, 2, 2.2);
        railX(0.08, WX0, a, b + 0.2, 0.75, 2, 0);
        railX(0.08, WX0, c - 0.05, b + 0.2, 0.75, 2, 0);
        caja(WX1, WX1 + 0.8, b - 0.45, b + 0.2, a, c, 'concreto', CO2);
        railZ(a, c, WX1 + 0.72, b + 0.2, 0.75, 2, 2.2);
        railX(WX1, WX1 + 0.77, a, b + 0.2, 0.75, 2, 0);
        railX(WX1, WX1 + 0.77, c - 0.05, b + 0.2, 0.75, 2, 0);
      }
    }
    // back of the wing
    for (let i = 0; i < 5; i++) {
      const x0 = 2.1 + i * 4;
      vplana('fondo', x0, x0 + 1.9, y0, y1, ZF, g(i * 2 + f), 1);
    }
  }
}
