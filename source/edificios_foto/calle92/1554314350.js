export const medidas = { ancho: 25, fondo: 22.6, alto: 34.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8714f, LAD2 = 0x96624a, CON = 0xa3a098, BAJO = 0x77706a, PIEDRA = 0x3f4547;
  const MARCO = 0x55534d, VID = 0x8fa3a3, VIDB = 0x9db0a8, OSC = 0x2b3234, MET = 0xa9aaa6;
  const F2 = 4.0, H = 2.85;
  const piso = n => F2 + (n - 2) * H; // floor level of storey n
  const f11 = piso(11), yTop = f11 + H;

  // ---------- main volumes ----------
  caja(3, 22, 0, f11, 1.5, 6, 'ladrillo', LAD);            // front body, behind the balconies
  caja(1, 24, 0, yTop, 5, 22.4, 'ladrillo', LAD);          // wider rear body
  caja(7.6, 17.6, 3.4, f11, 0, 1.6, 'ladrillo', LAD);      // central bay
  caja(7.6, 9.4, 0, 3.4, 0, 1.6, 'ladrillo', LAD);         // entrance piers
  caja(15.6, 17.6, 0, 3.4, 0, 1.6, 'ladrillo', LAD);
  cuad([9.4, 3.39, 0], [15.6, 3.39, 0], [15.6, 3.39, 1.5], [9.4, 3.39, 1.5], 'concreto', BAJO);

  // ---------- podium wings ----------
  caja(0, 2.4, 0, 4.9, 0.3, 22.6, 'ladrillo', LAD);
  caja(2.4, 4.6, 0, 3.6, 0.3, 1.5, 'ladrillo', LAD);
  caja(2.4, 3, 0, 4.9, 1.5, 22.5, 'ladrillo', LAD);
  caja(22.6, 25, 0, 4.9, 0.3, 22.6, 'ladrillo', LAD);
  caja(20.4, 22.6, 0, 3.6, 0.3, 1.5, 'ladrillo', LAD);
  caja(22, 22.6, 0, 4.9, 1.5, 22.5, 'ladrillo', LAD);
  techo(0.05, 2.35, 0.35, 5, 4.92, 'concreto', 0x8d8a82);
  techo(22.65, 24.95, 0.35, 5, 4.92, 'concreto', 0x8d8a82);
  const reja = { alto: 1.3, color: 0x9b988c, cada: 0.22 };
  baranda('frente', 0.1, 2.35, 4.9, 0.4, reja);
  baranda('frente', 22.65, 24.9, 4.9, 0.4, reja);
  baranda('izq', 0.4, 12, 4.9, 0.1, { alto: 1.3, color: 0x9b988c, cada: 0.35 });
  baranda('der', 0.4, 12, 4.9, 24.9, { alto: 1.3, color: 0x9b988c, cada: 0.35 });

  // left wing: big street window with transom
  ventana('frente', 0.5, 4.1, 0.35, 2.45, 0.3, { vidrio: 0xa5aca8, marco: 0x5a5046, nx: 3 });
  ventana('frente', 0.5, 4.1, 2.45, 3.1, 0.3, { vidrio: 0x7f8a88, marco: 0x5a5046, nx: 3 });

  // right wing: slatted timber garage doors
  pano('frente', 20.8, 24.6, 0, 3.05, 0.28, 'liso', 0x1d1a18);
  for (let d = 0; d < 2; d++) {
    const a = 20.83 + d * 1.89, b = a + 1.85;
    for (let i = 0; i < 9; i++) {
      const y = 0.08 + i * 0.33;
      caja(a, b, y, y + 0.24, 0.2, 0.3, 'liso', i % 2 ? 0x5b4238 : 0x664a3d);
    }
    for (let k = 0; k < 3; k++) {
      const x = a + 0.05 + k * 0.84;
      caja(x, x + 0.07, 0, 3.0, 0.23, 0.3, 'liso', 0x7a6a50);
    }
    pano('frente', a + 0.75, a + 1.05, 2.15, 2.35, 0.19, 'liso', 0xd9a93a);
  }
  caja(20.7, 24.7, 3.05, 3.2, 0.24, 0.32, 'ladrillo', LAD2);

  // ---------- ground floor: plinth, steps, lobby ----------
  caja(4.6, 20.4, 0, 0.6, -0.6, 1.5, 'concreto', PIEDRA);
  for (let i = 0; i < 3; i++)
    caja(12.1 - i * 0.05, 16.2 + i * 0.15, 0, 0.45 - i * 0.15, -0.9 - i * 0.3, -0.6, 'concreto', 0x4a5052);

  ventana('frente', 9.4, 13.2, 0.6, 2.6, 1.5, { vidrio: OSC, marco: 0x8b8a84, nx: 2 });
  ventana('frente', 13.2, 14.85, 0.6, 2.6, 1.5, { vidrio: 0x39423f, marco: 0xb5b5b0, grosor: 0.09, saliente: 0.1 });
  ventana('frente', 14.85, 15.6, 0.6, 2.6, 1.5, { vidrio: OSC, marco: 0x8b8a84 });
  ventana('frente', 9.4, 15.6, 2.6, 3.38, 1.5, { vidrio: OSC, marco: 0x8b8a84, nx: 3 });
  caja(14.55, 14.6, 1.2, 2.1, 1.32, 1.42, 'metal', 0xc5c5c0);
  ventana('frente', 4.65, 7.55, 0.6, 2.6, 1.5, { vidrio: OSC, marco: 0x77736a, nx: 2 });
  ventana('frente', 4.65, 7.55, 2.6, 3.4, 1.5, { vidrio: OSC, marco: 0x77736a, nx: 2 });
  ventana('frente', 17.65, 20.35, 0.6, 2.6, 1.5, { vidrio: 0x4a4536, marco: 0xa39c88, nx: 2 });
  ventana('frente', 17.65, 20.35, 2.6, 3.4, 1.5, { vidrio: 0x4a4536, marco: 0xa39c88, nx: 2 });

  // sign on the right pier
  for (let i = 0; i < 4; i++)
    caja(16.0 + i * 0.29, 16.25 + i * 0.29, 2.72, 2.97, -0.04, 0.02, 'metal', 0xc9c9c4);
  aviso('frente', 15.9, 17.3, 2.3, 2.55, -0.03, 'Calle 92 No. 9-25', { fondo: LAD, tinta: 0xe6e2d8 });

  // ---------- balconies ----------
  function balcon(x0, x1, f, atras) {
    const b = f - 0.4, zf = -1.4;
    caja(x0 + 0.2, x1 - 0.2, b, f + 0.03, -1.22, atras, 'concreto', 0x8f8b83);
    caja(x0 + 0.2, x1 - 0.2, b, f + 0.45, zf, -1.22, 'concreto', CON);
    caja(x0, x0 + 0.2, b, f + 1.12, zf, atras, 'ladrillo', LAD);
    caja(x1 - 0.2, x1, b, f + 1.12, zf, atras, 'ladrillo', LAD);
    cuad([x0, b - 0.01, zf], [x1, b - 0.01, zf], [x1, b - 0.01, atras], [x0, b - 0.01, atras], 'concreto', BAJO);
    baranda('frente', x0 + 0.2, x1 - 0.2, f + 0.45, -1.31, { alto: 0.67, color: MET, cada: 0.95 });
  }

  for (let n = 2; n <= 10; n++) {
    const f = piso(n);
    const medio = n >= 5 && n <= 7, alto = n >= 8;
    const li = medio ? 3.6 : 2.4, ld = medio ? 10.4 : 9.2;
    const ri = alto ? 14.0 : 15.8, rd = alto ? 20.8 : 22.6;
    balcon(li, ld, f, 1.5);
    balcon(ri, rd, f, 1.5);

    // floor-to-ceiling glazing behind the balconies
    ventana('frente', medio ? 3.85 : 3.1, 7.55, f + 0.05, f + 2.35, 1.5, { vidrio: VIDB, marco: MARCO, nx: 4 });
    ventana('frente', 17.65, alto ? 20.55 : 21.9, f + 0.05, f + 2.35, 1.5, { vidrio: VIDB, marco: MARCO, nx: 4 });
    if (n > 2) {
      ventana('izq', 1.6, 2.9, f + 0.1, f + 2.35, 3, { vidrio: VIDB, marco: MARCO });
      ventana('der', 1.6, 2.9, f + 0.1, f + 2.35, 22, { vidrio: VIDB, marco: MARCO });
    }
    // glass wind screens on the balcony ends
    if (n === 3 || n === 5 || n === 6 || n === 7)
      pano('izq', -0.6, 1.5, f + 1.12, f + 2.44, li + 0.1, 'vidrio', 0xc3d0d0);
    if (n === 4 || n === 6)
      pano('der', -0.6, 1.5, f + 1.12, f + 2.44, rd - 0.1, 'vidrio', 0xc3d0d0);

    // central bay: two windows with a concrete panel between them
    const y0 = f + 0.72, y1 = f + 2.35;
    ventana('frente', 9.6, 12.08, y0, y1, 0, { vidrio: n === 4 ? 0x5d6a70 : VID, marco: MARCO });
    ventana('frente', 12.78, 15.4, y0, y1, 0, { vidrio: VID, marco: MARCO });
    caja(9.78, 9.83, y0, y1, -0.05, 0.02, 'metal', MARCO);
    caja(15.17, 15.22, y0, y1, -0.05, 0.02, 'metal', MARCO);
    caja(12.08, 12.78, y0 - 0.14, y1 + 0.04, -0.04, 0.02, 'concreto', 0x85847f);
    caja(9.5, 15.5, y0 - 0.14, y0, -0.03, 0.02, 'ladrillo', LAD2);
  }

  // ---------- top slab, spanning the whole front ----------
  balcon(2.8, 20.8, f11, 1.5);
  techo(3, 22, 1.5, 5, f11 + 0.02, 'concreto', 0x8d8a82);
  baranda('izq', 1.5, 5, f11, 3.1, { alto: 1.1, color: MET, cada: 0.9 });
  baranda('der', 1.5, 5, f11, 21.9, { alto: 1.1, color: MET, cada: 0.9 });
  baranda('frente', 20.8, 21.9, f11, 1.6, { alto: 1.1, color: MET, cada: 0.5 });
  ventana('frente', 3.4, 10.5, f11 + 0.1, f11 + 2.35, 5, { vidrio: VIDB, marco: MARCO, nx: 5 });
  ventana('frente', 14.5, 21.6, f11 + 0.1, f11 + 2.35, 5, { vidrio: VIDB, marco: MARCO, nx: 5 });
  ventana('frente', 11.3, 13.7, f11 + 0.1, f11 + 2.35, 5, { vidrio: VID, marco: MARCO, nx: 2 });

  // ---------- sides: corner windows and smaller openings; back ----------
  for (let n = 2; n <= 11; n++) {
    const f = piso(n), y0 = f + 0.95, y1 = f + 2.45;
    ventana('frente', 1.0, 2.65, y0, y1, 5, { vidrio: 0x8b9694, marco: MARCO });
    ventana('frente', 22.35, 24.0, y0, y1, 5, { vidrio: 0x8b9694, marco: MARCO });
    const lados = [['izq', 1, 0.95, 1.02], ['der', 24, 23.98, 24.05]];
    for (let s = 0; s < 2; s++) {
      const c = lados[s][0], p = lados[s][1];
      ventana(c, 5.0, 8.3, y0, y1, p, { vidrio: 0xb4c2c6, marco: MARCO, nx: 2 });
      ventana(c, 10.6, 12.1, y0, y1, p, { vidrio: 0xa4b2b6, marco: MARCO });
      caja(lados[s][2], lados[s][3], y0, y1, 12.1, 12.6, 'concreto', 0x7c7a75);
      ventana(c, 12.6, 13.6, y0, y1, p, { vidrio: 0xa4b2b6, marco: MARCO });
      ventana(c, 15.6, 17.0, y0, y1, p, { vidrio: 0xa4b2b6, marco: MARCO });
      ventana(c, 18.9, 20.7, y0, y1, p, { vidrio: 0xa4b2b6, marco: MARCO });
    }
    rejilla(3.2, 21.8, y0, y1, 5, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, 22.4, { vidrio: VID, marco: MARCO, nx: 2 });
    }, { margenX: 0.65, margenY: 0 });
  }

  // ---------- roof ----------
  techo(1.2, 23.8, 5.2, 22.2, yTop + 0.02, 'concreto', 0x8a8780);
  const yp = yTop + 0.6;
  caja(1, 24, yTop, yp, 5, 5.2, 'ladrillo', LAD);
  caja(1, 24, yTop, yp, 22.2, 22.4, 'ladrillo', LAD);
  caja(1, 1.2, yTop, yp, 5.2, 22.2, 'ladrillo', LAD);
  caja(23.8, 24, yTop, yp, 5.2, 22.2, 'ladrillo', LAD);
  caja(0.97, 24.03, yp, yp + 0.08, 4.97, 5.23, 'concreto', CON);
  caja(0.97, 1.23, yp, yp + 0.08, 5.23, 22.4, 'concreto', CON);
  caja(23.77, 24.03, yp, yp + 0.08, 5.23, 22.4, 'concreto', CON);
  caja(10, 15, yTop, 34.3, 11, 16, 'ladrillo', LAD);
  caja(9.9, 15.1, 34.25, 34.4, 10.9, 16.1, 'concreto', CON);
}
