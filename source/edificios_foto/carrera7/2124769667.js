export const medidas = { ancho: 37.2, fondo: 18.8, alto: 42.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x92796a, LAD2 = 0x877061, CON = 0x8f877b, CLARO = 0xaaa69c;
  const TECHO = 0x4e4a48, MARCO = 0x2d2b2a, VID = 0x9db0b6, VOSC = 0x59676c;
  const G = 3.9, H = 3.0, N = 12, TOP = G + N * H, S = 3.3;
  const COR = TOP + 0.5;

  // underside of an overhanging volume
  const sofito = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // ---------- main massing (three bodies stepping back to the right) ----------
  caja(0.9, 14, S, COR, 1.6, 18.2, 'ladrillo', LAD);
  caja(14, 25.5, S, COR, 2.2, 17.2, 'ladrillo', LAD);
  caja(25.5, 36.6, S, COR, 3.3, 15, 'ladrillo', LAD);
  caja(0.9, 7.5, S, COR, 0.25, 1.6, 'ladrillo', LAD);
  caja(14, 16.2, S, TOP + 0.9, 0.1, 2.2, 'ladrillo', LAD);
  caja(16.2, 19.8, S, COR, 0.65, 2.2, 'ladrillo', LAD);
  caja(25.5, 28.2, S, COR, 1.85, 3.3, 'ladrillo', LAD);
  caja(33.2, 36.6, S, COR, 1.5, 3.3, 'ladrillo', LAD);

  // undersides over the recessed ground floor
  sofito(0.85, 7.5, 0, 1.6, S, CON);
  sofito(0.9, 14, 1.6, 2.2, S, CON);
  sofito(14, 16.2, 0.1, 2.2, S, CON);
  sofito(16.2, 19.8, 0.4, 2.2, S, CON);
  sofito(14, 25.5, 2.2, 3.0, S, CON);
  sofito(25.5, 28.2, 1.6, 3.3, S, CON);
  sofito(33.2, 36.6, 1.5, 3.3, S, CON);
  sofito(25.5, 36.6, 3.3, 15, S, CON);

  // ---------- projecting brick bands of the window bays ----------
  for (let i = 0; i <= N; i++) {
    const y = G + i * H;
    const b0 = i === 0 ? S : y - 0.35;
    const b1 = i === N ? COR : y + 0.75;
    caja(0.85, 7.55, b0, b1, 0, 0.3, 'ladrillo', LAD);
    caja(16.2, 19.85, b0, b1, 0.4, 0.7, 'ladrillo', LAD);
    caja(25.45, 28.25, b0, b1, 1.6, 1.9, 'ladrillo', LAD);
  }

  // ---------- balcony: concrete tray, low parapet and railing ----------
  const balcon = (x0, x1, y, zf, zw) => {
    const b = y - 0.2, t = y + 0.5;
    caja(x0, x1, b, y + 0.05, zf, zw, 'concreto', CON);
    caja(x0, x1, b, t, zf - 0.02, zf + 0.13, 'concreto', CON);
    caja(x0 - 0.02, x0 + 0.13, b, t, zf, zw, 'concreto', CON);
    caja(x1 - 0.13, x1 + 0.02, b, t, zf, zw, 'concreto', CON);
    sofito(x0, x1, zf, zw, b, CON);
    baranda('frente', x0 + 0.05, x1 - 0.05, t, zf + 0.06, { alto: 0.5, color: MARCO, vidrio: 0x4b5254 });
    pano('izq', zf + 0.06, zw, t, t + 0.48, x0 + 0.05, 'vidrio', 0x4b5254);
    pano('der', zf + 0.06, zw, t, t + 0.48, x1 - 0.05, 'vidrio', 0x4b5254);
  };

  // ---------- typical floors ----------
  for (let i = 0; i < N; i++) {
    const y = G + i * H;
    const w0 = y + 0.75, w1 = y + 2.65;

    // front: section A
    ventana('frente', 1.05, 7.4, w0, w1, 0.25, { vidrio: VID, marco: MARCO, nx: 4 });
    ventana('frente', 7.8, 13.7, y + 0.05, y + 2.55, 1.6, { vidrio: VOSC, marco: MARCO, nx: 4 });
    balcon(7.7, 13.9, y, -0.8, 1.6);
    // front: section B
    ventana('frente', 16.3, 19.7, w0, w1, 0.65, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('frente', 20.1, 25.2, y + 0.05, y + 2.55, 2.2, { vidrio: VOSC, marco: MARCO, nx: 3 });
    balcon(20, 25.35, y, 0, 2.2);
    // front: section C
    ventana('frente', 25.65, 28.05, w0, w1, 1.85, { vidrio: VID, marco: MARCO });
    ventana('frente', 28.5, 32.9, y + 0.05, y + 2.55, 3.3, { vidrio: VOSC, marco: MARCO, nx: 3 });
    balcon(28.4, 33.1, y, 0.95, 3.3);

    // left side
    ventana('izq', 5.0, 5.7, y + 0.9, w1, 0.9, { vidrio: VOSC, marco: MARCO });
    ventana('izq', 7.4, 10.2, y + 0.9, w1, 0.9, { vidrio: VID, marco: MARCO, nx: 2 });
    if (i === 6 || i === 7) {
      // concrete-framed projecting window box
      caja(0.3, 0.9, y - 0.1, y + 2.9, 13.6, 17, 'concreto', CON);
      sofito(0.3, 0.9, 13.6, 17, y - 0.1, CON);
      ventana('izq', 13.9, 16.7, y + 0.5, y + 2.6, 0.3, { vidrio: VID, marco: MARCO, nx: 2 });
    } else {
      ventana('izq', 13.8, 16.8, i < 3 ? y + 0.1 : w0, w1, 0.9, { vidrio: VID, marco: MARCO, nx: 2 });
    }
    if (i < 3) {
      caja(0.1, 0.9, y - 0.2, y + 0.5, 13.6, 17, 'concreto', CON);
      sofito(0.1, 0.9, 13.6, 17, y - 0.2, CON);
      baranda('izq', 13.65, 16.95, y + 0.5, 0.16, { alto: 0.45, color: MARCO, vidrio: 0x4b5254 });
    }

    // right side
    ventana('der', 5.2, 7.4, y + 0.9, w1, 36.6, { vidrio: VID, marco: MARCO });
    ventana('der', 10.4, 12.8, y + 0.9, w1, 36.6, { vidrio: VID, marco: MARCO });

    // back
    ventana('fondo', 2.6, 5.8, y + 0.9, w1, 18.2, { vidrio: VID, marco: MARCO });
    ventana('fondo', 8.6, 11.8, y + 0.9, w1, 18.2, { vidrio: VID, marco: MARCO });
    ventana('fondo', 18.2, 21.4, y + 0.9, w1, 17.2, { vidrio: VID, marco: MARCO });
    ventana('fondo', 28.6, 32.2, y + 0.9, w1, 15, { vidrio: VID, marco: MARCO });
  }

  // ---------- ground floor, section A (recessed brick base) ----------
  caja(1.4, 14, 0, S, 1.6, 17.8, 'ladrillo', LAD2);
  caja(1.1, 1.9, 0, S, 0.7, 1.7, 'ladrillo', LAD);
  caja(6.6, 7.4, 0, S, 0.7, 1.7, 'concreto', CLARO);
  ventana('frente', 2.3, 4.1, 0.9, 3.0, 1.6, { vidrio: 0x353c3f, marco: MARCO, nx: 2, ny: 3 });
  ventana('frente', 4.6, 6.4, 0.9, 3.0, 1.6, { vidrio: 0x353c3f, marco: MARCO, nx: 2, ny: 3 });
  ventana('frente', 8.0, 10.4, 0.9, 3.0, 1.6, { vidrio: 0x353c3f, marco: MARCO, nx: 2, ny: 3 });
  ventana('frente', 11.1, 13.5, 0.9, 3.0, 1.6, { vidrio: 0x353c3f, marco: MARCO, nx: 2, ny: 3 });
  ventana('izq', 4.6, 6.6, 1.2, 2.9, 1.4, { vidrio: 0x353c3f, marco: MARCO, nx: 2 });
  ventana('izq', 8.4, 10.8, 1.2, 2.9, 1.4, { vidrio: 0x353c3f, marco: MARCO, nx: 2 });
  ventana('izq', 13.6, 16.2, 1.2, 2.9, 1.4, { vidrio: 0x353c3f, marco: MARCO, nx: 2 });
  ventana('fondo', 3, 6, 1.0, 2.8, 17.8, { vidrio: VOSC, marco: MARCO, nx: 2 });
  ventana('fondo', 8.5, 11.5, 1.0, 2.8, 17.8, { vidrio: VOSC, marco: MARCO, nx: 2 });

  // ---------- ground floor, section B (glazed lobby) ----------
  caja(14, 25.5, 0, S, 2.8, 17, 'ladrillo', LAD2);
  caja(14.6, 16.2, 0, S, 0.5, 2.9, 'ladrillo', LAD);
  ventana('frente', 16.6, 23.4, 0.1, 3.15, 2.8, { vidrio: 0x465156, marco: MARCO, nx: 5, ny: 2 });
  pano('frente', 23.5, 24.3, 0.05, 3.2, 2.76, 'liso', 0xc9c6bd);
  aviso('frente', 23.65, 24.15, 2.55, 3.0, 2.72, '28', { fondo: 0xc9c6bd, tinta: 0x2d2b2a });
  caja(24.5, 25.4, 0, S, 2.3, 2.9, 'concreto', CLARO);
  ventana('der', 3.6, 6.8, 0.05, 2.9, 25.5, { vidrio: 0x465156, marco: MARCO, nx: 3 });
  ventana('fondo', 18, 22, 1.0, 2.8, 17, { vidrio: VOSC, marco: MARCO, nx: 2 });

  // ---------- ground floor, section C (open entrance porch) ----------
  caja(25.5, 36.5, 0, S, 10, 14.9, 'ladrillo', 0xa2654a);
  caja(26.9, 27.8, 0, S, 1.9, 5.2, 'concreto', CLARO);
  caja(33.6, 36.4, 0, S, 3.6, 10, 'ladrillo', LAD2);
  caja(28.2, 33.6, 0, 0.55, 9.4, 10, 'concreto', CLARO);
  ventana('fondo', 28.6, 32.2, 1.0, 2.8, 14.9, { vidrio: VOSC, marco: MARCO, nx: 2 });

  // ---------- roof: two dark overhanging slabs, flat centre, core ----------
  const losa = (x0, x1, z0, z1) => {
    caja(x0, x1, COR, COR + 0.4, z0, z1, 'liso', TECHO);
    sofito(x0, x1, z0, z1, COR - 0.01, TECHO);
  };
  losa(0.4, 14, -1.1, 18.6);
  losa(19.8, 37.0, -0.1, 15.4);
  techo(14, 19.8, 2.2, 17.2, COR + 0.02, 'concreto', 0x77726b);
  caja(14, 19.8, COR, COR + 0.4, 16.95, 17.2, 'ladrillo', LAD);
  caja(16.2, 19.8, COR, COR + 0.4, 0.4, 0.65, 'ladrillo', LAD);
  caja(11.5, 22.5, COR, 42.75, 7.5, 13.5, 'ladrillo', LAD2);
  caja(11.3, 22.7, 42.7, 42.9, 7.3, 13.7, 'concreto', 0x6f6a64);
  ventana('izq', 9, 12, 41.3, 42.3, 11.5, { vidrio: VOSC, marco: MARCO, nx: 3 });
  caja(27, 31, COR + 0.35, 42.0, 7.5, 11, 'concreto', 0x7d776f);
}
