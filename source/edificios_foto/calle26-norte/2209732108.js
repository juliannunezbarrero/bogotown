export const medidas = { ancho: 13.3, fondo: 27.9, alto: 20.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8694c, LAD2 = 0x99604a, GRIS = 0x50545a, GRISC = 0x64686d;
  const VID = 0x6f7f8a, VID2 = 0x8b979d, MAR = 0xc9cac6, CORT = 0xd9d8d0;
  const HT = 15.4;   // main roof
  const PISO = 2.75; // storey height
  const Y0 = 3.9;    // underside of the first row of grey boxes

  // ---- main volumes, following the lot ----
  caja(0, 13.3, 0, HT, 0, 7.8, 'ladrillo', LAD);
  caja(0, 7.25, 0, HT, 7.8, 12.85, 'ladrillo', LAD);
  caja(0, 13.3, 0, HT, 12.85, 22.7, 'ladrillo', LAD);
  caja(0, 5.8, 0, HT, 22.7, 27.75, 'ladrillo', LAD);
  techo(0, 13.3, 0, 7.8, HT + 0.02, 'concreto', 0x8a8780);
  techo(0, 7.25, 7.8, 12.85, HT + 0.02, 'concreto', 0x8a8780);
  techo(0, 13.3, 12.85, 22.7, HT + 0.02, 'concreto', 0x8a8780);
  techo(0, 5.8, 22.7, 27.75, HT + 0.02, 'concreto', 0x8a8780);

  // ---- parapets ----
  const PT = 15.8, g = 0.18;
  const pret = (x0, x1, z0, z1) => {
    caja(x0, x1, HT, PT, z0, z1, 'ladrillo', LAD2);
    caja(x0, x1, PT, PT + 0.08, z0, z1, 'concreto', GRISC);
  };
  pret(0, 13.3, 0, g);
  pret(0, g, g, 27.75);
  pret(13.3 - g, 13.3, g, 7.8);
  pret(13.3 - g, 13.3, 12.85, 22.7);
  pret(7.25, 13.3 - g, 7.8 - g, 7.8);
  pret(7.25 - g, 7.25, 7.8, 12.85);
  pret(7.25, 13.3 - g, 12.85, 12.85 + g);
  pret(5.8, 13.3 - g, 22.7 - g, 22.7);
  pret(5.8 - g, 5.8, 22.7, 27.75);
  pret(g, 5.8 - g, 27.75 - g, 27.75);

  // ---- main facade: projecting grey boxes ----
  const cajon = (a, b, y, h, d) => {
    caja(a, b, y, y + h, -d, 0, 'concreto', GRIS);
    caja(a, b, y + h, y + h + 0.05, -d, 0, 'concreto', GRISC);
  };
  for (let k = 0; k < 5; k++) {
    const y = Y0 + k * PISO;
    cajon(0.05, 2.4, y, 0.95, 0.6);
    if (k % 2 === 0) {           // paired boxes in the middle, one wide at right
      cajon(2.8, 4.65, y, 0.95, 0.6);
      cajon(5.45, 7.25, y, 0.95, 0.6);
      cajon(7.9, 12.75, y, 0.95, 0.6);
    } else {                     // the opposite
      cajon(2.8, 7.25, y, 0.95, 0.6);
      cajon(7.95, 9.95, y, 0.95, 0.6);
      cajon(10.75, 12.75, y, 0.95, 0.6);
    }
  }

  // ---- main facade: tall windows between boxes ----
  const cols = [[0.4, 2.25], [3.0, 4.5], [5.6, 7.1], [8.15, 9.8], [10.9, 12.55]];
  for (let k = 0; k < 4; k++) {
    const y0 = Y0 + k * PISO + 1.0, y1 = Y0 + (k + 1) * PISO;
    cols.forEach((c, i) => {
      ventana('frente', c[0], c[1], y0, y1, 0,
        {vidrio: (i + k) % 3 === 0 ? VID2 : VID, marco: MAR, nx: 2, ny: 1});
      if ((i * 2 + k * 3) % 5 === 1) // pale blinds behind some panes
        pano('frente', c[0] + 0.1, (c[0] + c[1]) / 2 - 0.05, y0 + 0.1, y1 - 0.1, -0.03, 'liso', CORT);
    });
  }

  // ---- raised ground floor ----
  caja(0, 13.3, 0, 0.45, -0.08, 0, 'concreto', 0x77736c);
  cols.forEach((c, i) => {
    if (i === 3) return;
    ventana('frente', c[0], c[1], 2.1, 3.9, 0, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
    cajon(c[0] - 0.12, c[1] + 0.12, 1.1, 0.95, 0.45);
  });
  // entrance with steps and white railings
  ventana('frente', 8.15, 9.8, 0.5, 3.0, 0, {vidrio: 0x46525a, marco: 0xe2e2de, grosor: 0.1, nx: 2, ny: 1});
  ventana('frente', 8.15, 9.8, 3.1, 3.9, 0, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
  caja(7.8, 10.15, 0, 0.45, -0.9, 0, 'concreto', 0x9a958b);
  caja(7.8, 10.15, 0, 0.22, -1.25, -0.9, 'concreto', 0x9a958b);
  // low brick planter walls and white fence
  caja(0.1, 7.5, 0, 0.75, -1.3, -1.12, 'ladrillo', LAD2);
  caja(0.1, 0.28, 0, 0.75, -1.12, 0, 'ladrillo', LAD2);
  caja(7.32, 7.5, 0, 0.75, -1.12, 0, 'ladrillo', LAD2);
  caja(10.4, 13.2, 0, 0.3, -1.3, -1.12, 'ladrillo', LAD2);
  caja(10.4, 10.58, 0, 0.3, -1.12, 0, 'ladrillo', LAD2);
  caja(13.02, 13.2, 0, 0.3, -1.12, 0, 'ladrillo', LAD2);
  baranda('frente', 10.4, 13.2, 0.3, -1.2, {alto: 0.95, color: 0xe6e6e2, cada: 0.2});

  // ---- rear and courtyard windows ----
  for (let k = 0; k < 5; k++) {
    const y0 = 2.2 + k * PISO, y1 = y0 + 1.45;
    const o = {vidrio: VID, marco: MAR, nx: 2, ny: 1};
    ventana('fondo', 8.0, 9.7, y0, y1, 7.8, o);
    ventana('fondo', 10.8, 12.5, y0, y1, 7.8, o);
    ventana('der', 9.3, 11.4, y0, y1, 7.25, o);
    ventana('frente', 8.0, 9.7, y0, y1, 12.85, o);
    ventana('frente', 10.8, 12.5, y0, y1, 12.85, o);
    ventana('fondo', 6.6, 8.4, y0, y1, 22.7, o);
    ventana('fondo', 10.2, 12.4, y0, y1, 22.7, o);
    ventana('fondo', 0.7, 2.4, y0, y1, 27.75, o);
    ventana('fondo', 3.4, 5.1, y0, y1, 27.75, o);
    ventana('der', 24.3, 26.0, y0, y1, 5.8, o);
  }
  ventana('fondo', 9.0, 9.95, 0.1, 2.1, 22.7, {vidrio: 0x46525a, marco: 0x55585a});

  // ---- setback top floor ----
  const PH = 17.7;
  caja(0.9, 13.2, HT, PH, 2.2, 7.6, 'ladrillo', LAD2);
  caja(0.9, 7.05, HT, PH, 7.6, 13.05, 'ladrillo', LAD2);
  caja(0.9, 13.2, HT, PH, 13.05, 19.5, 'ladrillo', LAD2);
  caja(0.7, 13.3, PH, PH + 0.25, 1.8, 7.75, 'concreto', GRIS);
  caja(0.7, 7.2, PH, PH + 0.25, 7.75, 12.9, 'concreto', GRIS);
  caja(0.7, 13.3, PH, PH + 0.25, 12.9, 19.7, 'concreto', GRIS);
  rejilla(1.3, 12.9, 16.15, 17.5, 6, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 2.2, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
  }, {margenX: 0.2, margenY: 0});
  rejilla(1.3, 12.9, 16.0, 17.4, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 19.5, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
  }, {margenX: 0.45, margenY: 0});

  // ---- rooftop water tanks on raised slabs ----
  const RT = PH + 0.25;
  const tanque = (cx, cz, r, y0, y1) => {
    const anillo = (rr, y) => {
      const p = [];
      for (let i = 0; i < 8; i++) {
        const a = (i + 0.5) * Math.PI / 4;
        p.push([cx + rr * Math.cos(a), y, cz + rr * Math.sin(a)]);
      }
      return p;
    };
    const ym = y1 - 0.2;
    const A = anillo(r, y0), B = anillo(r, ym), C = anillo(r * 0.6, y1);
    for (let i = 0; i < 8; i++) {
      const j = (i + 1) % 8;
      cuad(A[i], A[j], B[j], B[i], 'liso', 0x202328);
      cuad(B[i], B[j], C[j], C[i], 'liso', 0x2b2f34);
    }
    cuad(C[0], C[1], C[2], C[3], 'liso', 0x2b2f34);
    cuad(C[0], C[3], C[4], C[7], 'liso', 0x2b2f34);
    cuad(C[4], C[5], C[6], C[7], 'liso', 0x2b2f34);
  };
  const torre = (x0, x1, z0, z1, h) => {
    caja(x0 + 0.35, x1 - 0.35, RT, RT + h, z0 + 0.35, z1 - 0.35, 'ladrillo', LAD2);
    caja(x0, x1, RT + h, RT + h + 0.18, z0, z1, 'concreto', 0x6d6d6a);
    const zc = (z0 + z1) / 2, y = RT + h + 0.18;
    tanque(x0 + 0.8, zc, 0.62, y, y + 1.25);
    tanque(x1 - 0.8, zc, 0.62, y, y + 1.25);
  };
  torre(10.0, 13.1, 4.6, 7.2, 1.3);
  torre(1.0, 4.1, 8.5, 11.1, 0.7);

  // TV antenna
  caja(1.98, 2.04, RT, 20.6, 6.0, 6.06, 'metal', 0x8b8d8e);
  caja(1.5, 2.52, 20.2, 20.24, 6.01, 6.05, 'metal', 0x8b8d8e);
  caja(1.7, 2.32, 19.9, 19.94, 6.01, 6.05, 'metal', 0x8b8d8e);
}
