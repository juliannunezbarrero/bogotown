export const medidas = { ancho: 24.6, fondo: 20.8, alto: 19.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb5714f, BR2 = 0xa66546, CR = 0xd8c69c, WH = 0xdad4c3, GL = 0x7f939c, GD = 0x55656c;
  const FR = 0xb9bcbb, ME = 0x6d7173, DK = 0x24211f, WD = 0x5e2a20, GR = 0x9b9a94;
  const H0 = 3.0, H = 2.8, N = 5, TOP = H0 + H * N;
  const XR = 24.0; // brick plane of the side facade

  // box with its underside closed (visible soffits)
  const vol = (x0, x1, y0, y1, z0, z1, m, c) => {
    caja(x0, x1, y0, y1, z0, z1, m, c);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], m, c);
  };
  // railings with horizontal bars
  const railF = (x0, x1, y, z, h) => {
    const n = Math.max(1, Math.round((x1 - x0) / 1.4));
    for (let k = 0; k <= n; k++) {
      const x = x0 + (x1 - x0 - 0.04) * k / n;
      caja(x, x + 0.04, y, y + h, z, z + 0.04, 'metal', ME);
    }
    for (let k = 1; k <= 4; k++) {
      const yy = y + h * k / 4;
      caja(x0, x1, yy - 0.035, yy, z, z + 0.04, 'metal', ME);
    }
  };
  const railD = (z0, z1, y, x, h) => {
    const n = Math.max(1, Math.round((z1 - z0) / 1.4));
    for (let k = 0; k <= n; k++) {
      const z = z0 + (z1 - z0 - 0.04) * k / n;
      caja(x - 0.04, x, y, y + h, z, z + 0.04, 'metal', ME);
    }
    for (let k = 1; k <= 4; k++) {
      const yy = y + h * k / 4;
      caja(x - 0.04, x, yy - 0.035, yy, z0, z1, 'metal', ME);
    }
  };

  // ---------- MASSING ----------
  caja(0.1, 23.4, 0, 2.75, 1.0, 20.6, 'ladrillo', BR2);      // recessed ground floor
  vol(0.1, XR, 2.7, TOP, 1.6, 20.6, 'ladrillo', BR);         // main body
  vol(9.0, 12.2, 2.7, 17.9, 0.25, 1.7, 'ladrillo', BR);      // left brick pier
  vol(12.2, 14.8, 2.7, 17.7, 0.75, 1.7, 'ladrillo', BR);     // recessed centre
  vol(14.8, 16.6, 2.7, H0 + H * 3 - 0.3, 0.25, 1.7, 'ladrillo', BR);
  vol(16.6, 17.4, 2.7, 17.9, 0.25, 1.7, 'ladrillo', BR);
  vol(14.8, 16.6, 16.7, 17.9, 0.25, 1.7, 'ladrillo', BR);

  // ---------- CREAM BANDS (floors 2..6 and roof edge) ----------
  for (let i = 0; i <= N; i++) {
    const y0 = H0 + H * i - 0.3;
    const y1 = i === N ? 17.4 : y0 + 0.9;
    vol(0, 9.0, y0, y1, 0, 1.7, 'liso', WH);
    vol(17.4, 24.6, y0, y1, 0, 4.4, 'liso', CR);
    vol(XR - 0.1, 24.6, y0, y1, 14.4, 20.6, 'liso', CR);
    // coping and panel joint lines
    pano('frente', 0, 9.0, y1 - 0.05, y1, -0.01, 'liso', 0x8f8672);
    pano('frente', 17.4, 24.6, y1 - 0.05, y1, -0.01, 'liso', 0x8f8064);
    pano('frente', 0, 9.0, y0 + 0.44, y0 + 0.455, -0.01, 'liso', 0xb5ae9d);
    pano('frente', 17.4, 24.6, y0 + 0.44, y0 + 0.455, -0.01, 'liso', 0xb3a37d);
  }

  // ---------- UPPER FLOORS ----------
  for (let i = 0; i < N; i++) {
    const yb = H0 + H * i, w0 = yb + 0.6, w1 = yb + 2.5;

    // left bay: open balcony at the far left, then a wide glazed front
    caja(0, 0.3, w0, w1, 0.05, 1.7, 'ladrillo', BR);
    ventana('frente', 0.7, 2.3, w0, w1 - 0.1, 1.6, { vidrio: GD, marco: FR, nx: 2 });
    caja(2.6, 9.0, w0, w1, 0.35, 1.7, 'liso', WH);
    ventana('frente', 2.65, 8.9, w0 + 0.02, w1 - 0.02, 0.35, { vidrio: GL, marco: 0xd5d6d2, nx: 5 });
    railF(0.3, 8.95, w0, 0.05, 0.6);

    // left brick pier: awning window and vent slot
    ventana('frente', 10.85, 11.7, yb + 0.85, yb + 2.35, 0.25, { vidrio: GL, marco: FR });
    if (i !== 2) {
      cuad([10.9, yb + 2.3, 0.18], [11.65, yb + 2.3, 0.18], [11.65, yb + 0.9, -0.1], [10.9, yb + 0.9, -0.1], 'vidrio', 0xa9bac2);
    }
    pano('frente', 10.8, 11.75, yb + 0.12, yb + 0.24, 0.24, 'liso', DK);

    // recessed centre: two slot windows hugging the corners
    ventana('frente', 12.28, 12.75, yb + 0.5, yb + 2.4, 0.75, { vidrio: GD, marco: ME, grosor: 0.05 });
    ventana('frente', 14.2, 14.7, yb + 0.5, yb + 2.4, 0.75, { vidrio: GL, marco: FR, grosor: 0.05 });

    // right brick pier: windows below, small balconies on the upper floors
    if (i < 3) {
      ventana('frente', 15.65, 16.4, yb + 0.85, yb + 2.25, 0.25, { vidrio: GL, marco: FR });
      cuad([15.7, yb + 2.2, 0.18], [16.35, yb + 2.2, 0.18], [16.35, yb + 0.9, i === 1 ? -0.3 : -0.08], [15.7, yb + 0.9, i === 1 ? -0.3 : -0.08], 'vidrio', 0xa9bac2);
      pano('frente', 15.6, 16.45, yb + 0.12, yb + 0.24, 0.24, 'liso', DK);
    } else {
      vol(14.8, 16.6, yb - 0.3, yb + 0.5, 0.2, 1.7, 'liso', CR);
      ventana('frente', 14.95, 16.45, yb + 0.5, yb + 2.4, 1.6, { vidrio: GD, marco: FR, nx: 2 });
      railF(14.82, 16.58, yb + 0.5, 0.24, 0.55);
    }

    // glazed corner; the top floor is set back under the roof slab
    const last = i === N - 1;
    const gz = last ? 1.1 : 0.35, gx = last ? 24.05 : 24.25;
    caja(17.4, gx, w0, w1, gz, 4.1, 'liso', 0xc9c2ae);
    ventana('frente', 17.5, gx, w0 + 0.02, w1 - 0.02, gz, { vidrio: GL, marco: FR, nx: 5 });
    ventana('der', gz, 4.05, w0 + 0.02, w1 - 0.02, gx, { vidrio: GL, marco: FR, nx: 2 });
    railF(last ? 17.45 : 19.7, 24.56, w0, 0.04, 0.6);
    railD(0.04, 4.36, w0, 24.56, 0.6);

    // side facade, brick stretch
    ventana('der', 5.7, 7.3, yb + 0.45, yb + 2.4, XR, { vidrio: GL, marco: ME, nx: 2 });
    ventana('der', 8.1, 8.7, yb + 1.0, yb + 2.2, XR, { vidrio: GL, marco: FR });
    // projecting balcony
    vol(XR - 0.1, 24.6, yb - 0.3, yb + 0.55, 9.2, 11.7, 'liso', CR);
    ventana('der', 9.4, 11.5, yb + 0.55, yb + 2.45, XR, { vidrio: GD, marco: FR, nx: 2 });
    railD(9.22, 11.68, yb + 0.55, 24.56, 0.55);
    if (i === 0) {
      ventana('der', 12.7, 13.3, yb + 0.9, yb + 2.2, XR, { vidrio: GL, marco: FR });
      pano('der', 12.6, 13.4, yb + 0.12, yb + 0.24, XR + 0.01, 'liso', DK);
    } else {
      vol(XR - 0.1, 24.45, yb - 0.3, yb + 0.55, 12.2, 13.9, 'liso', CR);
      ventana('der', 12.4, 13.7, yb + 0.55, yb + 2.4, XR, { vidrio: GD, marco: FR });
      railD(12.22, 13.88, yb + 0.55, 24.42, 0.5);
    }
    // rear glazed bay of the side facade
    caja(XR - 0.1, 24.2, w0, w1, 14.7, 20.6, 'liso', 0xc9c2ae);
    ventana('der', 14.75, 20.5, w0 + 0.02, w1 - 0.02, 24.2, { vidrio: GL, marco: FR, nx: 5 });
    railD(14.45, 20.55, w0, 24.56, 0.6);

    // back facade (inferred)
    pano('fondo', 0.1, XR, yb - 0.2, yb + 0.1, 20.62, 'liso', CR);
    rejilla(0.8, 23.4, yb + 0.7, yb + 2.4, 6, 1, (a0, a1, y0, y1, c) => {
      const small = c % 3 === 1;
      const m = (a0 + a1) / 2, r = small ? 0.45 : 1.15;
      ventana('fondo', m - r, m + r, y0, y1, 20.6, { vidrio: GL, marco: FR, nx: small ? 1 : 2 });
    });

    // left party wall: slab line and one small light
    caja(0.03, 0.12, yb - 0.15, yb + 0.05, 1.7, 20.6, 'concreto', 0xb8ae9c);
    ventana('izq', 10.0, 10.8, yb + 1.1, yb + 2.1, 0.1, { vidrio: GD, marco: FR });
  }

  // ---------- GROUND FLOOR ----------
  // garage ventilation grille
  pano('frente', 1.3, 8.2, 0.35, 2.6, 0.985, 'liso', DK);
  caja(1.3, 8.2, 0.3, 0.38, 0.9, 1.02, 'metal', GR);
  caja(1.3, 8.2, 2.56, 2.64, 0.9, 1.02, 'metal', GR);
  for (let k = 0; k <= 30; k++) {
    const x = 1.3 + k * 0.228;
    caja(x, x + 0.06, 0.35, 2.6, 0.91, 0.97, 'metal', GR);
  }
  // narrow service door and glazed lobby
  ventana('frente', 13.6, 14.4, 0.1, 2.5, 1.0, { vidrio: GL, marco: FR });
  caja(15.1, 15.7, 0, 2.7, 0.93, 1.1, 'liso', 0xe0ddd2);
  ventana('frente', 15.7, 23.4, 0.12, 2.68, 1.0, { vidrio: GD, marco: ME, nx: 5, grosor: 0.05 });
  ventana('der', 1.0, 7.3, 0.2, 2.68, 23.4, { vidrio: GD, marco: ME, nx: 5, grosor: 0.05 });
  pano('frente', 15.8, 23.3, 1.0, 1.07, 0.93, 'liso', 0xc3d0d2);
  pano('der', 2.4, 7.2, 1.0, 1.07, 23.47, 'liso', 0xc3d0d2);
  caja(23.3, 23.5, 0, 2.7, 1.45, 2.3, 'liso', 0xe0d9c6);
  // entrance door handles
  caja(23.4, 23.54, 0.8, 1.9, 5.93, 5.97, 'metal', 0xc8cccc);
  caja(23.4, 23.54, 0.8, 1.9, 6.13, 6.17, 'metal', 0xc8cccc);
  // entrance platform
  caja(23.3, 24.6, 0, 0.18, 1.2, 9.6, 'concreto', 0xaaa59b);
  // dark red timber louvres of the garage
  pano('der', 11.2, 20.2, 0.05, 2.6, 23.415, 'liso', 0x32160f);
  for (let k = 0; k < 13; k++) {
    const y = 0.08 + k * 0.195;
    caja(23.38, 23.48, y, y + 0.13, 11.2, 20.2, 'liso', WD);
  }
  for (let k = 0; k <= 4; k++) {
    const z = 11.2 + k * 2.22;
    caja(23.38, 23.51, 0, 2.62, z, z + 0.1, 'liso', 0x4b2018);
  }
  // back openings
  ventana('fondo', 3, 6, 0.8, 2.4, 20.6, { vidrio: GD, marco: FR, nx: 3 });
  ventana('fondo', 14, 18, 0.1, 2.4, 20.6, { vidrio: GD, marco: FR, nx: 4 });

  // brick soldier course along the base of the brick piers
  pano('frente', 9.0, 12.2, 2.7, 2.92, 0.24, 'ladrillo', 0x9c5c40);
  pano('frente', 12.2, 14.8, 2.7, 2.92, 0.74, 'ladrillo', 0x9c5c40);
  pano('frente', 14.8, 17.4, 2.7, 2.92, 0.24, 'ladrillo', 0x9c5c40);
  pano('der', 4.4, 14.4, 2.7, 2.92, XR + 0.01, 'ladrillo', 0x9c5c40);

  // ---------- ROOF ----------
  techo(0.35, 23.75, 1.75, 20.35, TOP + 0.02, 'concreto', 0x8d8a83);
  caja(0.1, 0.35, TOP, 17.6, 1.6, 20.6, 'ladrillo', BR);
  caja(0.1, XR, TOP, 17.6, 20.35, 20.6, 'ladrillo', BR);
  caja(23.75, XR, TOP, 17.8, 4.4, 14.4, 'ladrillo', BR);
  caja(23.75, XR, TOP, 17.6, 14.4, 20.6, 'ladrillo', BR);
  // roof terrace railings
  railF(0.05, 8.95, 17.4, 0.08, 0.9);
  railF(17.45, 24.5, 17.4, 0.08, 0.9);
  railD(0.08, 4.35, 17.4, 24.5, 0.9);
  railD(14.45, 20.5, 17.4, 24.5, 0.9);
  // stair and lift house, water tank room
  caja(10.5, 15.5, TOP, 19.5, 7.5, 12.5, 'ladrillo', BR);
  caja(10.4, 15.6, 19.5, 19.7, 7.4, 12.6, 'concreto', 0xb9b09c);
  ventana('frente', 11.2, 12.4, 17.9, 19.0, 7.5, { vidrio: GD, marco: FR, nx: 2 });
  ventana('der', 9.2, 10.1, 17.1, 19.1, 15.5, { vidrio: GD, marco: ME });
  caja(5.0, 7.4, TOP, 18.3, 12.0, 14.6, 'concreto', 0xa8a297);
  caja(18.0, 19.0, TOP, 17.9, 14.0, 15.2, 'metal', 0x9da1a2);
}
