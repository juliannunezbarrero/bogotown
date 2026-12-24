export const medidas = { ancho: 76.6, fondo: 19.4, alto: 16.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb07a5c, BR2 = 0x9c6a50, PANEL = 0x51482f, MARCO = 0x2b2826;
  const LAMA = 0xb9bbb9, OSC = 0x25282a, LOSA = 0x85827c;
  const XL = 0.2, XA = 3.0, XM = 38.3, XB = 73.6, XR = 76.4;
  const F1 = 0, B1 = 13.6, F2 = 5.8, B2 = 19.2;
  const S1 = 5.0, S2 = 10.8;
  const TOP = 15.4, PAR = 16.0, H = 2.5, Y0 = 0.3;
  const vidrios = [0x56636b, 0x6f7d85, 0x46525a, 0xa9b1b3, 0x5d6a70, 0x7d8a90, 0x4b5559];
  const tono = (n) => vidrios[((n % 7) + 7) % 7];

  // ---------- volumes: two offset slabs plus a stepped-back wing at each end ----------
  caja(XA, XM, 0, TOP, F1, B1, 'ladrillo', BR);
  caja(XM, XB, 0, TOP, F2, B2, 'ladrillo', BR);
  caja(XL, XA, 0, TOP, S1, B1, 'ladrillo', BR);
  caja(XB, XR, 0, TOP, S2, B2, 'ladrillo', BR);

  // roof surfaces
  techo(XA, XM, F1, B1, TOP + 0.02, 'concreto', LOSA);
  techo(XM, XB, F2, B2, TOP + 0.02, 'concreto', LOSA);
  techo(XL, XA, S1, B1, TOP + 0.02, 'concreto', LOSA);
  techo(XB, XR, S2, B2, TOP + 0.02, 'concreto', LOSA);

  // parapets following the stepped outline
  const T = 0.25;
  const murete = (x0, x1, z0, z1) => {
    caja(x0, x1, TOP, PAR, z0, z1, 'ladrillo', BR);
    caja(x0, x1, PAR, PAR + 0.06, z0, z1, 'concreto', 0x6d5548);
  };
  murete(XA, XM, F1, F1 + T);
  murete(XM, XB, F2, F2 + T);
  murete(XL, XA, S1, S1 + T);
  murete(XB, XR, S2, S2 + T);
  murete(XL, XM, B1 - T, B1);
  murete(XM, XR, B2 - T, B2);
  murete(XL, XL + T, S1 + T, B1 - T);
  murete(XA, XA + T, F1 + T, S1);
  murete(XM - T, XM, F1 + T, F2);
  murete(XM, XM + T, F2 + T, B2 - T);
  murete(XB - T, XB, F2 + T, S2);
  murete(XR - T, XR, S2 + T, B2 - T);

  // ---------- helpers ----------
  // box attached to a wall, projecting d metres outward
  const pegado = (cara, a0, a1, y0, y1, p, d, mat, col) => {
    if (cara === 'frente') caja(a0, a1, y0, y1, p - d, p, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p, p + d, mat, col);
    else if (cara === 'izq') caja(p - d, p, y0, y1, a0, a1, mat, col);
    else caja(p, p + d, y0, y1, a0, a1, mat, col);
  };
  const fuera = (cara, p, d) => (cara === 'frente' || cara === 'izq') ? p - d : p + d;

  // window screened by projecting vertical louvres
  const persiana = (cara, a0, a1, y0, y1, p, n) => {
    pano(cara, a0, a1, y0, y1, fuera(cara, p, 0.02), 'vidrio', OSC);
    pegado(cara, a0, a1, y0 - 0.05, y0 + 0.02, p, 0.1, 'metal', 0x77797a);
    const w = 0.09, paso = (a1 - a0 - w) / (n - 1);
    for (let k = 0; k < n; k++) {
      const a = a0 + k * paso;
      pegado(cara, a, a + w, y0, y1, p, 0.18, 'metal', LAMA);
    }
  };

  // apartment bay: wide window above, olive panel, half window + louvres below
  const modulo = (cara, a0, p, panelDer, semilla, detalle) => {
    const W = 5.8, a1 = a0 + W, m = a0 + W / 2;
    const h0 = panelDer ? m : a0, h1 = panelDer ? a1 : m;
    const v0 = panelDer ? a0 + 0.35 : a1 - 2.15;
    const v1 = v0 + 1.8;
    for (let k = 0; k < 3; k++) {
      const yb = Y0 + k * 2 * H;
      const l0 = yb + 0.7, l1 = yb + 2.1;
      const u0 = yb + H + 0.75, u1 = yb + H + 2.15;
      const s = semilla + k * 3;
      ventana(cara, h0, h1, l0, l1, p, { vidrio: tono(s + 1), marco: MARCO, nx: detalle ? 4 : 2, ny: 1 });
      pano(cara, h0, h1, l1, u0, fuera(cara, p, 0.025), 'liso', PANEL);
      if (detalle) {
        ventana(cara, a0, m, u0, u1, p, { vidrio: tono(s), marco: MARCO, nx: 3, ny: 1 });
        ventana(cara, m, a1, u0, u1, p, { vidrio: tono(s + 2), marco: MARCO, nx: 3, ny: 1 });
      } else {
        ventana(cara, a0, a1, u0, u1, p, { vidrio: tono(s), marco: MARCO, nx: 4, ny: 1 });
      }
      persiana(cara, v0, v1, yb + 0.8, yb + 1.95, p, detalle ? 8 : 4);
    }
  };

  // small windows, only on the lower level of each pair
  const chicas = (cara, a0, a1, p, nx, semilla, desde) => {
    for (let k = desde; k < 3; k++) {
      const yb = Y0 + k * 2 * H;
      ventana(cara, a0, a1, yb + 0.7, yb + 2.05, p, { vidrio: tono(semilla + k), marco: MARCO, nx: nx, ny: 1 });
    }
  };

  // ---------- main facade and back ----------
  const inicios = [1.0, 10.6, 18.9, 28.5];
  const panelIzqBloque = [false, false, true, false];
  const panelDerBloque = [true, false, true, true];
  for (let i = 0; i < 4; i++) {
    modulo('frente', XA + inicios[i], F1, panelIzqBloque[i], i * 2 + 1, true);
    modulo('frente', XM + inicios[i], F2, panelDerBloque[i], i * 3 + 2, true);
    modulo('fondo', XA + inicios[i], B1, panelIzqBloque[i], i + 3, false);
    modulo('fondo', XM + inicios[i], B2, panelDerBloque[i], i + 5, false);
  }
  const bloques = [[XA, F1, B1], [XM, F2, B2]];
  for (let b = 0; b < 2; b++) {
    const x = bloques[b][0], f = bloques[b][1], t = bloques[b][2];
    chicas('frente', x + 8.9, x + 10.0, f, 2, b + 2, 0);
    chicas('frente', x + 25.3, x + 26.4, f, 2, b + 4, 0);
    chicas('fondo', x + 8.9, x + 10.0, t, 1, b + 1, 1);
    chicas('fondo', x + 25.3, x + 26.4, t, 1, b + 3, 1);
    // rear entrances
    for (const e of [8.4, 24.9]) {
      ventana('fondo', x + e, x + e + 1.8, 0.05, 2.3, t, { vidrio: 0x3d474c, marco: MARCO, nx: 2, ny: 1 });
      pegado('fondo', x + e - 0.2, x + e + 2.0, 2.45, 2.6, t, 0.18, 'concreto', 0x8b8780);
    }
    // construction joint and downpipes
    pano('frente', x + 17.63, x + 17.67, 0, PAR, f - 0.012, 'liso', 0x4b352b);
    for (const d of [17.1, 18.4]) {
      pegado('frente', x + d, x + d + 0.07, 0, 12.4, f, 0.07, 'metal', 0x6f4b3c);
    }
    pegado('frente', x + 8.0, x + 8.05, 0, TOP, f, 0.04, 'metal', 0x7b5443);
    // small upstand at the joint, as seen on the skyline
    caja(x + 17.5, x + 17.8, PAR + 0.06, PAR + 0.3, f, f + T, 'ladrillo', BR2);
    // roof drain spouts under the parapet
    for (let i = 0; i < 8; i++) {
      const g = x + 2.2 + i * 4.4;
      pegado('frente', g, g + 0.12, TOP + 0.1, TOP + 0.22, f, 0.16, 'metal', 0x3a3230);
    }
    // vent grilles next to the joint
    for (let k = 1; k < 3; k++) {
      const y = Y0 + k * 2 * H + 0.15;
      pano('frente', x + 16.7, x + 16.95, y, y + 0.25, f - 0.015, 'liso', 0x4a3a31);
    }
    // weathering stains below the coping
    pano('frente', x, x + 35.3, PAR - 0.18, PAR, f - 0.01, 'ladrillo', BR2);
  }

  // ---------- step between slabs ----------
  chicas('der', 4.55, 5.2, XM, 1, 2, 0);
  chicas('izq', 14.2, 14.85, XM, 1, 4, 0);

  // ---------- stepped-back end wings ----------
  chicas('frente', 1.3, 1.95, S1, 1, 1, 0);
  chicas('frente', 74.65, 75.3, S2, 1, 3, 0);
  chicas('izq', 2.4, 4.0, XA, 2, 2, 0);
  chicas('der', 8.2, 9.8, XB, 2, 5, 0);

  // outer side facades: windows alternating with louvres
  const lateral = (cara, z, p, semilla) => {
    for (let k = 0; k < 3; k++) {
      const yb = Y0 + k * 2 * H;
      persiana(cara, z + 1.2, z + 3.6, yb + 0.8, yb + 1.95, p, 8);
      ventana(cara, z + 1.2, z + 3.6, yb + H + 0.75, yb + H + 2.15, p,
        { vidrio: tono(semilla + k), marco: MARCO, nx: 4, ny: 1 });
      ventana(cara, z + 5.4, z + 6.6, yb + 0.7, yb + 2.1, p,
        { vidrio: tono(semilla + k + 2), marco: MARCO, nx: 2, ny: 1 });
      pano(cara, z + 5.4, z + 6.6, yb + 2.1, yb + H + 0.75, fuera(cara, p, 0.025), 'liso', PANEL);
      ventana(cara, z + 5.4, z + 6.6, yb + H + 0.75, yb + H + 2.15, p,
        { vidrio: tono(semilla + k + 4), marco: MARCO, nx: 2, ny: 1 });
    }
  };
  lateral('izq', S1, XL, 1);
  lateral('der', S2, XR, 3);

  // ---------- signs visible on the facade ----------
  pano('frente', 3.3, 4.1, 4.75, 5.05, F1 - 0.03, 'liso', 0x2f6b5e);
  aviso('frente', XM + 11.5, XM + 13.4, Y0 + 4 * H + 0.85, Y0 + 4 * H + 1.95, F2 - 0.09,
    'SE VENDE', { fondo: 0xe6e4df, tinta: 0xb5473f });
}
