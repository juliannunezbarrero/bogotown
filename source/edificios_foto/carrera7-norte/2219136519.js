export const medidas = { ancho: 18.9, fondo: 24.0, alto: 33.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9a6a52, BR2 = 0x8d5f49, GR = 0x8b8880, PAN = 0x77766a, OLI = 0x74735f;
  const MAR = 0xb9bab4, VID = 0x8fa3b0, REJ = 0x6f756c;
  const N = 11, FH = 2.7, B = 0.9, HT = B + N * FH, H10 = HT - FH, PT = HT + 0.5;

  // The facades are slightly oblique to the street: z = w + 0.1 x
  const P = (x, y, w) => [x, y, w + 0.1 * x];
  const frente = (x0, x1, y0, y1, w, m, c) => cuad(P(x0,y0,w), P(x1,y0,w), P(x1,y1,w), P(x0,y1,w), m, c);
  const atras = (x0, x1, y0, y1, w, m, c) => cuad(P(x1,y0,w), P(x0,y0,w), P(x0,y1,w), P(x1,y1,w), m, c);
  function prisma(x0, x1, y0, y1, w0, w1, m, c, ct) {
    frente(x0, x1, y0, y1, w0, m, c);
    atras(x0, x1, y0, y1, w1, m, c);
    cuad(P(x0,y0,w1), P(x0,y0,w0), P(x0,y1,w0), P(x0,y1,w1), m, c);
    cuad(P(x1,y0,w0), P(x1,y0,w1), P(x1,y1,w1), P(x1,y1,w0), m, c);
    cuad(P(x0,y1,w0), P(x1,y1,w0), P(x1,y1,w1), P(x0,y1,w1), ct === undefined ? m : 'concreto', ct === undefined ? c : ct);
    if (y0 > 0) cuad(P(x0,y0,w1), P(x1,y0,w1), P(x1,y0,w0), P(x0,y0,w0), m, c);
  }
  // Window on an oblique wall; s = -1 front, +1 back
  function vent(x0, x1, y0, y1, w, n, s) {
    const g = 0.06, d = 0.05;
    prisma(x0, x1, y0, y1, s < 0 ? w - d : w - 0.02, s < 0 ? w + 0.02 : w + d, 'metal', MAR);
    const a = (x1 - x0 - g) / n;
    for (let i = 0; i < n; i++) {
      const f = s < 0 ? frente : atras;
      f(x0 + g + i * a, x0 + (i + 1) * a, y0 + g, y1 - g, w + s * (d + 0.02), 'vidrio', VID);
    }
  }
  function reja(x0, x1, y, w) {
    prisma(x0, x1, y + 0.78, y + 0.84, w, w + 0.06, 'metal', REJ);
    for (let i = 0; i < 3; i++) frente(x0, x1, y + 0.16 + i * 0.2, y + 0.2 + i * 0.2, w + 0.03, 'metal', REJ);
    const n = 3;
    for (let i = 0; i <= n; i++) {
      const x = x0 + (x1 - x0 - 0.05) * i / n;
      frente(x, x + 0.05, y, y + 0.8, w + 0.02, 'metal', REJ);
    }
  }

  // ---------- MASSING ----------
  const WF = -0.2, WR = 1.4, WB = 22.5;
  caja(4, 13, 0, HT - 0.1, 3.5, 21, 'ladrillo', BR);
  prisma(2.8, 13.6, 0, HT, WR, WB, 'ladrillo', BR, GR);
  // front layer of the central volume, leaving the balconies hollow
  prisma(2.8, 7.6, 0, HT, WF, WR, 'ladrillo', BR, GR);
  prisma(7.6, 10.4, 0, H10, WF, WR, 'ladrillo', BR, GR);
  prisma(10.4, 10.8, 0, HT, WF, WR, 'ladrillo', BR, GR);
  prisma(13.3, 13.6, 0, HT, WF, WR, 'ladrillo', BR, GR);
  // left wing
  prisma(0.1, 2.8, 0, H10, 0.9, 3.65, 'ladrillo', BR, GR);
  prisma(1.9, 2.8, 0, HT, 7, 22.1, 'ladrillo', BR, GR);
  prisma(0.9, 1.9, 0, HT, 20.3, 21.6, 'ladrillo', BR, GR);
  // right wing
  prisma(13.6, 15.9, 0, HT, 0.75, 21.4, 'ladrillo', BR, GR);
  prisma(15.9, 18.6, 0, H10, 0.75, 5.2, 'ladrillo', BR, GR);
  prisma(15.9, 17, 0, HT, 5.2, 8.2, 'ladrillo', BR, GR);
  prisma(15.9, 18.1, 0, HT, 8.2, 21.4, 'ladrillo', BR, GR);
  prisma(18.1, 18.55, 0, HT, 19.6, 21.4, 'ladrillo', BR, GR);

  // ---------- OPEN CORNER FRAMES (top terraces) ----------
  const y1 = H10 + 0.9, y2 = HT - 0.15;
  // left
  prisma(0.1, 2.8, H10, y1, 0.9, 1.15, 'ladrillo', BR);
  prisma(0.1, 2.8, y2, PT, 0.9, 1.15, 'ladrillo', BR);
  prisma(0.1, 0.8, y1, y2, 0.9, 1.15, 'ladrillo', BR);
  prisma(0.1, 0.35, H10, y1, 1.15, 3.65, 'ladrillo', BR);
  prisma(0.1, 0.35, y2, PT, 1.15, 3.65, 'ladrillo', BR);
  prisma(0.1, 0.35, y1, y2, 1.15, 1.5, 'ladrillo', BR);
  prisma(0.1, 0.35, y1, y2, 3.15, 3.65, 'ladrillo', BR);
  prisma(0.35, 2.8, H10, y1, 3.4, 3.65, 'ladrillo', BR);
  prisma(0.35, 2.8, y2, PT, 3.4, 3.65, 'ladrillo', BR);
  // right
  prisma(15.9, 18.6, H10, y1, 0.75, 1, 'ladrillo', BR);
  prisma(15.9, 18.6, y2, PT, 0.75, 1, 'ladrillo', BR);
  prisma(17.9, 18.6, y1, y2, 0.75, 1, 'ladrillo', BR);
  prisma(18.35, 18.6, H10, y1, 1, 5.2, 'ladrillo', BR);
  prisma(18.35, 18.6, y2, PT, 1, 5.2, 'ladrillo', BR);
  prisma(18.35, 18.6, y1, y2, 1, 1.5, 'ladrillo', BR);
  prisma(18.35, 18.6, y1, y2, 4.6, 5.2, 'ladrillo', BR);
  prisma(17, 18.35, y2, PT, 4.95, 5.2, 'ladrillo', BR);
  prisma(17, 18.35, H10, y1, 4.95, 5.2, 'ladrillo', BR);
  // terrace doors onto the main body
  ventana('izq', 1.6, 3.2, H10 + 0.1, H10 + 2.2, 2.8, {vidrio: VID, marco: MAR, nx: 2});
  ventana('der', 3.2, 5.6, H10 + 0.1, H10 + 2.2, 15.9, {vidrio: VID, marco: MAR, nx: 2});

  // ---------- FLOOR BY FLOOR ----------
  // brick bands closing the balconies (k = N is the crowning parapet)
  for (let k = 0; k <= N; k++) {
    const y = B + k * FH;
    const a = k === 0 ? 0 : y - 0.4, b = k === N ? PT : y + 0.2;
    prisma(10.8, 13.3, a, b, WF, WR, 'ladrillo', BR, GR);
    if (k >= N - 1) prisma(7.6, 10.4, k === N ? a : H10 - 0.1, b, WF, WR, 'ladrillo', BR, GR);
    prisma(1.9, 2.8, a, b, 3.65, 7, 'ladrillo', BR, GR);
    prisma(17, 18.1, a, b, 5.2, 8.2, 'ladrillo', BR, GR);
  }

  for (let k = 0; k < N; k++) {
    const y = B + k * FH, v0 = y + 0.75, v1 = y + 2.2, top = k === N - 1;

    // central volume: small window + olive panel + wide window
    vent(5.8, 7.15, v0, v1, WF, 2, -1);
    if (!top) {
      frente(7.15, 7.7, v0, v1, WF - 0.03, 'liso', PAN);
      vent(7.7, 9.95, v0, v1, WF, 3, -1);
    } else {
      frente(7.15, 7.6, v0, v1, WF - 0.03, 'liso', PAN);
      frente(7.6, 10.4, y + 0.2, y + 2.3, WR - 0.02, 'liso', OLI);
      vent(7.9, 10.1, y + 0.2, y + 2.15, WR - 0.03, 3, -1);
      reja(7.6, 10.4, y + 0.2, WF + 0.06);
    }

    // recessed balcony
    frente(10.8, 13.3, y + 0.2, y + 2.3, WR - 0.02, 'liso', OLI);
    vent(11.1, 13, y + 0.2, y + 2.1, WR - 0.03, 2, -1);
    reja(10.8, 13.3, y + 0.2, WF + 0.06);

    // small bathroom window on the blank brick strip
    vent(14.35, 14.8, y + 1.3, y + 1.95, 0.75, 1, -1);

    // corner bays: window columns with grey spandrels
    if (!top) {
      frente(1.5, 2.7, y + 0.1, y + 0.65, 0.88, 'liso', PAN);
      vent(1.5, 2.7, y + 0.65, y + 2.25, 0.9, 2, -1);
      frente(16.1, 17.5, y + 0.1, y + 0.55, 0.73, 'liso', PAN);
      vent(16.1, 17.5, y + 0.55, y + 2.25, 0.75, 2, -1);
    }

    // left side: side balcony, then long ribbon windows
    ventana('izq', 4.5, 6.8, y + 0.2, y + 2.1, 2.8, {vidrio: VID, marco: MAR, nx: 2});
    baranda('izq', 3.95, 7.15, y + 0.2, 1.97, {alto: 0.8, color: REJ, cada: 0.6});
    ventana('izq', 7.7, 12.4, v0, v1, 1.9, {vidrio: VID, marco: MAR, nx: 4});
    pano('izq', 12.4, 13, v0, v1, 1.87, 'liso', PAN);
    ventana('izq', 13, 17.2, v0, v1, 1.9, {vidrio: VID, marco: MAR, nx: 4});

    // right side: same composition
    ventana('der', 7.3, 9.6, y + 0.2, y + 2.1, 17, {vidrio: VID, marco: MAR, nx: 2});
    baranda('der', 7.05, 9.95, y + 0.2, 18.03, {alto: 0.8, color: REJ, cada: 0.6});
    ventana('der', 10.8, 13.4, v0, v1, 18.1, {vidrio: VID, marco: MAR, nx: 3});
    pano('der', 13.4, 14, v0, v1, 18.13, 'liso', PAN);
    ventana('der', 14, 17.4, v0, v1, 18.1, {vidrio: VID, marco: MAR, nx: 3});

    // back
    vent(4, 6.4, v0, v1, WB, 3, 1);
    vent(7.6, 8.4, y + 1.2, v1, WB, 1, 1);
    vent(9.8, 12.4, v0, v1, WB, 3, 1);
    vent(15, 17.2, v0, v1, 21.4, 2, 1);
  }

  // ---------- ROOF ----------
  const t = 0.22;
  prisma(2.8, 7.6, HT, PT, WF, WF + t, 'ladrillo', BR);
  prisma(10.4, 10.8, HT, PT, WF, WF + t, 'ladrillo', BR);
  prisma(13.3, 13.6, HT, PT, WF, WF + t, 'ladrillo', BR);
  prisma(2.8, 2.8 + t, HT, PT, WF + t, 7, 'ladrillo', BR);
  prisma(13.6 - t, 13.6, HT, PT, WF + t, 0.75, 'ladrillo', BR);
  prisma(13.6, 15.9, HT, PT, 0.75, 0.75 + t, 'ladrillo', BR);
  prisma(15.9 - t, 15.9, HT, PT, 0.75 + t, 5.2, 'ladrillo', BR);
  prisma(15.9, 17, HT, PT, 5.2, 5.2 + t, 'ladrillo', BR);
  prisma(1.9, 1.9 + t, HT, PT, 7, 22.1, 'ladrillo', BR);
  prisma(18.1 - t, 18.1, HT, PT, 8.2, 21.4, 'ladrillo', BR);
  prisma(1.9, 2.8, HT, PT, 22.1 - t, 22.1, 'ladrillo', BR);
  prisma(2.8, 13.6, HT, PT, WB - t, WB, 'ladrillo', BR);
  prisma(13.6, 18.1, HT, PT, 21.4 - t, 21.4, 'ladrillo', BR);
  // thin roof railing seen above the central parapet
  prisma(6, 10, PT + 0.3, PT + 0.36, WF + 0.08, WF + 0.14, 'metal', REJ);
  for (let i = 0; i <= 4; i++) {
    const x = 6 + i * 0.98;
    prisma(x, x + 0.06, i < 2 ? HT : PT - 0.02, PT + 0.32, WF + 0.08, WF + 0.14, 'metal', REJ);
  }
  // projecting brick wall and lift / stair penthouse
  prisma(10.1, 10.65, HT, 32.9, 0.6, 8, 'ladrillo', BR2);
  prisma(7, 12.4, HT, 32.7, 8, 13.5, 'ladrillo', BR2, GR);
  ventana('der', 10.6, 11.6, HT + 0.1, HT + 1.9, 12.4, {vidrio: VID, marco: MAR});
  prisma(4.5, 6.2, HT, HT + 0.9, 15, 17, 'concreto', GR);
}
