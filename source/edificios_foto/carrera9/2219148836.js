export const medidas = { ancho: 41.2, fondo: 18.7, alto: 24.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CLAD = 0x3a3432, CLAD2 = 0x453e3b, JUNTA = 0x1d1a19, NEGRO = 0x121316;
  const BLIND = 0xc3cfcb, CONC = 0x8d8a84;
  const XR = 41.1, ZB = 18.6;
  const Y1 = 4.2, H = 3.3, YT = Y1 + 5 * H; // YT = 20.7

  // ---------- GROUND FLOOR (recessed under the upper volume) ----------
  const G = 1.2, YS = 3.4;
  caja(1.2, 31.6, 0, YS, G, ZB, 'liso', 0x2e2927);
  caja(36.6, XR, 0, YS, G, ZB, 'liso', 0x2e2927);
  caja(31.6, 36.6, 0, YS, 8, ZB, 'liso', 0x4a4540);
  // slab and fascia
  caja(0.4, XR, YS, Y1, 0.35, ZB, 'liso', CLAD);
  caja(2.6, XR, 3.62, Y1 - 0.06, 0, 0.4, 'liso', CLAD2);
  caja(2.6, XR, Y1 - 0.06, Y1 + 0.06, -0.07, 0.4, 'liso', NEGRO);
  for (let x = 5; x < 41; x += 2.4) pano('frente', x, x + 0.025, 3.62, Y1 - 0.06, -0.01, 'liso', JUNTA);

  // wall cladding joints
  for (const x of [1.9, 2.8, 9.9, 10.7, 16.4, 20.9, 22.2, 23.4])
    pano('frente', x, x + 0.025, 0, YS, G - 0.012, 'liso', JUNTA);
  for (const y of [0.9, 1.8, 2.7]) {
    pano('frente', 1.2, 3.0, y, y + 0.025, G - 0.012, 'liso', JUNTA);
    pano('frente', 20.2, 24.2, y, y + 0.025, G - 0.012, 'liso', JUNTA);
  }

  // shopfront 1
  caja(3.0, 9.7, 0, 0.3, G - 0.2, G, 'liso', NEGRO);
  pano('frente', 3.0, 9.7, 0.3, 3.35, G - 0.015, 'liso', NEGRO);
  ventana('frente', 3.15, 4.65, 0.35, 3.25, G - 0.02, {vidrio: BLIND, marco: 0x1a1a1c});
  ventana('frente', 4.65, 6.9, 0.35, 3.25, G - 0.02, {vidrio: BLIND, marco: 0x1a1a1c});
  ventana('frente', 6.9, 9.3, 1.6, 3.25, G - 0.02, {vidrio: BLIND, marco: 0x1a1a1c, nx: 2});
  ventana('frente', 6.9, 9.3, 0.35, 1.6, G - 0.02, {vidrio: 0x1c2224, marco: 0x1a1a1c});
  pano('frente', 3.25, 6.8, 1.55, 1.62, G - 0.05, 'liso', 0x8b9693);

  // shopfront 2, with the red sale banner
  caja(10.9, 16.2, 0, 0.3, G - 0.2, G, 'liso', NEGRO);
  pano('frente', 10.9, 16.2, 0.3, 3.35, G - 0.015, 'liso', NEGRO);
  ventana('frente', 11.05, 15.8, 0.35, 3.25, G - 0.02, {vidrio: BLIND, marco: 0x1a1a1c, nx: 3});
  aviso('frente', 11.15, 15.7, 2.68, 3.18, G - 0.11, 'ULTIMAS DOS OFICINAS', {fondo: 0x9c2f30, tinta: 0xe8dedb});
  aviso('frente', 11.15, 15.7, 2.3, 2.68, G - 0.11, 'EN VENTA Y RENTA 80M2 PISO 4', {fondo: 0x9c2f30, tinta: 0xe8dedb});
  aviso('frente', 11.15, 15.7, 1.96, 2.3, G - 0.11, '115 M2 PISO 6', {fondo: 0x9c2f30, tinta: 0xe8dedb});
  aviso('frente', 11.15, 15.7, 1.68, 1.96, G - 0.11, '312 323 6553 - info@residere.com', {fondo: 0x2b2e31, tinta: 0xe8e8e8});
  // side returns that tie the banner to the wall
  caja(11.1, 11.15, 1.68, 3.18, G - 0.11, G, 'liso', 0x2b2e31);
  caja(15.7, 15.75, 1.68, 3.18, G - 0.11, G, 'liso', 0x2b2e31);

  // entrance: dark glazed doors, portal and dark stone platform
  caja(15.9, 24.2, 0, 0.14, 0.1, G, 'liso', 0x232425);
  caja(16.8, 23.0, 0, 0.07, -0.3, 0.1, 'liso', 0x2b2c2d);
  pano('frente', 16.9, 20.2, 0.14, 3.35, G - 0.015, 'liso', 0x0d0e10);
  ventana('frente', 17.05, 18.1, 0.16, 3.2, G - 0.02, {vidrio: 0x20272b, marco: NEGRO});
  ventana('frente', 18.1, 20.05, 0.16, 2.6, G - 0.02, {vidrio: 0x20272b, marco: NEGRO, nx: 2});
  ventana('frente', 18.1, 20.05, 2.6, 3.2, G - 0.02, {vidrio: 0x20272b, marco: NEGRO});
  caja(16.75, 16.9, 0, YS, G - 0.35, G, 'liso', CLAD);
  caja(20.2, 20.35, 0, YS, G - 0.35, G, 'liso', CLAD);

  // red logo sign beside the garage
  caja(22.75, 24.05, 1.85, 2.5, G - 0.08, G, 'liso', 0x8f2428);
  aviso('frente', 22.75, 24.05, 1.85, 2.5, G - 0.09, 'CENTRE', {fondo: 0xa02a2e, tinta: 0x1a1010});

  // garage louvred shutters
  const persiana = (a, b) => {
    pano('frente', a, b, 0.05, 3.3, G - 0.02, 'metal', 0x1b1c1f);
    for (let k = 0; k < 20; k++) {
      const y = 0.12 + k * 0.16;
      pano('frente', a, b, y, y + 0.05, G - 0.035, 'metal', 0x2d2e32);
    }
  };
  persiana(24.3, 27.0);
  persiana(27.04, 31.55);
  persiana(36.65, 38.4);
  persiana(39.75, 41.05);
  caja(31.5, 31.62, 0, YS, G - 0.08, G + 0.1, 'metal', 0x6f7173);
  caja(38.4, 39.7, 0, YS, 0.5, G + 0.1, 'concreto', 0xa39f93);

  // open garage bay
  caja(31.6, 32.2, 0, YS, 2.2, 8, 'liso', 0x1f1c1b);
  caja(35.2, 36.6, 0, YS, 3.5, 8, 'liso', 0x1a1919);
  techo(31.6, 36.6, 1.2, 8, 0.03, 'concreto', 0x55524c);
  pano('frente', 32.2, 35.2, 0.05, 1.0, 7.98, 'liso', 0x6d6860);
  pano('frente', 32.2, 35.2, 2.3, 2.42, 7.97, 'liso', 0xe6dfc8);
  pano('frente', 32.2, 35.2, 2.9, 3.35, 7.97, 'liso', 0x8a7352);
  // lintel spanning the bay between both side walls; the hanging sign is fixed to it
  caja(31.5, 36.7, 3.25, 3.45, 1.0, 1.3, 'liso', CLAD);
  caja(32.8, 35.3, 2.98, 3.45, 0.95, 1.05, 'liso', 0xb9bbae);
  aviso('frente', 32.8, 35.3, 2.98, 3.4, 0.94, 'P SALIDA   ENTRADA', {fondo: 0xc4c6b8, tinta: 0x23262a});

  // left side ground floor
  pano('izq', 3.4, 8.6, 0.25, 3.3, 1.185, 'liso', NEGRO);
  ventana('izq', 3.5, 8.5, 0.35, 3.2, 1.18, {vidrio: 0xa9b6b2, marco: 0x1a1a1c, nx: 3});
  ventana('izq', 10.6, 16.6, 0.35, 3.2, 1.18, {vidrio: 0x7f8d8c, marco: 0x1a1a1c, nx: 4});
  caja(0.55, 1.2, 0, YS, 9.1, 10.0, 'concreto', 0x7d7771);

  // ---------- UPPER BODY ----------
  caja(0.5, XR, Y1, YT, 0.9, ZB, 'liso', CLAD);

  // cladded corner column
  caja(0, 1.6, YS, YT + 1.0, 0.35, 0.9, 'liso', CLAD);
  caja(0, 0.5, YS, YT + 1.0, 0.9, 3.2, 'liso', CLAD);
  for (let k = 1; k < 32; k++) {
    const y = YS + k * 0.56;
    if (y > YT + 0.9) break;
    pano('frente', 0, 1.6, y, y + 0.025, 0.338, 'liso', JUNTA);
    pano('izq', 0.35, 3.2, y, y + 0.025, -0.0 + 0.0, 'liso', JUNTA);
  }

  // recessed slot between the column and the glass box
  for (let f = 0; f < 5; f++) {
    const y = Y1 + f * H;
    pano('frente', 1.6, 2.8, y, y + H, 0.885, 'liso', 0x0e0f11);
    ventana('frente', 1.65, 2.75, y + 0.1, y + 2.6, 0.88, {vidrio: 0x1b2126, marco: 0x0c0d0f, nx: 2});
    pano('frente', 1.6, 2.8, y + 2.7, y + 3.2, 0.8, 'liso', f % 2 ? 0x8f8d86 : 0x5c5956);
    caja(1.6, 2.8, y + 2.7, y + 3.2, 0.81, 0.9, 'liso', 0x4b4846);
  }
  baranda('frente', 1.6, 2.8, Y1, 0.42, {alto: 1.0, color: 0x222326, vidrio: 0x39434a});

  // ---------- PROJECTING GLASS BOX, main facade ----------
  const GX0 = 2.8, GX1 = 40.95;
  caja(GX0, XR, Y1, YT, 0.03, 0.9, 'liso', NEGRO);
  caja(GX0 - 0.03, XR, YT, YT + 0.28, -0.05, 0.9, 'metal', 0x55575a);

  const par = [4.6, 6.9, 8.8, 10.5, 12.2, 13.9, 15.6, 17.3, 19, 20.7, 22.4, 24.2, 26, 27.8, 29.9, 31.8, 34, 35.8, 40];
  const impar = [5.2, 7.5, 9.4, 11.1, 12.8, 14.5, 16.2, 18, 19.8, 21.5, 23.1, 25, 26.7, 28.6, 30.4, 32.5, 34.3, 36.2, 39.6];
  const filas = [
    par,
    impar,
    par.filter(v => v !== 17.3 && v !== 19),
    impar.filter(v => v !== 18 && v !== 19.8),
    par.filter(v => v !== 12.2 && v !== 13.9)
  ];
  const tonos = [0x343d48, 0x2f3843, 0x39434e, 0x323b45];
  const AN = 0.3;
  for (let f = 0; f < 5; f++) {
    const y0 = Y1 + f * H + (f === 0 ? 0.08 : 0.02), y1 = Y1 + (f + 1) * H - 0.02;
    const fins = filas[f];
    let a = GX0 + 0.02;
    for (let i = 0; i <= fins.length; i++) {
      const b = i < fins.length ? fins[i] : GX1;
      const w = b - a;
      const n = Math.max(1, Math.round(w / 1.75));
      for (let k = 0; k < n; k++) {
        const p0 = a + w * k / n + 0.012, p1 = a + w * (k + 1) / n - 0.012;
        const c = tonos[(i * 3 + f * 2 + k) % 4];
        if (f === 0) {
          pano('frente', p0, p1, y0, y0 + 0.88, 0, 'vidrio', 0x2c343d);
          pano('frente', p0, p1, y0 + 0.905, y1, 0, 'vidrio', c);
        } else {
          pano('frente', p0, p1, y0, y1, 0, 'vidrio', c);
        }
      }
      if (i < fins.length) {
        // operable slot, its projecting fin and the fixed grey panel
        let v0 = y0, v1 = y1;
        if (f === 0) { v0 = y0 + 0.35; v1 = y1 - 0.6; }
        else if (f === 1) { v0 = y0 + 0.08; }
        else if (f === 3) { v1 = y1 - 0.55; v0 = y0 + 0.1; }
        else { v0 = y0 + 0.6; }
        pano('frente', b + 0.02, b + AN - 0.02, v0, v1, 0.015, 'vidrio', 0x0b0d10);
        if (v1 < y1 - 0.2) pano('frente', b + 0.02, b + AN - 0.02, v1 + 0.03, y1, 0.005, 'vidrio', 0x596067);
        if (v0 > y0 + 0.2) pano('frente', b + 0.02, b + AN - 0.02, y0, v0 - 0.03, 0.005, 'vidrio', 0x596067);
        caja(b - 0.03, b + 0.03, v0, v1, -0.33, 0.04, 'metal', 0x1b1d21);
        caja(b + AN - 0.03, b + AN + 0.01, v0, v1, -0.09, 0.04, 'metal', 0x24272b);
        a = b + AN;
      }
    }
  }
  // glazed return of the box beside the corner slot
  for (let f = 0; f < 5; f++)
    pano('izq', 0.06, 0.86, Y1 + f * H + 0.03, Y1 + (f + 1) * H - 0.03, GX0 - 0.015, 'vidrio', 0x2f3843);

  // ---------- LEFT FACADE: glass inside a cladded frame ----------
  const S0 = 3.2, S1 = 18.0;
  caja(0.2, 0.5, Y1, YT, S0, S1, 'liso', NEGRO);
  caja(0, 0.5, YS, YT + 1.0, S1, ZB, 'liso', CLAD);
  caja(0, 0.5, YS, Y1, S0, S1, 'liso', CLAD);
  const NS = 8, ws = (S1 - S0) / NS;
  for (let f = 0; f < 5; f++) {
    const y0 = Y1 + f * H + 0.02, y1 = y0 + H - 0.04;
    for (let i = 0; i < NS; i++) {
      const z0 = S0 + i * ws, z1 = z0 + ws;
      const oscuro = i < 4;
      const c = oscuro ? (i % 2 ? 0x2a2624 : 0x241f1e) : tonos[(i + f) % 4];
      const conAleta = (i === 0 || i === 4 || i === 5 || i === 7) && (i + f) % 2 === 0 || i === 5;
      const off = f % 2 ? 0.28 : 0;
      if (conAleta) {
        const q = z0 + 0.5 + off;
        pano('izq', z0 + 0.012, q, y0, y1, 0.17, 'vidrio', c);
        pano('izq', q + 0.3, z1 - 0.012, y0, y1, 0.17, 'vidrio', c);
        pano('izq', q + 0.02, q + 0.28, y0, y1, 0.185, 'vidrio', 0x0b0d10);
        caja(0.0, 0.21, y0 + 0.1, y1 - 0.4, q - 0.03, q + 0.03, 'metal', 0x1b1d21);
      } else {
        pano('izq', z0 + 0.012, z1 - 0.012, y0, y1, 0.17, 'vidrio', c);
      }
    }
  }

  // concrete band under the roof terrace and open crowning frame
  const YA = YT + 1.0, TOP = 24.1, YV = 23.4;
  caja(0.05, 0.6, YT, YA, S0, S1, 'concreto', CONC);
  caja(0, 0.7, YV, TOP, 0.9, ZB, 'liso', CLAD2);
  caja(0, 0.7, YA, YV, 18.0, ZB, 'liso', CLAD2);
  caja(0, 0.7, YA, YV, 0.9, 1.5, 'liso', CLAD2);
  baranda('izq', 1.5, 18.0, YA, 0.35, {alto: 0.75, color: 0x8b9296, vidrio: 0x9fb0b6});

  // ---------- ROOF ----------
  techo(0.5, XR, 0.9, ZB, YT + 0.03, 'concreto', 0x77746e);
  // tall panelled wall along the main street, set back behind the glass box
  caja(0.7, XR, YT, TOP, 0.9, 1.2, 'liso', CLAD2);
  for (let x = 2.4; x < 41; x += 2.4) pano('frente', x, x + 0.025, YT + 0.3, TOP, 0.888, 'liso', JUNTA);
  for (const y of [21.8, 22.6, 23.4]) pano('frente', 1.6, XR, y, y + 0.025, 0.886, 'liso', JUNTA);
  caja(XR - 0.3, XR, YT, TOP, 1.2, ZB, 'liso', CLAD);
  caja(0.7, XR - 0.3, YT, YT + 1.1, ZB - 0.25, ZB, 'liso', CLAD);
  // terrace planters
  caja(1.0, 1.7, YT, YT + 0.9, 3.4, 11.5, 'concreto', 0x6d6a65);
  for (let k = 0; k < 9; k++) {
    const z = 3.5 + k * 0.87;
    caja(1.05, 1.65, YT + 0.9, YT + 1.45 + ((k * 5) % 4) * 0.16, z, z + 0.8, 'liso', k % 2 ? 0x3c4c2c : 0x46582f);
  }
  // stair and lift core, plant equipment
  caja(20, 26.5, YT, 23.6, 8, 13.5, 'liso', 0x55504c);
  ventana('izq', 9.2, 12.3, YT + 0.1, YT + 2.3, 20, {vidrio: 0x39444c, marco: 0x1c1d20, nx: 3});
  caja(30, 33, YT, YT + 1.4, 8.5, 11, 'metal', 0x8b8e90);
  caja(34, 36.4, YT, YT + 1.2, 8.5, 11, 'metal', 0x7d8082);

  // ---------- RIGHT SIDE: mostly blank cladded wall ----------
  for (let f = 0; f <= 5; f++)
    pano('der', 0.95, ZB, Y1 + f * H - 0.02, Y1 + f * H + 0.02, XR + 0.012, 'liso', JUNTA);
  for (let z = 3; z < 18; z += 2.6)
    pano('der', z, z + 0.025, Y1, TOP, XR + 0.012, 'liso', JUNTA);
  for (let f = 0; f < 5; f++) {
    const y = Y1 + f * H;
    ventana('der', 11.2, 12.8, y + 0.9, y + 2.7, XR + 0.01, {vidrio: 0x323b45, marco: 0x1a1b1e});
    ventana('der', 14.0, 15.6, y + 0.9, y + 2.7, XR + 0.01, {vidrio: 0x323b45, marco: 0x1a1b1e});
  }

  // ---------- BACK ----------
  for (let f = 0; f < 5; f++) {
    const y = Y1 + f * H;
    pano('fondo', 0.5, XR, y - 0.02, y + 0.02, ZB + 0.012, 'liso', JUNTA);
    rejilla(1.5, 40.1, y + 0.75, y + 2.85, 12, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0 + 0.3, a1 - 0.3, b0, b1, ZB + 0.01, {vidrio: 0x36404a, marco: 0x1c1d20, nx: 2});
    });
  }
  for (let k = 0; k < 5; k++)
    ventana('fondo', 4 + k * 7.2, 6.4 + k * 7.2, 1.9, 2.9, ZB + 0.01, {vidrio: 0x2a3036, marco: 0x1c1d20, nx: 2});
}
