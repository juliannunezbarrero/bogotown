export const medidas = { ancho: 27.8, fondo: 34.4, alto: 21.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x7b4036, BR2 = 0x70392f, JUNTA = 0x5e2d26, COR = 0x6f3b34;
  const BEIGE = 0xcdb18e, BEIGE2 = 0xb99c7a, FRANJA = 0x6b3029, ZOC = 0xd8d2c8;
  const ALU = 0xc4c8ca, LAMA = 0x8d9294, OSC = 0x24272a, MARCO = 0xb4b9bc;
  const VID = [0x6f7675, 0x7d827d, 0x5c6467, 0x868981, 0x3c464e, 0x747a78, 0x666d6e];
  const X0 = 0.25, X1 = 27.55, ZB = 34.2;
  const YB = 3.5, YP = 19.9, PISO = 3.2, S0 = 5.2, HV = 1.75, H = 21.7;

  // ---------- volumes ----------
  // ground floor, with the car park opening left hollow
  caja(X0, 1.5, 0, YB, 1.5, 6, 'liso', BEIGE);
  caja(7.1, X1, 0, YB, 1.5, 6, 'liso', BEIGE);
  caja(X0, X1, 0, YB, 6, ZB, 'liso', BEIGE);
  // upper body
  caja(X0, X1, YB, YP, 1.1, ZB, 'liso', BR);

  // ---------- main facade: three stepped planes ----------
  const segs = [
    { a: X0, b: 5.6, z: 0.8, n: 3 },
    { a: 5.6, b: 11.1, z: 0.4, n: 3 },
    { a: 11.1, b: X1, z: 0, n: 9 }
  ];
  segs.forEach((s, si) => {
    caja(s.a, s.b, YB, YP, s.z + 0.15, 1.15, 'liso', BR2);
    cuad([s.a, YB, s.z], [s.b, YB, s.z], [s.b, YB, 1.5], [s.a, YB, 1.5], 'liso', BEIGE2);
    for (let k = 0; k < 5; k++) {
      const y0 = k === 0 ? YB : S0 + HV + PISO * (k - 1);
      const y1 = S0 + PISO * k;
      caja(s.a, s.b, y0, y1, s.z, s.z + 0.2, 'liso', BR);
      // cladding joints
      const nj = Math.round((s.b - s.a) / 0.93);
      for (let j = 1; j < nj; j++) {
        const x = s.a + (s.b - s.a) * j / nj;
        pano('frente', x - 0.012, x + 0.012, y0, y1, s.z - 0.012, 'liso', JUNTA);
      }
      const ym = (y0 + y1) / 2;
      pano('frente', s.a, s.b, ym - 0.012, ym + 0.012, s.z - 0.012, 'liso', JUNTA);
      // light sill and louvre strip above the glass
      caja(s.a, s.b, y1, y1 + 0.11, s.z - 0.06, s.z + 0.2, 'metal', ALU);
      caja(s.a, s.b, y1 + HV - 0.16, y1 + HV, s.z + 0.04, s.z + 0.2, 'metal', LAMA);
      pano('frente', s.a, s.b, y1 + HV - 0.1, y1 + HV - 0.07, s.z + 0.025, 'metal', ALU);
      rejilla(s.a, s.b, y1 + 0.11, y1 + HV - 0.16, s.n, 1, (a0, a1, b0, b1, i) => {
        let c = VID[(i * 3 + k * 5 + si * 2 + ((i * k) % 3)) % VID.length];
        if (si === 2 && k === 3 && (i === 1 || i === 2)) c = 0x26313d;
        if (si === 2 && k === 0 && i < 3) c = 0x3a4648;
        if (si === 2 && k === 1 && i > 3) c = 0x35404a;
        ventana('frente', a0, a1, b0, b1, s.z + 0.15, { vidrio: c, marco: MARCO, grosor: 0.045, saliente: 0.06, ny: 3 });
      }, { margenX: 0, margenY: 0 });
    }
    // strip closing the wall under the cornice
    caja(s.a, s.b, S0 + HV + PISO * 4, YP, s.z, s.z + 0.2, 'metal', LAMA);
  });

  // ---------- side facades ----------
  const lado = (cara, x, vanos) => {
    const o = cara === 'izq' ? -1 : 1;
    for (let k = 0; k < 5; k++) {
      const y = S0 + PISO * k;
      vanos.forEach((v, vi) => {
        const n = Math.max(1, Math.round((v[1] - v[0]) / 2));
        const m = cara === 'izq' ? [x - 0.1, x + 0.05] : [x - 0.05, x + 0.1];
        caja(m[0], m[1], y, y + 0.1, v[0], v[1], 'metal', ALU);
        rejilla(v[0], v[1], y + 0.1, y + HV - 0.05, n, 1, (a0, a1, b0, b1, i) => {
          ventana(cara, a0, a1, b0, b1, x, { vidrio: VID[(i * 2 + k * 3 + vi) % VID.length], marco: MARCO, grosor: 0.05, saliente: 0.06, ny: 3 });
        }, { margenX: 0, margenY: 0 });
      });
      const yj = y - 0.72;
      pano(cara, 1.15, ZB, yj - 0.012, yj + 0.012, x + o * 0.012, 'liso', JUNTA);
      pano(cara, 1.15, ZB, y - 0.03, y - 0.006, x + o * 0.012, 'liso', JUNTA);
    }
    // cladding joints on the piers between windows
    for (let i = 0; i + 1 < vanos.length; i++) {
      const z = (vanos[i][1] + vanos[i + 1][0]) / 2;
      pano(cara, z - 0.012, z + 0.012, YB, YP, x + o * 0.014, 'liso', JUNTA);
    }
    pano(cara, 1.5, ZB, 1.65, 1.85, x + o * 0.015, 'liso', FRANJA);
    pano(cara, 1.5, ZB, 0.85, 1.05, x + o * 0.015, 'liso', FRANJA);
  };
  lado('izq', X0, [[2.4, 6.4], [8.2, 18.2], [20.2, 24.2], [26, 32.4]]);
  lado('der', X1, [[1.5, 8], [10, 20], [22, 32.4]]);

  // ---------- back ----------
  for (let k = 0; k < 5; k++) {
    const y = S0 + PISO * k;
    [[1.5, 9], [10.2, 17.6], [18.8, 26.3]].forEach((v, vi) => {
      caja(v[0], v[1], y, y + 0.1, ZB - 0.05, ZB + 0.1, 'metal', ALU);
      rejilla(v[0], v[1], y + 0.1, y + HV - 0.05, 4, 1, (a0, a1, b0, b1, i) => {
        ventana('fondo', a0, a1, b0, b1, ZB, { vidrio: VID[(i + k * 2 + vi * 3) % VID.length], marco: MARCO, grosor: 0.05, ny: 3 });
      }, { margenX: 0, margenY: 0 });
    });
  }
  [[3, 6], [9, 12], [20, 23]].forEach(v => {
    ventana('fondo', v[0], v[1], 1.1, 2.8, ZB, { vidrio: 0x3c464e, marco: MARCO, nx: 2 });
  });
  pano('fondo', 15, 16.6, 0, 2.4, ZB + 0.03, 'metal', 0x55504b);

  // ---------- ground floor: beige piers with maroon stripes ----------
  const pilar = (a, b) => {
    caja(a, b, 0, YB, 0.95, 1.6, 'liso', BEIGE);
    caja(a - 0.02 < X0 ? a : a - 0.02, b + 0.02 > X1 ? b : b + 0.02, 0, 0.82, 0.93, 1.55, 'liso', ZOC);
    [[0.88, 1.06], [1.68, 1.86]].forEach(f => {
      caja(a - 0.015 < X0 ? a : a - 0.015, b + 0.015 > X1 ? b : b + 0.015, f[0], f[1], 0.93, 1.55, 'liso', FRANJA);
    });
  };
  [[X0, 1.5], [7.1, 8], [10.4, 11.3], [16.1, 17], [17.9, 18.9], [21.4, 22.1], [24.8, 25.2], [27.15, X1]]
    .forEach(p => pilar(p[0], p[1]));

  // car park entrance: recessed, dark
  pano('frente', 1.5, 7.1, 0, YB, 5.97, 'liso', 0x1d1f21);
  techo(1.5, 7.1, 1.5, 6, 0.03, 'concreto', 0x4a4947);
  cuad([1.5, YB - 0.01, 1.3], [7.1, YB - 0.01, 1.3], [7.1, YB - 0.01, 6], [1.5, YB - 0.01, 6], 'liso', 0x3a3734);
  pano('frente', 2.1, 4, 0.03, 2.3, 5.94, 'metal', 0x4c5357);
  caja(1.5, 7.1, 2.92, YB, 1.02, 1.3, 'liso', 0x1f5a50);
  aviso('frente', 1.8, 3.9, 2.98, 3.44, 0.99, 'P parking', { fondo: 0x1f5a50, tinta: 0xd8efe6 });
  aviso('frente', 4.7, 6.8, 2.98, 3.44, 0.99, 'P parking', { fondo: 0x1f5a50, tinta: 0xd8efe6 });

  // glazed bays
  const NEG = 0x2b3236, MG = 0x8f8a82;
  ventana('frente', 8, 10.4, 0.35, 3.4, 1.5, { vidrio: NEG, marco: MG, nx: 2 });
  ventana('frente', 11.3, 12.8, 0.35, 3.4, 1.5, { vidrio: NEG, marco: MG });
  ventana('frente', 14.6, 16.1, 0.35, 3.4, 1.5, { vidrio: NEG, marco: MG });
  ventana('frente', 17, 17.9, 0.35, 3.4, 1.5, { vidrio: NEG, marco: MG });
  ventana('frente', 18.9, 21.4, 0.35, 3.4, 1.5, { vidrio: NEG, marco: MG, nx: 2 });
  ventana('frente', 22.1, 24.8, 0.35, 3, 1.5, { vidrio: NEG, marco: MG, nx: 3 });

  // main entrance: double glass door, frosted bands and address
  ventana('frente', 12.8, 14.6, 0.02, 2.85, 1.5, { vidrio: 0x353d40, marco: 0x9a9c9c, nx: 2, saliente: 0.1 });
  ventana('frente', 12.8, 14.6, 2.85, 3.4, 1.5, { vidrio: NEG, marco: 0x9a9c9c, saliente: 0.1 });
  aviso('frente', 12.9, 13.66, 1.15, 1.75, 1.41, 'ACOMEDICA', { fondo: 0x8d9696, tinta: 0x2c3335 });
  aviso('frente', 13.74, 14.5, 1.15, 1.75, 1.41, 'ACOMEDICA', { fondo: 0x8d9696, tinta: 0x2c3335 });
  caja(13.55, 13.6, 0.85, 1.1, 1.36, 1.5, 'metal', ALU);
  caja(13.8, 13.85, 0.85, 1.1, 1.36, 1.5, 'metal', ALU);
  aviso('frente', 12.6, 14.9, 2.98, 3.3, 1.38, 'Av. Cll 127 N 19A 44/62', { fondo: 0x9b8f7e, tinta: 0x17181a });
  aviso('frente', 10.65, 11.05, 2.75, 3.1, 0.92, 'P', { fondo: 0xd9b83a, tinta: 0x3a2d10 });

  // shop window posters
  aviso('frente', 19.4, 21.2, 2.35, 3.05, 1.41, '$8.900', { fondo: 0xe8d9bd, tinta: 0xc8431f });
  pano('frente', 19.4, 21.2, 1.3, 2.35, 1.41, 'liso', 0xe6d2b4);
  pano('frente', 19.95, 21, 1.95, 2.25, 1.39, 'liso', 0x4b2e22);
  pano('frente', 19.95, 21, 1.42, 1.75, 1.39, 'liso', 0xc4622f);

  // OXXO
  caja(21.4, X1, 3, YB, 0.55, 1.5, 'liso', 0xa81f26);
  cuad([21.4, 3, 0.55], [X1, 3, 0.55], [X1, 3, 1.5], [21.4, 3, 1.5], 'liso', 0x6e1a1d);
  pano('frente', 21.4, X1, 3, 3.05, 0.535, 'liso', 0xd9a52c);
  aviso('frente', 25.35, 26.65, 3.08, 3.46, 0.52, 'OXXO', { fondo: 0xc4222b, tinta: 0xffffff });
  aviso('frente', 23.05, 24.35, 1.65, 2.85, 1.41, 'OXXO', { fondo: 0xe2a93c, tinta: 0xa81f26 });
  pano('frente', 22.2, 24.7, 0.4, 0.62, 1.42, 'liso', 0xa81f26);
  ventana('frente', 25.2, 26.4, 0.02, 3, 1.5, { vidrio: 0x1c2226, marco: MG });
  ventana('frente', 26.4, 27.15, 0.02, 3, 1.5, { vidrio: 0x7f8c8c, marco: ALU, ny: 2 });
  aviso('frente', 26.5, 27.05, 1.75, 2.5, 1.41, 'ABIERTO', { fondo: 0xd8552b, tinta: 0xffffff });

  // building name on the first brick band
  aviso('frente', 1.1, 4.7, 4.35, 5, 0.76, 'ACOMEDICA II', { fondo: BR, tinta: 0xe9e6e0 });
  aviso('frente', 0.6, 4.9, 3.78, 4.2, 0.76, 'AV.CLL. 127 No 19A 44', { fondo: BR, tinta: 0xe0dcd5 });

  // ---------- projecting straight cornice and roof ----------
  const ZF = -0.4, ZT = 34.4, W = 27.8, YR = 20.9;
  caja(0, W, YP, YR, ZF, ZT, 'liso', COR);
  cuad([0, YP, ZF], [W, YP, ZF], [W, YP, 1.2], [0, YP, 1.2], 'liso', 0x4a2a27);
  cuad([0, YP, 1.2], [X0, YP, 1.2], [X0, YP, ZT], [0, YP, ZT], 'liso', 0x4a2a27);
  cuad([X1, YP, 1.2], [W, YP, 1.2], [W, YP, ZT], [X1, YP, ZT], 'liso', 0x4a2a27);
  cuad([X0, YP, ZB], [X1, YP, ZB], [X1, YP, ZT], [X0, YP, ZT], 'liso', 0x4a2a27);
  caja(0, W, YR, H, ZF, ZF + 0.3, 'liso', COR);
  caja(0, W, YR, H, ZT - 0.3, ZT, 'liso', COR);
  caja(0, 0.3, YR, H, ZF + 0.3, ZT - 0.3, 'liso', COR);
  caja(W - 0.3, W, YR, H, ZF + 0.3, ZT - 0.3, 'liso', COR);
  for (let i = 1; i < 30; i++) {
    const x = W * i / 30;
    pano('frente', x - 0.01, x + 0.01, YP, H, ZF - 0.012, 'liso', JUNTA);
  }
  pano('frente', 0, W, 20.79, 20.81, ZF - 0.012, 'liso', JUNTA);
  techo(0.3, W - 0.3, ZF + 0.3, ZT - 0.3, YR + 0.02, 'concreto', 0x8b8882);
  // low rooftop equipment, hidden behind the parapet
  caja(11, 16, YR, 21.65, 16, 21, 'concreto', 0xa39c92);
  caja(5, 7, YR, 21.55, 22, 24, 'metal', 0x9da2a4);
  caja(20, 22, YR, 21.55, 22, 24, 'metal', 0x9da2a4);
}
