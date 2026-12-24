export const medidas = { ancho: 25.1, fondo: 27.7, alto: 12.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8644a, LADOSC = 0x8f523c, CREMA = 0xcfc3a0, VERDE = 0x5b7163, VERDEOSC = 0x43564b;
  const OSC = 0x2f2d2b, VID = 0xa9b8bf, VIDV = 0x6f9482, BLANCO = 0xd9d9d2;
  const EJE = 12.475, YA = 7.6;
  const h = x => 7.65 + 0.34 * Math.min(x - 0.1, 24.85 - x);

  // splits an x range at the ridge
  function tramos(xa, xb, fn){
    if (xa < EJE && xb > EJE) { fn(xa, EJE); fn(EJE, xb); }
    else fn(xa, xb);
  }
  function cubierta(xa, xb, z0, z1){
    tramos(xa, xb, (a, b) =>
      cuad([a, h(a), z0], [a, h(a), z1], [b, h(b), z1], [b, h(b), z0], 'metal', VERDE));
  }
  function hastial(xa, xb, z, mat, col){
    tramos(xa, xb, (a, b) =>
      cuad([a, YA, z], [b, YA, z], [b, h(b), z], [a, h(a), z], mat, col));
  }
  // sloping brick parapet rising above the roof
  function pretil(xa, xb, z0, z1, e){
    tramos(xa, xb, (a, b) => {
      const ya = h(a), yb = h(b);
      cuad([a, ya - 0.05, z0], [b, yb - 0.05, z0], [b, yb + e, z0], [a, ya + e, z0], 'ladrillo', LAD);
      cuad([a, ya - 0.05, z1], [b, yb - 0.05, z1], [b, yb + e, z1], [a, ya + e, z1], 'ladrillo', LAD);
      cuad([a, ya + e, z0], [b, yb + e, z0], [b, yb + e, z1], [a, ya + e, z1], 'ladrillo', LADOSC);
    });
    pano('izq', z0, z1, h(xa) - 0.05, h(xa) + e, xa, 'ladrillo', LAD);
    pano('der', z0, z1, h(xb) - 0.05, h(xb) + e, xb, 'ladrillo', LAD);
  }

  // ---------- Main volumes ----------
  caja(1.4, 23.7, 0, YA, 0.1, 24.8, 'liso', CREMA);
  // brick front corners with oblique faces
  caja(0.8, 1.4, 0, YA, 0.1, 1.7, 'ladrillo', LAD);
  caja(23.7, 24.3, 0, YA, 0.1, 1.7, 'ladrillo', LAD);
  cuad([0.8, 0, 0.1], [0.2, 0, 1.7], [0.2, YA, 1.7], [0.8, YA, 0.1], 'ladrillo', LAD);
  cuad([24.3, 0, 0.1], [24.75, 0, 1.7], [24.75, YA, 1.7], [24.3, YA, 0.1], 'ladrillo', LAD);
  cuad([0.8, YA, 0.1], [0.5, YA, 0.9], [0.2, YA, 1.7], [0.8, YA, 1.7], 'metal', VERDEOSC);
  cuad([24.3, YA, 0.1], [24.525, YA, 0.9], [24.75, YA, 1.7], [24.3, YA, 1.7], 'metal', VERDEOSC);

  // ---------- Three brick houses along each side ----------
  const casas = [
    { z0: 1.7,  z1: 8.6,  xd: 24.75, v: [[2.3, 4.6], [5.9, 8.2]],     b: 5.25 },
    { z0: 9.9,  z1: 17.2, xd: 24.5,  v: [[11.3, 12.7], [14.2, 16.6]], b: 13.45 },
    { z0: 18.5, z1: 26.0, xd: 24.25, v: [[19.8, 21.9], [23.3, 25.3]], b: 22.6 }
  ];
  const pisos = [[0.75, 2.1], [3.2, 4.75], [5.75, 7.2]];
  casas.forEach((c, k) => {
    caja(0.2, 1.4, 0, YA, c.z0, c.z1, 'ladrillo', LAD);
    caja(23.7, c.xd, 0, YA, c.z0, c.z1, 'ladrillo', LAD);
    [['izq', 0.2], ['der', c.xd]].forEach(([cara, p]) => {
      pisos.forEach(([y0, y1], i) => {
        c.v.forEach(([a, b], j) => {
          const persiana = (i + j + k) % 3 === 1;
          ventana(cara, a, b, y0, y1, p, {
            vidrio: persiana ? 0xc9ced0 : VID, marco: OSC,
            nx: (b - a) > 1.8 ? 2 : 1, ny: 1, saliente: 0.05
          });
        });
      });
    });
    // dark downpipes
    caja(0.12, 0.2, 0, YA, c.b - 0.05, c.b + 0.05, 'metal', OSC);
    caja(c.xd, c.xd + 0.07, 0, YA, c.b - 0.05, c.b + 0.05, 'metal', OSC);
  });

  // cream recesses between houses: door below, narrow windows above
  [[8.6, 9.9], [17.2, 18.5]].forEach(([a, b]) => {
    [['izq', 1.4], ['der', 23.7]].forEach(([cara, p]) => {
      pano(cara, a + 0.2, b - 0.2, 0, 2.15, cara === 'izq' ? p - 0.03 : p + 0.03, 'liso', 0x5a4033);
      ventana(cara, a + 0.3, b - 0.3, 3.1, 4.75, p, { vidrio: VID, marco: OSC, ny: 2 });
      ventana(cara, a + 0.3, b - 0.3, 5.7, 7.2, p, { vidrio: VID, marco: OSC, ny: 2 });
    });
  });

  // ---------- Street facade: cream gable wall with tall green strips ----------
  hastial(0.8, 24.3, 0.1, 'liso', CREMA);
  [8.0, 17.0].forEach(x => {
    pano('frente', x - 0.8, x + 0.8, 0.4, 8.6, 0.08, 'metal', VERDEOSC);
    ventana('frente', x - 0.65, x + 0.65, 0.6, 8.4, 0.08, {
      vidrio: VIDV, marco: VERDE, grosor: 0.09, nx: 1, ny: 6, saliente: 0.06
    });
  });

  // ---------- Back wings ----------
  const alas = [[0.8, 8.4], [11.1, 14.0], [16.7, 24.2]];
  alas.forEach(([a, b]) => {
    caja(a, b, 0, YA, 24.8, 27.5, 'ladrillo', LAD);
    hastial(a, b, 27.5, 'ladrillo', LAD);
    cubierta(a, b, 24.8, 27.55);
    if (a > 1) pano('izq', 24.8, 27.5, YA, h(a), a, 'ladrillo', LAD);
    if (b < 24) pano('der', 24.8, 27.5, YA, h(b), b, 'ladrillo', LAD);
    const n = (b - a) > 4 ? 2 : 1;
    const w = (b - a) / n;
    for (let i = 0; i < n; i++) {
      const c = a + w * (i + 0.5);
      pisos.forEach(([y0, y1]) =>
        ventana('fondo', c - 0.95, c + 0.95, y0, y1, 27.5, { vidrio: VID, marco: OSC, nx: 2, ny: 1 }));
    }
  });
  hastial(8.4, 11.1, 24.8, 'liso', CREMA);
  hastial(14.0, 16.7, 24.8, 'liso', CREMA);
  [9.75, 15.35].forEach(c => {
    pano('fondo', c - 0.5, c + 0.5, 0, 2.15, 24.83, 'liso', 0x5a4033);
    ventana('fondo', c - 0.5, c + 0.5, 3.2, 4.75, 24.8, { vidrio: VID, marco: OSC });
    ventana('fondo', c - 0.5, c + 0.5, 5.75, 7.2, 24.8, { vidrio: VID, marco: OSC });
  });

  // ---------- Green pitched roof, ridge running front to back ----------
  const zonas = [
    [0.1, 1.7, 0.8, 24.3],
    [1.7, 9.9, 0.1, 24.83],
    [9.9, 18.5, 0.1, 24.57],
    [18.5, 24.8, 0.1, 24.32]
  ];
  zonas.forEach(([z0, z1, xl, xr]) => {
    cubierta(xl, xr, z0, z1);
    // eaves and gutters, also closing the soffit above the recesses
    if (z0 > 1) {
      caja(xl, 1.5, 7.42, h(xl), z0, z1, 'metal', VERDEOSC);
      caja(23.6, xr, 7.42, h(xr), z0, z1, 'metal', VERDEOSC);
    } else {
      pano('izq', z0, z1, YA, h(xl), xl, 'ladrillo', LAD);
      pano('der', z0, z1, YA, h(xr), xr, 'ladrillo', LAD);
    }
  });
  hastial(0.1, 0.8, 1.7, 'metal', VERDEOSC);
  hastial(24.3, 24.83, 1.7, 'metal', VERDEOSC);
  // eaves at the rear corners
  cubierta(0.1, 0.8, 24.8, 26);
  caja(0.1, 0.8, 7.42, h(0.1), 24.8, 26, 'metal', VERDEOSC);
  hastial(0.1, 0.8, 26, 'metal', VERDEOSC);
  cubierta(24.2, 24.32, 24.8, 26);
  caja(24.2, 24.32, 7.42, h(24.32), 24.8, 26, 'metal', VERDEOSC);
  pano('izq', 26, 27.5, YA, h(0.8), 0.8, 'ladrillo', LAD);
  pano('der', 26, 27.5, YA, h(24.2), 24.2, 'ladrillo', LAD);

  // ridge cap
  caja(EJE - 0.15, EJE + 0.15, h(EJE) - 0.12, h(EJE) + 0.06, 0.3, 27.5, 'metal', VERDEOSC);

  // brick parapets: street gable and party walls between houses
  pretil(0.8, 24.3, 0.04, 0.32, 0.4);
  pretil(0.12, 24.55, 9.9, 10.2, 0.45);
  pretil(0.12, 24.3, 18.5, 18.8, 0.45);

  // small roof vents sitting on the slopes
  [[5.5, 6.2], [19.2, 6.2], [5.5, 14.6], [19.2, 14.6], [5.5, 22.4], [19.2, 22.4]].forEach(([x, z]) => {
    caja(x - 0.3, x + 0.3, h(x) - 0.25, h(x) + 0.35, z - 0.3, z + 0.3, 'metal', BLANCO);
  });
}
