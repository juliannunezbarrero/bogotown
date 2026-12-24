export const medidas = { ancho: 28.2, fondo: 26.5, alto: 20 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e4e6, BLANCO2 = 0xd9dadd, JUNTA = 0xcbccd0;
  const OSCURO = 0x24211f, MARCO = 0x2b2927, GRIS = 0x8f9090;
  const VID = [0x1f1e1d, 0x4c4e4e, 0x45474a, 0x34373c];
  const MADERA = 0x5e3626;
  const ZB = 26.3, R = 0.2, YT = 14.2, YP = 14.9;

  // Stepped plan: each section [x0, x1, z0, z1]
  const S = [
    [0, 7.5, 2.4, 14],
    [1, 7.5, 14, ZB],
    [7.5, 15, 1.2, ZB],
    [15, 28.2, 0, ZB]
  ];
  // Recessed cores behind the ribbon windows
  const N = [
    [0.2, 7.7, 2.6, 13.8],
    [1.2, 7.7, 13.8, ZB - R],
    [7.7, 15.2, 1.4, ZB - R],
    [15.2, 28.0, 0.2, ZB - R]
  ];
  // Ribbon windows (bottom, top) and white bands between them
  const V = [[2.0, 3.6], [5.2, 6.75], [8.4, 9.95], [11.6, 13.1]];
  const B = [[0, 2.0], [3.6, 5.2], [6.75, 8.4], [9.95, 11.6], [13.1, YT]];

  for (const n of N) caja(n[0], n[1], 0.1, 13.6, n[2], n[3], 'liso', OSCURO);
  for (const s of S) for (const b of B) caja(s[0], s[1], b[0], b[1], s[2], s[3], 'liso', BLANCO);

  // Ribbon: one wide pane followed by narrow ones
  const PAT = [3.0, 0.95, 0.95, 2.4];
  const PATL = [3.2, 3.2, 1.1];
  function cinta(cara, a0, a1, y0, y1, p, pat, ini, color) {
    const anchos = [];
    let suma = 0, k = ini;
    while (suma < a1 - a0 - 0.5) {
      const w = pat[k % pat.length];
      anchos.push(w); suma += w; k++;
    }
    const f = (a1 - a0) / suma;
    let a = a0;
    for (let i = 0; i < anchos.length; i++) {
      const b = i === anchos.length - 1 ? a1 : a + anchos[i] * f;
      ventana(cara, a, b, y0, y1, p, { vidrio: color((a + b) / 2, i), marco: MARCO, grosor: 0.05, saliente: 0.05 });
      a = b;
    }
  }

  V.forEach((v, j) => {
    const y0 = v[0], y1 = v[1];
    const liso = () => VID[j];
    const frente = (x, i) => {
      if (j === 0) return (x < 6 || x > 25.2) ? MADERA : VID[0];
      return i % 4 === 2 ? 0x5b5d5c : VID[j];
    };
    cinta('frente', 0.2, 7.7, y0, y1, 2.6, PAT, 0, frente);
    cinta('frente', 7.7, 15.2, y0, y1, 1.4, PAT, 0, frente);
    cinta('frente', 15.2, 28.0, y0, y1, 0.2, PAT, 1, frente);
    // glazed returns of the steps
    ventana('izq', 1.4, 2.6, y0, y1, 7.7, { vidrio: VID[j], marco: MARCO, grosor: 0.05, saliente: 0.05 });
    ventana('izq', 0.2, 1.4, y0, y1, 15.2, { vidrio: VID[j], marco: MARCO, grosor: 0.05, saliente: 0.05 });
    // sides and back
    cinta('izq', 2.6, 13.8, y0, y1, 0.2, PAT, 0, liso);
    cinta('izq', 13.8, ZB - R, y0, y1, 1.2, PAT, 1, liso);
    cinta('der', 0.2, ZB - R, y0, y1, 28.0, PATL, 0, liso);
    cinta('fondo', 1.2, 28.0, y0, y1, ZB - R, PATL, 0, liso);
  });

  // Faint vertical joints in the white bands
  const frentes = [[0, 7.5, 2.4], [7.5, 15, 1.2], [15, 28.2, 0]];
  for (const f of frentes) {
    const n = Math.round((f[1] - f[0]) / 2.5);
    for (let i = 1; i < n; i++) {
      const x = f[0] + (f[1] - f[0]) * i / n;
      for (let k = 0; k < 5; k++) {
        const top = k === 4 ? YP : B[k][1];
        pano('frente', x - 0.012, x + 0.012, B[k][0], top, f[2] - 0.012, 'liso', JUNTA);
      }
    }
  }

  // Terrace parapets following the stepped outline
  const T = 0.2;
  caja(0, 7.5, YT, YP, 2.4, 2.4 + T, 'liso', BLANCO);
  caja(7.5, 15, YT, YP, 1.2, 1.2 + T, 'liso', BLANCO);
  caja(15, 28.2, YT, YP, 0, T, 'liso', BLANCO);
  caja(7.5, 7.5 + T, YT, YP, 1.2 + T, 2.4 + T, 'liso', BLANCO);
  caja(15, 15 + T, YT, YP, T, 1.2 + T, 'liso', BLANCO);
  caja(0, T, YT, YP, 2.4 + T, 14, 'liso', BLANCO);
  caja(T, 1 + T, YT, YP, 14 - T, 14, 'liso', BLANCO);
  caja(1, 1 + T, YT, YP, 14, ZB, 'liso', BLANCO);
  caja(28.2 - T, 28.2, YT, YP, T, ZB, 'liso', BLANCO);
  caja(1 + T, 28.2 - T, YT, YP, ZB - T, ZB, 'liso', BLANCO);

  // Terrace floors
  techo(0.2, 7.5, 2.6, 13.8, YT + 0.02, 'concreto', GRIS);
  techo(1.2, 7.5, 13.8, ZB - T, YT + 0.02, 'concreto', GRIS);
  techo(7.7, 15, 1.4, ZB - T, YT + 0.02, 'concreto', GRIS);
  techo(15.2, 28.0, 0.2, ZB - T, YT + 0.02, 'concreto', GRIS);

  // Terrace planting showing above the parapet
  const plantas = [
    [0.4, 1.5, 2.8, 0.75], [1.7, 2.3, 2.8, 0.45], [4.2, 4.6, 2.8, 0.4], [6.1, 6.5, 2.8, 0.5],
    [9.0, 9.5, 1.6, 0.4], [11.2, 11.6, 1.6, 0.55], [13.0, 13.4, 1.6, 0.4],
    [16.0, 16.5, 0.4, 0.6], [19.2, 19.7, 0.4, 0.35], [22.0, 22.5, 0.4, 0.5],
    [24.3, 24.7, 0.4, 0.7], [26.8, 27.6, 0.4, 0.75]
  ];
  for (const q of plantas) {
    const c = (q[0] + q[1]) / 2, w = (q[1] - q[0]) / 2;
    caja(q[0], q[1], YT, YP + q[3] * 0.4, q[2], q[2] + 0.5, 'liso', 0x3f4d2c);
    caja(c - w * 0.5, c + w * 0.5, YT, YP + q[3], q[2] + 0.12, q[2] + 0.38, 'liso', 0x52613a);
  }

  // Set-back penthouse
  const YA = 17.1;
  caja(4.15, 13.15, YT, 16.0, 5.65, 21.85, 'liso', OSCURO);
  caja(13.15, 25.85, YT, 16.0, 3.65, 21.85, 'liso', OSCURO);
  caja(4, 13, YT, 14.7, 5.5, 22, 'liso', BLANCO2);
  caja(13, 26, YT, 14.7, 3.5, 22, 'liso', BLANCO2);
  caja(4, 13, 15.8, 16.8, 5.5, 22, 'liso', BLANCO);
  caja(13, 26, 15.8, YA, 3.5, 22, 'liso', BLANCO);
  caja(26, 27.3, YT, 16.5, 5, 20, 'liso', BLANCO2);
  const at = () => 0x34373a;
  cinta('frente', 4.15, 13.15, 14.7, 15.8, 5.65, PAT, 0, at);
  cinta('frente', 13.15, 25.85, 14.7, 15.8, 3.65, PAT, 1, at);
  cinta('izq', 5.65, 21.85, 14.7, 15.8, 4.15, PATL, 0, at);
  cinta('fondo', 4.15, 25.85, 14.7, 15.8, 21.85, PATL, 0, at);
  ventana('izq', 3.65, 5.65, 14.7, 15.8, 13.15, { vidrio: 0x34373a, marco: MARCO, grosor: 0.05, saliente: 0.05 });
  techo(4.1, 12.9, 5.6, 21.9, 16.82, 'concreto', GRIS);
  techo(13.1, 25.9, 3.6, 21.9, YA + 0.02, 'concreto', GRIS);
  techo(26.1, 27.2, 5.1, 19.9, 16.52, 'concreto', GRIS);

  // Lift machine room
  caja(15, 19.5, YA, 18.4, 13, 17.5, 'liso', BLANCO2);
  techo(15.1, 19.4, 13.1, 17.4, 18.42, 'concreto', GRIS);

  // Telecom masts and panel antennas
  const MET = 0xa9adb0, PANEL = 0xdcdedf;
  function antena(x, z, y, h, doble) {
    caja(x - 0.05, x + 0.05, y, y + h, z - 0.05, z + 0.05, 'metal', MET);
    caja(x - 0.17, x + 0.17, y + h - 1.7, y + h - 0.1, z - 0.2, z - 0.05, 'liso', PANEL);
    if (doble) {
      caja(x + 0.85, x + 0.95, y, y + h - 0.1, z - 0.05, z + 0.05, 'metal', MET);
      for (let i = 1; i <= 3; i++) {
        const yy = y + h * i / 4;
        caja(x, x + 0.9, yy, yy + 0.06, z - 0.03, z + 0.03, 'metal', MET);
      }
    }
  }
  antena(7.6, 6.6, 16.8, 2.2, true);
  antena(14.4, 5.0, YA, 2.9, true);
  antena(16.9, 5.2, YA, 2.6, false);
  antena(18.8, 5.0, YA, 2.8, true);
  caja(16.5, 17.3, YA, 17.7, 5.6, 6.2, 'metal', MET);

  // Entrance on the left side, in the set-back rear section
  caja(0.95, 1.3, 0, 3.75, 17.4, 21.0, 'liso', OSCURO);
  ventana('izq', 17.6, 20.8, 0.1, 2.6, 0.95, { vidrio: 0x2a2c2d, marco: MARCO, grosor: 0.08, saliente: 0.05, nx: 4, ny: 1 });
  ventana('izq', 17.6, 20.8, 2.85, 3.65, 0.95, { vidrio: 0x2a2c2d, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: 2, ny: 1 });
  caja(0.1, 1.0, 2.62, 2.82, 17.2, 21.2, 'liso', BLANCO);

  // Service door at the back
  caja(22, 24.4, 0, 2.0, ZB, ZB + 0.05, 'metal', 0x55585a);
}
