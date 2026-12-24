export const medidas = { ancho: 13.6, fondo: 35.5, alto: 19.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xd9dadb, W2 = 0xcfd1d2, SO = 0xb9bbbb, V = 0x6e7d84, VO = 0x55626a, M = 0x8b9093;
  const X = 12.95, XC = 12.7, Z0 = 0.2, ZC = 0.45, ZB = 35.4, YB = 2.75, YR = 16.1, YP = 16.8;
  const filas = [[3.8, 6.5], [7.5, 9.7], [10.7, 12.9], [14.0, 16.0]];

  // Massing: recessed ground floor and upper body
  caja(0, 12.6, 0, YB, 0.65, ZB, 'liso', W2);
  caja(0, XC, YB, YR, ZC, ZB, 'concreto', W);
  techo(0.3, 12.4, 0.5, 35.1, YR + 0.02, 'concreto', 0x9c9c98);
  caja(0, 12.63, 0, 0.3, 0.6, ZB, 'concreto', SO);

  // Outer wall layer: piers and spandrels leave the windows truly recessed
  function piel(cara, a0, a1, cols){
    const b = (u0, u1, y0, y1) => {
      if (u1 - u0 < 0.01) return;
      if (cara === 'frente') caja(u0, u1, y0, y1, Z0, ZC, 'concreto', W);
      else caja(XC, X, y0, y1, u0, u1, 'concreto', W);
    };
    let u = a0;
    for (const c of cols) { b(u, c[0], YB, YP); u = c[1]; }
    b(u, a1, YB, YP);
    const p = cara === 'frente' ? ZC : XC;
    for (const c of cols) {
      let y = YB;
      for (const f of filas) {
        b(c[0], c[1], y, f[0]);
        const ancha = c[1] - c[0] > 1.3;
        ventana(cara, c[0], c[1], f[0], f[1], p, {
          vidrio: cara === 'frente' ? VO : V, marco: M, grosor: 0.06, saliente: 0.05,
          nx: ancha ? 2 : 1, ny: 1
        });
        y = f[1];
      }
      b(c[0], c[1], y, YP);
    }
  }

  // Main (narrow) facade: four large openings per floor
  piel('frente', 0, X, [[0.7, 2.9], [3.8, 6.0], [6.9, 9.1], [10.0, 12.2]]);
  // Long facade: wide, wide, narrow, narrow, wide x3, glazed bay, four windows
  piel('der', ZC, 18.7, [[0.9, 2.6], [3.6, 5.4], [6.4, 7.4], [8.4, 9.4], [10.5, 12.3], [13.3, 15.1], [16.1, 17.8]]);
  piel('der', 23.7, ZB, [[24.8, 26.3], [27.5, 29.0], [30.2, 31.7], [32.9, 34.4]]);

  // Full-height recessed glazed bay
  ventana('der', 18.75, 23.65, 3.0, 13.2, XC, { vidrio: 0x5f6f78, marco: M, nx: 4, ny: 6, saliente: 0.08 });
  ventana('der', 18.75, 23.65, 13.4, 16.0, XC, { vidrio: 0xb0ad98, marco: M, nx: 4, ny: 2, saliente: 0.08 });
  for (const y of [6.9, 10.1, 13.2]) caja(XC, XC + 0.12, y, y + 0.22, 18.7, 23.7, 'metal', 0x9da2a4);
  caja(12.4, XC, YR, YP, 18.7, 23.7, 'concreto', W);

  // Remaining parapets
  caja(0, 0.25, YR, YP, ZC, ZB, 'concreto', W);
  caja(0.25, XC, YR, YP, ZB - 0.25, ZB, 'concreto', W);

  // Roof railings
  const br = { alto: 0.75, color: 0x9a9fa1, cada: 1.2 };
  baranda('frente', 0.1, 12.8, YP, 0.33, br);
  baranda('der', 0.35, 18.6, YP, 12.82, br);
  baranda('der', 23.8, 35.3, YP, 12.82, br);
  baranda('izq', 0.35, 35.3, YP, 0.12, br);

  // Set-back front penthouse
  caja(2.2, 9.6, YR, 19.0, 2.2, 17.5, 'concreto', W);
  caja(2.1, 9.7, 19.0, 19.12, 2.1, 17.5, 'concreto', W2);
  caja(0.9, 2.2, YR, 18.2, 4.0, 14.0, 'concreto', W2);
  ventana('der', 5.0, 6.6, 17.1, 18.5, 9.6, { vidrio: V, marco: M, nx: 2 });
  ventana('der', 10.5, 12.1, 17.1, 18.5, 9.6, { vidrio: V, marco: M, nx: 2 });

  // Taller rear top-floor volume
  caja(2.2, 12.35, YR, 19.7, 17.5, 35.1, 'concreto', W);
  caja(2.15, 12.4, 19.7, 19.85, 17.45, 35.12, 'concreto', W2);
  ventana('frente', 9.9, 12.0, 16.4, 19.0, 17.5, { vidrio: VO, marco: M, nx: 3, ny: 2 });
  ventana('der', 18.3, 19.6, 17.2, 19.0, 12.35, { vidrio: V, marco: M, nx: 2 });
  ventana('der', 26.6, 28.8, 17.3, 19.0, 12.35, { vidrio: VO, marco: M, nx: 2 });
  caja(5, 7.2, 19.85, 19.89, 24, 27, 'metal', 0x8d9294);

  // Ground floor, front: dark garage gate on the left, blank white wall on the right
  caja(0.6, 5.4, 0, 2.5, 0.58, 0.65, 'metal', 0x3f4549);
  for (let i = 0; i < 12; i++) {
    const x = 0.75 + i * 0.4;
    caja(x, x + 0.06, 0.1, 2.45, 0.53, 0.58, 'metal', 0x6b7175);
  }
  pano('frente', 5.8, 5.86, 0.3, YB, 0.64, 'liso', SO);
  pano('frente', 9.2, 9.26, 0.3, YB, 0.64, 'liso', SO);

  // Ground floor, side: service door, vents and glazed entrances
  ventana('der', 2.1, 3.1, 0.05, 2.5, 12.63, { vidrio: 0x5d727d, marco: M, ny: 1 });
  for (const z of [5.4, 6.4, 7.4]) caja(12.6, 12.65, 0.8, 1.15, z, z + 0.5, 'metal', 0x767c7f);
  ventana('der', 10.3, 12.7, 0.05, 2.5, 12.63, { vidrio: 0x57717c, marco: M, nx: 3 });
  ventana('der', 19.0, 23.4, 0.05, 2.55, 12.63, { vidrio: 0x57717c, marco: M, nx: 4 });
  for (const z of [25.0, 30.4]) ventana('der', z, z + 3.6, 1.0, 2.3, 12.6, { vidrio: V, marco: M, nx: 3 });

  // Back facade
  for (const f of filas) {
    for (const x of [1.2, 4.2, 7.2, 10.2]) {
      ventana('fondo', x, x + 1.6, f[0] + 0.3, f[1], ZB, { vidrio: V, marco: M, nx: 2, saliente: 0.05 });
    }
  }
  caja(5.5, 6.6, 0, 2.2, ZB, ZB + 0.05, 'metal', 0x767c7f);

  // Left side: mostly blank wall with modest windows on the upper floors
  for (let k = 1; k < 4; k++) {
    for (const z of [15.5, 20.0, 24.5, 29.0]) {
      const f = filas[k];
      pano('izq', z, z + 1.5, f[0] + 0.5, f[1], -0.01, 'vidrio', V);
      pano('izq', z - 0.05, z + 1.55, f[0] + 0.42, f[0] + 0.5, -0.01, 'metal', M);
    }
  }
}
