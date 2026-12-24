export const medidas = { ancho: 33.2, fondo: 17.0, alto: 34 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PANEL = 0x4b515b, PANEL2 = 0x5d636b, OSC = 0x282c33, NEGRO = 0x15171a;
  const VID = 0x8f9aa2, VIDLAT = 0x56656f, MONT = 0x33383f, PIEDRA = 0x55565a;
  const X1 = 33.0, Z1 = 16.85, INS = 0.16;

  // underside of a projecting volume
  const sofito = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // horizontal metal band wrapping the volume, with projecting ledges and panel joints
  function banda(x0, z0, y0, y1, color, nF, nL){
    caja(x0, X1, y0, y1, z0, Z1, 'liso', color);
    const l = 0.08;
    const alturas = [y0, y1 - 0.12];
    if (y1 - y0 > 1.1) alturas.push(y0 + (y1 - y0) * 0.5);
    for (const y of alturas) {
      caja(x0 - l, X1 + l, y, y + 0.12, z0 - l, Z1 + l, 'metal', OSC);
      sofito(x0 - l, X1 + l, z0 - l, Z1 + l, y - 0.005, OSC);
    }
    for (let i = 1; i < nF; i++) {
      const x = x0 + (X1 - x0) * i / nF;
      pano('frente', x - 0.015, x + 0.015, y0 + 0.12, y1 - 0.12, z0 - 0.012, 'liso', OSC);
    }
    for (let i = 1; i < nL; i++) {
      const z = z0 + (Z1 - z0) * i / nL;
      pano('izq', z - 0.015, z + 0.015, y0 + 0.12, y1 - 0.12, x0 - 0.012, 'liso', OSC);
    }
  }

  // strip of continuous glazing between two bands
  function cinta(x0, z0, y0, y1, nF, nL, fila){
    const a = x0 + INS, b = X1 - INS, c = z0 + INS, d = Z1 - INS;
    caja(a, b, y0, y1, c, d, 'liso', OSC);
    pano('frente', a, b, y0, y1, c - 0.02, 'vidrio', VID);
    pano('izq', c, d, y0, y1, a - 0.02, 'vidrio', VIDLAT);
    pano('fondo', a, b, y0, y1, d + 0.02, 'vidrio', VIDLAT);
    for (let i = 0; i <= nF; i++) {
      const x = a + 0.03 + (b - a - 0.06) * i / nF;
      caja(x - 0.03, x + 0.03, y0, y1, c - 0.07, c, 'metal', MONT);
    }
    for (let i = 1; i <= nL; i++) {
      const z = c + (d - c - 0.06) * i / nL;
      caja(a - 0.07, a, y0, y1, z - 0.03, z + 0.03, 'metal', MONT);
    }
    for (let i = 0; i <= 10; i++) {
      const x = a + 0.03 + (b - a - 0.06) * i / 10;
      caja(x - 0.03, x + 0.03, y0, y1, d, d + 0.07, 'metal', MONT);
    }
    // a few top-hung vents, slightly open
    const paso = (b - a) / nF;
    for (const k of [(3 + fila * 5) % nF, (11 + fila * 4) % nF]) {
      const v0 = a + paso * k + 0.06, v1 = a + paso * (k + 1) - 0.06;
      inclinado(v0, v1, y0 + 0.06, c - 0.22, y0 + 0.55, c - 0.04, 'vidrio', 0x6d7880);
      caja(v0, v1, y0 + 0.02, y0 + 0.07, c - 0.24, c, 'metal', NEGRO);
    }
    // right side: panelled wall with a few windows
    pano('der', c, d, y0, y1, b + 0.01, 'liso', PANEL);
    for (const z of [3.2, 7.6, 12.0]) {
      ventana('der', z, z + 1.7, y0 + 0.3, y1 - 0.2, b + 0.02, {vidrio: VIDLAT, marco: MONT});
    }
  }

  // ---------- Plinth and entrance steps ----------
  caja(0.2, X1, 0, 0.45, 0, Z1, 'concreto', PIEDRA);
  caja(7, 24, 0, 0.3, -0.6, 0, 'concreto', 0x4c4d51);
  caja(7, 24, 0, 0.15, -1.2, -0.6, 'concreto', 0x5a5b5f);

  // ---------- Recessed ground floor ----------
  const GX = 3, GZ = 3;
  caja(GX, X1 - 0.1, 0.45, 5.6, GZ, Z1 - 0.1, 'liso', 0x24272b);
  pano('frente', GX, X1 - 0.1, 0.6, 3.9, GZ - 0.02, 'vidrio', 0x4d5a60);
  pano('izq', GZ, Z1 - 0.1, 0.6, 3.9, GX - 0.02, 'vidrio', 0x45525a);
  const nG = 18, pG = (X1 - 0.1 - GX) / nG;
  for (let i = 0; i <= nG; i++) {
    const x = Math.min(GX + pG * i, X1 - 0.15);
    caja(x - 0.04, x + 0.04, 0.45, 3.9, GZ - 0.12, GZ, 'metal', 0x1d2023);
  }
  // tan drapes seen in the restaurant bays
  for (const i of [1, 2, 3, 5, 6, 8, 14, 15]) {
    const x = GX + pG * i;
    pano('frente', x + 0.12, x + pG * 0.62, 1.0, 3.8, GZ - 0.035, 'liso', 0xa58f62);
  }
  for (let i = 1; i <= 8; i++) {
    const z = GZ + (Z1 - 0.15 - GZ) * i / 8;
    caja(GX - 0.12, GX, 0.45, 3.9, z - 0.04, z + 0.04, 'metal', 0x1d2023);
  }
  caja(GX - 0.1, X1 - 0.1, 0.45, 0.65, GZ - 0.1, GZ, 'metal', NEGRO);
  for (let i = 0; i < 4; i++) {
    ventana('fondo', 4 + i * 7.2, 7.5 + i * 7.2, 1.4, 3.6, Z1 - 0.1, {vidrio: VIDLAT, marco: MONT, nx: 3});
  }

  // sign fascia, set back under the overhang
  caja(1.6, X1 - 0.1, 3.9, 5.15, 1.6, Z1 - 0.1, 'liso', PANEL2);
  sofito(1.6, X1 - 0.1, 1.6, Z1 - 0.1, 3.895, OSC);
  for (let i = 1; i < 14; i++) {
    const x = 1.6 + 31.3 * i / 14;
    if (x < 12.4 || x > 18.8) pano('frente', x - 0.015, x + 0.015, 3.9, 5.15, 1.588, 'liso', OSC);
  }
  aviso('frente', 12.6, 18.6, 3.95, 5.1, 1.57, 'LE GRAND', {fondo: PANEL2, tinta: 0xf0efea});

  // restaurant entrance
  caja(19.2, 19.5, 0.45, 3.9, 2.2, GZ, 'metal', NEGRO);
  caja(22.1, 22.4, 0.45, 3.9, 2.2, GZ, 'metal', NEGRO);
  caja(19.2, 22.4, 3.0, 3.3, 2.2, GZ, 'metal', NEGRO);
  ventana('frente', 19.5, 22.1, 0.5, 3.0, GZ - 0.13, {vidrio: 0x3a4448, marco: NEGRO, nx: 2});
  for (let i = 0; i < 5; i++) {
    caja(18.8, 22.8, 3.32 + i * 0.11, 3.38 + i * 0.11, 1.75 + i * 0.09, GZ, 'metal', 0x777b7e);
  }

  // office lobby entrance with box canopy and dark pier
  caja(26, 30.2, 3.0, 3.6, 0.2, GZ, 'metal', 0x555a61);
  sofito(26, 30.2, 0.2, GZ, 2.995, OSC);
  caja(29.2, 30.1, 0.45, 5.6, 0.7, 1.6, 'liso', 0x24272d);
  ventana('frente', 26.4, 29.1, 0.5, 3.0, GZ - 0.13, {vidrio: 0x3a4448, marco: NEGRO, nx: 2});

  // stone planter with timber bench
  caja(22.9, 25.7, 0.45, 0.9, 0.3, 1.2, 'concreto', 0x46474a);
  caja(22.8, 25.8, 0.9, 1.02, 0.2, 1.25, 'liso', 0xa5673a);
  for (let i = 0; i < 14; i++) {
    caja(22.9 + i * 0.2, 23.04 + i * 0.2, 0.62, 0.9, 0.21, 0.3, 'liso', 0xa5673a);
  }

  // structural columns under the overhang
  for (const x of [2.0, 9.6, 17.6]) caja(x, x + 0.5, 0.45, 5.6, 1.7, 2.2, 'liso', 0x24272d);
  caja(2.0, 2.5, 0.45, 5.6, 9.5, 10, 'liso', 0x24272d);

  // ---------- Lower block: four glazed storeys ----------
  const LX = 0.8, LZ = 0, NF = 19, NL = 10;
  banda(LX, LZ, 5.6, 6.9, PANEL2, NF, NL);
  sofito(LX, X1, LZ, Z1, 5.58, NEGRO);
  for (let i = 0; i < 4; i++) {
    const y = 6.9 + 3.5 * i;
    cinta(LX, LZ, y, y + 2.3, NF, NL, i);
    banda(LX, LZ, y + 2.3, i < 3 ? y + 3.5 : 20.5, PANEL, NF, NL);
  }
  // dark vertical blade closing the side facade
  caja(0.45, 1.2, 5.6, 20.5, 15.7, 16.92, 'liso', 0x30353e);
  sofito(0.45, 1.2, 15.7, 16.92, 5.57, NEGRO);

  // ---------- Recessed terrace storey ----------
  baranda('frente', LX + 0.1, X1 - 0.1, 20.5, 0.12, {alto: 1.0, color: 0x8b9298, vidrio: 0xa9b5bb});
  baranda('izq', 0.12, 15.7, 20.5, LX + 0.12, {alto: 1.0, color: 0x8b9298, vidrio: 0xa9b5bb});
  techo(LX, X1, LZ, Z1, 20.515, 'concreto', 0x77787a);
  caja(3.4, X1 - 0.2, 20.5, 23.6, 2.6, Z1 - 0.2, 'liso', OSC);
  pano('frente', 3.4, X1 - 0.2, 20.7, 23.4, 2.58, 'vidrio', 0x7d8990);
  pano('izq', 2.6, Z1 - 0.2, 20.7, 23.4, 3.38, 'vidrio', VIDLAT);
  pano('fondo', 3.4, X1 - 0.2, 20.9, 23.2, Z1 - 0.18, 'vidrio', VIDLAT);
  for (let i = 0; i <= 14; i++) {
    const x = 3.45 + (X1 - 0.3 - 3.4) * i / 14;
    caja(x - 0.03, x + 0.03, 20.5, 23.6, 2.52, 2.6, 'metal', MONT);
  }
  for (let i = 1; i <= 7; i++) {
    const z = 2.6 + 13.9 * i / 7;
    caja(3.32, 3.4, 20.5, 23.6, z - 0.03, z + 0.03, 'metal', MONT);
  }

  // ---------- Overhanging upper block: two glazed storeys ----------
  const UX = 0.15, UZ = -1.2;
  banda(UX, UZ, 23.6, 24.6, PANEL, NF, NL);
  sofito(UX, X1, UZ, Z1, 23.58, 0x1c1f24);
  cinta(UX, UZ, 24.6, 26.9, NF, NL, 4);
  banda(UX, UZ, 26.9, 28.1, PANEL, NF, NL);
  cinta(UX, UZ, 28.1, 30.4, NF, NL, 5);
  banda(UX, UZ, 30.4, 31.4, PANEL, NF, NL);
  caja(0.03, 0.6, 23.6, 31.4, 15.8, 16.93, 'liso', 0x30353e);
  sofito(0.03, 0.6, 15.8, 16.93, 23.57, NEGRO);

  // ---------- Roof ----------
  techo(UX, X1, UZ, Z1, 31.42, 'concreto', 0x85868a);
  caja(UX, X1, 31.4, 31.8, UZ, UZ + 0.2, 'metal', OSC);
  caja(UX, X1, 31.4, 31.8, Z1 - 0.2, Z1, 'metal', OSC);
  caja(UX, UX + 0.2, 31.4, 31.8, UZ + 0.2, Z1 - 0.2, 'metal', OSC);
  caja(X1 - 0.2, X1, 31.4, 31.8, UZ + 0.2, Z1 - 0.2, 'metal', OSC);
  caja(12, 23, 31.4, 33.9, 7.5, 13.5, 'liso', 0x666a70);
  techo(11.9, 23.1, 7.4, 13.6, 33.92, 'concreto', 0x77787a);
  for (let i = 0; i < 9; i++) {
    caja(12.4, 22.6, 31.8 + i * 0.2, 31.88 + i * 0.2, 7.42, 7.5, 'metal', 0x44484e);
  }
  caja(5, 7.6, 31.4, 32.7, 9, 11.2, 'metal', 0x8d9194);
  caja(26, 28.6, 31.4, 32.7, 9, 11.2, 'metal', 0x8d9194);

  // rooftop lettering (illegible in the photos): dark letter shapes on a rail
  caja(1.2, 9.4, 31.8, 31.92, -1.18, -1.05, 'metal', NEGRO);
  const letras = [1.4, 0.9, 0.9, 1.25, 0.9, 0.9, 1.3, 0.9, 0.9, 1.25, 0.9, 0.9];
  for (let i = 0; i < letras.length; i++) {
    const x = 1.3 + i * 0.67, h = letras[i];
    caja(x, x + 0.14, 31.9, 31.9 + h, -1.2, -1.05, 'metal', NEGRO);
    caja(x + 0.14, x + 0.48, 31.9 + 0.7, 31.9 + 0.84, -1.2, -1.05, 'metal', NEGRO);
    if (i % 3 !== 1) caja(x + 0.36, x + 0.48, 31.9, 32.6, -1.2, -1.05, 'metal', NEGRO);
    else caja(x + 0.14, x + 0.48, 31.9, 32.04, -1.2, -1.05, 'metal', NEGRO);
  }
}
