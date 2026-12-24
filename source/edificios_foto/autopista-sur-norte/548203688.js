export const medidas = { ancho: 33.8, fondo: 28.1, alto: 22.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 33.8;
  const BR = 0x9c5f49, BR2 = 0x8a503d, CREMA = 0xcbc0a9, TRAV = 0xb5a68e, OSC = 0x1d1c1c;
  const VID = 0x64807c, VERDE = 0x86ab9d, MARCO = 0xb4b5ae, CAP = 0x4b4442;
  const op = { vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.06 };
  const con = (o) => Object.assign({}, op, o);
  // left / mirrored right helpers
  const S = (s, a, b) => s ? [W - b, W - a] : [a, b];
  const box = (s, a, b, y0, y1, z0, z1, m, c) => { const q = S(s, a, b); caja(q[0], q[1], y0, y1, z0, z1, m, c); };
  const ven = (s, a, b, y0, y1, p, o) => { const q = S(s, a, b); ventana('frente', q[0], q[1], y0, y1, p, con(o || {})); };

  const SOF = 5.0, SILL = 6.6, H = 2.8, HV = 1.6, TOP = 19.5, B = 0.25;
  const CX0 = 8.9, CX1 = 24.9;

  // ---------- upper cores (window planes) ----------
  caja(0.95, 32.85, SOF, TOP, 2.35, 27.75, 'ladrillo', BR2);
  caja(CX0 + 0.1, CX1 - 0.1, SOF, TOP, 1.35, 2.6, 'ladrillo', BR2);

  // ---------- brick bands with sloping sills ----------
  for (let k = 0; k <= 5; k++) {
    const y0 = k === 0 ? SOF : SILL + H * (k - 1) + HV;
    const last = k === 5;
    const s = SILL + H * k;
    const y1 = last ? TOP : s - B;
    caja(0.6, 33.2, y0, y1, 2.0, 28.1, 'ladrillo', BR);
    caja(CX0, CX1, y0, y1, 1.0, 2.3, 'ladrillo', BR);
    if (last) continue;
    const l = s - B;
    cuad([0.6, l, 2.0], [33.2, l, 2.0], [32.85, s, 2.35], [0.95, s, 2.35], 'ladrillo', BR2);
    cuad([CX0, l, 1.0], [CX1, l, 1.0], [CX1, s, 1.35], [CX0, s, 1.35], 'ladrillo', BR2);
    cuad([0.6, l, 2.0], [0.6, l, 28.1], [0.95, s, 27.75], [0.95, s, 2.35], 'ladrillo', BR2);
    cuad([33.2, l, 2.0], [33.2, l, 28.1], [32.85, s, 27.75], [32.85, s, 2.35], 'ladrillo', BR2);
    cuad([0.6, l, 28.1], [33.2, l, 28.1], [32.85, s, 27.75], [0.95, s, 27.75], 'ladrillo', BR2);
  }

  // ---------- storeys ----------
  for (let k = 0; k < 5; k++) {
    const s = SILL + H * k, h = s + HV, l = s - B;
    // central pier
    caja(16.6, 17.2, l, h, 1.0, 1.5, 'ladrillo', BR);
    for (let m = 0; m < 2; m++) {
      // wing pier + slit
      box(m, 7.2, 8.9, l, h, 2.0, 2.5, 'ladrillo', BR);
      ven(m, 7.5, 7.86, s - 0.05, h - 0.05, 2.0, { grosor: 0.05 });
      // centre outer pier + slit
      box(m, 8.9, 10.9, l, h, 1.0, 2.4, 'ladrillo', BR);
      ven(m, 10.25, 10.6, s - 0.05, h - 0.05, 1.0, { grosor: 0.05 });
      // wing window rhythm, from the corner inwards
      ven(m, 0.95, 3.03, s, h, 2.35, { nx: 2 });
      ven(m, 3.03, 3.38, s, h, 2.35, { grosor: 0.05 });
      ven(m, 3.38, 4.42, s, h, 2.35);
      ven(m, 4.42, 4.77, s, h, 2.35, { grosor: 0.05 });
      ven(m, 4.77, 6.85, s, h, 2.35, { nx: 2 });
      ven(m, 6.85, 7.2, s, h, 2.35, { grosor: 0.05 });
      // central windows: narrow, four panes, narrow
      ven(m, 10.9, 11.25, s, h, 1.35, { grosor: 0.05 });
      ven(m, 16.25, 16.6, s, h, 1.35, { grosor: 0.05 });
      if (m === 1 && k === 2) {
        ventana('frente', 17.55, 18.8, s, h, 1.35, con({ vidrio: VERDE }));
        ventana('frente', 18.8, 22.55, s, h, 1.35, con({ vidrio: 0x2b2522, marco: 0x4a403a, nx: 3, ny: 7, grosor: 0.04 }));
      } else if (m === 1 && k === 3) {
        ventana('frente', 17.55, 21.3, s, h, 1.35, con({ vidrio: VERDE, nx: 3 }));
        ventana('frente', 21.3, 22.55, s, h, 1.35, con({ vidrio: 0x6fb585 }));
      } else {
        ven(m, 11.25, 16.25, s, h, 1.35, { nx: 4 });
      }
      // sides
      const cara = m ? 'der' : 'izq', p = m ? 32.85 : 0.95;
      ventana(cara, 2.4, 3.3, s, h, p, con({}));
      [[3.3, 7.0], [12.0, 16.0], [20.8, 24.4], [27.4, 28.1]].forEach(q =>
        box(m, 0.6, 1.1, l, h, q[0], q[1], 'ladrillo', BR));
      [[7.0, 12.0, 3], [16.0, 20.8, 3], [24.4, 27.4, 2]].forEach(q =>
        ventana(cara, q[0], q[1], s, h, p, con({ nx: q[2] })));
    }
    // back
    const cw = 32.6 / 6;
    for (let i = 0; i <= 6; i++) {
      const c = 0.6 + cw * i;
      const a = Math.max(0.6, c - 0.6), b = Math.min(33.2, c + 0.6);
      caja(a, b, l, h, 27.6, 28.1, 'ladrillo', BR);
      if (i < 6) ventana('fondo', c + 0.6, c + cw - 0.6, s, h, 27.75, con({ nx: 2 }));
    }
  }

  // ---------- green glass bays on both sides ----------
  for (let m = 0; m < 2; m++) {
    [[3.8, 6.3, 4.8], [12.8, 15.3, 4.2], [21.4, 23.8, 4.2]].forEach(q => {
      box(m, 0.06, 1.0, q[2], TOP, q[0], q[1], 'vidrio', VERDE);
      for (let k = 0; k <= 5; k++) {
        const y = SILL + H * k - 0.25;
        if (k < 5) box(m, 0.0, 0.9, y, y + 0.08, q[0] - 0.04, q[1] + 0.04, 'metal', 0x5f7d72);
        const y2 = y - 1.0;
        box(m, 0.0, 0.9, y2, y2 + 0.08, q[0] - 0.04, q[1] + 0.04, 'metal', 0x5f7d72);
      }
      box(m, 0.0, 0.9, q[2] - 0.08, q[2] + 0.04, q[0] - 0.04, q[1] + 0.04, 'metal', 0x5f7d72);
      box(m, 0.0, 0.1, q[2], TOP, q[0] - 0.04, q[0] + 0.05, 'metal', 0x5f7d72);
      box(m, 0.0, 0.1, q[2], TOP, q[1] - 0.05, q[1] + 0.04, 'metal', 0x5f7d72);
    });
    // cream vertical strip in the inner corner
    box(m, 8.62, 8.9, SOF, TOP, 1.86, 2.05, 'concreto', CREMA);
    // cream base band
    box(m, 0.55, 8.9, SOF, SOF + 0.28, 1.94, 2.1, 'concreto', CREMA);
    box(m, 0.54, 0.7, SOF, SOF + 0.28, 1.94, 3.7, 'concreto', CREMA);
    box(m, 8.84, 9.0, SOF, SOF + 0.28, 0.94, 2.0, 'concreto', CREMA);
  }
  caja(CX0 - 0.06, CX1 + 0.06, SOF, SOF + 0.28, 0.94, 1.1, 'concreto', CREMA);

  // ---------- dark soffit and downlights ----------
  caja(0.7, 33.1, 4.88, SOF, 2.1, 27.9, 'liso', OSC);
  caja(CX0 + 0.1, CX1 - 0.1, 4.88, SOF, 1.1, 2.2, 'liso', OSC);
  for (let i = 0; i < 5; i++) {
    const x = 11.7 + i * 2.6;
    caja(x - 0.1, x + 0.1, 4.84, 4.9, 1.6, 1.8, 'liso', 0xf4efdc);
  }

  // ---------- ground floor: wings ----------
  for (let m = 0; m < 2; m++) {
    box(m, 0.95, 10.5, 0, 2.3, 4.2, 27.75, 'ladrillo', BR2);
    box(m, 0.95, 10.5, 2.3, 4.9, 3.0, 27.75, 'ladrillo', BR);
    // garage opening and grille
    const g = S(m, 1.7, 8.9);
    pano('frente', g[0], g[1], 0, 2.3, 4.17, 'liso', 0x141517);
    baranda('frente', g[0], g[1], 0, 3.3, { alto: 2.3, color: 0x1b1c1e, cada: 0.3 });
    // mezzanine glazing
    ven(m, 1.7, 3.0, 3.3, 4.75, 3.0, { marco: 0x6d716e, vidrio: 0x3f5250 });
    ven(m, 3.0, 3.35, 3.3, 4.75, 3.0, { marco: 0x6d716e, vidrio: 0x3f5250, grosor: 0.05 });
    ven(m, 3.35, 7.0, 3.3, 4.75, 3.0, { marco: 0x6d716e, vidrio: 0x3f5250, nx: 3 });
    // cream columns
    box(m, 0.75, 1.7, 0, 4.9, 2.1, 3.7, 'concreto', CREMA);
    box(m, 8.95, 10.5, 0, 4.9, 1.5, 4.6, 'concreto', CREMA);
    // side mezzanine windows
    const cara = m ? 'der' : 'izq', p = m ? 32.85 : 0.95;
    [[4.2, 6.6], [7.4, 11.8], [16.0, 20.6], [24.4, 27.2]].forEach(q =>
      ventana(cara, q[0], q[1], 3.3, 4.7, p, con({ nx: 2, vidrio: 0x3f5250 })));
  }
  aviso('frente', 32.2, 32.95, 1.2, 2.5, 2.07, 'TARIFAS', { fondo: 0x2fa59a, tinta: 0xffffff });

  // ---------- ground floor: entrance hall ----------
  caja(10.4, 23.4, 0, 4.9, 6.5, 27.75, 'ladrillo', BR2);
  for (let m = 0; m < 2; m++) {
    box(m, 10.4, 11.3, 0, 4.9, 4.2, 6.6, 'ladrillo', BR);
    box(m, 11.3, 12.6, 0, 4.9, 4.5, 6.6, 'concreto', TRAV);
  }
  caja(12.5, 21.3, 0, 2.1, 4.4, 6.6, 'concreto', TRAV);
  ventana('frente', 12.6, 21.2, 2.1, 4.1, 6.5, con({ vidrio: 0x34423f, marco: 0x55585a, nx: 6 }));
  ventana('frente', 12.6, 21.2, 4.1, 4.85, 6.5, con({ vidrio: 0x4a5a56, marco: 0x55585a, nx: 6 }));

  // broad front steps
  for (let i = 0; i < 5; i++) {
    caja(14.2, 19.6, i * 0.15, (i + 1) * 0.15, 0.1 + i * 0.32, 3.3, 'concreto', i % 2 ? 0xd2cabb : 0xc9c0b0);
  }
  // sign wall under the upper platform
  caja(14.3, 19.5, 0, 2.1, 3.2, 4.5, 'concreto', 0xc2b8a5);
  caja(15.0, 18.8, 0.92, 1.98, 3.12, 3.22, 'metal', 0x8c8f8e);
  aviso('frente', 15.05, 18.75, 1.32, 1.95, 3.1, 'PUNTO EMPRESARIAL 118', { fondo: 0x8c8f8e, tinta: 0xe6e6e2 });
  aviso('frente', 15.7, 18.1, 0.96, 1.29, 3.1, 'No. 118 - 30', { fondo: 0x8c8f8e, tinta: 0xe6e6e2 });

  const VB = 0x9fb0aa, RAIL = 0x8d9090;
  const railInc = (m, xa, ya, xb, yb, z) => {
    const a = m ? W - xa : xa, b = m ? W - xb : xb;
    cuad([a, ya, z], [b, yb, z], [b, yb + 0.85, z], [a, ya + 0.85, z], 'vidrio', VB);
    cuad([a, ya + 0.85, z], [b, yb + 0.85, z], [b, yb + 0.93, z], [a, ya + 0.93, z], 'metal', RAIL);
  };
  for (let m = 0; m < 2; m++) {
    // lower flight, rising outwards
    for (let i = 0; i < 4; i++) {
      box(m, 14.0 - i * 0.3, 14.3 - i * 0.3, 0, 0.9 + i * 0.15, 2.0, 3.25, 'concreto', CREMA);
    }
    // cantilevered side landing
    box(m, 11.0, 13.1, 1.1, 1.35, 2.0, 4.6, 'concreto', CREMA);
    box(m, 11.3, 13.1, 0, 1.1, 3.2, 4.6, 'concreto', TRAV);
    // upper flight, rising inwards
    for (let i = 0; i < 5; i++) {
      box(m, 12.8 + i * 0.3, 13.1 + i * 0.3, 0, 1.5 + i * 0.15, 3.2, 4.45, 'concreto', CREMA);
    }
    const q = S(m, 11.0, 13.1);
    baranda('frente', q[0], q[1], 1.35, 2.06, { alto: 0.93, color: RAIL, vidrio: VB });
    baranda(m ? 'der' : 'izq', 2.05, 4.2, 1.35, m ? W - 11.06 : 11.06, { alto: 0.93, color: RAIL, vidrio: VB });
    railInc(m, 14.3, 0.75, 13.1, 1.35, 2.06);
    railInc(m, 12.8, 1.35, 14.3, 2.1, 3.26);
  }
  baranda('frente', 14.3, 19.5, 2.1, 3.27, { alto: 0.93, color: RAIL, vidrio: VB });

  // ---------- cornices, parapets and roof ----------
  caja(0.1, 33.7, TOP, 20.0, 1.5, 28.1, 'ladrillo', BR2);
  techo(0.4, 33.4, 1.8, 27.8, 20.02, 'concreto', 0x77736c);
  caja(0.1, 33.7, 20.0, 20.3, 1.5, 1.8, 'ladrillo', BR2);
  caja(0.1, 33.7, 20.0, 20.3, 27.8, 28.1, 'ladrillo', BR2);
  caja(0.1, 0.4, 20.0, 20.3, 1.8, 27.8, 'ladrillo', BR2);
  caja(33.4, 33.7, 20.0, 20.3, 1.8, 27.8, 'ladrillo', BR2);
  caja(0.05, 33.75, 20.3, 20.38, 1.45, 1.85, 'liso', CAP);
  caja(0.05, 33.75, 20.3, 20.38, 27.75, 28.1, 'liso', CAP);
  caja(0.05, 0.45, 20.3, 20.38, 1.85, 27.75, 'liso', CAP);
  caja(33.35, 33.75, 20.3, 20.38, 1.85, 27.75, 'liso', CAP);
  // higher, further projecting central cornice
  caja(8.4, 25.4, TOP, 20.7, 0.45, 8.0, 'ladrillo', BR2);
  caja(8.34, 25.46, 20.7, 20.8, 0.4, 8.05, 'liso', CAP);
  techo(8.7, 25.1, 0.75, 7.7, 20.82, 'concreto', 0x77736c);
  // small chimneys near the front
  caja(9.0, 10.5, 20.7, 21.3, 2.2, 3.8, 'ladrillo', BR2);
  caja(21.0, 22.7, 20.7, 21.3, 2.2, 3.8, 'ladrillo', BR2);
  // dark red set-back roof volume with sloping front
  const RO = 0x713733;
  caja(3.5, 30.3, 20.0, 21.9, 13.0, 25.5, 'liso', RO);
  inclinado(3.5, 30.3, 20.0, 10.6, 21.9, 13.0, 'liso', RO);
  cuad([3.5, 20.0, 10.6], [3.5, 20.0, 13.0], [3.5, 21.9, 13.0], [3.5, 21.9, 13.0], 'liso', RO);
  cuad([30.3, 20.0, 10.6], [30.3, 20.0, 13.0], [30.3, 21.9, 13.0], [30.3, 21.9, 13.0], 'liso', RO);
  caja(14.4, 19.4, 21.9, 22.4, 15.0, 20.0, 'liso', 0x653330);
}
