export const medidas = { ancho: 12.3, fondo: 38.8, alto: 20.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa9674b, LAD2 = 0x96563e, LAD3 = 0x8a4e39;
  const MARCO = 0x25221f, VID = 0x3c474b, CLARO = 0x8f9c98, OSC = 0x2a3032;
  const GRIS = 0x8b857c, REMATE = 0x6f5a4e;
  const sills = [3.5, 6.2, 8.9, 11.6, 14.3];
  const HV = 1.45;

  // brick volume with roof slab, parapet and thin coping
  function volumen(x0, x1, z0, z1, y0, top){
    const r = top - 0.5, t = 0.2;
    caja(x0, x1, y0, r, z0, z1, 'ladrillo', LAD);
    techo(x0 + t, x1 - t, z0 + t, z1 - t, r + 0.02, 'concreto', GRIS);
    const muros = [
      [x0, x1, z0, z0 + t], [x0, x1, z1 - t, z1],
      [x0, x0 + t, z0 + t, z1 - t], [x1 - t, x1, z0 + t, z1 - t]
    ];
    for (const m of muros) {
      caja(m[0], m[1], r, top - 0.06, m[2], m[3], 'ladrillo', LAD);
      caja(m[0], m[1], top - 0.06, top, m[2], m[3], 'metal', REMATE);
    }
  }

  // ---------- MASSING ----------
  const X0 = 0.1, X1 = 12.2, ZF = 1.9, ZG = 2.5;
  // recessed ground floor of the front block
  caja(0.3, 12.0, 0, 2.3, ZG, 6.2, 'ladrillo', LAD2);
  // front block, floors 2 to 6, overhanging
  volumen(X0, X1, ZF, 6.2, 2.3, 17.2);
  // underside of the overhang
  cuad([X0, 2.29, ZF], [X1, 2.29, ZF], [X1, 2.29, 6.2], [X0, 2.29, 6.2], 'concreto', 0x7d6a5e);
  // slightly taller block behind it
  volumen(0.4, 11.9, 6.2, 10, 0, 18.5);
  // recessed middle body
  volumen(1.0, 11.3, 10, 22, 0, 17.2);
  // stair and lift tower
  volumen(0.15, 8.2, 22, 27.5, 0, 20);
  volumen(8.2, 11.9, 22, 27.5, 0, 17.2);
  // lower rear body
  volumen(1.0, 11.6, 27.5, 38.5, 0, 14.5);

  // ---------- SMALL GABLED ROOF ELEMENT ----------
  {
    const a = 5.1, b = 8.1, m = 6.6, z0 = 3.0, z1 = 5.8, e = 17.6, c = 19.1;
    caja(a, b, 16.7, e, z0, z1, 'ladrillo', LAD);
    cuad([a, e, z0], [m, e, z0], [b, e, z0], [m, c, z0], 'ladrillo', LAD);
    cuad([a, e, z1], [m, e, z1], [b, e, z1], [m, c, z1], 'ladrillo', LAD);
    cuad([a, e, z0], [m, c, z0], [m, c, z1], [a, e, z1], 'ladrillo', LAD2);
    cuad([b, e, z0], [m, c, z0], [m, c, z1], [b, e, z1], 'ladrillo', LAD2);
  }

  // ---------- MAIN FACADE ----------
  for (let i = 0; i < 5; i++) {
    const y0 = sills[i], y1 = y0 + HV;
    const v = i === 0 ? CLARO : (i === 1 ? 0x35393a : VID);
    const o = { vidrio: v, marco: MARCO, grosor: 0.07, saliente: 0.05 };

    // left corner window, wrapping onto the side
    ventana('frente', X0, 3.25, y0, y1, ZF, { ...o, nx: 4, ny: 1 });
    ventana('izq', ZF, 2.95, y0, y1, X0, { ...o, nx: 1, ny: 1 });
    // centre window
    ventana('frente', 5.2, 7.5, y0, y1, ZF, { ...o, nx: i === 0 ? 3 : 2, ny: 1 });
    // right corner window, wrapping onto the side
    ventana('frente', 9.15, X1, y0, y1, ZF, { ...o, nx: i === 0 ? 4 : 3, ny: 1 });
    ventana('der', ZF, 2.95, y0, y1, X1, { ...o, nx: 1, ny: 1 });

    // corner posts
    caja(X0 - 0.05, X0 + 0.03, y0, y1, ZF - 0.05, ZF + 0.03, 'metal', MARCO);
    caja(X1 - 0.03, X1 + 0.05, y0, y1, ZF - 0.05, ZF + 0.03, 'metal', MARCO);

    // soldier-course sills and lintels
    const tramos = [[X0, 3.3], [5.12, 7.58], [9.1, X1]];
    for (const t of tramos) {
      caja(t[0], t[1], y0 - 0.14, y0, ZF - 0.04, ZF + 0.02, 'ladrillo', LAD3);
      pano('frente', t[0], t[1], y1, y1 + 0.2, ZF - 0.012, 'ladrillo', LAD2);
    }
    caja(X0 - 0.04, X0 + 0.02, y0 - 0.14, y0, ZF, 3.0, 'ladrillo', LAD3);
    caja(X1 - 0.02, X1 + 0.04, y0 - 0.14, y0, ZF, 3.0, 'ladrillo', LAD3);
  }

  // brick course along the lower edge of the overhang
  pano('frente', X0, X1, 2.3, 2.5, ZF - 0.012, 'ladrillo', LAD2);
  // house number
  aviso('frente', 0.35, 1.15, 2.68, 3.05, ZF - 0.03, '9-21', { fondo: LAD, tinta: 0x1c1816 });

  // ground floor windows with security grilles
  const bajos = [[0.4, 3.35], [5.2, 7.5], [9.1, 11.8]];
  for (const b of bajos) {
    ventana('frente', b[0], b[1], 0.65, 2.1, ZG, { vidrio: OSC, marco: MARCO, nx: 3, ny: 1 });
    const n = b[1] - b[0] > 2.5 ? 9 : 7, w = (b[1] - b[0]) / n, z = ZG - 0.05;
    for (let k = 0; k < n; k++) {
      const x = b[0] + k * w, s = 0.025;
      cuad([x, 0.7, z], [x + s, 0.7, z], [x + w, 2.05, z], [x + w - s, 2.05, z], 'metal', 0x4a4540);
      cuad([x + w - s, 0.7, z], [x + w, 0.7, z], [x + s, 2.05, z], [x, 2.05, z], 'metal', 0x4a4540);
    }
    caja(b[0] - 0.05, b[1] + 0.05, 0.52, 0.65, ZG - 0.05, ZG + 0.02, 'ladrillo', LAD3);
  }

  // ---------- LEFT SIDE ----------
  for (let i = 0; i < 5; i++) {
    const y0 = sills[i], y1 = y0 + HV;
    const o = { vidrio: VID, marco: MARCO, saliente: 0.05 };
    // small slot windows of the service rooms
    ventana('izq', 7.2, 8.4, y0 + 0.6, y1 - 0.1, 0.4, { ...o, nx: 2, ny: 1 });
    // large windows of the recessed body
    ventana('izq', 11.0, 13.4, y0 - 0.1, y1 + 0.1, 1.0, { ...o, nx: 2, ny: 1 });
    ventana('izq', 14.8, 17.2, y0 - 0.1, y1 + 0.1, 1.0, { ...o, vidrio: i > 1 ? 0xa3adb0 : VID, nx: 2, ny: 1 });
    ventana('izq', 18.6, 21.0, y0 - 0.1, y1 + 0.1, 1.0, { ...o, nx: 2, ny: 1 });
  }
  // tall glazed strip of the stair tower
  ventana('izq', 23.4, 25.6, 2.6, 18.9, 0.15, { vidrio: 0xb4c0c4, marco: 0x77756f, saliente: 0.05, nx: 2, ny: 12 });
  // side entrance with small canopy
  ventana('izq', 7.3, 8.9, 0.05, 2.3, 0.4, { vidrio: OSC, marco: MARCO, nx: 2, ny: 1 });
  caja(0.05, 0.42, 2.45, 2.6, 7.0, 9.2, 'concreto', 0xb5aa98);
  // ground floor of the recessed body
  for (let k = 0; k < 3; k++) {
    ventana('izq', 11.2 + k * 3.8, 13.2 + k * 3.8, 1.0, 2.1, 1.0, { vidrio: OSC, marco: MARCO, nx: 2 });
  }

  // ---------- RIGHT SIDE ----------
  for (let i = 0; i < 5; i++) {
    const y0 = sills[i], y1 = y0 + HV;
    const o = { vidrio: VID, marco: MARCO, saliente: 0.05 };
    ventana('der', 7.2, 8.4, y0 + 0.6, y1 - 0.1, 11.9, { ...o, nx: 2, ny: 1 });
    for (let k = 0; k < 3; k++) {
      ventana('der', 11.0 + k * 3.8, 13.4 + k * 3.8, y0, y1, 11.3, { ...o, nx: 2, ny: 1 });
    }
    ventana('der', 23.8, 25.6, y0, y1, 11.9, { ...o, nx: 2, ny: 1 });
  }

  // ---------- REAR BODY: SIDES AND BACK ----------
  for (let i = 0; i < 4; i++) {
    const y0 = sills[i], y1 = y0 + HV;
    const o = { vidrio: VID, marco: MARCO, saliente: 0.05 };
    for (let k = 0; k < 2; k++) {
      ventana('izq', 29.3 + k * 4.6, 31.9 + k * 4.6, y0, y1, 1.0, { ...o, nx: 2, ny: 1 });
      ventana('der', 29.3 + k * 4.6, 31.9 + k * 4.6, y0, y1, 11.6, { ...o, nx: 2, ny: 1 });
    }
    ventana('fondo', 1.5, 4.3, y0, y1, 38.5, { ...o, nx: 3, ny: 1 });
    ventana('fondo', 5.3, 7.3, y0, y1, 38.5, { ...o, nx: 2, ny: 1 });
    ventana('fondo', 8.3, 11.1, y0, y1, 38.5, { ...o, nx: 3, ny: 1 });
  }
  ventana('fondo', 1.5, 4.3, 0.1, 2.2, 38.5, { vidrio: OSC, marco: MARCO, nx: 3 });
  ventana('fondo', 8.3, 11.1, 0.1, 2.2, 38.5, { vidrio: OSC, marco: MARCO, nx: 3 });

  // ---------- ROOF DETAILS ----------
  caja(8.2, 10.2, 16.7, 17.9, 13, 15.5, 'ladrillo', LAD2);
  techo(8.2, 10.2, 13, 15.5, 17.92, 'concreto', GRIS);
  caja(3.2, 4.0, 16.7, 18.0, 17, 17.8, 'ladrillo', LAD2);
  caja(3.1, 4.1, 18.0, 18.1, 16.9, 17.9, 'concreto', GRIS);
}
