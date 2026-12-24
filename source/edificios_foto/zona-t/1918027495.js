export const medidas = { ancho: 34.0, fondo: 32.2, alto: 23.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa96f58, BR2 = 0x9c6450, SOF = 0xa8614a, CONC = 0xb9b4aa;
  const VID = 0x8b9ba3, OSC = 0x20262a, MAR = 0x2b2a29, REJ = 0x34302d;
  const G = 3.4, H = 2.85, N = 6, T = G + N * H; // T = roof slab
  const ZF = 2.4, ZT = 1.2, ZB = 29, ZR = 14;
  const XL = 0.7, XT = 8.0, XR = 32.6, XRR = 33.85;
  const win = { vidrio: VID, marco: MAR };

  // ---------- main volumes ----------
  caja(XL, XT, 0, T, ZT, ZB, 'ladrillo', BR);          // left tower, down to the ground
  caja(XT, XR, G, T, ZF, ZB, 'ladrillo', BR);          // main body over the porch
  caja(XR, XRR, G, T, ZR, ZB, 'ladrillo', BR);         // stepped rear right volume
  caja(XT, XR, G - 0.18, G, ZF + 0.05, ZB, 'liso', CONC); // porch soffit

  // ---------- recessed ground floor ----------
  caja(XT, 19.4, 0, G - 0.18, 5.0, ZB, 'ladrillo', BR2);
  caja(19.4, 31.0, 0, G - 0.18, 7.5, ZB, 'ladrillo', BR2);
  caja(31.0, XR, 0, G - 0.18, 12, ZB, 'ladrillo', BR2);
  caja(19.4, 21.2, 0, G - 0.18, 3.2, 7.5, 'ladrillo', BR);  // numbered pier
  caja(31.4, XR, 0, G - 0.18, 2.6, 3.8, 'ladrillo', BR);    // corner pier
  caja(26.9, 28.1, 0, G - 0.18, 2.8, 7.5, 'ladrillo', BR);  // pier behind the trees
  aviso('frente', 19.75, 20.85, 2.35, 2.75, 3.17, '9-39', { fondo: BR, tinta: 0x2a211d });
  ventana('frente', 14.6, 19.0, 0.1, 2.8, 5.0, { vidrio: OSC, marco: MAR, nx: 4 });
  ventana('frente', 9.2, 12.6, 0.8, 2.7, 5.0, { vidrio: OSC, marco: MAR, nx: 3 });
  ventana('frente', 21.8, 24.5, 0.9, 2.75, 7.5, { vidrio: OSC, marco: MAR, nx: 2 });
  caja(22.4, 23.6, 0.35, 0.65, 7.44, 7.5, 'metal', REJ);
  caja(25.0, 26.5, 0, 2.6, 7.4, 7.5, 'liso', 0x35251d);
  caja(25.72, 25.78, 0, 2.6, 7.36, 7.42, 'metal', MAR);
  ventana('frente', 28.7, 30.5, 0.8, 2.6, 7.5, { vidrio: OSC, marco: MAR, nx: 2 });
  ventana('frente', 2.2, 4.8, 0.9, 2.6, ZT, { vidrio: VID, marco: MAR, nx: 3 });

  // ---------- projecting brick balcony with railing ----------
  const balcon = (a, b, y) => {
    const z0 = 1.05, t = 0.18, lo = y - 0.32, hi = y + 0.55;
    caja(a, b, lo, y + 0.02, z0, ZF, 'liso', SOF);
    caja(a, b, lo + 0.01, hi, z0 - 0.01, z0 + t, 'ladrillo', BR);
    caja(a - 0.01, a + t, lo + 0.01, hi, z0 + t, ZF, 'ladrillo', BR);
    caja(b - t, b + 0.01, lo + 0.01, hi, z0 + t, ZF, 'ladrillo', BR);
    const o = { alto: 0.5, color: REJ, cada: 0.24 };
    baranda('frente', a + 0.05, b - 0.05, hi, z0 + 0.1, o);
    baranda('izq', z0 + 0.1, ZF, hi, a + 0.09, o);
    baranda('der', z0 + 0.1, ZF, hi, b - 0.09, o);
  };
  // glazed stretch between balconies: low sill plus railing
  const tramo = (a, b, y) => {
    caja(a, b, y - 0.05, y + 0.1, ZF - 0.16, ZF, 'ladrillo', BR2);
    baranda('frente', a, b, y + 0.1, ZF - 0.11, { alto: 0.85, color: REJ, cada: 0.24 });
  };

  // ---------- main facade ----------
  for (let i = 0; i < N; i++) {
    const y = G + i * H;
    // tower
    ventana('frente', 1.9, 4.5, y + 0.7, y + 2.35, ZT, { vidrio: VID, marco: MAR, nx: 3, ny: 2 });
    // right-hand part: small square window and wide window
    ventana('frente', 26.4, 27.5, y + 0.95, y + 2.3, ZF, { vidrio: VID, marco: MAR, nx: 2 });
    ventana('frente', 28.9, 31.6, y + 0.75, y + 2.35, ZF, { vidrio: VID, marco: MAR, nx: 3 });
    caja(28.8, 31.7, y + 0.64, y + 0.74, ZF - 0.08, ZF, 'ladrillo', BR2);

    if (i === 0) { // first upper floor, no balconies
      ventana('frente', 8.7, 9.5, y + 0.9, y + 2.2, ZF, win);
      ventana('frente', 10.4, 13.6, y + 0.7, y + 2.3, ZF, { vidrio: VID, marco: MAR, nx: 4 });
      ventana('frente', 15.4, 18.6, y + 0.7, y + 2.3, ZF, { vidrio: VID, marco: MAR, nx: 4 });
      ventana('frente', 20.2, 23.2, y + 0.7, y + 2.3, ZF, { vidrio: VID, marco: MAR, nx: 4 });
      continue;
    }
    if (i % 2 === 1) { // balconies B and D
      ventana('frente', 8.7, 9.5, y + 0.9, y + 2.2, ZF, win);
      ventana('frente', 10.3, 15.6, y + 0.12, y + 2.35, ZF, { vidrio: VID, marco: MAR, nx: 6 });
      ventana('frente', 15.75, 23.1, y + 0.12, y + 2.35, ZF, { vidrio: VID, marco: MAR, nx: 8 });
      tramo(10.3, 11.8, y);
      balcon(11.8, 15.8, y);
      tramo(15.8, 19.2, y);
      balcon(19.2, 23.2, y);
    } else { // balconies A and C
      ventana('frente', 8.7, 9.5, y + 0.9, y + 2.2, ZF, win);
      ventana('frente', 10.3, 15.4, y + 0.12, y + 2.35, ZF, { vidrio: VID, marco: MAR, nx: 6 });
      ventana('frente', 15.55, 23.1, y + 0.12, y + 2.35, ZF, { vidrio: VID, marco: MAR, nx: 8 });
      balcon(8.15, 12.1, y);
      tramo(12.1, 15.5, y);
      balcon(15.5, 19.5, y);
      tramo(19.5, 23.1, y);
    }
    // small round-ish wall lamps under the glazing
    const lx = i % 2 === 1 ? 17.5 : 13.8;
    caja(lx, lx + 0.18, y - 0.5, y - 0.32, ZF - 0.15, ZF, 'liso', 0xd8d4cc);
  }

  // ---------- right side, left side, back ----------
  for (let i = 0; i < N; i++) {
    const y = G + i * H;
    ventana('der', 5.6, 6.8, y + 0.9, y + 2.25, XR, { vidrio: VID, marco: MAR, nx: 2 });
    ventana('der', 10.4, 11.6, y + 0.9, y + 2.25, XR, { vidrio: VID, marco: MAR, nx: 2 });
    ventana('der', 16.0, 17.6, y + 0.8, y + 2.25, XRR, { vidrio: VID, marco: MAR, nx: 2 });
    ventana('der', 20.6, 22.2, y + 0.8, y + 2.25, XRR, { vidrio: VID, marco: MAR, nx: 2 });
    ventana('der', 25.2, 26.8, y + 0.8, y + 2.25, XRR, { vidrio: VID, marco: MAR, nx: 2 });
    ventana('izq', 5.0, 6.4, y + 0.8, y + 2.25, XL, { vidrio: VID, marco: MAR, nx: 2 });
    ventana('izq', 13.0, 14.4, y + 0.8, y + 2.25, XL, { vidrio: VID, marco: MAR, nx: 2 });
    ventana('izq', 21.5, 22.9, y + 0.8, y + 2.25, XL, { vidrio: VID, marco: MAR, nx: 2 });
  }
  rejilla(1.6, 33.0, G, T, 7, N, (a0, a1, y0, y1, i, j) => {
    ventana('fondo', a0 + 0.9, a1 - 0.9, y0 + 0.75, y0 + 2.3, ZB, { vidrio: VID, marco: MAR, nx: 3 });
  });
  // downpipe on the right side
  caja(XR, XR + 0.1, G, T, 8.4, 8.5, 'metal', 0xc9c4bb);

  // ---------- roof, parapets and glass balustrade ----------
  const P = T + 0.9, e = 0.25, GR = 0x8d8881;
  techo(XL + e, XT, ZT + e, ZB - e, T + 0.02, 'concreto', GR);
  techo(XT, XR - e, ZF + e, ZB - e, T + 0.02, 'concreto', GR);
  techo(XR - e, XRR - e, ZR + e, ZB - e, T + 0.02, 'concreto', GR);
  const par = (x0, x1, z0, z1) => {
    caja(x0, x1, T, P, z0, z1, 'ladrillo', BR);
    caja(x0, x1, P, P + 0.08, z0, z1, 'concreto', 0xb79a8b);
  };
  par(XL, XT, ZT, ZT + e);
  par(XT - e, XT, ZT + e, ZF + e);
  par(XT, XR, ZF, ZF + e);
  par(XL, XL + e, ZT + e, ZB - e);
  par(XR - e, XR, ZF + e, ZR);
  par(XR - e, XRR, ZR, ZR + e);
  par(XRR - e, XRR, ZR + e, ZB - e);
  par(XL, XRR, ZB - e, ZB);
  const gl = { alto: 0.65, color: 0x8f979a, vidrio: 0xb5c6c8 };
  baranda('frente', XT, XR - 0.1, P + 0.08, ZF + 0.12, gl);
  baranda('der', ZF + 0.12, ZR, P + 0.08, XR - 0.12, gl);
  baranda('frente', XL + 0.1, XT - 0.1, P + 0.08, ZT + 0.12, gl);

  // stair / lift core and service volumes, set well back
  caja(14.5, 21.5, T, 23.4, 14, 20.5, 'ladrillo', BR2);
  caja(14.35, 21.65, 23.4, 23.6, 13.85, 20.65, 'concreto', 0xa39c93);
  ventana('frente', 15.4, 17.6, T + 0.9, T + 2.2, 14, { vidrio: VID, marco: MAR, nx: 3 });
  caja(18.8, 19.8, T, T + 2.1, 13.94, 14, 'metal', 0x55504b);
  caja(25, 27.2, T, T + 1.2, 19, 21, 'metal', 0x9a9c9b);
  caja(6, 7.6, T, T + 1.1, 20, 22, 'metal', 0x9a9c9b);
}
