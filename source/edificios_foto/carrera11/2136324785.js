export const medidas = { ancho: 16.2, fondo: 31.6, alto: 16.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb0694a, BR2 = 0xa35f43, CO = 0xc9c2b5, WH = 0xe4e1d8, DK = 0x2b2b2c, ME = 0xd5d6d3;
  const GL = 0x4d5a60, GC = 0xa9adab, RO = 0x8f8a82;
  const X0 = 0.1, X1 = 16.1;

  // box that also closes its underside (visible from the street)
  const vol = (x0, x1, y0, y1, z0, z1, m, c) => {
    caja(x0, x1, y0, y1, z0, z1, m, c);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], m, c);
  };

  // ---------- MASSING ----------
  // ground floor, set back, with garage bays on the right
  caja(X0, 10.7, 0, 2.2, 1.6, 14.1, 'liso', WH);
  caja(10.7, X1, 0, 2.2, 5.2, 14.1, 'concreto', 0x55534f);
  // upper body of the front block
  vol(X0, X1, 2.2, 12.7, 0.7, 14.1, 'ladrillo', BR);
  // penthouse, set back
  caja(X0, X1, 12.7, 15.7, 3.0, 14.1, 'ladrillo', BR);
  // connector between the two light wells
  caja(6.4, 14.0, 0, 15.0, 14.1, 19.2, 'ladrillo', BR2);
  // rear block
  caja(X0, X1, 0, 15.7, 19.2, 31.45, 'ladrillo', BR);

  // ---------- MAIN FACADE, UPPER FLOORS ----------
  const zL = -0.25, zR = 0.0, zw = 0.7;
  const sill = [3.0, 5.7, 8.35, 10.95];
  const head = [4.75, 7.4, 10.05, 12.5];
  const base = [2.2, 4.75, 7.4, 10.05];

  // blank brick panel at the left and the narrow brick return
  vol(X0, 3.4, 2.2, 12.5, zL, zw, 'ladrillo', BR);
  vol(6.95, 7.3, 2.2, 12.5, zL, zw, 'ladrillo', BR);
  // right end pier
  vol(15.8, X1, 2.2, 12.5, zR, zw, 'liso', WH);

  for (let i = 0; i < 4; i++) {
    // brick spandrels
    vol(3.4, 6.95, base[i], sill[i], zL, zw, 'ladrillo', BR);
    vol(8.3, 15.8, base[i], sill[i], zR, zw, 'ladrillo', BR);
    // pale slab edges
    vol(X0, 7.34, base[i] - 0.06, base[i] + 0.08, zL - 0.05, zw, 'concreto', CO);
    vol(8.26, X1, base[i] - 0.06, base[i] + 0.08, zR - 0.05, zw, 'concreto', CO);
    // sills
    caja(3.4, 6.95, sill[i], sill[i] + 0.05, zL - 0.03, zw, 'concreto', CO);
    caja(8.3, 15.8, sill[i], sill[i] + 0.05, zR - 0.03, zw, 'concreto', CO);
    // recessed slab in the joint
    vol(7.3, 8.3, base[i], base[i] + 0.3, 0.45, zw, 'concreto', CO);

    const g = i === 0 ? GC : GL;
    // left bay
    ventana('frente', 3.45, 6.9, sill[i] + 0.06, head[i] - 0.07, 0.35, {vidrio: g, marco: ME, grosor: 0.07, nx: 4, ny: 1});
    caja(3.4, 6.95, sill[i] + 0.05, head[i] - 0.06, 0.36, zw, 'liso', WH);
    // right bay: long ribbon in two groups
    caja(8.3, 15.8, sill[i] + 0.05, head[i] - 0.06, 0.46, zw, 'liso', WH);
    ventana('frente', 8.4, 9.75, sill[i] + 0.06, head[i] - 0.07, 0.45, {vidrio: g, marco: ME, nx: i === 0 ? 3 : 2, ny: 1});
    ventana('frente', 9.85, 15.7, sill[i] + 0.06, head[i] - 0.07, 0.45, {vidrio: g, marco: ME, nx: i === 0 ? 8 : 4, ny: 1});
    // low safety rail in front of the wide panes
    if (i > 0) {
      caja(8.3, 15.8, sill[i] + 0.42, sill[i] + 0.46, 0.33, 0.37, 'metal', ME);
      for (let k = 0; k <= 5; k++) {
        const x = 8.35 + k * 1.47;
        caja(x, x + 0.04, sill[i], sill[i] + 0.44, 0.33, 0.37, 'metal', ME);
      }
    }
    // narrow glazing in the recessed joint
    ventana('frente', 7.75, 8.2, sill[i], head[i] - 0.1, zw, {vidrio: GL, marco: ME, grosor: 0.05});
  }
  // white column running down the joint
  caja(7.34, 7.66, 0, 12.5, 0.3, 1.6, 'liso', WH);

  // continuous brick parapet
  vol(X0, X1, 12.5, 13.65, zL, 0.7, 'ladrillo', BR);
  vol(X0, X1, 12.44, 12.56, zL - 0.05, 0.7, 'concreto', CO);
  caja(X0, X1, 13.65, 13.75, zL - 0.05, 0.75, 'concreto', CO);
  baranda('frente', X0 + 0.1, X1 - 0.1, 13.75, 0.2, {alto: 0.6, color: ME, cada: 0.8});
  caja(X0, X0 + 0.2, 12.7, 13.7, 0.7, 3.0, 'ladrillo', BR);
  caja(X1 - 0.2, X1, 12.7, 13.7, 0.7, 3.0, 'ladrillo', BR);
  techo(X0 + 0.2, X1 - 0.2, 0.7, 3.0, 12.72, 'concreto', RO);

  // ---------- PENTHOUSE: SLOPED GLAZING ----------
  const a = 1.6, b = 14.9, yb = 12.72, yt = 15.1, zb = 1.8, zt = 2.7;
  inclinado(a, b, yb, zb, yt, zt, 'vidrio', 0x71828a);
  techo(a, b, zt, 3.0, yt, 'metal', ME);
  for (const x of [a, b]) {
    cuad([x, yb, zb], [x, yb, 3.0], [x, yt, 3.0], [x, yt, zt], 'vidrio', 0x71828a);
  }
  for (let k = 0; k <= 10; k++) {
    const x = a + (b - a - 0.07) * k / 10;
    cuad([x, yb, zb - 0.03], [x + 0.07, yb, zb - 0.03], [x + 0.07, yt, zt - 0.03], [x, yt, zt - 0.03], 'metal', ME);
  }
  for (const t of [0.5, 0.96]) {
    const y = yb + (yt - yb) * t, z = zb + (zt - zb) * t - 0.04;
    cuad([a, y, z], [b, y, z], [b, y + 0.09, z + 0.034], [a, y + 0.09, z + 0.034], 'metal', ME);
  }
  vol(X0, X1, 15.6, 15.8, 2.85, 3.2, 'concreto', CO);

  // ---------- GROUND FLOOR ----------
  // brick planter on the left
  caja(X0, 6.9, 0, 0.45, 0.35, 1.6, 'ladrillo', BR2);
  caja(X0 + 0.12, 6.78, 0.45, 0.5, 0.47, 1.6, 'liso', 0x4c5a35);
  caja(X0, 2.6, 0.45, 2.2, 1.5, 1.6, 'ladrillo', BR);
  ventana('frente', 2.9, 6.8, 0.75, 2.0, 1.6, {vidrio: GL, marco: ME, nx: 5, ny: 1});
  // entrance door
  caja(7.66, 8.75, 0, 0.12, 0.9, 1.6, 'concreto', CO);
  ventana('frente', 7.72, 8.65, 0.12, 2.1, 1.6, {vidrio: 0x2f383c, marco: 0x3a3a3a, nx: 2, ny: 1});
  // pale panelled wall
  rejilla(8.9, 10.5, 0.3, 2.0, 3, 2, (p, q, r, s) => {
    caja(p, q, r, s, 1.54, 1.6, 'liso', 0xd3d1ca);
  }, {margenX: 0.05, margenY: 0.05});
  // garage bays
  for (const x of [10.7, 13.2, 15.8]) {
    caja(x, x + 0.3, 0, 2.2, 0.75, 5.2, 'liso', WH);
  }
  for (const g of [[11.0, 13.2], [13.5, 15.8]]) {
    pano('frente', g[0], g[1], 0, 2.2, 5.18, 'liso', DK);
    caja(g[0], g[1], 1.95, 2.2, 1.0, 1.2, 'concreto', CO);
    caja(g[0], g[1], 0, 1.9, 4.6, 4.66, 'metal', 0x5b5d5e);
    for (let k = 1; k < 5; k++) {
      caja(g[0], g[1], k * 0.38, k * 0.38 + 0.03, 4.57, 4.6, 'metal', 0x3e4041);
    }
  }

  // ---------- LIGHT WELLS ----------
  for (let f = 0; f < 5; f++) {
    const y = 3.2 + f * 2.6;
    ventana('fondo', 1.2, 3.0, y, y + 1.4, 14.1, {vidrio: GL, marco: ME, nx: 2});
    ventana('fondo', 3.9, 5.7, y, y + 1.4, 14.1, {vidrio: GL, marco: ME, nx: 2});
    ventana('frente', 1.2, 3.0, y, y + 1.4, 19.2, {vidrio: GL, marco: ME, nx: 2});
    ventana('frente', 3.9, 5.7, y, y + 1.4, 19.2, {vidrio: GL, marco: ME, nx: 2});
    if (f < 4) {
      ventana('izq', 15.6, 17.6, y, y + 1.3, 6.4, {vidrio: GL, marco: ME, nx: 2});
      ventana('der', 15.6, 17.4, y, y + 1.3, 14.0, {vidrio: GL, marco: ME, nx: 2});
    }
  }

  // ---------- REAR FACADE ----------
  for (let f = 0; f < 6; f++) {
    const y = f === 0 ? 0.7 : 3.1 + (f - 1) * 2.62;
    const h = f === 0 ? 1.2 : 1.6;
    for (const w of [[1.0, 4.2], [4.9, 7.6], [8.6, 11.3], [12.0, 15.2]]) {
      ventana('fondo', w[0], w[1], y, y + h, 31.45, {vidrio: GL, marco: ME, nx: 3});
    }
    if (f > 0) caja(X0, X1, y - 0.85, y - 0.7, 31.45, 31.55, 'concreto', CO);
  }

  // ---------- SIDE PARTY WALLS: slab lines ----------
  for (let i = 1; i < 5; i++) {
    const y = 2.2 + (i - 1) * 2.62;
    pano('izq', 0.7, 14.1, y, y + 0.14, X0 - 0.01, 'concreto', CO);
    pano('der', 0.7, 14.1, y, y + 0.14, X1 + 0.01, 'concreto', CO);
    pano('izq', 19.2, 31.4, y, y + 0.14, X0 - 0.01, 'concreto', CO);
    pano('der', 19.2, 31.4, y, y + 0.14, X1 + 0.01, 'concreto', CO);
  }

  // ---------- ROOFS ----------
  const cubierta = (x0, x1, z0, z1, y) => {
    techo(x0, x1, z0, z1, y + 0.02, 'concreto', RO);
    caja(x0, x1, y, y + 0.3, z0, z0 + 0.18, 'concreto', CO);
    caja(x0, x1, y, y + 0.3, z1 - 0.18, z1, 'concreto', CO);
    caja(x0, x0 + 0.18, y, y + 0.3, z0 + 0.18, z1 - 0.18, 'concreto', CO);
    caja(x1 - 0.18, x1, y, y + 0.3, z0 + 0.18, z1 - 0.18, 'concreto', CO);
  };
  cubierta(X0, X1, 3.2, 14.1, 15.7);
  cubierta(X0, X1, 19.2, 31.45, 15.7);
  techo(6.4, 14.0, 14.1, 19.2, 15.02, 'concreto', RO);
  // stair and lift head over the connector
  caja(8.0, 12.0, 15.0, 16.7, 14.6, 18.6, 'ladrillo', BR2);
  caja(7.9, 12.1, 16.7, 16.8, 14.5, 18.7, 'concreto', CO);
  // skylights
  for (const x of [3.5, 11.0]) {
    caja(x, x + 1.8, 15.7, 16.0, 8.0, 9.8, 'metal', ME);
    techo(x + 0.1, x + 1.7, 8.1, 9.7, 16.02, 'vidrio', 0x71828a);
  }
}
