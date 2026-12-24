export const medidas = { ancho: 18, fondo: 27, alto: 8.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xdcdad3, CREMA = 0xd3cab4, GRIS = 0xbdbcb8, COP = 0x6f665c;
  const MARCO = 0x38261f, VID = 0x7b827f, OSC = 0x1d1613, LAMA = 0x51332a, REJA = 0xb9b8b0;
  const F = 1.0, B = 0.6, ZF = 26.8, ZU = 22;

  // ---------- Ground floor: recessed garages behind slatted gates ----------
  caja(0.25, 9.2, 0, 2.2, 2.0, ZF, 'liso', OSC);
  caja(11.2, 17.75, 0, 2.2, 2.0, ZF, 'liso', OSC);
  caja(0, 0.25, 0, 2.2, F, ZF, 'concreto', BL);
  caja(17.75, 18, 0, 2.2, F, ZF, 'concreto', GRIS);
  const lamas = (a, b) => {
    const n = Math.round((b - a) / 0.24), s = (b - a) / n;
    for (let i = 0; i < n; i++) {
      caja(a + i * s + 0.04, a + i * s + 0.18, 0, 2.2, 1.9, 2.0, 'liso', LAMA);
    }
    caja(a, b, 1.0, 1.1, 1.86, 1.92, 'metal', MARCO);
  };
  lamas(0.3, 9.0);
  lamas(11.45, 17.7);
  pano('fondo', 0.25, 17.75, 0, 2.2, ZF + 0.03, 'concreto', GRIS);

  // ---------- Entrance recess ----------
  caja(9.2, 11.2, 0, 3.9, 2.6, ZF, 'concreto', BL);
  caja(9.2, 9.75, 0, 3.9, F, 2.6, 'concreto', BL);
  caja(11.2, 11.4, 0, 2.2, F, 2.0, 'concreto', BL);
  caja(9.75, 11.2, 0, 0.16, 1.4, 2.6, 'concreto', 0x9a958c);
  caja(9.2, 11.2, 3.9, 4.8, F, ZF, 'concreto', BL);
  ventana('frente', 10.0, 11.0, 0.16, 2.4, 2.6, {vidrio: 0x3a3a38, marco: MARCO, nx: 2});
  ventana('frente', 10.0, 11.0, 2.6, 3.6, 2.6, {vidrio: VID, marco: MARCO, nx: 2});
  caja(9.4, 9.58, 1.5, 1.8, 0.95, F, 'metal', 0x2b2b2b);
  aviso('frente', 9.75, 10.75, 4.15, 4.6, 0.97, '93-40', {fondo: BL, tinta: 0x3b302a});

  // ---------- First floor ----------
  caja(0, 9.2, 2.2, 4.8, F, ZF, 'concreto', BL);
  caja(11.2, 18, 2.2, 4.8, F, ZF, 'concreto', BL);

  // projecting white bands with weathered copings
  const banda = (a, b, y0, y1) => {
    caja(a, b, y0, y1 - 0.07, B, F, 'concreto', BL);
    caja(a, b, y1 - 0.07, y1, B - 0.04 < 0.56 ? 0.57 : B - 0.04, F, 'concreto', COP);
  };
  banda(0, 9.2, 2.2, 3.4);
  banda(11.2, 17.95, 2.2, 3.4);
  banda(0, 4.3, 4.8, 5.5);
  banda(4.3, 17.95, 4.8, 6.1);

  // window with pale security grille behind dark frames
  const vent = (a, b, y0, y1, p, n) => {
    ventana('frente', a, b, y0, y1, p, {vidrio: VID, marco: MARCO, grosor: 0.1, saliente: 0.09, nx: n});
    const w = (b - a) / n;
    for (let i = 0; i < n; i++) {
      const k = Math.max(2, Math.round(w / 0.24));
      for (let j = 1; j < k; j++) {
        const x = a + i * w + j * w / k;
        caja(x - 0.009, x + 0.009, y0 + 0.08, y1 - 0.08, p - 0.05, p, 'metal', REJA);
      }
    }
    for (let j = 1; j < 4; j++) {
      const y = y0 + (y1 - y0) * j / 4;
      caja(a + 0.08, b - 0.08, y - 0.009, y + 0.009, p - 0.05, p, 'metal', REJA);
    }
  };
  vent(0.5, 5.2, 3.4, 4.75, F, 4);
  vent(5.55, 9.1, 3.4, 4.75, F, 3);
  vent(11.3, 14.7, 3.4, 4.75, F, 3);
  vent(14.95, 17.4, 3.4, 4.75, F, 2);

  // ---------- Side terraces beside the narrower top floor ----------
  techo(0.2, 3.6, F, ZF - 0.2, 4.83, 'concreto', 0x8f8a80);
  techo(16, 17.8, F, ZF - 0.2, 4.83, 'concreto', 0x8f8a80);
  techo(3.6, 16, ZU, ZF - 0.2, 4.83, 'concreto', 0x8f8a80);
  caja(0, 0.2, 4.8, 5.43, F, ZF, 'concreto', BL);
  caja(0, 0.24, 5.43, 5.5, F, ZF, 'concreto', COP);
  caja(17.8, 18, 4.8, 6.03, F, ZF, 'concreto', GRIS);
  caja(17.76, 18, 6.03, 6.1, F, ZF, 'concreto', COP);
  caja(0.2, 17.8, 4.8, 5.6, ZF - 0.2, ZF, 'concreto', BL);
  caja(0.2, 17.8, 5.6, 5.67, ZF - 0.22, ZF, 'concreto', COP);

  // ---------- Top floor ----------
  caja(3.6, 16, 4.8, 7.4, F, ZU, 'concreto', CREMA);
  pano('frente', 3.6, 16, 6.1, 7.4, F - 0.015, 'concreto', BL);
  // slightly projecting window bays
  caja(3.85, 5.0, 6.1, 7.4, 0.8, F, 'liso', MARCO);
  caja(9.25, 10.6, 6.1, 7.4, 0.8, F, 'liso', MARCO);
  vent(3.9, 4.95, 6.12, 7.36, 0.8, 1);
  vent(5.25, 8.8, 6.12, 7.36, F - 0.015, 3);
  vent(9.3, 10.55, 6.12, 7.36, 0.8, 1);
  vent(10.75, 11.6, 6.12, 7.36, F - 0.015, 1);
  vent(11.9, 14.7, 6.12, 7.36, F - 0.015, 3);
  vent(14.9, 15.45, 6.12, 7.36, F - 0.015, 1);

  // ---------- Roof slab, parapet and coping ----------
  const X0 = 3.35, X1 = 16.3, Z1 = ZU + 0.25;
  caja(X0, X1, 7.4, 7.85, B, Z1, 'concreto', BL);
  techo(X0 + 0.2, X1 - 0.2, B + 0.2, Z1 - 0.2, 7.87, 'concreto', 0x85817a);
  caja(X0, X1, 7.85, 8.13, B, B + 0.2, 'concreto', BL);
  caja(X0, X1, 7.85, 8.13, Z1 - 0.2, Z1, 'concreto', BL);
  caja(X0, X0 + 0.2, 7.85, 8.13, B + 0.2, Z1 - 0.2, 'concreto', BL);
  caja(X1 - 0.2, X1, 7.85, 8.13, B + 0.2, Z1 - 0.2, 'concreto', BL);
  caja(X0, X1, 8.13, 8.2, B - 0.03, B + 0.22, 'concreto', COP);
  caja(X0, X1, 8.13, 8.2, Z1 - 0.22, Z1, 'concreto', COP);
  caja(X0, X0 + 0.22, 8.13, 8.2, B + 0.22, Z1 - 0.22, 'concreto', COP);
  caja(X1 - 0.22, X1, 8.13, 8.2, B + 0.22, Z1 - 0.22, 'concreto', COP);
  // low skylight over the stairs
  caja(9.2, 11.2, 7.85, 8.6, 11, 13.5, 'concreto', GRIS);
  caja(9.1, 11.3, 8.6, 8.8, 10.9, 13.6, 'vidrio', 0x8fa0a6);

  // ---------- Sides of the top floor ----------
  const op = {vidrio: VID, marco: MARCO, nx: 2};
  ventana('izq', 9, 11, 6.0, 7.2, 3.6, op);
  ventana('izq', 16, 18, 6.0, 7.2, 3.6, op);
  ventana('der', 11, 12.4, 6.25, 7.25, 16, op);
  ventana('der', 18.5, 20.5, 6.25, 7.25, 16, op);

  // ---------- Back ----------
  rejilla(4.2, 15.4, 5.95, 7.2, 4, 1, (a, b, y0, y1) => {
    ventana('fondo', a + 0.3, b - 0.3, y0, y1, ZU, op);
  });
  rejilla(0.6, 17.4, 3.2, 4.5, 5, 1, (a, b, y0, y1) => {
    ventana('fondo', a + 0.45, b - 0.45, y0, y1, ZF, op);
  });
  ventana('fondo', 8.4, 9.6, 0.05, 2.1, ZF + 0.03, {vidrio: 0x4a4d4b, marco: MARCO, nx: 2});
}
