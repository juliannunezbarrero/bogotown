export const medidas = { ancho: 14.3, fondo: 26.5, alto: 28.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x94705c, LAD2 = 0x856351, CON = 0xaaa196, CON2 = 0x958d83;
  const VID = 0x55656d, VOSC = 0x27313a, MAR = 0x35322f, PERS = 0xc3c8c5, MET = 0x4a4d50;
  const XL = 0.6, XR = 13.3, ZB = 26.3;
  const B = 5.6, H = 2.85, N = 6, T = B + N * H, P = T + 2.9;
  const V = { vidrio: VID, marco: MAR };

  // ---------- main volumes ----------
  caja(XL, XR, 0, B, 1.2, ZB, 'ladrillo', LAD);
  caja(XL, XR, B, T, 3, ZB, 'ladrillo', LAD);
  caja(5.2, XR, B, T, 0.5, 3, 'ladrillo', LAD);
  caja(XR, 14.15, 0, T, 2.2, 15.7, 'ladrillo', LAD);
  caja(XL, XR, T, P, 5.6, ZB, 'ladrillo', LAD);
  caja(5.2, XR, T, P - 0.35, 1.3, 5.6, 'concreto', CON);

  // ---------- typical floors ----------
  for (let k = 0; k < N; k++) {
    const f = B + k * H;

    // corner balcony: slab, brick front parapet, concrete side parapet
    caja(0.1, 5.2, f - 0.3, f, -0.7, 3, 'concreto', CON2);
    caja(0.1, 5.2, f, f + 0.75, -0.7, -0.5, 'ladrillo', LAD);
    pano('frente', 0.1, 5.2, f - 0.3, f, -0.72, 'ladrillo', LAD);
    caja(0.1, 0.3, f, f + 0.75, -0.5, 3, 'concreto', CON);
    caja(0.1, XL, f - 0.3, f + 0.75, 3, 4.4, 'concreto', CON);
    caja(5.0, 5.2, f, f + 0.75, -0.5, 0.5, 'ladrillo', LAD);
    baranda('frente', 0.15, 5.15, f + 0.75, -0.6, { alto: 0.4, color: 0x24262a, cada: 0.3 });
    baranda('izq', -0.6, 2.9, f + 0.75, 0.2, { alto: 0.4, color: 0x24262a, cada: 0.3 });
    ventana('frente', 1.0, 4.9, f + 0.05, f + 2.4, 3, { vidrio: VOSC, marco: MAR, nx: 3 });

    // left side, strip between balcony and chimney
    caja(0.45, XL, f + 0.75, f + 2.55, 3, 4.4, 'concreto', CON);
    ventana('izq', 4.5, 5.45, f + 0.3, f + 2.35, XL, V);

    // small windows in the central brick shaft
    ventana('frente', 6.2, 6.85, f + 1.0, f + 2.2, 0.5, V);
    ventana('frente', 8.6, 9.2, f + 1.0, f + 2.2, 0.5, V);

    // right corner bay: projecting brick spandrel with corner glazing above
    caja(10.2, XR, f - 0.3, f + 0.95, -0.3, 0.5, 'ladrillo', LAD);
    caja(10.2, XR, f + 0.95, f + 1.02, -0.3, 0.5, 'concreto', CON);
    ventana('frente', 10.4, 13.2, f + 1.02, f + 2.5, 0.5, { vidrio: 0x7d8f97, marco: MAR, nx: 2 });
    ventana('der', 0.65, 2.05, f + 1.02, f + 2.5, XR, { vidrio: 0x7d8f97, marco: MAR });
  }

  // concrete slab over the top balcony (penthouse terrace)
  caja(0.1, 5.2, T - 0.3, T, -0.7, 3, 'concreto', CON);
  caja(0.1, 5.2, T, T + 0.35, -0.7, -0.5, 'concreto', CON);
  caja(0.1, 0.3, T, T + 0.35, -0.5, 3, 'concreto', CON);
  caja(0.1, XL, T - 0.3, T + 0.35, 3, 5.6, 'concreto', CON);
  baranda('frente', 0.15, 5.15, T + 0.35, -0.6, { alto: 0.7, color: MET, vidrio: 0x8fa3aa });
  baranda('izq', -0.6, 4.2, T + 0.35, 0.2, { alto: 0.7, color: MET, vidrio: 0x8fa3aa });

  // ---------- left side: the exact window rhythm ----------
  for (let k = 0; k <= N; k++) {
    const f = B + k * H;
    if (k < N) {
      caja(0.5, XL, f + 0.45, f + 2.2, 9.3, 10.7, 'concreto', CON);
      ventana('izq', 10.7, 13.3, f + 0.45, f + 2.2, XL, { vidrio: VID, marco: MAR, nx: 2 });
      ventana('izq', 14.9, 16.8, f + 1.25, f + 1.85, XL, { vidrio: PERS, marco: MAR });
      ventana('izq', 18.0, 19.2, f + 0.8, f + 2.1, XL, V);
      ventana('izq', 21.2, 23.0, f + 0.7, f + 2.15, XL, { vidrio: VID, marco: MAR, nx: 2 });
    } else {
      ventana('izq', 9.6, 11.0, f + 0.5, f + 2.3, XL, V);
      ventana('izq', 13.4, 18.0, f + 0.3, f + 2.5, XL, { vidrio: 0x71858f, marco: MAR, nx: 4, ny: 2 });
      ventana('izq', 20.5, 23.2, f + 0.5, f + 2.3, XL, { vidrio: VID, marco: MAR, nx: 2 });
    }
  }

  // ---------- chimney tower ----------
  caja(0.15, 2.3, 0, 28.4, 5.6, 8.5, 'ladrillo', LAD);
  caja(0.1, 2.35, 28.4, 28.6, 5.55, 8.55, 'concreto', CON2);
  pano('izq', 6.1, 8.0, 27.5, 28.1, 0.13, 'liso', 0x24211f);
  pano('frente', 0.6, 1.9, 27.5, 28.1, 5.58, 'liso', 0x24211f);
  // concrete block beside the chimney
  caja(XL, 2.6, T, P + 0.7, 4.3, 5.6, 'concreto', CON);
  ventana('izq', 4.6, 5.3, T + 0.5, T + 2.4, XL, V);

  // ---------- penthouse ----------
  ventana('frente', 2.8, 5.1, T + 0.05, T + 2.4, 5.6, { vidrio: VOSC, marco: MET, nx: 2 });
  ventana('frente', 5.4, 13.1, T + 0.3, T + 2.4, 1.3, { vidrio: 0x9fb2b8, marco: MET, nx: 7 });
  ventana('izq', 1.6, 5.3, T + 0.1, T + 2.4, 5.2, { vidrio: 0x8fa3aa, marco: MET, nx: 3 });
  ventana('der', 1.5, 5.3, T + 0.3, T + 2.4, XR, { vidrio: 0x9fb2b8, marco: MET, nx: 3 });
  caja(5.0, XR, P - 0.35, P + 0.15, 0.4, 5.6, 'concreto', CON);
  caja(5.2, XR, T, T + 0.25, 0.5, 1.3, 'concreto', CON);
  baranda('frente', 5.3, 13.2, T + 0.25, 0.6, { alto: 0.75, color: MET, vidrio: 0x8fa3aa });

  // ---------- roof ----------
  techo(XL, XR, 5.6, ZB, P + 0.02, 'concreto', 0x8b8780);
  caja(XL, XL + 0.25, P, P + 0.5, 8.5, ZB, 'concreto', CON);
  caja(XR - 0.25, XR, P, P + 0.5, 5.6, ZB, 'concreto', CON);
  caja(XL + 0.25, XR - 0.25, P, P + 0.5, ZB - 0.25, ZB, 'concreto', CON);
  caja(XR, 14.2, T, T + 0.3, 2.2, 15.7, 'concreto', CON);
  // stair and lift machine room
  caja(6, 10, P, P + 2.2, 14, 19, 'ladrillo', LAD2);
  caja(5.9, 10.1, P + 2.2, P + 2.35, 13.9, 19.1, 'concreto', CON2);
  ventana('frente', 6.6, 7.6, P + 0.05, P + 2.0, 14, { vidrio: VOSC, marco: MET });

  // steel and glass pergolas
  const pergola = (x0, x1, z0, z1, y, h0, h1) => {
    const t = 0.08;
    caja(x0, x0 + t, y, y + h0, z0, z0 + t, 'metal', MET);
    caja(x1 - t, x1, y, y + h0, z0, z0 + t, 'metal', MET);
    caja(x0, x0 + t, y, y + h1, z1 - t, z1, 'metal', MET);
    caja(x1 - t, x1, y, y + h1, z1 - t, z1, 'metal', MET);
    caja(x0, x1, y + h0 - t, y + h0, z0, z0 + t, 'metal', MET);
    caja(x0, x1, y + h1 - t, y + h1, z1 - t, z1, 'metal', MET);
    inclinado(x0, x1, y + h0, z0, y + h1, z1, 'vidrio', 0x66757c);
    const n = 5;
    for (let i = 0; i <= n; i++) {
      const x = x0 + (x1 - x0 - t) * i / n;
      cuad([x, y + h0 + 0.03, z0], [x + t, y + h0 + 0.03, z0],
           [x + t, y + h1 + 0.03, z1], [x, y + h1 + 0.03, z1], 'metal', MET);
    }
  };
  pergola(0.9, 4.2, 10, 14, P, 1.5, 2.2);
  pergola(2.7, 5.1, 1.2, 5.5, T, 2.7, 3.4);
  pergola(6.5, 12.8, 1.2, 5.0, P + 0.15, 0.8, 1.6);

  // ---------- lower floors, main facade ----------
  caja(XL, XR, B - 0.35, B, 0.5, 1.2, 'concreto', CON2);
  ventana('frente', 1.1, 3.0, 3.1, 5.1, 1.2, { vidrio: PERS, marco: MAR });
  ventana('frente', 3.7, 5.4, 3.1, 5.1, 1.2, { vidrio: PERS, marco: MAR });
  ventana('frente', 6.0, 7.5, 3.1, 5.1, 1.2, { vidrio: PERS, marco: MAR });
  // garage opening
  caja(1.0, 4.9, 2.45, 2.7, 0.9, 1.2, 'concreto', CON);
  pano('frente', 1.2, 4.7, 0, 2.45, 1.17, 'metal', 0x2b2927);
  for (let i = 1; i < 6; i++) caja(1.2, 4.7, i * 0.4, i * 0.4 + 0.04, 1.12, 1.2, 'metal', 0x474340);
  // two storey entrance glazing with pale band
  ventana('frente', 8.2, 12.3, 0.05, 2.35, 1.2, { vidrio: VOSC, marco: 0x1f1f20, nx: 4 });
  caja(8.1, 12.4, 2.35, 2.95, 1.0, 1.2, 'concreto', 0xc4c0b5);
  ventana('frente', 8.2, 12.3, 2.95, 5.2, 1.2, { vidrio: VOSC, marco: 0x1f1f20, nx: 4 });
  caja(12.4, XR, 0, B - 0.35, 0.5, 1.2, 'ladrillo', LAD);
  caja(7.6, 8.1, 0, B - 0.35, 0.8, 1.2, 'ladrillo', LAD);
  ventana('frente', 5.7, 7.1, 0.9, 2.2, 1.2, V);

  // ---------- lower floors, left side ----------
  caja(0.4, XL, 2.6, 2.9, 1.2, 5.6, 'concreto', CON);
  caja(0.4, XL, 2.6, 2.9, 8.5, ZB, 'concreto', CON);
  ventana('izq', 1.7, 4.9, 3.1, 5.1, XL, { vidrio: VOSC, marco: MAR, nx: 3 });
  ventana('izq', 9.6, 13.3, 3.2, 5.0, XL, { vidrio: VID, marco: MAR, nx: 3 });
  ventana('izq', 15, 16.8, 3.6, 4.8, XL, V);
  ventana('izq', 18.0, 19.2, 3.6, 4.8, XL, V);
  ventana('izq', 21.2, 23.0, 3.4, 4.9, XL, V);

  // ---------- right side (inferred) ----------
  for (let k = -1; k < N; k++) {
    const f = B + k * H;
    ventana('der', 3.2, 5.6, f + 0.7, f + 2.25, 14.15, { vidrio: VID, marco: MAR, nx: 2 });
    ventana('der', 7.6, 8.4, f + 1.0, f + 2.2, 14.15, V);
    ventana('der', 10.6, 13.6, f + 0.7, f + 2.25, 14.15, { vidrio: VID, marco: MAR, nx: 2 });
    ventana('der', 17.6, 18.8, f + 0.9, f + 2.2, XR, V);
    ventana('der', 21.4, 23.8, f + 0.7, f + 2.25, XR, { vidrio: VID, marco: MAR, nx: 2 });
  }
  ventana('der', 8, 11, T + 0.6, T + 2.3, XR, { vidrio: VID, marco: MAR, nx: 2 });
  ventana('der', 18, 21, T + 0.6, T + 2.3, XR, { vidrio: VID, marco: MAR, nx: 2 });

  // ---------- back (inferred) ----------
  for (let k = -1; k <= N; k++) {
    const f = B + k * H;
    ventana('fondo', 1.6, 4.4, f + 0.6, f + 2.25, ZB, { vidrio: VID, marco: MAR, nx: 2 });
    ventana('fondo', 6.0, 6.9, f + 1.1, f + 2.1, ZB, V);
    ventana('fondo', 7.6, 8.5, f + 1.1, f + 2.1, ZB, V);
    ventana('fondo', 9.7, 12.4, f + 0.6, f + 2.25, ZB, { vidrio: VID, marco: MAR, nx: 2 });
  }
}
