export const medidas = { ancho: 26.9, fondo: 23.8, alto: 14.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8644a, BR2 = 0x8f503b, GR = 0x57575b, COL = 0xb3aa95, SOF = 0x8d877c;
  const VID = 0x8fa3ad, MAR = 0xd6d8d8, MET = 0xa9adb0, INT = 0x9c5a46;
  const S = 2.9, H = 2.55, F0 = 3.4, ZC = 1.9, XC = 1.6, TOP = 13.85;
  const pisos = [0, 1, 2, 3].map(i => F0 + H * i);

  // box with a visible underside
  const vol = (x0, x1, z0, z1, y0, y1, mat, col, bajo) => {
    caja(x0, x1, y0, y1, z0, z1, mat, col);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], 'liso', bajo === undefined ? SOF : bajo);
  };
  // railing made of horizontal bars, as in the photos
  const reja = (cara, a0, a1, y, p) => {
    const t = 0.02;
    const barra = (b0, b1, y0, y1) => {
      if (cara === 'frente' || cara === 'fondo') caja(b0, b1, y0, y1, p - t, p + t, 'metal', MET);
      else caja(p - t, p + t, y0, y1, b0, b1, 'metal', MET);
    };
    for (let k = 0; k < 6; k++) barra(a0, a1, y + 0.12 + k * 0.15, y + 0.15 + k * 0.15);
    const n = Math.max(1, Math.round((a1 - a0) / 1.3));
    for (let k = 0; k <= n; k++) {
      const c = a0 + 0.03 + (a1 - a0 - 0.06) * k / n;
      barra(c - 0.025, c + 0.025, y - 0.02, y + 0.93);
    }
  };
  // horizontal bands of a balcony bay
  const bandas = (cara, a0, a1, p, mat, col, alto) => {
    for (let i = 0; i <= 4; i++) {
      const y = F0 + H * i;
      const y0 = y - 0.5, y1 = i === 4 ? alto : y;
      if (cara === 'frente') vol(a0, a1, p, ZC, y0, y1, mat, col, i ? INT : SOF);
      else vol(p, XC, a0, a1, y0, y1, mat, col, i ? INT : SOF);
    }
  };

  // ---------- main body ----------
  vol(XC, 22.8, ZC, 23.6, S, 13.5, 'ladrillo', BR);
  techo(XC, 22.8, ZC, 23.6, 13.52, 'concreto', 0x8c8a85);
  caja(XC, 22.8, 13.5, TOP, 23.4, 23.6, 'ladrillo', BR);
  caja(22.6, 22.8, 13.5, TOP, 7.9, 23.4, 'ladrillo', BR);
  caja(10, 14.5, 13.5, 14.6, 11, 15.5, 'ladrillo', BR);
  techo(9.95, 14.55, 10.95, 15.55, 14.6, 'concreto', 0x85837e);

  // ---------- serrated chamfered corner ----------
  for (let i = 0; i < 8; i++) {
    const x = 0.3 + 0.2 * i;
    vol(x, x + 0.2, 1.8 - 0.2 * i, 2.0, S, 14.1, 'ladrillo', i % 2 ? BR : 0x9d5b43);
  }

  // ---------- main facade ----------
  vol(1.9, 6.0, 0.4, 2.0, S, 14.0, 'ladrillo', BR);
  aviso('frente', 2.4, 5.6, 3.85, 4.2, 0.385, 'PORTAL DE PASADENA', { fondo: BR, tinta: 0x2a2220 });
  aviso('frente', 2.9, 5.0, 3.45, 3.72, 0.385, 'CRA 50 Nº 106 - 06', { fondo: BR, tinta: 0x2a2220 });
  vol(6.0, 6.8, 0.9, ZC, S, TOP, 'ladrillo', BR);
  // grey strip with small windows
  vol(6.8, 8.2, 0.42, ZC, S, 14.1, 'concreto', GR);
  pisos.forEach(f => ventana('frente', 6.95, 8.17, f + 1.45, f + 2.1, 0.42, { vidrio: VID, marco: MAR, grosor: 0.05, nx: 2 }));
  // brick balcony
  bandas('frente', 8.2, 11.2, 0.5, 'ladrillo', BR, TOP);
  pisos.forEach(f => {
    ventana('frente', 8.4, 11.0, f + 0.03, f + 2.0, ZC, { vidrio: 0x74848c, marco: MAR, nx: 3 });
    reja('frente', 8.2, 11.2, f, 0.56);
  });
  // pier 1
  vol(11.2, 12.5, 0.22, ZC, S, 14.0, 'ladrillo', BR);
  // large corner window and balcony
  bandas('frente', 12.5, 17.5, 0.5, 'ladrillo', BR, TOP);
  pisos.forEach(f => {
    caja(12.5, 15.2, f, f + 2.05, 0.56, ZC, 'ladrillo', BR);
    ventana('frente', 12.55, 15.2, f + 0.15, f + 2.02, 0.56, { vidrio: 0x9fb2ba, marco: MAR, grosor: 0.05, nx: 3 });
    ventana('der', 0.6, 1.3, f + 0.15, f + 2.02, 15.2, { vidrio: 0x9fb2ba, marco: MAR, grosor: 0.05 });
    ventana('frente', 15.4, 16.6, f + 0.03, f + 2.0, ZC, { vidrio: 0x66757c, marco: MAR, nx: 2 });
    reja('frente', 15.2, 17.5, f, 0.56);
  });
  // pier 2 with chimney
  vol(17.5, 19.1, 0.12, ZC, S, TOP, 'ladrillo', BR);
  caja(17.6, 19.0, TOP, 14.45, 0.12, 1.4, 'ladrillo', BR);
  caja(17.52, 19.08, 14.45, 14.55, 0.12, 1.48, 'concreto', 0x8a6a5a);
  pano('der', 0.4, 1.1, 14.05, 14.3, 19.01, 'liso', 0x33292a);
  pano('izq', 0.4, 1.1, 14.05, 14.3, 17.59, 'liso', 0x33292a);
  // grey balcony
  bandas('frente', 19.1, 22.4, 0.4, 'concreto', GR, 14.0);
  pisos.forEach(f => {
    ventana('frente', 19.4, 22.1, f + 0.03, f + 2.0, ZC, { vidrio: 0x74848c, marco: MAR, nx: 3 });
    reja('frente', 19.1, 22.4, f, 0.46);
  });

  // ---------- right front wing ----------
  vol(22.4, 26.0, 0.8, 7.9, S, 13.7, 'ladrillo', BR);
  techo(22.6, 25.8, 1.9, 7.7, 13.72, 'concreto', 0x8c8a85);
  vol(26.0, 26.85, 4.6, 7.9, S, 13.7, 'ladrillo', BR);
  pisos.forEach(f => {
    ventana('frente', 24.0, 25.97, f + 0.35, f + 1.95, 0.8, { vidrio: 0x9fb2ba, marco: MAR, grosor: 0.05, nx: 2 });
    ventana('der', 0.83, 1.5, f + 0.35, f + 1.95, 26.0, { vidrio: 0x9fb2ba, marco: MAR, grosor: 0.05 });
    vol(26.0, 26.85, 1.6, 4.6, f - 0.5, f, 'ladrillo', BR);
    ventana('der', 2.0, 4.2, f + 0.03, f + 2.0, 26.0, { vidrio: 0x74848c, marco: MAR, nx: 2 });
    reja('der', 1.6, 4.6, f, 26.79);
    reja('frente', 26.0, 26.81, f, 1.66);
    ventana('der', 5.4, 7.1, f + 0.6, f + 1.9, 26.83, { vidrio: VID, marco: MAR, nx: 2, saliente: 0.05 });
  });

  // ---------- right rear wing ----------
  vol(22.8, 26.8, 12.05, 19.65, S, 13.7, 'ladrillo', BR);
  techo(23.0, 26.6, 12.25, 19.45, 13.72, 'concreto', 0x8c8a85);
  pisos.forEach(f => {
    ventana('der', 12.9, 15.0, f + 0.55, f + 1.9, 26.8, { vidrio: VID, marco: MAR, nx: 2 });
    ventana('der', 16.6, 18.7, f + 0.55, f + 1.9, 26.8, { vidrio: VID, marco: MAR, nx: 2 });
    ventana('der', 9.0, 11.0, f + 0.55, f + 1.9, 22.8, { vidrio: VID, marco: MAR, nx: 2 });
    ventana('der', 20.8, 22.6, f + 0.55, f + 1.9, 22.8, { vidrio: VID, marco: MAR, nx: 2 });
  });

  // ---------- left facade ----------
  vol(0.3, XC, 2.0, 7.0, S, TOP, 'ladrillo', BR);
  pisos.forEach(f => {
    ventana('izq', 2.45, 4.45, f + 0.5, f + 1.85, 0.3, { vidrio: 0x7f929c, marco: MAR, nx: 2 });
    ventana('izq', 4.7, 6.9, f + 0.5, f + 1.85, 0.3, { vidrio: 0x7f929c, marco: MAR, nx: 2 });
    pano('izq', 2.3, 7.0, f + 1.93, f + 2.15, 0.285, 'ladrillo', BR2);
    pano('izq', 2.3, 7.0, f + 0.22, f + 0.42, 0.285, 'ladrillo', BR2);
  });
  // tall pier
  vol(0.03, XC, 7.0, 8.8, S, 14.3, 'ladrillo', BR);
  // wide grey balcony
  bandas('izq', 8.8, 12.9, 0.2, 'concreto', GR, 14.0);
  pisos.forEach(f => {
    ventana('izq', 9.1, 12.6, f + 0.03, f + 2.0, XC, { vidrio: 0x74848c, marco: MAR, nx: 4 });
    reja('izq', 8.8, 12.9, f, 0.26);
  });
  // brick wall with chimney
  vol(0.12, XC, 12.9, 15.1, S, TOP, 'ladrillo', BR);
  caja(0.12, 1.4, TOP, 14.45, 13.0, 14.7, 'ladrillo', BR);
  caja(0.08, 1.45, 14.45, 14.55, 12.95, 14.75, 'concreto', 0x8a6a5a);
  pano('izq', 13.3, 14.4, 14.08, 14.3, 0.11, 'liso', 0x33292a);
  // small brick balcony
  bandas('izq', 15.1, 17.3, 0.3, 'ladrillo', BR, TOP);
  pisos.forEach(f => {
    ventana('izq', 15.3, 17.1, f + 0.03, f + 2.0, XC, { vidrio: 0x74848c, marco: MAR, nx: 2 });
    reja('izq', 15.1, 17.3, f, 0.36);
  });
  // second pier with chimney
  vol(0.03, XC, 17.3, 18.8, S, TOP, 'ladrillo', BR);
  caja(0.03, 1.4, TOP, 14.4, 17.4, 18.7, 'ladrillo', BR);
  caja(0.02, 1.45, 14.4, 14.5, 17.35, 18.75, 'concreto', 0x8a6a5a);
  pano('izq', 17.7, 18.4, 14.05, 14.28, 0.02, 'liso', 0x33292a);
  // narrow grey bay
  bandas('izq', 18.8, 20.3, 0.4, 'concreto', GR, TOP);
  pisos.forEach(f => {
    ventana('izq', 18.95, 20.15, f + 0.03, f + 2.0, XC, { vidrio: 0x74848c, marco: MAR, nx: 2 });
    reja('izq', 18.8, 20.3, f, 0.46);
  });
  // rear brick end
  vol(0.3, XC, 20.3, 23.6, S, TOP, 'ladrillo', BR);
  pisos.forEach(f => ventana('izq', 21.0, 23.1, f + 0.5, f + 1.85, 0.3, { vidrio: VID, marco: MAR, nx: 2 }));

  // ---------- rear facade (inferred) ----------
  [[1.4, 3.4], [5.4, 7.4], [9.2, 10.2], [12.2, 13.2], [15.2, 17.2], [19.4, 21.4]].forEach(v => {
    pisos.forEach(f => {
      const chica = v[1] - v[0] < 1.5;
      ventana('fondo', v[0], v[1], f + (chica ? 1.1 : 0.55), f + 1.9, 23.6, { vidrio: VID, marco: MAR, nx: chica ? 1 : 2 });
    });
  });

  // ---------- open ground floor on columns ----------
  const columna = (x, z, ax, az) => {
    const x0 = x - ax / 2, x1 = x + ax / 2, z0 = z - az / 2, z1 = z + az / 2, e = 0.012;
    caja(x0, x1, 0, S + 0.02, z0, z1, 'concreto', COL);
    caja(x0 - e, x1 + e, 1.0, 1.13, z0 - e, z1 + e, 'liso', 0xd9ae2c);
    caja(x0 - e, x1 + e, 1.13, 1.27, z0 - e, z1 + e, 'liso', 0x222222);
    caja(x0 - e, x1 + e, 1.27, 1.4, z0 - e, z1 + e, 'liso', 0xd9ae2c);
  };
  columna(1.75, 1.55, 1.0, 0.7);
  [7.4, 11.85, 18.0, 22.3].forEach(x => columna(x, 1.4, x > 17 && x < 19 ? 0.9 : 0.5, 0.9));
  [7.9, 14.0, 18.0, 22.4].forEach(z => columna(0.95, z, 0.9, 0.5));
  [7.4, 11.85, 18.0].forEach(x => columna(x, 7.9, 0.5, 0.8));
  columna(7.4, 14.0, 0.5, 0.8);
  columna(7.4, 19.0, 0.5, 0.8);
  [1.5, 7.3, 12.6, 19.0].forEach(z => columna(25.6, z, 0.6, 0.6));

  // rear wall, lobby and service core
  caja(1.2, 22.8, 0, S + 0.02, 23.35, 23.58, 'ladrillo', BR2);
  caja(10.5, 18.5, 0, S + 0.02, 12.0, 19.0, 'liso', 0x6d6259);
  caja(18.5, 22.75, 0, S + 0.02, 9.0, 15.0, 'ladrillo', BR);
  ventana('der', 9.6, 11.6, 0.05, 2.4, 22.75, { vidrio: 0x5f7077, marco: 0x55585a, nx: 2 });
  ventana('frente', 19.2, 21.8, 0.05, 2.4, 9.0, { vidrio: 0x5f7077, marco: 0x55585a, nx: 3 });
  pano('frente', 12.0, 13.0, 0, 2.1, 11.98, 'metal', 0x55504c);
}
