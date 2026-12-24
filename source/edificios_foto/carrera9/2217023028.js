export const medidas = { ancho: 6.3, fondo: 12.9, alto: 11.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x77726a, GRIS2 = 0x6b665f, CREMA = 0xc2ab78, BLANCO = 0xd9dcde;
  const NEGRO = 0x17181a, VID = 0x59606a, CORT = 0x8c8581, OSC = 0x2b2d30;
  const XR = 6.2, ZB = 12.82;

  // ---------- Volumes (rear-left light well follows the lot outline) ----------
  const vol = (y0, y1, z0, color) => {
    caja(0, XR, y0, y1, z0, 7.9, 'concreto', color);
    caja(2.1, XR, y0, y1, 7.9, 10.2, 'concreto', color);
    caja(0, XR, y0, y1, 10.2, ZB, 'concreto', color);
  };
  vol(0, 2.6, 0.35, GRIS);
  vol(2.6, 5.25, 0.08, GRIS);
  vol(5.25, 7.7, 0, GRIS);
  vol(7.7, 8.2, -0.08, GRIS);
  vol(8.2, 9.0, 3.9, GRIS);
  vol(9.0, 10.5, 3.9, BLANCO);

  // Ground floor piers and lintel, leaving the doors recessed
  caja(0, 0.3, 0, 2.6, 0.15, 0.35, 'concreto', GRIS);
  caja(2.95, 3.27, 0, 2.6, 0.15, 0.35, 'concreto', 0x8b8274);
  caja(5.93, XR, 0, 2.6, 0.15, 0.35, 'concreto', GRIS);
  caja(0.3, 5.93, 2.45, 2.6, 0.15, 0.35, 'concreto', GRIS2);

  // Terrace parapets
  caja(0, XR, 8.2, 9.0, -0.08, 0.08, 'concreto', GRIS);
  caja(0, 0.15, 8.2, 9.0, 0.08, 3.9, 'concreto', GRIS);
  caja(XR - 0.15, XR, 8.2, 9.0, 0.08, 3.9, 'concreto', GRIS);
  techo(0.15, XR - 0.15, 0.08, 3.9, 8.21, 'concreto', 0x85827c);
  caja(0, XR, 9.0, 9.04, -0.1, 0.1, 'concreto', 0x55514c);
  caja(6.02, 6.25, 9.0, 9.07, -0.1, 3.9, 'metal', OSC);

  // Central cream strip
  caja(2.8, 3.55, 2.6, 5.25, 0.06, 0.08, 'concreto', CREMA);
  caja(2.8, 3.55, 5.25, 7.7, -0.02, 0, 'concreto', CREMA);
  caja(2.8, 3.55, 7.7, 9.0, -0.1, -0.08, 'concreto', CREMA);

  // White painted side wall
  const W = 6.22;
  pano('der', 0.15, ZB, 0, 2.6, W, 'concreto', BLANCO);
  pano('der', 0.08, ZB, 2.6, 5.25, W, 'concreto', BLANCO);
  pano('der', 0, ZB, 5.25, 7.7, W, 'concreto', BLANCO);
  pano('der', -0.08, ZB, 7.7, 9.0, W, 'concreto', BLANCO);

  // ---------- Diamond grilles ----------
  const rombos = (a0, a1, y0, y1, p, paso, k, color, w) => {
    const run = (y1 - y0) * k;
    for (let s = -1; s <= 1; s += 2) {
      const ini = s > 0 ? a0 - run : a0;
      const n = Math.ceil((a1 - a0 + run) / paso);
      for (let i = 0; i < n; i++) {
        const c = ini + (i + 0.5) * paso;
        const ya = y0 + (a0 - c) / (s * k), yb = y0 + (a1 - w - c) / (s * k);
        const lo = Math.max(y0, Math.min(ya, yb)), hi = Math.min(y1, Math.max(ya, yb));
        if (hi - lo < 0.04) continue;
        const xl = c + s * k * (lo - y0), xh = c + s * k * (hi - y0);
        cuad([xl, lo, p], [xl + w, lo, p], [xh + w, hi, p], [xh, hi, p], 'metal', color);
      }
    }
  };

  // ---------- Upper facade windows: narrow / wide / narrow ----------
  const triple = (a0, a1, y0, y1, p, vidrio, lado) => {
    ventana('frente', a0, a0 + lado, y0, y1, p, {vidrio: vidrio, marco: NEGRO, grosor: 0.05});
    ventana('frente', a0 + lado, a1 - lado, y0, y1, p, {vidrio: vidrio, marco: NEGRO, grosor: 0.05});
    ventana('frente', a1 - lado, a1, y0, y1, p, {vidrio: vidrio, marco: NEGRO, grosor: 0.05});
    caja(a0 - 0.03, a1 + 0.03, y0 - 0.06, y0, p - 0.08, p, 'concreto', 0x5b5650);
  };
  const pisos2 = [[0.65, 2.76], [3.6, 5.6]];
  for (const v of pisos2) {
    triple(v[0], v[1], 3.62, 5.0, 0.08, 0x4a4c55, 0.37);
    rombos(v[0] + 0.05, v[1] - 0.05, 3.67, 4.95, 0.035, 0.27, 0.8, 0xa89d8c, 0.014);
  }
  const pisos3 = [[0.45, 2.76], [3.6, 5.85]];
  for (const v of pisos3) {
    triple(v[0], v[1], 6.02, 7.45, 0, CORT, 0.38);
    // Curtain folds seen in the glazing
    for (let i = 1; i < 9; i++) {
      const x = v[0] + 0.45 + i * (v[1] - v[0] - 0.9) / 9;
      pano('frente', x, x + 0.025, 6.08, 7.39, -0.03, 'liso', i % 2 ? 0x77706c : 0xa19a94);
    }
  }

  // ---------- Ground floor doors ----------
  const puerta = (a0, a1, n) => {
    const w = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      const x0 = a0 + i * w, x1 = x0 + w;
      caja(x0 + 0.01, x1 - 0.01, 0, 1.0, 0.29, 0.35, 'metal', NEGRO);
      for (let j = 1; j < 5; j++) {
        const x = x0 + j * w / 5;
        caja(x - 0.012, x + 0.012, 0.1, 0.92, 0.275, 0.29, 'metal', 0x26282b);
      }
      ventana('frente', x0, x1, 1.0, 2.45, 0.35, {vidrio: 0x70757a, marco: NEGRO, grosor: 0.07});
      rombos(x0 + 0.07, x1 - 0.07, 1.07, 2.38, 0.305, 0.22, 0.7, NEGRO, 0.018);
    }
  };
  puerta(0.3, 2.95, 3);
  puerta(3.27, 5.48, 3);
  caja(5.13, 5.17, 1.15, 1.25, 0.26, 0.29, 'metal', 0xc8c8c4);

  // Meter gate next to the entrance
  pano('frente', 5.48, 5.93, 0, 2.45, 0.34, 'liso', 0x5c5750);
  caja(5.48, 5.52, 0, 2.2, 0.27, 0.35, 'metal', NEGRO);
  caja(5.89, 5.93, 0, 2.2, 0.27, 0.35, 'metal', NEGRO);
  caja(5.48, 5.93, 2.16, 2.2, 0.27, 0.35, 'metal', NEGRO);
  caja(5.48, 5.93, 0.05, 0.1, 0.27, 0.35, 'metal', NEGRO);
  caja(5.54, 5.7, 1.86, 2.12, 0.29, 0.35, 'liso', 0xb9bab5);
  caja(5.72, 5.87, 1.86, 2.12, 0.29, 0.35, 'liso', 0xa5a7a4);
  caja(5.62, 5.89, 0.12, 1.4, 0.28, 0.35, 'metal', 0x1d1e20);
  rombos(5.52, 5.89, 0.1, 2.16, 0.275, 0.2, 0.7, NEGRO, 0.018);
  caja(3.06, 3.12, 1.75, 1.95, 0.12, 0.15, 'liso', 0xc9c3b4);

  // ---------- Shop sign ----------
  caja(3.0, 6.12, 2.5, 3.56, -0.02, 0.08, 'metal', 0xb9b5b0);
  pano('frente', 3.0, 6.12, 2.5, 3.56, -0.025, 'liso', 0xe9e7e4);
  aviso('frente', 3.35, 5.75, 3.27, 3.53, -0.035, 'COCINAS INTEGRALES', {fondo: 0xe9e7e4, tinta: 0x1c1c1e});
  aviso('frente', 3.9, 5.05, 2.98, 3.2, -0.035, 'ARTE MODERNO', {fondo: 0xe9e7e4, tinta: 0xc23a35});
  aviso('frente', 3.65, 5.1, 2.67, 2.92, -0.035, 'Tel. 527 4560 - 300 874 0938', {fondo: 0xe9e7e4, tinta: 0x55565a});
  aviso('frente', 5.25, 6.08, 2.67, 2.92, -0.035, 'Calle 163a # 17 - 50', {fondo: 0xe9e7e4, tinta: 0x8a3432});
  aviso('frente', 3.0, 6.12, 2.5, 2.63, -0.035, 'Carpintería - Construcción y Remodelación - Poliuretano - Granito - Closet - Pisos', {fondo: 0xc4433d, tinta: 0xffffff});
  pano('frente', 3.0, 6.12, 3.53, 3.56, -0.035, 'liso', 0xb8453f);
  const fotos = [[3.04, 3.3, 3.12, 3.42, 0x6d4a3a], [3.04, 3.24, 2.7, 3.02, 0x8c5a45],
                 [3.3, 3.5, 2.88, 3.14, 0xb9a99a], [3.42, 3.6, 2.68, 2.85, 0x77706c],
                 [5.45, 5.75, 3.0, 3.22, 0x4b3a35], [5.8, 6.08, 2.98, 3.22, 0x9b7362]];
  for (const f of fotos) {
    pano('frente', f[0], f[1], f[2], f[3], -0.035, 'liso', f[4]);
    pano('frente', f[0] + 0.03, f[1] - 0.05, f[2] + 0.04, (f[2] + f[3]) / 2, -0.04, 'liso', 0xd8d0c6);
  }
  caja(2.83, 3.0, 2.66, 2.82, 0.03, 0.06, 'liso', 0x1f5a4b);
  aviso('frente', 2.83, 3.0, 2.66, 2.82, 0.025, '161-04', {fondo: 0x1f5a4b, tinta: 0xffffff});

  // Cable anchor on the third floor
  caja(5.98, 6.1, 5.78, 5.88, -0.12, 0, 'metal', OSC);

  // ---------- Glazed rooftop storey ----------
  const h = z => z < 8.7 ? 10.9 + 0.5 * (z - 3.9) / 4.8 : 11.4 - 0.9 * (z - 8.7) / (ZB - 8.7);
  const tramos = [[3.9, 7.9, 0], [7.9, 8.7, 2.1], [8.7, 10.2, 2.1], [10.2, ZB, 0]];
  for (const t of tramos) {
    const za = t[0], zb = t[1], xl = t[2], ha = h(za), hb = h(zb);
    cuad([XR, 10.5, za], [XR, 10.5, zb], [XR, hb, zb], [XR, ha, za], 'concreto', BLANCO);
    cuad([xl, 10.5, za], [xl, 10.5, zb], [xl, hb, zb], [xl, ha, za], 'concreto', BLANCO);
    inclinado(xl, 6.27, ha + 0.04, za, hb + 0.04, zb, 'metal', 0x8b8d8d);
    cuad([6.27, ha - 0.14, za], [6.27, hb - 0.14, zb], [6.27, hb, zb], [6.27, ha, za], 'liso', 0xe4e5e4);
    cuad([6.27, ha, za], [6.27, hb, zb], [6.27, hb + 0.05, zb], [6.27, ha + 0.05, za], 'metal', OSC);
    cuad([XR, ha - 0.14, za], [XR, hb - 0.14, zb], [6.27, hb - 0.14, zb], [6.27, ha - 0.14, za], 'liso', 0xc9cac9);
  }
  pano('frente', 0, XR, 10.5, 10.9, 3.9, 'concreto', BLANCO);
  pano('fondo', 0, 2.1, 10.5, h(7.9), 7.9, 'concreto', BLANCO);
  pano('frente', 0, 2.1, 10.5, h(10.2), 10.2, 'concreto', BLANCO);
  // Front eave
  inclinado(0, 6.27, 10.9, 3.6, 10.94, 3.9, 'metal', 0x8b8d8d);
  caja(0, 6.27, 10.78, 10.9, 3.6, 3.9, 'liso', 0xd5d6d5);

  const vp = {vidrio: 0x7d8488, marco: 0xe0e1df, grosor: 0.06, saliente: 0.04};
  rejilla(2.1, 6.1, 9.1, 10.65, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0 + 0.03, a1 - 0.03, y0, y1, 3.9, vp);
  });
  ventana('frente', 0.4, 1.3, 8.22, 10.4, 3.9, {vidrio: 0x5c6165, marco: 0xe0e1df, ny: 2});
  const lat = [[4.05, 5.3, 10.65, 1], [5.5, 8.9, 10.82, 3], [9.1, 10.25, 10.85, 1],
               [10.45, 11.55, 10.55, 1], [11.72, 12.72, 10.32, 1]];
  lat.forEach((v, i) => {
    ventana('der', v[0], v[1], 9.1, v[2], XR, {vidrio: i < 3 ? 0x77746e : 0x8b99a2, marco: 0xe0e1df,
      grosor: 0.06, saliente: 0.04, nx: v[3]});
  });

  // Corrugated canopy at the left of the front terrace
  for (let i = 0; i < 10; i++) {
    const x = i * 0.2;
    inclinado(x, x + 0.1, 10.2, 0.1, 10.72, 3.9, 'metal', 0x77736e);
    inclinado(x + 0.1, x + 0.2, 10.24, 0.1, 10.76, 3.9, 'metal', 0x5b5753);
    caja(x + 0.1, x + 0.2, 10.17, 10.24, 0.1, 0.13, 'metal', 0x65605b);
  }
  caja(0, 2.0, 10.1, 10.2, 0.2, 0.28, 'metal', 0x4c4a48);
  caja(1.4, 1.48, 8.2, 10.12, 0.2, 0.28, 'metal', 0xdedfdd);
  caja(0.05, 0.13, 8.2, 10.12, 0.2, 0.28, 'metal', 0xdedfdd);

  // Curved vent pipe
  caja(4.0, 4.14, 8.2, 10.0, 2.0, 2.14, 'metal', 0xb59660);
  caja(3.78, 4.14, 9.94, 10.08, 2.0, 2.14, 'metal', 0xb59660);
  caja(3.78, 3.9, 9.82, 9.96, 2.0, 2.14, 'metal', 0xb59660);

  // ---------- Small openings in the side wall ----------
  const calado = (z0, z1, y0, y1, n) => {
    ventana('der', z0, z1, y0, y1, W, {vidrio: 0x34373a, marco: 0x8a8d8d, grosor: 0.05, saliente: 0.04});
    const w = (z1 - z0) / n, p = W + 0.035;
    for (let i = 0; i < n; i++) {
      const a = z0 + i * w, b = a + w;
      cuad([p, y0, a], [p, y0 + 0.05, a], [p, y1, b], [p, y1 - 0.05, b], 'liso', 0xb5b7b6);
      cuad([p, y1, a], [p, y1 - 0.05, a], [p, y0, b], [p, y0 + 0.05, b], 'liso', 0xb5b7b6);
    }
  };
  calado(9.1, 9.7, 6.95, 7.55, 2);
  calado(10.85, 12.55, 6.9, 7.5, 5);
  ventana('der', 8.7, 9.28, 4.05, 4.7, W, {vidrio: 0x202326, marco: 0x9a9c9b, grosor: 0.05, saliente: 0.04});

  // ---------- Mural: kneeling farmer with a basket (traced line art) ----------
  const M = W + 0.015, TINTA = 0x1b1c1e;
  const pt = q => {
    const t = q[0] - 95, top = 480 + t * 0.11, base = 735 - t * 0.07;
    return [t / 295 * 12.9, 9 * (base - q[1]) / (base - top)];
  };
  const linea = (g, pts) => {
    for (let i = 0; i + 1 < pts.length; i++) {
      const a = pt(pts[i]), b = pt(pts[i + 1]);
      const dz = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dz * dz + dy * dy);
      if (l < 0.001) continue;
      const uz = dz / l * g / 2, uy = dy / l * g / 2;
      cuad([M, a[1] - uy + uz, a[0] - uz - uy], [M, b[1] + uy + uz, b[0] + uz - uy],
           [M, b[1] + uy - uz, b[0] + uz + uy], [M, a[1] - uy - uz, a[0] - uz + uy], 'liso', TINTA);
    }
  };
  // Hat
  linea(0.09, [[165,515],[175,527],[195,531],[215,540],[231,545],[232,537],[218,530],[213,512],[200,508],[188,513],[185,521],[165,515]]);
  linea(0.16, [[186,523],[200,521],[217,530]]);
  // Face
  linea(0.08, [[180,530],[177,545],[182,560],[193,567],[205,560],[212,542]]);
  linea(0.08, [[184,539],[192,541]]);
  linea(0.08, [[198,542],[206,544]]);
  linea(0.05, [[195,543],[192,551],[198,552]]);
  linea(0.07, [[186,555],[194,560],[202,556]]);
  linea(0.04, [[183,547],[187,552]]);
  linea(0.04, [[204,549],[201,554]]);
  // Shirt and arms
  linea(0.1, [[178,543],[155,545],[146,560],[140,585],[134,600],[150,608],[165,603],[180,600]]);
  linea(0.09, [[152,560],[158,583],[175,597],[200,606],[215,600]]);
  linea(0.09, [[205,562],[218,570],[222,585],[205,592],[185,590],[172,580]]);
  linea(0.06, [[182,560],[178,572],[190,580],[196,568]]);
  linea(0.05, [[160,550],[166,565],[164,580]]);
  linea(0.05, [[170,549],[173,565],[170,577]]);
  linea(0.05, [[146,573],[152,586],[150,600]]);
  linea(0.05, [[206,570],[208,585]]);
  linea(0.12, [[142,590],[152,600],[166,598]]);
  // Hands
  linea(0.08, [[195,603],[210,615],[235,613],[241,602],[222,588],[208,594]]);
  linea(0.05, [[212,599],[230,609]]);
  linea(0.05, [[217,595],[236,605]]);
  linea(0.05, [[205,604],[222,613]]);
  // Front leg and boot
  linea(0.13, [[131,600],[125,615],[135,632],[155,634],[165,620],[156,605],[131,600]]);
  linea(0.05, [[138,610],[145,622],[156,624]]);
  linea(0.11, [[133,630],[128,658],[118,672],[120,688],[150,692],[152,682],[142,672],[148,635]]);
  linea(0.2, [[121,687],[149,691]]);
  linea(0.05, [[130,660],[143,664]]);
  linea(0.05, [[127,669],[139,672]]);
  linea(0.05, [[139,638],[136,656]]);
  // Kneeling leg
  linea(0.14, [[163,620],[193,624],[204,648],[206,674],[190,683],[170,672],[158,650],[153,635]]);
  linea(0.3, [[160,642],[174,664],[190,677],[202,671]]);
  linea(0.16, [[172,628],[184,645],[198,656]]);
  linea(0.06, [[182,627],[195,642]]);
  linea(0.06, [[168,634],[181,655],[196,667]]);
  // Basket
  linea(0.12, [[221,576],[250,580],[281,576],[276,599],[262,612],[238,613],[227,598],[221,576]]);
  for (let i = 0; i < 9; i++) linea(0.07, [[227 + i * 6, 579], [234 + i * 4.5, 609]]);
  linea(0.07, [[225,589],[250,594],[278,588]]);
  linea(0.18, [[240,611],[261,610],[274,598]]);
  // Produce
  linea(0.09, [[222,575],[224,555],[238,542],[258,544],[272,551],[280,575]]);
  const frutas = [[232,561,6],[245,552,7],[258,561,7],[245,569,6],[270,565,6],[232,572,4]];
  for (const f of frutas) {
    const c = [];
    for (let i = 0; i <= 8; i++) c.push([f[0] + f[2] * Math.cos(i * Math.PI / 4), f[1] + f[2] * Math.sin(i * Math.PI / 4)]);
    linea(0.07, c);
  }
  linea(0.07, [[270,574],[279,556],[288,538]]);
  linea(0.05, [[277,560],[276,546]]);
  linea(0.05, [[280,555],[290,549]]);
  linea(0.05, [[283,549],[281,540]]);

  // ---------- Rear facade and light well (inferred) ----------
  for (let f = 0; f < 3; f++) {
    const y = [1.0, 3.65, 6.05][f];
    ventana('fondo', 0.8, 2.3, y, y + 1.25, ZB, {vidrio: VID, marco: NEGRO, nx: 2});
    ventana('fondo', 3.9, 5.4, y, y + 1.25, ZB, {vidrio: VID, marco: NEGRO, nx: 2});
    ventana('izq', 8.5, 9.6, y, y + 1.2, 2.1, {vidrio: VID, marco: NEGRO, nx: 2});
  }
  ventana('fondo', 1.0, 5.2, 9.2, 10.2, ZB, {vidrio: 0x7d8488, marco: 0xe0e1df, nx: 4});
}
