export const medidas = { ancho: 26.2, fondo: 20.2, alto: 17.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb27c68, LADL = 0xa8674d, CON = 0xb9b4a6, CONO = 0x9d978a, CONA = 0xc2ab84;
  const MARCO = 0x8b8778, CLARO = 0xdde2e6, GRIS = 0x9aa7b2, OSC = 0x4c5a66, TECHO = 0x77736c;
  const S = [2.55, 5.2, 7.85, 10.5, 13.15], H = 1.45, B = 1.2;
  const tono = [CLARO, CLARO, GRIS, CLARO, OSC, CLARO, GRIS];

  // ---------- MASSING ----------
  // front block: recessed base, then overhanging storeys
  caja(0.45, 25.75, 0, B + 0.05, 1.5, 6.6, 'ladrillo', 0x9c5f49);
  caja(0.32, 25.85, B, 14.9, 0.85, 6.6, 'ladrillo', LADL);
  caja(6.6, 25.85, 14.9, 15.5, 0.85, 6.6, 'concreto', CON);
  // waist
  caja(5.0, 20.9, 0, 14.9, 6.5, 11.75, 'ladrillo', LADL);
  // rear block
  caja(0.45, 25.65, 0, 14.9, 11.65, 17.95, 'ladrillo', LADL);

  // ---------- FRONT BRICK PIERS ----------
  caja(0.12, 2.8, B, 15.1, 0.45, 2.0, 'ladrillo', LAD);
  caja(5.0, 6.7, B, 16.1, 0.4, 2.2, 'ladrillo', LAD);
  caja(9.6, 10.22, B, 16.3, 0.35, 1.8, 'ladrillo', LAD);
  caja(20.4, 22.1, B, 16.1, 0.3, 2.4, 'ladrillo', LAD);
  caja(25.35, 26.05, B, 15.7, 0.45, 3.2, 'ladrillo', LAD);
  // side brick around the recessed window strips
  caja(0.12, 0.6, B, 15.1, 4.4, 6.6, 'ladrillo', LADL);
  caja(25.5, 26.05, B, 15.7, 4.9, 6.6, 'ladrillo', LADL);
  caja(0.25, 0.8, 0, 15.1, 11.65, 13.6, 'ladrillo', LADL);
  caja(0.25, 0.8, 0, 15.1, 15.9, 17.95, 'ladrillo', LADL);
  caja(25.3, 25.85, 0, 15.1, 11.65, 13.7, 'ladrillo', LADL);
  caja(25.3, 25.85, 0, 15.1, 15.7, 17.95, 'ladrillo', LADL);

  // ---------- FRONT BAYS ----------
  // concrete spandrels in front of the window plane
  function antepechos(a0, a1, pw, ps, top, hTop, colTop) {
    pano('frente', a0, a1, B, top, pw - 0.01, 'concreto', CONO);
    caja(a0, a1, B, S[0], ps, pw + 0.05, 'concreto', CON);
    for (let i = 0; i < 4; i++) {
      caja(a0, a1, S[i] + H, S[i + 1], ps, pw + 0.05, 'concreto', i === 3 && colTop ? colTop : CON);
      caja(a0, a1, S[i + 1] - 0.05, S[i + 1], ps - 0.03, ps + 0.02, 'concreto', CONO);
    }
    caja(a0, a1, S[4] + hTop, top, ps, pw + 0.05, 'concreto', CONO);
  }
  function rejas(a0, a1, p) {
    const n = Math.max(2, Math.round((a1 - a0) / 0.2));
    for (let k = 1; k < n; k++) {
      const x = a0 + (a1 - a0) * k / n;
      pano('frente', x - 0.012, x + 0.012, S[0] + 0.05, S[0] + H - 0.05, p - 0.065, 'metal', 0xc9c6bc);
    }
    pano('frente', a0, a1, S[0] + 0.7, S[0] + 0.73, p - 0.066, 'metal', 0xc9c6bc);
  }
  const vano = (a0, a1, y0, y1, p, v, nx, ny) =>
    ventana('frente', a0, a1, y0, y1, p, { vidrio: v, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: nx, ny: ny });

  const PW = 0.84, PS = 0.72;
  // bay 1: narrow light, concrete post, double window
  antepechos(2.8, 5.0, PW, PS, 14.95, H);
  for (let i = 0; i < 5; i++) {
    const y0 = S[i], y1 = S[i] + H;
    vano(2.84, 3.3, y0, y1, PW, i === 0 || i === 4 ? CLARO : OSC, 1, 1);
    caja(3.3, 3.55, y0, y1, PW - 0.07, PW + 0.05, 'concreto', 0xc4bda8);
    vano(3.55, 4.98, y0, y1, PW, i === 2 ? GRIS : i === 1 ? OSC : CLARO, 2, 1);
  }
  rejas(3.6, 4.94, PW);

  // bay 2: three panes, tall top floor
  antepechos(6.7, 9.6, PW, PS, 15.55, 2.0);
  for (let i = 0; i < 5; i++) {
    const y1 = S[i] + (i === 4 ? 2.0 : H);
    vano(6.74, 9.56, S[i], y1, PW, i === 2 ? OSC : CLARO, i === 4 ? 2 : 3, i === 4 ? 2 : 1);
    if (i === 2 || i === 3) caja(6.76, 9.54, y1 - 0.3, y1 - 0.26, PW - 0.05, PW, 'metal', 0xc9c6bc);
  }
  rejas(6.8, 9.5, PW);

  // main projecting bay
  const D0 = 10.2, D1 = 17.85, DW = 0.22, DS = 0.09;
  caja(D0, D1, B, 15.95, DW, 1.2, 'concreto', CON);
  antepechos(D0, D1, DW, DS, 16.0, 2.2);
  const DM = 14.0;
  for (let i = 0; i < 5; i++) {
    const y0 = S[i], y1 = S[i] + (i === 4 ? 2.2 : H);
    if (i === 4) {
      vano(D0 + 0.05, DM - 0.05, y0, y1, DW, CLARO, 2, 2);
      vano(DM + 0.05, D1 - 0.05, y0, y0 + 1.35, DW, GRIS, 3, 1);
      vano(DM + 0.05, D1 - 0.05, y0 + 1.35, y1, DW, GRIS, 2, 1);
    } else {
      vano(D0 + 0.05, 11.9, y0, y1, DW, CLARO, 1, 1);
      vano(11.9, 13.75, y0, y1, DW, CLARO, 2, 1);
      caja(13.75, 14.02, y0, y1, DW - 0.07, DW + 0.05, 'concreto', 0xaaa491);
      if (i === 3) {
        // white louvres
        vano(14.02, D1 - 0.05, y0, y1, DW, 0xc6cbce, 3, 1);
        for (let k = 1; k < 10; k++)
          pano('frente', 14.08, D1 - 0.1, y0 + k * 0.142, y0 + k * 0.142 + 0.05, DW - 0.055, 'metal', 0xeceeee);
      } else {
        vano(14.02, 15.75, y0, y1, DW, i === 0 ? CLARO : OSC, 2, 1);
        vano(15.75, D1 - 0.05, y0, y1, DW, CLARO, i === 1 ? 2 : 1, 1);
      }
    }
  }
  rejas(D0 + 0.1, 13.7, DW);
  rejas(14.07, D1 - 0.1, DW);

  // recessed bay beside it
  antepechos(17.85, 20.4, PW, PS, 15.55, 2.0, CONA);
  for (let i = 0; i < 5; i++) {
    const t = i === 4;
    vano(17.9, 20.36, S[i], S[i] + (t ? 2.0 : H), PW, i === 0 || i === 1 ? CLARO : t || i === 3 ? OSC : GRIS, t ? 2 : 3, t ? 2 : 1);
  }
  rejas(17.95, 20.3, PW);

  // right bay
  antepechos(22.1, 25.35, PW, PS, 15.55, 2.0);
  for (let i = 0; i < 5; i++) {
    const t = i === 4;
    vano(22.15, 25.3, S[i], S[i] + (t ? 2.0 : H), PW, i === 2 ? GRIS : CLARO, 3, t ? 2 : 1);
  }
  rejas(22.2, 25.25, PW);
  aviso('frente', 24.2, 25.2, 4.3, 4.75, PS - 0.02, '131-33', { fondo: CON, tinta: 0x2b2926 });

  // ---------- GROUND LEVEL ----------
  // garage gate under the left end
  pano('frente', 0.6, 4.7, 0, B, 1.48, 'liso', 0x1d1a18);
  for (let k = 0; k < 8; k++)
    caja(0.65, 4.65, 0.06 + k * 0.14, 0.12 + k * 0.14, 1.42, 1.5, 'metal', 0x6b4a38);
  for (const x of [0.55, 2.6, 4.7])
    caja(x, x + 0.14, 0, B + 0.02, 1.38, 1.52, 'metal', 0x5a4436);
  // light plinth and short supports under the overhang
  caja(4.9, 25.7, 0, 0.18, 1.42, 1.55, 'concreto', 0xcbc7bb);
  for (const x of [5.6, 10.4, 14.0, 17.5, 21.1, 25.3])
    caja(x, x + 0.35, 0, B + 0.02, 0.95, 1.5, 'concreto', 0xc6c1b3);

  // ---------- WINDOW STRIPS ON OTHER FACES ----------
  function tira(cara, a0, a1, p, nx, d) {
    const s = cara === 'frente' || cara === 'izq' ? -1 : 1;
    pano(cara, a0, a1, B, 14.88, p + s * 0.015, 'concreto', CON);
    for (let i = 0; i < 5; i++)
      ventana(cara, a0 + 0.05, a1 - 0.05, S[i], S[i] + H, p + s * 0.02,
        { vidrio: tono[(i + d) % 7], marco: MARCO, grosor: 0.05, saliente: 0.05, nx: nx, ny: 1 });
  }
  // left side
  tira('izq', 2.0, 4.4, 0.32, 3, 0);
  tira('izq', 13.6, 15.9, 0.45, 3, 2);
  tira('izq', 7.4, 10.9, 5.0, 4, 3);
  // right side
  tira('der', 3.2, 4.9, 25.85, 2, 1);
  tira('der', 13.7, 15.7, 25.65, 2, 4);
  // light wells between both blocks
  tira('fondo', 1.4, 4.0, 6.6, 3, 1);
  tira('fondo', 22.0, 24.6, 6.6, 3, 2);
  tira('frente', 1.4, 4.0, 11.65, 3, 4);
  tira('frente', 22.0, 24.6, 11.65, 3, 0);
  // rear, straight part
  tira('fondo', 1.4, 4.2, 17.95, 3, 3);
  tira('fondo', 5.8, 8.8, 17.95, 3, 0);

  // entrance on the right side of the waist
  pano('der', 7.4, 10.9, 0, 3.6, 20.915, 'concreto', CON);
  ventana('der', 7.8, 10.4, 0.05, 2.5, 20.92, { vidrio: OSC, marco: 0x3a3d3a, grosor: 0.07, saliente: 0.05, nx: 3, ny: 1 });
  aviso('der', 7.8, 10.4, 2.7, 3.2, 20.94, 'KALUNA', { fondo: 0xe6e2d6, tinta: 0x2b2926 });
  for (let i = 1; i < 5; i++)
    ventana('der', 7.6, 10.7, S[i], S[i] + H, 20.9, { vidrio: tono[i], marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 4, ny: 1 });

  // ---------- OBLIQUE REAR WALL ----------
  const zo = x => 20.0 - (x - 12.7) * 0.1667;
  const X1 = 24.9;
  cuad([10.1, 0, 17.94], [12.7, 0, 20.0], [12.7, 14.9, 20.0], [10.1, 14.9, 17.94], 'ladrillo', LADL);
  cuad([12.7, 0, 20.0], [X1, 0, zo(X1)], [X1, 14.9, zo(X1)], [12.7, 14.9, 20.0], 'ladrillo', LADL);
  cuad([10.1, 14.9, 17.94], [12.7, 14.9, 20.0], [X1, 14.9, zo(X1)], [X1, 14.9, 17.9], 'concreto', TECHO);
  const obl = (a, b, y0, y1, o, m, c) =>
    cuad([a, y0, zo(a) + o], [b, y0, zo(b) + o], [b, y1, zo(b) + o], [a, y1, zo(a) + o], m, c);
  [[13.9, 17.3], [19.3, 23.5]].forEach((t, q) => {
    obl(t[0], t[1], B, 14.88, 0.02, 'concreto', CON);
    for (let i = 0; i < 5; i++) {
      obl(t[0] + 0.05, t[1] - 0.05, S[i], S[i] + H, 0.035, 'metal', MARCO);
      const n = q ? 4 : 3, w = (t[1] - t[0] - 0.2) / n;
      for (let k = 0; k < n; k++)
        obl(t[0] + 0.1 + k * w + 0.03, t[0] + 0.1 + (k + 1) * w - 0.03, S[i] + 0.06, S[i] + H - 0.06, 0.05, 'vidrio', tono[(i + q * 2) % 7]);
    }
  });

  // ---------- ROOF ----------
  techo(0.5, 6.6, 1.0, 6.5, 14.92, 'concreto', TECHO);
  techo(6.8, 25.7, 1.3, 6.4, 15.52, 'concreto', TECHO);
  techo(5.1, 20.8, 6.6, 11.7, 14.92, 'concreto', TECHO);
  techo(0.6, 25.5, 11.8, 17.9, 14.92, 'concreto', TECHO);
  // parapets
  caja(0.32, 5.0, 14.88, 15.1, 6.4, 6.6, 'concreto', CONO);
  caja(6.6, 25.85, 15.48, 15.7, 6.4, 6.6, 'concreto', CONO);
  caja(0.45, 25.65, 14.88, 15.15, 11.65, 11.85, 'concreto', CONO);
  caja(0.45, 10.1, 14.88, 15.15, 17.75, 17.95, 'concreto', CONO);
  caja(0.45, 0.65, 14.88, 15.1, 13.6, 15.9, 'concreto', CONO);
  caja(25.45, 25.65, 14.88, 15.1, 13.7, 15.7, 'concreto', CONO);
  caja(5.0, 5.2, 14.88, 15.15, 6.6, 11.7, 'concreto', CONO);
  caja(20.7, 20.9, 14.88, 15.15, 6.6, 11.7, 'concreto', CONO);
  // stair and lift housing
  caja(10.4, 15.6, 14.85, 17.4, 7.2, 11.2, 'ladrillo', LADL);
  caja(10.3, 15.7, 17.4, 17.58, 7.1, 11.3, 'concreto', CONO);
  ventana('izq', 8.2, 10.0, 15.9, 16.8, 10.4, { vidrio: OSC, marco: MARCO, nx: 2 });
  pano('der', 8.4, 9.4, 14.92, 17.0, 15.62, 'metal', 0x5d5f5c);
  // tanks and roof boxes visible above the parapet
  caja(3.1, 4.0, 14.9, 15.75, 1.7, 2.6, 'liso', 0x2e3436);
  caja(3.2, 3.9, 15.75, 15.9, 1.8, 2.5, 'liso', 0x3b4244);
  caja(1.2, 1.8, 15.08, 15.3, 0.9, 1.5, 'liso', 0xd9d9d4);
  caja(16.6, 17.7, 15.5, 16.3, 1.8, 2.7, 'metal', 0x4a4643);
}
