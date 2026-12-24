export const medidas = { ancho: 36.6, fondo: 29.4, alto: 21 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9694a, BR2 = 0x9c5e42, OSC = 0x211d1d, NEG = 0x1b1b1d;
  const GL = 0x4a5564, GLB = 0x39424e, ROJO = 0x4a2020, MARCO = 0x2b2726;
  const BLANCO = 0xd2d0ca, CONC = 0xa8a49b;
  const X0 = 1.8, X1 = 34.5, N = 26, M = (X1 - X0) / N;
  const XA = X0 + 7 * M, XB = X0 + 19 * M;   // limits of the central portico
  const FA = XA + 1.3, FB = XB - 1.3;        // inner faces of its brick frame
  const PF = 0.5, PG = 0.73;                 // brick plane and glass plane
  const YS = 3.2, YG = 4.6, YD = 9.0, YU = 10.2, YT = 17.3, YP = 18.4;

  // ---------- main volumes ----------
  caja(0, 36.4, 0, YP, 6.2, 28.6, 'ladrillo', BR);
  caja(29.9, 36.4, 0, YP, 28.6, 29.35, 'ladrillo', BR);
  // end walls, set back from the glass
  caja(0.7, X0, 0, YP, 1.95, 6.2, 'ladrillo', BR);
  caja(0, 0.7, 0, YP, 2.35, 6.2, 'ladrillo', BR);
  caja(X1, 36.4, 0, YP, 1.55, 6.2, 'ladrillo', BR);
  // dark metal strip at the left joint
  caja(0, 0.7, 0, 17.8, 2.1, 2.35, 'metal', 0x29282b);
  for (let i = 1; i < 9; i++) caja(0, 0.7, i * 1.98, i * 1.98 + 0.05, 2.06, 2.1, 'metal', 0x151517);

  // cores behind the curtain wall
  caja(X0 + 0.15, X1 - 0.15, YU, YT, 0.75, 6.2, 'liso', OSC);
  caja(X0 + 0.15, XA, YG, YU, 0.75, 6.2, 'liso', OSC);
  caja(XB, X1 - 0.15, YG, YU, 0.75, 6.2, 'liso', OSC);

  // brick bands, portico frame, lintel and parapet
  caja(X0, XA, YS, YG, PF, 6.2, 'ladrillo', BR);
  caja(XB, X1, YS, YG, PF, 6.2, 'ladrillo', BR);
  caja(XA, FA, YS, YD, PF, 6.2, 'ladrillo', BR);
  caja(FB, XB, YS, YD, PF, 6.2, 'ladrillo', BR);
  caja(XA, XB, YD, YU, PF, 6.2, 'ladrillo', BR);
  caja(X0, X1, YT, YP, PF, 6.2, 'ladrillo', BR);
  // dark sills and copings
  caja(X0 + 0.05, XA, YG, YG + 0.07, PF + 0.05, 0.75, 'metal', MARCO);
  caja(XB, X1 - 0.05, YG, YG + 0.07, PF + 0.05, 0.75, 'metal', MARCO);
  caja(XA, XB, YU, YU + 0.07, PF + 0.05, 0.75, 'metal', MARCO);
  caja(X0, X1, YP, YP + 0.06, PF, 0.85, 'concreto', 0x8f7566);

  // ---------- curtain wall: 5 window rows and 4 dark red spandrels ----------
  const filas = [];
  let yy = YG;
  for (let r = 0; r < 9; r++) {
    const h = r % 2 === 0 ? 1.5 : 1.3;
    filas.push([yy, yy + h, r % 2 === 1]);
    yy += h;
  }
  for (let r = 0; r < 9; r++) {
    const y0 = filas[r][0], y1 = filas[r][1], rojo = filas[r][2];
    for (let c = 0; c < N; c++) {
      if (r < 4 && c >= 7 && c < 19) continue;
      const a0 = c === 0 ? X0 + 0.15 : X0 + c * M;
      const a1 = c === N - 1 ? X1 - 0.15 : X0 + (c + 1) * M;
      const col = rojo ? ROJO : ((c * 5 + r * 3) % 7 < 2 ? GLB : GL);
      ventana('frente', a0, a1, y0, y1, PG, { vidrio: col, marco: MARCO, grosor: 0.045, saliente: 0.05 });
    }
    // glazed returns at both ends
    const cr = rojo ? ROJO : GL;
    ventana('izq', 0.76, 1.93, y0, y1, X0 + 0.13, { vidrio: cr, marco: MARCO, grosor: 0.05, saliente: 0.05 });
    ventana('der', 0.76, 1.53, y0, y1, X1 - 0.13, { vidrio: cr, marco: MARCO, grosor: 0.05, saliente: 0.05 });
  }

  // ---------- central portico ----------
  const P1 = 14.3, P2 = 16.0, P3 = 20.3, P4 = 22.0, ZR = 2.6;
  caja(FA, FB, 6.1, YD, ZR, 6.2, 'liso', OSC);
  caja(FA, P1, YS, 6.1, ZR, 6.2, 'liso', OSC);
  caja(P4, FB, YS, 6.1, ZR, 6.2, 'liso', OSC);
  // faceted full-height brick pillars
  const proa = (x0, x1, xm, zf, zb, y1) => {
    caja(x0, x1, 0, y1, zb, 6.2, 'ladrillo', BR2);
    cuad([x0, 0, zb], [xm, 0, zf], [xm, y1, zf], [x0, y1, zb], 'ladrillo', BR);
    cuad([xm, 0, zf], [x1, 0, zb], [x1, y1, zb], [xm, y1, zf], 'ladrillo', BR2);
  };
  proa(P1, P2, 15.0, 0.75, 1.7, YD);
  proa(P3, P4, 21.15, 0.75, 1.7, YD);
  // recessed windows, three columns in the side bays and six in the centre
  const hueco = [[3.27, 4.6, true], [4.6, 6.1, false], [6.1, 7.4, true], [7.4, 8.93, false]];
  for (let r = 0; r < 4; r++) {
    const f = hueco[r];
    const op = { vidrio: f[2] ? ROJO : GLB, marco: MARCO, grosor: 0.045, saliente: 0.05 };
    for (let c = 0; c < 3; c++) {
      const wa = (P1 - FA) / 3, wb = (FB - P4) / 3;
      ventana('frente', FA + c * wa, FA + (c + 1) * wa, f[0], f[1], ZR - 0.02, op);
      ventana('frente', P4 + c * wb, P4 + (c + 1) * wb, f[0], f[1], ZR - 0.02, op);
    }
    if (r >= 2) {
      const wc = (P3 - P2) / 6;
      for (let c = 0; c < 6; c++)
        ventana('frente', P2 + c * wc, P2 + (c + 1) * wc, r === 2 ? 6.2 : f[0], f[1], ZR - 0.02, op);
    }
  }

  // light-coloured soffits
  const plafon = (x0, x1, z0, z1, y) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', BLANCO);
  plafon(FA, FB, PF + 0.02, ZR, YD - 0.02);
  plafon(P2, P3, ZR, 6.2, 6.08);
  plafon(X0, FA, PF + 0.02, 6.2, YS - 0.02);
  plafon(FB, X1, PF + 0.02, 6.2, YS - 0.02);
  plafon(FA, P1, ZR, 6.2, YS - 0.02);
  plafon(P4, FB, ZR, 6.2, YS - 0.02);
  caja(P2, P3, 6.08, 6.2, ZR - 0.08, ZR, 'liso', BLANCO);

  // ---------- ground floor ----------
  // garage gates with vertical slats
  const porton = (x0, x1, xs) => {
    caja(x0, x1, 0, YS, 2.05, 6.2, 'metal', 0x141416);
    const n = 24, w = (x1 - x0) / n;
    for (let i = 0; i < n; i++)
      caja(x0 + i * w + 0.03, x0 + (i + 1) * w - 0.05, 0.08, 2.95 - (i % 3) * 0.09, 1.99, 2.05, 'metal', 0x2a2a2d);
    caja(x0, x1, 3.0, 3.16, 1.96, 2.05, 'metal', NEG);
    caja(x0, x1, 0.02, 0.14, 1.97, 2.05, 'metal', NEG);
    caja((x0 + x1) / 2 - 0.05, (x0 + x1) / 2 + 0.05, 0, 3.0, 1.96, 2.05, 'metal', NEG);
    caja(xs, xs + 0.72, 1.5, 2.2, 1.95, 1.99, 'liso', 0xe8e4d8);
    aviso('frente', xs + 0.03, xs + 0.69, 1.53, 2.17, 1.94, 'PRECAUCIÓN', { fondo: 0xf0a818, tinta: 0x1a1a1a });
  };
  porton(X0, 7.2, 4.7);
  porton(29.3, X1, 32.3);
  // oblique brick piers beside the gates
  proa(7.2, 9.2, 8.7, 1.1, 2.1, YS);
  proa(27.3, 29.3, 27.8, 1.1, 2.1, YS);

  // raised entrance platform and steps
  caja(9.2, 27.3, 0, 0.5, 0.7, 6.2, 'concreto', CONC);
  caja(14.7, 20.4, 0, 0.17, -0.35, 0.7, 'concreto', 0x9b978f);
  caja(14.7, 20.4, 0.17, 0.34, 0.0, 0.7, 'concreto', CONC);
  caja(14.7, 20.4, 0.34, 0.5, 0.35, 0.7, 'concreto', CONC);
  // black slatted fences
  caja(9.0, 14.65, 0, 0.52, 0.58, 0.7, 'metal', NEG);
  caja(20.45, 28.9, 0, 0.52, 0.58, 0.7, 'metal', NEG);
  baranda('frente', 9.05, 14.6, 0.52, 0.64, { alto: 1.0, color: NEG, cada: 0.15 });
  baranda('frente', 20.5, 28.85, 0.52, 0.64, { alto: 1.0, color: NEG, cada: 0.15 });
  // steel handrail on the steps
  for (const zz of [-0.25, 0.6])
    caja(15.3, 15.35, 0, zz < 0 ? 1.1 : 1.4, zz, zz + 0.05, 'metal', 0xb5b7b8);
  cuad([15.3, 1.08, -0.25], [15.35, 1.08, -0.25], [15.35, 1.4, 0.65], [15.3, 1.4, 0.65], 'metal', 0xb5b7b8);

  // main entrance, at the back of the double-height recess
  caja(P2, P3, 0.5, 3.6, 6.0, 6.2, 'liso', OSC);
  ventana('frente', P2 + 0.05, 17.2, 0.5, 3.5, 5.98, { vidrio: GLB, marco: NEG, ny: 2 });
  ventana('frente', 17.2, 18.15, 0.5, 2.7, 5.98, { vidrio: GL, marco: NEG, grosor: 0.09 });
  ventana('frente', 18.15, 19.1, 0.5, 2.7, 5.98, { vidrio: GL, marco: NEG, grosor: 0.09 });
  ventana('frente', 17.2, 19.1, 2.7, 3.5, 5.98, { vidrio: GLB, marco: NEG, nx: 2 });
  ventana('frente', 19.1, P3 - 0.05, 0.5, 3.5, 5.98, { vidrio: GLB, marco: NEG, ny: 2 });
  ventana('frente', P2 + 0.05, P3 - 0.05, 3.7, 5.95, 6.17, { vidrio: 0x2b3038, marco: NEG, nx: 4 });

  // Confianza office on the right
  caja(P4, 25.6, 0.5, YS, 5.0, 6.2, 'ladrillo', BR2);
  ventana('frente', P4 + 0.1, 25.4, 0.5, 2.55, 4.98, { vidrio: GLB, marco: NEG, nx: 4 });
  caja(P4 + 0.1, 25.4, 2.6, 3.12, 4.9, 5.0, 'liso', 0xd9d7d2);
  aviso('frente', P4 + 0.15, 25.35, 2.63, 3.09, 4.88, 'CONFIANZA', { fondo: 0xd9d7d2, tinta: 0xa8323a });
  // recessed walls on the left
  caja(11.6, 12.9, 0.5, YS, 4.6, 6.2, 'ladrillo', BR2);
  ventana('frente', 9.3, 11.5, 0.5, 3.0, 6.17, { vidrio: 0x2b3038, marco: NEG, nx: 2 });
  ventana('frente', 12.95, P1 - 0.05, 0.5, 3.0, 6.17, { vidrio: 0x2b3038, marco: NEG, nx: 2 });

  // ---------- set-back glazed top floor ----------
  caja(X0, X1, YP, 19.75, 1.6, 14, 'liso', 0x3a3838);
  for (let c = 0; c < N; c++)
    ventana('frente', X0 + c * M, X0 + (c + 1) * M, YP + 0.08, 19.72, 1.58, { vidrio: 0x66747c, marco: MARCO, grosor: 0.045, saliente: 0.05 });
  caja(X0, X1, 19.75, 19.95, 1.25, 14, 'metal', 0x2f2d2f);
  techo(X0, X1, 1.3, 14, 19.97, 'concreto', 0x85827c);
  // brick end walls rising beside it
  caja(0, X0, YP, 20.2, 2.35, 14, 'ladrillo', BR);
  caja(X1, 36.4, YP, 20.2, 1.55, 14, 'ladrillo', BR);
  caja(0, X0, 20.2, 20.27, 2.35, 14, 'concreto', 0x8f7566);
  caja(X1, 36.4, 20.2, 20.27, 1.55, 14, 'concreto', 0x8f7566);
  // glazing to the rear terrace
  rejilla(X0, X1, YP + 0.1, 19.65, 12, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 14.02, { vidrio: GL, marco: MARCO, nx: 2 });
  }, { margenX: 0.2, margenY: 0.05 });

  // ---------- rear roof ----------
  techo(0.2, 36.2, 14, 28.4, YP + 0.02, 'concreto', 0x8b8882);
  caja(0, 0.22, YP, 19.2, 14, 28.6, 'ladrillo', BR);
  caja(36.18, 36.4, YP, 19.2, 14, 29.35, 'ladrillo', BR);
  caja(0.22, 29.9, YP, 19.2, 28.38, 28.6, 'ladrillo', BR);
  caja(29.9, 36.18, YP, 19.2, 29.13, 29.35, 'ladrillo', BR);
  techo(29.9, 36.18, 28.38, 29.13, YP + 0.02, 'concreto', 0x8b8882);
  caja(15, 21, YP, 20.9, 17, 22, 'ladrillo', BR2);
  techo(15, 21, 17, 22, 20.92, 'concreto', 0x85827c);
  caja(25, 27.4, YP, 19.6, 19, 21, 'metal', 0x9a9c9c);

  // ---------- inferred rear facade ----------
  for (let f = 0; f < 5; f++) {
    const y0 = YG + f * 2.8;
    rejilla(0.8, 29.4, y0, y0 + 1.5, 8, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, 28.62, { vidrio: GL, marco: MARCO, nx: 2 });
    }, { margenX: 0.5, margenY: 0 });
    ventana('fondo', 30.8, 35.5, y0, y0 + 1.5, 29.37, { vidrio: GL, marco: MARCO, nx: 4 });
  }
  caja(13.5, 16.5, 0, 2.6, 28.6, 28.66, 'metal', NEG);
}
