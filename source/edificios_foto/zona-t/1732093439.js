export const medidas = { ancho: 29.4, fondo: 29.8, alto: 19.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8684c, BR2 = 0xb67b5d, TRIM = 0xc08a6c, DARK = 0x35343a, SOF = 0x4a4643;
  const GL = 0x3b4750, MK = 0x3a332f, WHITE = 0xd4d6d4, GREY = 0x8b867e;
  const H = 2.75, N = 6, TOP = 16.9;
  const op = { vidrio: GL, marco: MK, nx: 2 };
  const op1 = { vidrio: GL, marco: MK, nx: 1 };

  // ---------- main volumes ----------
  caja(8, 26.7, 0, TOP, 0.3, 29.6, 'ladrillo', BR);
  caja(1.8, 8, 0, TOP, 5.7, 29.6, 'ladrillo', BR);
  // corner towers of the main facade
  caja(8, 11.2, 0, TOP, 0, 0.3, 'ladrillo', BR);
  caja(23.5, 26.7, 0, TOP, 0, 0.3, 'ladrillo', BR);

  // horizontal mouldings and stepped cornice
  function anillo(y0, y1, s, col) {
    caja(8 - s, 26.7 + s, y0, y1, 0.3 - s, 29.6 + s, 'liso', col);
    caja(1.8 - s, 8, y0, y1, 5.7 - s, 29.6 + s, 'liso', col);
    caja(8 - s, 11.2 + s, y0, y1, -s, 0.3, 'liso', col);
    caja(23.5 - s, 26.7 + s, y0, y1, -s, 0.3, 'liso', col);
  }
  anillo(0, 0.5, 0.05, GREY);
  for (let f = 1; f < N; f++) anillo(f * H - 0.1, f * H + 0.08, 0.06, TRIM);
  anillo(16.2, 16.42, 0.08, TRIM);
  anillo(16.55, 16.9, 0.13, BR2);

  // ---------- curved balconies ----------
  // wall plane xw, direction dir (+1 right, -1 left), centre zc, half width hw, depth d
  function curva(xw, dir, zc, hw, d, y0, y1, mat, col, seg) {
    for (let i = 0; i < seg; i++) {
      const t0 = Math.PI * i / seg, t1 = Math.PI * (i + 1) / seg;
      const za = zc - hw * Math.cos(t0), zb = zc - hw * Math.cos(t1);
      const xa = xw + dir * d * Math.sin(t0), xb = xw + dir * d * Math.sin(t1);
      cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], mat, col);
    }
  }
  function losa(xw, dir, zc, hw, d, y, col, seg) {
    const xi = xw - dir * 0.05;
    for (let i = 0; i < seg; i++) {
      const t0 = Math.PI * i / seg, t1 = Math.PI * (i + 1) / seg;
      const za = zc - hw * Math.cos(t0), zb = zc - hw * Math.cos(t1);
      const xa = xw + dir * d * Math.sin(t0), xb = xw + dir * d * Math.sin(t1);
      cuad([xi, y, za], [xi, y, zb], [xb, y, zb], [xa, y, za], 'liso', col);
    }
  }
  function borde(xw, dir, zc, hw, d, y, w, col, seg) {
    for (let i = 0; i < seg; i++) {
      const t0 = Math.PI * i / seg, t1 = Math.PI * (i + 1) / seg;
      const p = (t, k) => [xw + dir * (d - k) * Math.sin(t), y, zc - (hw - k) * Math.cos(t)];
      cuad(p(t0, 0), p(t1, 0), p(t1, w), p(t0, w), 'liso', col);
    }
  }
  function torreBalcones(cara, xw, dir, zc, hw, d) {
    const S = 12;
    for (let f = 1; f < N; f++) {
      const y = f * H;
      // brick parapet with a lighter base and coping
      losa(xw, dir, zc, hw - 0.06, d - 0.06, y - 0.3, TRIM, S);
      losa(xw, dir, zc, hw - 0.1, d - 0.1, y, GREY, S);
      curva(xw, dir, zc, hw - 0.06, d - 0.06, y - 0.3, y - 0.05, 'liso', TRIM, S);
      curva(xw, dir, zc, hw - 0.1, d - 0.1, y - 0.05, y + 0.8, 'ladrillo', BR2, S);
      curva(xw, dir, zc, hw, d, y + 0.8, y + 0.97, 'liso', TRIM, S);
      borde(xw, dir, zc, hw, d, y + 0.97, 0.25, TRIM, S);
      borde(xw, dir, zc, hw, d, y + 0.8, 0.25, TRIM, S);
      // sliding doors behind
      ventana(cara, zc - hw + 0.45, zc + hw - 0.45, y + 0.05, y + 2.3, xw,
        { vidrio: 0x2b343b, marco: MK, nx: 4 });
    }
    // ground floor window under the balconies
    ventana(cara, zc - hw + 0.6, zc + hw - 0.6, 0.8, 2.25, xw, { vidrio: GL, marco: MK, nx: 4 });
    // stepped rounded cornice at the top
    losa(xw, dir, zc, hw - 0.2, d - 0.2, 16.0, SOF, S);
    curva(xw, dir, zc, hw - 0.2, d - 0.2, 16.0, 16.3, 'ladrillo', BR2, S);
    losa(xw, dir, zc, hw - 0.1, d - 0.1, 16.3, TRIM, S);
    curva(xw, dir, zc, hw - 0.1, d - 0.1, 16.3, 16.55, 'liso', TRIM, S);
    losa(xw, dir, zc, hw, d, 16.55, TRIM, S);
    curva(xw, dir, zc, hw, d, 16.55, 16.85, 'liso', BR2, S);
    losa(xw, dir, zc, hw, d, 16.85, TRIM, S);
  }
  torreBalcones('der', 26.7, 1, 13.2, 3.1, 2.1);
  torreBalcones('der', 26.7, 1, 20.8, 2.5, 1.8);
  torreBalcones('izq', 1.8, -1, 14.2, 2.6, 1.2);

  // brick piers flanking the right-hand balconies
  for (const z of [9.55, 16.9, 23.5]) {
    caja(26.7, 27.0, 0, 16.55, z, z + 0.5, 'ladrillo', BR2);
  }

  // ---------- windows, floor by floor ----------
  for (let f = 0; f < N; f++) {
    const y = f * H, a = y + 0.8, b = y + 2.3;

    // right side
    const der = [[1.5, 3.3], [5.6, 7.6], [25.0, 26.4], [27.2, 28.6]];
    for (const [z0, z1] of der) {
      ventana('der', z0, z1, a, b, 26.7, op);
      caja(26.7, 26.84, a - 0.14, a - 0.02, z0 - 0.1, z1 + 0.1, 'liso', TRIM);
    }

    // left side
    for (const [z0, z1] of [[7.2, 8.8], [19.0, 20.8], [22.6, 24.4], [26.2, 28.0]]) {
      ventana('izq', z0, z1, a, b, 1.8, op);
    }
    ventana('izq', 2.0, 3.8, a, b, 8, op);

    // set-back left wing, facing the street
    ventana('frente', 2.6, 4.4, a, b, 5.7, op);
    ventana('frente', 5.4, 7.2, a, b, 5.7, op);

    // back
    rejilla(2.4, 26.2, a, b, 7, 1, (x0, x1, y0, y1) => {
      ventana('fondo', x0, x1, y0, y1, 29.6, op);
    }, { margenX: 0.75, margenY: 0 });

    // main facade: corner towers
    ventana('frente', 8.7, 10.5, a, b, 0, op);
    ventana('frente', 24.2, 26.0, a, b, 0, op);
    caja(8.6, 10.6, a - 0.14, a - 0.02, -0.12, 0, 'liso', TRIM);
    caja(24.1, 26.1, a - 0.14, a - 0.02, -0.12, 0, 'liso', TRIM);

    // main facade: central section
    if (f > 0) {
      ventana('frente', 11.9, 13.7, a, b, 0.3, op);
      ventana('frente', 21.0, 22.8, a, b, 0.3, op);
      ventana('frente', 14.7, 17.1, y + 0.1, b, 0.3, { vidrio: GL, marco: MK, nx: 3 });
      ventana('frente', 17.6, 20.0, y + 0.1, b, 0.3, { vidrio: GL, marco: MK, nx: 3 });
      caja(14.4, 20.3, y - 0.2, y + 0.06, -0.6, 0.3, 'liso', TRIM);
      caja(14.4, 20.3, y + 0.06, y + 0.8, -0.6, -0.45, 'ladrillo', BR2);
      caja(14.4, 14.55, y + 0.06, y + 0.8, -0.45, 0.3, 'ladrillo', BR2);
      caja(20.15, 20.3, y + 0.06, y + 0.8, -0.45, 0.3, 'ladrillo', BR2);
      caja(14.35, 20.35, y + 0.8, y + 0.92, -0.65, -0.4, 'liso', TRIM);
    }
  }

  // ---------- ground floor on the street ----------
  ventana('frente', 11.9, 13.7, 0.8, 2.3, 0.3, op);
  ventana('frente', 14.9, 17.5, 0.05, 2.35, 0.3, { vidrio: GL, marco: MK, nx: 3, grosor: 0.09 });
  caja(18.4, 22.9, 0, 2.4, 0.2, 0.3, 'metal', WHITE);
  for (let i = 1; i < 6; i++) {
    const x = 18.4 + i * 0.75;
    caja(x - 0.02, x + 0.02, 0.05, 2.38, 0.17, 0.2, 'metal', 0x9a9d9c);
  }
  for (let i = 1; i < 4; i++) {
    caja(18.4, 22.9, i * 0.6 - 0.015, i * 0.6 + 0.015, 0.17, 0.2, 'metal', 0x9a9d9c);
  }

  // ---------- dark, low-pitched roof with wide eaves ----------
  function cubierta(x0, x1, z0, z1, y0, y1, r) {
    caja(x0, x1, y0 - 0.2, y0, z0, z1, 'metal', DARK);
    const A = [x0, y0, z0], B = [x1, y0, z0], C = [x1, y0, z1], D = [x0, y0, z1];
    const a = [x0 + r, y1, z0 + r], b = [x1 - r, y1, z0 + r];
    const c = [x1 - r, y1, z1 - r], d = [x0 + r, y1, z1 - r];
    cuad(A, B, b, a, 'metal', DARK);
    cuad(B, C, c, b, 'metal', DARK);
    cuad(C, D, d, c, 'metal', DARK);
    cuad(D, A, a, d, 'metal', DARK);
    techo(x0 + r, x1 - r, z0 + r, z1 - r, y1, 'metal', 0x45444a);
  }
  cubierta(7.6, 27.1, -0.8, 29.75, 17.1, 18.3, 5);
  cubierta(1.65, 8.2, 5.6, 29.75, 17.08, 17.7, 2.4);

  // exposed rafters below the front eave
  for (let i = 0; i <= 18; i++) {
    const x = 8.05 + i * 1.03;
    caja(x - 0.05, x + 0.05, 16.72, 16.9, -0.7, 0.3, 'metal', SOF);
  }

  // rooftop elements
  caja(13, 16, 18.2, 18.9, 19, 22, 'ladrillo', BR);
  caja(12.9, 16.1, 18.9, 19.0, 18.9, 22.1, 'liso', TRIM);
  caja(20.0, 20.07, 18.2, 19.3, 9.0, 9.07, 'metal', 0x777777);
}
