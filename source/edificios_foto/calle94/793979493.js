export const medidas = { ancho: 47, fondo: 31.4, alto: 24.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa96b4e, LAD2 = 0x9c5f45, OSC = 0x7a4836, CREMA = 0xcdb98c, MARCO = 0xb9b2a4;
  const PIEDRA = [0xd9cba6, 0xcfc4a8, 0xdccfae, 0xd2bd8e, 0xc9c3b0];
  const VID = 0x54626a, VID2 = 0x76858c, NEGRO = 0x2a2624, GRIS = 0x8f8a82;
  const B = 2.6, H = 2.85, N = 6, F = 0.7, TOP = 21.2, ROOF = 20.2;
  const ZC = 14.2, ZB = 31.2;

  // window with cream lintel and narrow side lights
  function vent(cara, a0, a1, y0, y1, p, tipo, vid) {
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    ventana(cara, a0, a1, y0, y1, p, { vidrio: vid, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: tipo === 2 ? 2 : 1, ny: 1 });
    pano(cara, a0, a1, y1, y1 + 0.2, p + s * 0.02, 'liso', CREMA);
    if (tipo === 1) {
      const d = (a1 - a0) * 0.13;
      pano(cara, a0 + d - 0.025, a0 + d + 0.025, y0, y1, p + s * 0.045, 'metal', MARCO);
      pano(cara, a1 - d - 0.025, a1 - d + 0.025, y0, y1, p + s * 0.045, 'metal', MARCO);
    }
  }
  function suelo(x0, x1, z0, z1, y, col) {
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', col);
  }

  // ---------- rear body joining both wings ----------
  caja(0, 47, 0, B, 15.8, ZB, 'ladrillo', LAD2);
  caja(0, 47, B, ROOF, ZC, ZB, 'ladrillo', LAD);
  suelo(15.5, 31.5, ZC, 15.8, B, OSC);
  techo(0.25, 46.75, ZC + 0.25, ZB - 0.25, ROOF + 0.02, 'concreto', GRIS);
  caja(0, 47, ROOF, 20.9, ZB - 0.25, ZB, 'ladrillo', LAD);
  caja(15.5, 31.5, ROOF, 20.9, ZC, ZC + 0.25, 'ladrillo', LAD);
  baranda('frente', 16, 31, 20.9, ZC + 0.12, { alto: 0.5, color: 0x3a3a3a, cada: 1 });

  // ---------- the two mirrored wings ----------
  function ala(der) {
    const X = (a, b) => der ? [47 - b, 47 - a] : [a, b];
    const bx = (a, b, y0, y1, z0, z1, m, c) => { const r = X(a, b); caja(r[0], r[1], y0, y1, z0, z1, m, c); };
    const px = a => der ? 47 - a : a;
    const interior = der ? 'izq' : 'der', exterior = der ? 'der' : 'izq';

    // recessed ground floor and brick piers
    bx(1.2, 14.3, 0, B, 4.8, 15.8, 'ladrillo', OSC);
    const cols = [[0.8, 1.7], [4, 4.6], [8, 8.6], [11.1, 11.8], [14, 14.8]];
    for (const c of cols) bx(c[0], c[1], 0, B, F + 0.35, F + 1.2, 'ladrillo', LAD2);
    let u = X(0, 15.1); suelo(u[0], u[1], F, 6, B, OSC);
    u = X(0, 15.5); suelo(u[0], u[1], 6, 15.8, B, OSC);
    u = X(2, 5.2); pano('frente', u[0], u[1], 0, 2.2, 4.78, 'metal', NEGRO);
    u = X(6, 8.2); ventana('frente', u[0], u[1], 0.3, 2.3, 4.8, { vidrio: VID, marco: NEGRO, nx: 2 });
    u = X(9.5, 13); ventana('frente', u[0], u[1], 0.3, 2.3, 4.8, { vidrio: VID, marco: NEGRO, nx: 3 });

    // upper volumes
    bx(0, 15.5, B, ROOF, 6, ZC, 'ladrillo', LAD);
    bx(0, 15.1, B, ROOF, F + 1.2, 6, 'ladrillo', LAD);
    bx(0, 3.95, B, ROOF, F + 0.2, F + 1.2, 'ladrillo', LAD);
    bx(8.2, 15.1, B, ROOF, F + 0.2, F + 1.2, 'ladrillo', LAD);
    u = X(0.25, 15.1); techo(u[0], u[1], F + 0.2, ZC + 0.25, ROOF + 0.02, 'concreto', GRIS);
    // parapets
    bx(0, 0.25, ROOF, TOP, F + 0.2, ZB - 0.25, 'ladrillo', LAD);
    bx(14.85, 15.1, ROOF, TOP, F + 0.2, 6, 'ladrillo', LAD);
    bx(15.1, 15.5, ROOF, TOP, 6, 6.25, 'ladrillo', LAD);
    bx(15.25, 15.5, ROOF, TOP, 6.25, ZC + 0.25, 'ladrillo', LAD);

    // front skin: piers and spandrels, windows set back
    const solid = [[0, 0.55], [3.35, 3.95], [8.2, 8.6], [10.9, 12.5], [14.5, 15.1]];
    for (const s of solid) bx(s[0], s[1], B, TOP, F, F + 0.2, 'ladrillo', LAD);
    const W = [[0.55, 3.35], [8.6, 10.9], [12.5, 14.5]];
    W.forEach((w, k) => {
      bx(w[0], w[1], B, B + 1.4, F, F + 0.2, 'ladrillo', LAD);
      const r = X(w[0], w[1]);
      for (let i = 0; i < N; i++) {
        const y0 = B + 1.4 + i * H, y1 = y0 + 1.6;
        const next = i === N - 1 ? TOP : y0 + H;
        bx(w[0], w[1], y1 + 0.2, next, F, F + 0.2, 'ladrillo', LAD);
        cuad([r[0], y1 + 0.2, F], [r[1], y1 + 0.2, F], [r[1], y1 + 0.2, F + 0.2], [r[0], y1 + 0.2, F + 0.2], 'liso', CREMA);
        if (!der && k === 1 && i === N - 1) {
          // open planted terrace on the top floor
          pano('frente', r[0], r[1], y0, y1 + 0.2, F + 0.18, 'liso', NEGRO);
          caja(r[0] + 0.1, r[1] - 0.1, y0, y0 + 0.55, F + 0.1, F + 0.2, 'liso', 0x46543a);
          baranda('frente', r[0], r[1], y0, F + 0.05, { alto: 0.7, color: 0x222222, cada: 0.2 });
        } else {
          vent('frente', r[0], r[1], y0, y1, F + 0.2, 1, (i + k) % 3 === 0 ? VID2 : VID);
        }
      }
    });

    // recessed balcony bay
    bx(3.95, 8.2, B, B + 0.25, F, F + 1.2, 'ladrillo', LAD);
    bx(3.95, 8.2, 20.05, 20.8, F, F + 1.2, 'ladrillo', LAD);
    u = X(3.95, 8.2); suelo(u[0], u[1], F, F + 1.2, 20.05, LAD2);
    baranda('frente', u[0], u[1], 20.8, F + 0.1, { alto: 0.55, color: 0x333333, cada: 0.35 });
    for (let i = 0; i < N; i++) {
      const by = B + 0.25 + i * H, yb = B + i * H;
      bx(3.95, 8.2, by, by + 0.25, 0.3, F + 1.2, 'ladrillo', LAD2);
      bx(3.85, 8.3, by, by + 1.15, 0.12, 0.3, 'liso', PIEDRA[0]);
      bx(3.85, 4.03, by, by + 1.15, 0.3, F, 'liso', PIEDRA[1]);
      bx(8.12, 8.3, by, by + 1.15, 0.3, F, 'liso', PIEDRA[1]);
      const r = X(3.85, 8.3);
      suelo(r[0], r[1], 0.12, F, by, OSC);
      if (i > 0) { const q = X(3.95, 8.2); suelo(q[0], q[1], F, F + 1.2, by, OSC); }
      // stone slabs with fine joints
      const n = 9, d = (r[1] - r[0]) / n;
      for (let k = 0; k < n; k++) {
        pano('frente', r[0] + k * d + 0.015, r[0] + (k + 1) * d - 0.015, by + 0.01, by + 1.14, 0.1, 'liso', PIEDRA[(k * 3 + i * 2 + (k * i) % 4) % 5]);
      }
      if (i === N - 1) {
        const w = X(4.5, 7.7);
        vent('frente', w[0], w[1], yb + 1.25, yb + 2.95, F + 1.2, 1, VID2);
      } else {
        const w1 = X(4.5, 5.4), w2 = X(6.4, 7.3);
        vent('frente', w1[0], w1[1], yb + 0.7, yb + 2.85, F + 1.2, 2, VID);
        vent('frente', w2[0], w2[1], yb + 0.7, yb + 2.85, F + 1.2, 2, VID);
      }
      if ((!der && (i === 1 || i === 3)) || (der && i === 0)) {
        bx(4.2, 7.9, by + 0.25, by + 1.4, 0.32, 0.6, 'liso', 0x4d5f3a);
      }
    }

    // projecting chimney pier with corbelled foot
    bx(11.1, 12.3, B + 1.0, TOP, 0.1, F, 'ladrillo', LAD);
    bx(11.1, 12.3, TOP, 24.4, 0.1, 1.4, 'ladrillo', LAD);
    bx(11.1, 12.3, ROOF, TOP, F + 0.2, 1.4, 'ladrillo', LAD);
    for (let k = 0; k < 3; k++) {
      bx(11.1, 12.3, B + 1.0 - 0.18 * (k + 1), B + 1.0 - 0.18 * k, 0.1 + 0.15 * (k + 1), F, 'ladrillo', LAD2);
    }
    u = X(11.1, 12.3);
    cuad([u[0], B + 1.0, 0.1], [u[1], B + 1.0, 0.1], [u[1], B + 0.28, F], [u[0], B + 0.28, F], 'ladrillo', OSC);
    pano('frente', u[0] + 0.25, u[1] - 0.25, 23.75, 24.15, 0.08, 'liso', NEGRO);
    pano('fondo', u[0] + 0.25, u[1] - 0.25, 23.75, 24.15, 1.42, 'liso', NEGRO);

    // courtyard side: blank front corner, then three window columns
    for (let i = 0; i < N; i++) {
      const y0 = B + 1.4 + i * H;
      vent(interior, 6.8, 8.8, y0, y0 + 1.6, px(15.5), 1, i % 2 ? VID : VID2);
      vent(interior, 9.9, 11.1, y0, y0 + 1.5, px(15.5), 2, VID);
      vent(interior, 12.4, 13.1, y0 + 0.3, y0 + 1.4, px(15.5), 0, VID);
      // outer side: mostly blank brick, windows toward the back
      vent(exterior, 15.5, 16.7, y0 + 0.2, y0 + 1.5, px(0), 2, VID);
      vent(exterior, 19, 20.2, y0 + 0.2, y0 + 1.5, px(0), 2, VID);
      vent(exterior, 26, 28.2, y0, y0 + 1.6, px(0), 1, VID2);
    }

    // rear side chimney, roof stair core and terrace planting
    bx(0.25, 1.4, ROOF, 23.8, 22.2, 23.5, 'ladrillo', LAD);
    bx(6, 10.5, ROOF, 22.7, 18, 22.5, 'ladrillo', LAD2);
    bx(5.9, 10.6, 22.7, 22.85, 17.9, 22.6, 'concreto', GRIS);
    bx(12.9, 14.6, ROOF, 21.6, 1.2, 1.7, 'liso', 0x4b5c3c);
    bx(14.4, 14.8, ROOF, 21.7, 2.4, 5, 'liso', 0x55663f);
    u = X(12.4, 14.9);
    baranda('frente', u[0], u[1], TOP, F + 0.1, { alto: 0.6, color: 0xb5c4c8, vidrio: 0xa9bcc2 });
  }
  ala(false);
  ala(true);

  // ---------- courtyard back wall ----------
  const patio = [[16.3, 19, 1], [19.7, 22, 1], [24.2, 27, 1], [28.5, 30, 2]];
  for (let i = 0; i < N; i++) {
    const y0 = B + 1.4 + i * H;
    patio.forEach((w, k) => vent('frente', w[0], w[1], y0, y0 + 1.6, ZC, w[2], (i + k) % 2 ? VID : VID2));
  }
  caja(22.5, 23.6, B + 0.8, 20.9, 13.75, ZC, 'ladrillo', LAD);
  cuad([22.5, B + 0.8, 13.75], [23.6, B + 0.8, 13.75], [23.6, B + 0.2, ZC], [22.5, B + 0.2, ZC], 'ladrillo', OSC);
  // main entrance under the overhang
  for (const x of [16.2, 20.2, 25.4, 30.2]) caja(x, x + 0.6, 0, B, 14.4, 15, 'ladrillo', LAD2);
  ventana('frente', 21.4, 24.8, 0, 2.35, 15.8, { vidrio: VID, marco: 0x7c3428, grosor: 0.1, nx: 4 });
  ventana('frente', 17, 19.8, 0.7, 2.2, 15.8, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('frente', 26.4, 29.8, 0.7, 2.2, 15.8, { vidrio: VID, marco: MARCO, nx: 2 });

  // ---------- rear facade ----------
  const atras = [[1.2, 4], [5.6, 7.8], [9.6, 12.2], [14, 15.4], [17.4, 20.2], [21.8, 23], [24, 25.2], [26.8, 29.6], [31.6, 33], [34.8, 37.4], [39.2, 41.4], [43, 45.8]];
  for (let i = 0; i < N; i++) {
    const y0 = B + 1.4 + i * H;
    atras.forEach((w, k) => vent('fondo', w[0], w[1], y0, y0 + 1.6, ZB, w[1] - w[0] > 2 ? 1 : 2, (i + k) % 3 ? VID : VID2));
  }
  for (const x of [3, 11, 19, 27, 35, 42]) {
    ventana('fondo', x, x + 2, 0.8, 2.1, ZB, { vidrio: VID, marco: MARCO, nx: 2 });
  }
}
