export const medidas = { ancho: 20.7, fondo: 58.2, alto: 25.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9a5f45, BR2 = 0x8c543d, CAP = 0x7d4a37, RED = 0x5f2824;
  const MARCO = 0xd9d9d4, GRIS = 0x77746e, OSC = 0x24282a;
  const N = 7, H = 2.6, S0 = 3.4, HV = 1.5, PB = 2.9;
  const HEAD = S0 + (N - 1) * H + HV; // 20.5
  const TOP = 21.5, ROOF = 20.9;
  const vid = [0x8f9a9e, 0x4a555b, 0xb4b9b8, 0x69757b, 0xa3a9aa, 0x3b454b, 0x7f8b91];
  const g = (i, j) => vid[(i * 3 + j * 5 + ((i * j) % 4)) % 7];

  // ---------- main bodies ----------
  caja(1.45, 19.3, 0, ROOF, 6.6, 27, 'ladrillo', BR);
  caja(6, 14, 0, ROOF, 27, 31, 'ladrillo', BR2);
  caja(1.5, 18.9, 0, ROOF, 31, 57.9, 'ladrillo', BR);
  techo(1.7, 19.05, 6.6, 26.75, ROOF + 0.03, 'concreto', GRIS);
  techo(6.2, 13.8, 26.75, 31.25, ROOF + 0.04, 'concreto', GRIS);
  techo(1.75, 18.65, 31.25, 57.65, ROOF + 0.03, 'concreto', GRIS);
  // parapets
  const parapeto = (x0, x1, z0, z1, frente) => {
    caja(x0, x0 + 0.25, ROOF, TOP, z0, z1, 'ladrillo', BR);
    caja(x1 - 0.25, x1, ROOF, TOP, z0, z1, 'ladrillo', BR);
    caja(x0 + 0.25, x1 - 0.25, ROOF, TOP, z1 - 0.25, z1, 'ladrillo', BR);
    if (frente) caja(x0 + 0.25, x1 - 0.25, ROOF, TOP, z0, z0 + 0.25, 'ladrillo', BR);
  };
  parapeto(1.45, 19.3, 6.6, 27, false);
  parapeto(1.5, 18.9, 31, 57.9, true);
  caja(6, 6.25, ROOF, TOP, 27, 31, 'ladrillo', BR2);
  caja(13.75, 14, ROOF, TOP, 27, 31, 'ladrillo', BR2);

  // ---------- oblique left face ----------
  const wedge = (ax, bz, y0, y1, col) => {
    cuad([ax, y0, 6.6], [4.4, y0, bz], [4.4, y1, bz], [ax, y1, 6.6], 'ladrillo', col);
    cuad([4.4, y0, bz], [4.4, y0, 6.6], [4.4, y1, 6.6], [4.4, y1, bz], 'ladrillo', col);
    cuad([ax, y1, 6.6], [4.4, y1, bz], [4.4, y1, (bz + 6.6) / 2], [4.4, y1, 6.6], 'concreto', GRIS);
    cuad([ax, y0, 6.6], [4.4, y0, bz], [4.4, y0, (bz + 6.6) / 2], [4.4, y0, 6.6], 'concreto', GRIS);
  };
  wedge(1.45, 4.0, PB, 21.6, BR);
  wedge(1.98, 4.46, 0, PB, BR2);
  const NX = -0.661, NZ = -0.750;
  // panel on the oblique plane: t in 0..1 from left to right
  const obl = (ax, bz, t0, t1, y0, y1, o, mat, col) => {
    const P = (t, y) => [ax + (4.4 - ax) * t + NX * o, y, 6.6 + (bz - 6.6) * t + NZ * o];
    cuad(P(t0, y0), P(t1, y0), P(t1, y1), P(t0, y1), mat, col);
  };
  for (let i = 0; i < N; i++) {
    const y = S0 + i * H;
    obl(1.45, 4.0, 0.25, 0.57, y, y + 1.4, 0.025, 'metal', MARCO);
    obl(1.45, 4.0, 0.27, 0.40, y + 0.07, y + 1.33, 0.05, 'vidrio', g(i, 2));
    obl(1.45, 4.0, 0.42, 0.55, y + 0.07, y + 1.33, 0.05, 'vidrio', g(i, 4));
    obl(1.45, 4.0, 0.23, 0.59, y - 0.1, y, 0.04, 'ladrillo', CAP);
  }
  // garage gate under the oblique face
  obl(1.98, 4.46, 0.06, 0.8, 0, 2.5, 0.02, 'metal', 0x3a3e3e);
  for (let k = 0; k <= 8; k++) {
    const t = 0.06 + k * 0.0912;
    obl(1.98, 4.46, t, t + 0.012, 0, 2.5, 0.045, 'metal', 0x7d8480);
  }
  obl(1.98, 4.46, 0.06, 0.8, 1.2, 1.26, 0.045, 'metal', 0x7d8480);
  obl(1.98, 4.46, 0.06, 0.8, 2.42, 2.5, 0.045, 'metal', 0x7d8480);
  obl(1.98, 4.46, 0.34, 0.62, 1.5, 2.15, 0.07, 'liso', 0xc9d0d4);

  // ---------- slot with tiny windows ----------
  caja(4.4, 4.7, PB, 21.6, 4.4, 6.6, 'ladrillo', BR2);
  for (let i = 0; i < N; i++) {
    const y = S0 + i * H + 0.95;
    ventana('frente', 4.43, 4.67, y, y + 0.5, 4.4, { vidrio: OSC, marco: 0x8a8580, grosor: 0.03, saliente: 0.03 });
  }

  // ---------- left pier ----------
  caja(4.7, 6.3, PB, 22.3, 3.7, 6.6, 'ladrillo', BR);
  caja(4.7, 6.3, 22.3, 22.42, 3.7, 6.6, 'ladrillo', CAP);

  // ---------- recessed ground floor, entrance ----------
  caja(4.4, 7.7, 0, PB, 4.4, 6.6, 'ladrillo', BR2);
  pano('frente', 5.1, 7.1, 1.1, 2.45, 4.37, 'liso', 0x2b2422);
  caja(5.6, 6.35, 0, 1.95, 4.32, 4.4, 'metal', 0x1f2223);
  for (let k = 0; k < 5; k++) caja(5.66 + k * 0.15, 5.69 + k * 0.15, 0.1, 1.85, 4.29, 4.32, 'metal', 0x55595a);
  caja(4.8, 5.0, 1.6, 1.9, 4.34, 4.4, 'metal', 0xb9a26a);

  // ---------- window bays ----------
  const bahia = (x0, x1, z, y0) => {
    caja(x0, x1, y0, S0 - 0.1, z, 6.6, 'ladrillo', BR);
    caja(x0, x1, S0 - 0.1, HEAD + 0.05, z, 6.6, 'liso', RED);
    caja(x0, x1, HEAD + 0.05, TOP, z, 6.6, 'ladrillo', BR);
    caja(x0, x1, TOP, TOP + 0.1, z, z + 0.3, 'ladrillo', CAP);
  };
  const ZL = 4.15, ZC = 4.65, ZR = 4.4;
  bahia(6.3, 7.7, ZL, PB);
  bahia(7.7, 12.0, ZC, 0);
  bahia(12.0, 13.1, ZL, 0);
  bahia(15.2, 16.9, ZR, 0);
  for (let i = 0; i < N; i++) {
    const y = S0 + i * H, y1 = y + HV;
    // left projecting bay and its glazed return
    ventana('frente', 6.34, 7.7, y, y1, ZL, { vidrio: g(i, 0), marco: MARCO, nx: 2 });
    ventana('der', ZL + 0.03, ZC - 0.05, y, y1, 7.7, { vidrio: g(i, 1), marco: MARCO, grosor: 0.05, saliente: 0.04 });
    // recessed centre: fixed pane, casement, sliding panes
    ventana('frente', 7.76, 9.65, y, y1, ZC, { vidrio: g(i, 1), marco: MARCO, nx: i % 3 === 1 ? 2 : 1 });
    ventana('frente', 9.65, 10.0, y, y1, ZC, { vidrio: g(i, 5), marco: 0xebebe6, saliente: 0.1 });
    if (i === 0) {
      ventana('frente', 10.0, 11.94, y, y1, ZC, { vidrio: 0x3b4145, marco: 0xe4e4df, grosor: 0.04, nx: 9, ny: 6 });
    } else {
      ventana('frente', 10.0, 11.94, y, y1, ZC, { vidrio: g(i, 3), marco: MARCO, nx: i % 2 ? 2 : 3 });
    }
    // right projecting bay
    ventana('izq', ZL + 0.03, ZC - 0.05, y, y1, 12.0, { vidrio: g(i, 2), marco: MARCO, grosor: 0.05, saliente: 0.04 });
    ventana('frente', 12.0, 13.06, y, y1, ZL, { vidrio: g(i, 6), marco: MARCO, nx: i % 2 ? 1 : 2 });
    // narrow window column
    ventana('frente', 15.24, 15.98, y, y1 - 0.1, ZR, { vidrio: g(i, 4), marco: MARCO });
    ventana('frente', 16.04, 16.86, y, y1 - 0.1, ZR, { vidrio: g(i, 2), marco: MARCO, nx: 2 });
  }
  // low ground-floor openings behind the garden
  ventana('frente', 8.2, 9.6, 1.0, 2.2, ZC, { vidrio: OSC, marco: 0x8d8b86, nx: 2 });
  ventana('frente', 10.1, 11.5, 1.0, 2.2, ZC, { vidrio: OSC, marco: 0x8d8b86, nx: 2 });
  ventana('frente', 15.4, 16.7, 1.0, 2.2, ZR, { vidrio: OSC, marco: 0x8d8b86, nx: 2 });

  // ---------- tall central pier and right pier ----------
  caja(13.1, 15.2, 0, 22.3, 3.3, 6.6, 'ladrillo', BR);
  caja(13.1, 15.2, 22.3, 22.42, 3.3, 6.6, 'ladrillo', CAP);
  caja(16.9, 19.3, 0, 22.0, 3.6, 6.6, 'ladrillo', BR);
  caja(16.9, 19.3, 22.0, 22.12, 3.6, 6.6, 'ladrillo', CAP);
  // small entrance with canopy
  ventana('frente', 17.15, 18.05, 0.05, 2.2, 3.6, { vidrio: 0x39444a, marco: 0xd0d0cc, nx: 2 });
  caja(17.05, 18.1, 2.5, 2.6, 2.98, 3.6, 'metal', 0xd5d8d8);

  // ---------- side facades ----------
  const lado = (cara, p, zs, k) => {
    for (let i = 0; i < N; i++) {
      const y = S0 + i * H;
      for (let j = 0; j < zs.length; j++) {
        const z = zs[j][0], w = zs[j][1];
        ventana(cara, z, z + w, y, y + 1.4, p, { vidrio: g(i, j + k), marco: MARCO, nx: w > 1 ? 2 : 1 });
      }
    }
  };
  lado('izq', 1.45, [[8.6, 1.6], [12.6, 0.6], [16.2, 1.8], [22.6, 1.8]], 0);
  lado('der', 19.3, [[9.5, 1.6], [14.6, 0.6], [21.5, 1.8]], 2);
  lado('izq', 1.5, [[33.5, 1.8], [39.4, 1.8], [46.2, 0.6], [52.4, 1.8]], 3);
  lado('der', 18.9, [[34.0, 1.8], [42.0, 0.6], [51.5, 1.8]], 1);

  // ---------- inner court faces ----------
  for (let i = 0; i < N; i++) {
    const y = S0 + i * H;
    ventana('fondo', 2.8, 4.6, y, y + 1.4, 27, { vidrio: g(i, 1), marco: MARCO, nx: 2 });
    ventana('fondo', 15.6, 17.4, y, y + 1.4, 27, { vidrio: g(i, 3), marco: MARCO, nx: 2 });
    ventana('frente', 2.8, 4.6, y, y + 1.4, 31, { vidrio: g(i, 2), marco: MARCO, nx: 2 });
    ventana('frente', 15.6, 17.4, y, y + 1.4, 31, { vidrio: g(i, 5), marco: MARCO, nx: 2 });
  }

  // ---------- back facade: same red bands and ribbons ----------
  const ZB = 57.9;
  const bandas = [[3.6, 8.4, 3], [12.0, 16.8, 3]];
  for (let b = 0; b < 2; b++) {
    const x0 = bandas[b][0], x1 = bandas[b][1];
    caja(x0, x1, S0 - 0.1, HEAD + 0.05, ZB, ZB + 0.08, 'liso', RED);
    for (let i = 0; i < N; i++) {
      const y = S0 + i * H;
      ventana('fondo', x0 + 0.05, x1 - 0.05, y, y + HV, ZB + 0.08, { vidrio: g(i, b + 2), marco: MARCO, nx: bandas[b][2] });
    }
  }
  for (let i = 0; i < N; i++) {
    const y = S0 + i * H + 0.4;
    ventana('fondo', 9.8, 10.6, y, y + 0.9, ZB, { vidrio: OSC, marco: MARCO });
  }
  pano('fondo', 9.6, 10.8, 0, 2.2, ZB + 0.03, 'metal', 0x3a3e3e);

  // ---------- rooftop ----------
  caja(7.5, 12.5, ROOF, 23.5, 14, 19, 'ladrillo', BR2);
  caja(7.4, 12.6, 23.5, 23.65, 13.9, 19.1, 'concreto', 0x8b867d);
  pano('frente', 9.5, 10.4, ROOF + 0.05, 22.95, 13.97, 'metal', 0x4b4f50);
  caja(7.5, 12.5, ROOF, 23.5, 41, 46, 'ladrillo', BR2);
  caja(7.4, 12.6, 23.5, 23.65, 40.9, 46.1, 'concreto', 0x8b867d);
  // antenna
  caja(8.0, 8.06, 23.6, 25.4, 14.4, 14.46, 'metal', 0x6a6d6e);
  caja(7.6, 8.46, 25.0, 25.04, 14.41, 14.45, 'metal', 0x6a6d6e);
  caja(7.75, 8.31, 24.6, 24.64, 14.41, 14.45, 'metal', 0x6a6d6e);
}
