export const medidas = { ancho: 17.8, fondo: 23.7, alto: 16 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 17.8, ZB = 23.6;
  const BR = 0xa5644a, BR2 = 0x955740, BR3 = 0x8c5340, NEGRO = 0x24252a, MARCO = 0x2e2d30;
  const Y0 = 2.6, V0 = 3.7, V1 = 10.1, S0 = 10.9, S1 = 12.4, YP = 13.5, YT = 13.6, YR = 13.1;
  const R = 0.3; // depth of the window recess

  // box laid against a facade, d = depth inwards from the wall plane
  const B = (cara, a0, a1, y0, y1, d0, d1, mat, col) => {
    if (cara === 'frente') caja(a0, a1, y0, y1, d0, d1, mat, col);
    else if (cara === 'izq') caja(d0, d1, y0, y1, a0, a1, mat, col);
    else caja(W - d1, W - d0, y0, y1, a0, a1, mat, col);
  };
  const plano = (cara, d) => cara === 'der' ? W - d : d;
  // horizontal underside of a lintel
  const dintel = (cara, a0, a1, y) => {
    if (cara === 'frente') cuad([a0, y, 0], [a1, y, 0], [a1, y, R], [a0, y, R], 'ladrillo', BR3);
    else {
      const p = plano(cara, 0), q = plano(cara, R);
      cuad([p, y, a0], [p, y, a1], [q, y, a1], [q, y, a0], 'ladrillo', BR3);
    }
  };

  // ---------- main volumes ----------
  caja(1.2, 16.6, 0, Y0, 1.3, ZB, 'ladrillo', BR2);
  caja(R, W - R, Y0, YR, R, ZB - R, 'ladrillo', BR);
  caja(R, W - R, Y0, YP, ZB - R, ZB, 'ladrillo', BR);
  caja(R, W - R, YP, YT, ZB - R, ZB, 'ladrillo', BR3);
  cuad([0, Y0 - 0.01, 0], [W, Y0 - 0.01, 0], [W, Y0 - 0.01, ZB], [0, Y0 - 0.01, ZB], 'concreto', 0x77706a);
  techo(R, W - R, R, ZB - R, YR + 0.01, 'concreto', 0x85827c);

  // ---------- window layout ----------
  const N = 0.34, P = 0.5;
  const cols = (a0, a1, pat) => {
    let fijo = 0, nw = 0;
    for (const c of pat) {
      if (c === 'n') fijo += N;
      else if (c === 'p') fijo += P;
      else nw++;
    }
    const w = (a1 - a0 - fijo) / nw;
    const out = [];
    let a = a0;
    for (const c of pat) {
      const d = c === 'n' ? N : c === 'p' ? P : w;
      out.push([a, a + d, c]);
      a += d;
    }
    return out;
  };
  const filas = [
    [3.7, 5.1, 0], [5.1, 6.25, 1], [6.25, 7.6, 0], [7.6, 8.75, 1], [8.75, 10.1, 0]
  ];
  const tonos = {
    frente: { vis: [0x68737e, 0x818990, 0x596573], ant: 0x4d4d55, pan: 0x3e3c42 },
    izq: { vis: [0x5a5753, 0x6d6a65, 0x494848], ant: 0x483d38, pan: 0x38322f },
    der: { vis: [0x5d666c, 0x757b7d, 0x4d565d], ant: 0x44454a, pan: 0x38383c }
  };

  const muro = (cara, a0, a1, huecos, s0, s1, franja) => {
    const t = tonos[cara], p = plano(cara, R);
    // brick skin
    B(cara, a0, a1, Y0, 2.85, 0, R, 'ladrillo', BR3);
    B(cara, a0, a1, 2.85, V0, 0, R, 'ladrillo', BR);
    B(cara, a0, a1, V1, S0, 0, R, 'ladrillo', BR);
    B(cara, a0, a1, S1, YP, 0, R, 'ladrillo', BR);
    B(cara, a0, a1, YP, YT, 0, R, 'ladrillo', BR3);
    B(cara, a0, s0, S0, S1, 0, R, 'ladrillo', BR);
    B(cara, s1, a1, S0, S1, 0, R, 'ladrillo', BR);
    let prev = a0;
    for (const h of huecos) {
      B(cara, prev, h[0], V0, V1, 0, R, 'ladrillo', BR);
      prev = h[1];
    }
    B(cara, prev, a1, V0, V1, 0, R, 'ladrillo', BR);

    // tall curtain windows: three storeys of glass with spandrel rows
    huecos.forEach((h, k) => {
      dintel(cara, h[0], h[1], V1 - 0.01);
      B(cara, h[0], h[1], V0, V0 + 0.09, cara === 'frente' ? -0.07 : 0, R, 'metal', NEGRO);
      cols(h[0], h[1], h[2]).forEach((c, i) => {
        filas.forEach((f, j) => {
          const vidrio = c[2] === 'p' ? t.pan : f[2] ? t.ant : t.vis[(i * 2 + j + k) % 3];
          ventana(cara, c[0], c[1], j === 0 ? f[0] + 0.09 : f[0], f[1], p,
            { vidrio, marco: MARCO, grosor: 0.045, saliente: 0.06 });
        });
      });
    });

    // continuous top-floor strip
    dintel(cara, s0, s1, S1 - 0.01);
    B(cara, s0, s1, S0, S0 + 0.06, 0, R, 'metal', NEGRO);
    franja.forEach((c, i) => {
      const vidrio = c[2] === 'p' ? t.pan : c[2] === 'n' ? t.vis[2] : t.vis[i % 2];
      ventana(cara, c[0], c[1], S0 + 0.06, S1, p,
        { vidrio, marco: MARCO, grosor: 0.045, saliente: 0.06 });
    });
  };

  // ---------- main facade ----------
  const patG = ['W', 'n', 'W', 'n', 'p', 'n', 'W', 'n', 'W'];
  const grande = ['n'].concat(patG, ['n']);
  const hF = [
    [0.9, 2.7, ['W', 'n']],
    [3.45, 14.35, grande],
    [15.1, 16.9, ['n', 'W']]
  ];
  const franjaF = cols(0.9, 2.7, ['W', 'n']).concat(
    [[2.7, 3.45, 'p']],
    cols(3.45, 14.35, grande),
    [[14.35, 15.1, 'p']],
    cols(15.1, 16.9, ['n', 'W'])
  );
  muro('frente', 0, W, hF, 0.9, 16.9, franjaF);

  // open vents, top hung
  const cg = cols(3.45, 14.35, grande);
  const abierta = (a0, a1, y0, y1) => {
    cuad([a0 + 0.03, y1, 0.24], [a1 - 0.03, y1, 0.24], [a1 - 0.03, y0, -0.08], [a0 + 0.03, y0, -0.08], 'vidrio', 0x66727e);
    caja(a0 + 0.03, a1 - 0.03, y0 - 0.02, y0 + 0.03, -0.1, -0.06, 'metal', MARCO);
  };
  abierta(cg[2][0], cg[2][1], 8.83, 10.04);
  abierta(cg[4][0], cg[4][1], 8.83, 10.04);
  abierta(cg[2][0], cg[2][1], 11.05, 12.34);
  abierta(2.36, 2.7, 11.05, 12.34);

  // ---------- side facades ----------
  const hS = [
    [2.3, 11.4, ['W', 'n', 'p', 'n', 'W', 'n', 'W', 'n']],
    [13.05, 18.5, ['W', 'n', 'p', 'n', 'W']],
    [20.1, 22, ['n', 'W']]
  ];
  const patS = [];
  for (let i = 0; i < 8; i++) {
    patS.push('W');
    if (i < 7) patS.push('n');
  }
  const franjaS = cols(2.3, 22, patS);
  muro('izq', R, ZB, hS, 2.3, 22, franjaS);
  muro('der', R, ZB, hS, 2.3, 22, franjaS);

  // ---------- recessed ground floor ----------
  const reja = { vidrio: 0x24272a, marco: 0x1d1d20, grosor: 0.05, saliente: 0.06 };
  ventana('frente', 3.7, 8.5, 1.05, 2.45, 1.3, Object.assign({ nx: 26, ny: 2 }, reja));
  ventana('frente', 9.05, 13.4, 1.05, 2.45, 1.3, Object.assign({ nx: 24, ny: 2 }, reja));
  // left side: windows, glazed entrance and service door
  ventana('izq', 3, 6, 0.9, 2.45, 1.2, Object.assign({ nx: 6 }, reja));
  ventana('izq', 6.7, 9.7, 0.9, 2.45, 1.2, Object.assign({ nx: 6 }, reja));
  ventana('izq', 10.4, 13.2, 0.9, 2.45, 1.2, Object.assign({ nx: 6 }, reja));
  caja(0.5, 1.2, 0, 0.14, 14.1, 17.5, 'concreto', 0x8f8a82);
  ventana('izq', 14.4, 17.2, 0.14, 2.45, 1.2,
    { vidrio: 0x3f474b, marco: 0x232326, grosor: 0.08, nx: 4 });
  caja(1.12, 1.2, 0, 2.4, 19, 21.6, 'metal', 0x35322f);
  // brick pillars carrying the overhang on the entrance side
  caja(0.55, 1.2, 0, Y0, 1.3, 2.2, 'ladrillo', BR2);
  caja(0.55, 1.2, 0, Y0, 13.45, 13.95, 'ladrillo', BR2);
  caja(0.55, 1.2, 0, Y0, 17.7, 18.2, 'ladrillo', BR2);
  // right side
  ventana('der', 4, 8.5, 1.05, 2.45, 16.6, Object.assign({ nx: 16 }, reja));
  ventana('der', 10, 14.5, 1.05, 2.45, 16.6, Object.assign({ nx: 16 }, reja));
  ventana('der', 16, 19.5, 1.05, 2.45, 16.6, Object.assign({ nx: 12 }, reja));

  // ---------- back: sparse windows ----------
  const alturas = [3.8, 6.35, 8.9, 11.1];
  for (const y of alturas) {
    for (let i = 0; i < 4; i++) {
      const a = 2.2 + i * 3.9;
      ventana('fondo', a, a + 1.7, y, y + 1.25, ZB, { vidrio: 0x4d555b, marco: MARCO, nx: 2 });
    }
  }

  // ---------- small facade items ----------
  aviso('frente', 7.45, 8.05, 2.98, 3.32, -0.02, 'PELIGRO', { fondo: 0xd2cf7c, tinta: 0x2b2b22 });
  caja(3.92, 4.08, 2.88, 3.02, -0.12, 0, 'metal', 0x252528);
  caja(0.5, 0.6, 2.88, 2.98, -0.2, 0, 'metal', 0xd8d8d4);
  caja(16.9, 17, 2.88, 2.98, -0.2, 0, 'metal', 0xd8d8d4);

  // ---------- roof equipment ----------
  const antena = (x, z, alto) => {
    caja(x - 0.2, x + 0.2, YR, YR + 0.15, z - 0.2, z + 0.2, 'concreto', 0x8c8a85);
    caja(x - 0.04, x + 0.04, YR, alto, z - 0.04, z + 0.04, 'metal', 0x55585b);
    caja(x - 0.5, x + 0.5, alto - 1.1, alto - 1.04, z - 0.03, z + 0.03, 'metal', 0x55585b);
    caja(x - 0.5, x + 0.5, alto - 0.45, alto - 0.39, z - 0.03, z + 0.03, 'metal', 0x55585b);
    caja(x + 0.42, x + 0.6, alto - 1.4, alto, z - 0.09, z + 0.09, 'liso', 0xd3d6d6);
    caja(x - 0.56, x - 0.44, alto - 1.3, alto - 0.2, z - 0.07, z + 0.07, 'liso', 0xbfc3c4);
  };
  antena(1.3, 1.2, 16);
  antena(2.2, 12, 15.9);
  caja(1.98, 2.02, YR, 15.6, 6.98, 7.02, 'metal', 0x606366);
  // ventilation stacks along the left side
  for (const z of [14.6, 20.4]) {
    caja(1.2, 1.9, YR, 14, z, z + 0.8, 'ladrillo', BR2);
    caja(1.1, 2, 14, 14.12, z - 0.1, z + 0.9, 'metal', 0x2a2b2e);
  }
  // stack on the right side and low plant room, set back from the street
  caja(15.6, 16.3, YR, 14, 14.2, 15, 'ladrillo', BR2);
  caja(15.5, 16.4, 14, 14.12, 14.1, 15.1, 'metal', 0x2a2b2e);
  caja(7.2, 10.8, YR, 14.3, 14.5, 18.5, 'ladrillo', BR2);
  techo(7.2, 10.8, 14.5, 18.5, 14.31, 'concreto', 0x85827c);
}
