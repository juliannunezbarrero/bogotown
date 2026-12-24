export const medidas = { ancho: 82.1, fondo: 56.9, alto: 18.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const H = 17.2, HR = 16.6, HL = 16.2;
  const OSC = 0x2b2e31, TIRA = 0x39414a, CUB = 0x85868a;
  const PLATA = [0xb4b5b3, 0xa9aba9, 0xbfc0be, 0xb0b1b0, 0xa2a4a3, 0xb9bab7];
  const BAJA = [0x7d8385, 0x6f7578, 0x888d8e, 0x757b7e];
  const LADO = [0x74756f, 0x686a66, 0x7d7e79];
  const GRIS = [0x74777b, 0x6b6e73, 0x7c7f83, 0x707377];
  const filas = [[0.25, 4.2], [4.2, 7.9], [7.9, 11.6], [11.6, 15.3], [15.3, 17.12]];

  // Wall from a to b (left to right as seen from outside)
  function eje(xa, za, xb, zb){
    const L = Math.hypot(xb - xa, zb - za);
    const dx = (xb - xa) / L, dz = (zb - za) / L, nx = dz, nz = -dx;
    const P = (u, y, o) => [xa + dx * u + nx * o, y, za + dz * u + nz * o];
    const q = (u0, u1, y0, y1, o, m, c) =>
      cuad(P(u0, y0, o), P(u1, y0, o), P(u1, y1, o), P(u0, y1, o), m, c);
    return { L, P, q };
  }
  function pretil(xa, za, xb, zb){
    const { L, P, q } = eje(xa, za, xb, zb);
    q(0, L, HR - 0.5, H, 0, 'liso', OSC);
    q(0, L, HR, H, -0.28, 'liso', 0x77797a);
    cuad(P(0, H, 0.08), P(L, H, 0.08), P(L, H, -0.28), P(0, H, -0.28), 'metal', 0x3a3d40);
  }
  function muro(xa, za, xb, zb, tiras, paso, pal, palBaja){
    const { L, q } = eje(xa, za, xb, zb);
    q(0, L, 0, H, 0, 'liso', OSC);
    pretil(xa, za, xb, zb);
    for (let r = 0; r < 5; r++){
      const y0 = filas[r][0] + 0.045, y1 = filas[r][1] - 0.045;
      const cortes = tiras ? tiras[4 - r] : [];
      const colores = r === 0 ? palBaja : pal;
      let ini = 0, n = 0;
      const tramo = (a, b) => {
        const w = b - a;
        if (w < 0.12) return;
        const k = Math.max(1, Math.round(w / paso));
        for (let i = 0; i < k; i++){
          q(a + w * i / k + 0.022, a + w * (i + 1) / k - 0.022, y0, y1, 0.06,
            'vidrio', colores[(n * 7 + r * 3 + n * n) % colores.length]);
          n++;
        }
      };
      for (const f of cortes){
        const c = f * L;
        tramo(ini, c - 0.22);
        q(c - 0.21, c + 0.21, y0, y1, 0.08, 'liso', TIRA);
        ini = c + 0.22;
      }
      tramo(ini, L);
      if (r < 4){
        const yj = y0 + (y1 - y0) * 0.27;
        q(0, L, yj - 0.018, yj + 0.018, 0.072, 'liso', 0x4a4d50);
      }
    }
  }
  function ritmo(L){
    const des = [1.3, 3.1, 0.8, 2.3, 3.9], res = [];
    for (let r = 0; r < 5; r++){
      const f = [];
      for (let k = 0; ; k++){
        const c = des[r] + k * 4.5 + ((k * 3 + r) % 4) * 0.45;
        if (c > L - 0.5) break;
        f.push(c / L);
      }
      res.push(f);
    }
    return res;
  }
  // Recessed grey panelled link
  function paneles(x0, x1, z, desde){
    const { L, q } = eje(x0, z, x1, z);
    const ys = [0.2, 4.2, 7.9, 11.6, 15.3, HL];
    const k = Math.round(L / 1.1);
    for (let r = desde; r < 5; r++){
      for (let i = 0; i < k; i++){
        q(L * i / k + 0.02, L * (i + 1) / k - 0.02, ys[r] + 0.04, ys[r + 1] - 0.04, 0.05,
          'concreto', GRIS[(i * 5 + r * 3) % 4]);
      }
      if (r < 4){
        const yj = ys[r] + 1.05;
        q(0, L, yj - 0.018, yj + 0.018, 0.065, 'liso', 0x45484b);
      }
    }
  }
  // Main block with slightly oblique front
  function bloque(x0, z0, x1, z1, zf){
    const zm = Math.max(z0, z1) + 0.3;
    caja(x0, x1, 0, HR, zm, zf, 'liso', OSC);
    techo(x0, x1, zm, zf, HR + 0.02, 'concreto', CUB);
    cuad([x0, HR + 0.02, z0], [x1, HR + 0.02, z1], [x1, HR + 0.02, zm], [x0, HR + 0.02, zm], 'concreto', CUB);
  }

  const zf = x => 3.9 - (x - 34.1) * 0.08125 + 0.25;
  const A0 = 0.3, A1 = 26.3, B0 = 34.2, B1 = 57.3, C0 = 61.7, C1 = 82.0;
  const FA = 28.5, FC = 56.55, X2 = 58.55;
  const zA0 = 5.45, zA1 = 4.95;
  const R1 = 8.4, R2 = 5.6;

  // Volumes
  bloque(A0, zA0, A1, zA1, FA);
  bloque(B0, zf(B0), B1, zf(B1), FA);
  bloque(C0, zf(C0), C1, zf(C1), FC);
  caja(X2, C0, 0, HR, FA, FC, 'liso', OSC);
  techo(X2, C0, FA, FC, HR + 0.02, 'concreto', CUB);
  caja(A1, B0, 0, HL, R1, FA, 'liso', OSC);
  techo(A1, B0, R1, FA, HL + 0.02, 'concreto', CUB);
  caja(B1, C0, 4.2, HL, R2, FA, 'liso', OSC);
  caja(B1, C0, 0, 4.2, 10, FA, 'liso', OSC);
  techo(B1, C0, R2, FA, HL + 0.02, 'concreto', CUB);

  // Front facades: dark strip positions, top row to ground row
  const tA = [
    [0.107, 0.275, 0.393, 0.548, 0.70, 0.81, 0.91],
    [0.14, 0.227, 0.31, 0.463, 0.746, 0.80, 0.90, 0.96],
    [0.06, 0.27, 0.513, 0.638, 0.80, 0.893],
    [0.12, 0.25, 0.455, 0.582, 0.80, 0.965],
    [0.2, 0.44, 0.556, 0.75, 0.87]
  ];
  const tB = [
    [0.038, 0.195, 0.332, 0.474, 0.588, 0.755, 0.888],
    [0.14, 0.22, 0.36, 0.62, 0.67, 0.90],
    [0.113, 0.186, 0.406, 0.52, 0.75, 0.90],
    [0.18, 0.37, 0.48, 0.68, 0.76, 0.925],
    [0.14, 0.32, 0.475, 0.64, 0.78, 0.94]
  ];
  const tC = [
    [0.096, 0.296, 0.478, 0.748, 0.92],
    [0.054, 0.35, 0.558, 0.83],
    [0.113, 0.292, 0.62, 0.785, 0.898],
    [0.093, 0.355, 0.602, 0.94],
    [0.112, 0.3125, 0.413, 0.62, 0.81]
  ];
  muro(A0, zA0, A1, zA1, tA, 1.25, PLATA, BAJA);
  muro(B0, zf(B0), B1, zf(B1), tB, 1.25, PLATA, BAJA);
  muro(C0, zf(C0), C1, zf(C1), tC, 1.25, PLATA, BAJA);

  // Returns of the blocks towards the recesses
  muro(A1, zA1, A1, R1, null, 1.2, LADO, LADO);
  muro(B0, R1, B0, zf(B0), null, 1.2, LADO, LADO);
  muro(B1, zf(B1), B1, R2, null, 1.2, LADO, LADO);
  muro(C0, R2, C0, zf(C0), null, 1.2, LADO, LADO);
  pretil(A1, R1, A1, FA);
  pretil(B0, FA, B0, R1);
  pretil(B1, R2, B1, FA);
  pretil(C0, FA, C0, R2);

  // Outer sides and back
  muro(A0, FA, A0, zA0, ritmo(FA - zA0), 1.5, PLATA, BAJA);
  muro(C1, zf(C1), C1, FC, ritmo(FC - zf(C1)), 2.2, PLATA, BAJA);
  muro(A1, FA, A0, FA, ritmo(A1 - A0), 2.2, PLATA, BAJA);
  muro(B1, FA, B0, FA, ritmo(B1 - B0), 2.2, PLATA, BAJA);
  muro(C1, FC, X2, FC, ritmo(C1 - X2), 2.2, PLATA, BAJA);
  muro(X2, FC, X2, FA, ritmo(FC - FA), 2.2, PLATA, BAJA);
  pretil(C0, FA, X2, FA);
  rejilla(A1 + 0.2, B0 - 0.2, 0.3, 15.8, 3, 4, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, FA, { vidrio: 0x7d8385, marco: OSC });
  }, { margenX: 0.15, margenY: 0.4 });

  // Recessed links
  paneles(A1, B0, R1, 0);
  paneles(B1, C0, R2, 1);
  ventana('frente', A1 + 2.2, B0 - 2.2, 0.1, 3.2, R1 - 0.06, { vidrio: 0x33393d, marco: 0x24272a, nx: 3, ny: 1 });
  baranda('frente', B1 + 0.1, C0 - 0.1, HL, R2 + 0.15, { alto: 0.8, color: 0xb9bcbe, cada: 0.6 });
  baranda('frente', A1 + 0.1, B0 - 0.1, HL, R1 + 0.15, { alto: 0.8, color: 0xb9bcbe, cada: 0.6 });

  // Open entrance passage under the link between the two right-hand blocks
  cuad([B1, 4.18, R2], [C0, 4.18, R2], [C0, 4.18, 10], [B1, 4.18, 10], 'liso', 0x4a3a2e);
  caja(B1, C0, 3.9, 4.25, R2 - 0.08, R2 + 0.15, 'metal', 0x33373a);
  ventana('frente', B1 + 0.15, C0 - 0.15, 0.05, 3.9, 10, { vidrio: 0x2c3236, marco: 0x1f2224, nx: 4, ny: 2 });
  pano('der', R2, 10, 0, 4.18, B1 + 0.03, 'liso', 0x5a4433);
  pano('izq', R2, 10, 0, 4.18, C0 - 0.03, 'liso', 0x33373a);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++){
    const x = B1 + 0.8 + i * 1.3, z = R2 + 0.7 + j * 1.35;
    caja(x, x + 0.35, 4.1, 4.2, z, z + 0.35, 'liso', 0xffe3ad);
    cuad([x, 4.09, z], [x + 0.35, 4.09, z], [x + 0.35, 4.09, z + 0.35], [x, 4.09, z + 0.35], 'liso', 0xffe3ad);
  }

  // Securitas logo: three red discs above the lettering
  const FL = 0x999b9a;
  caja(50.4, 54.7, 12.75, 15.22, 2.36, 3.0, 'liso', FL);
  for (let d = 0; d < 3; d++){
    const cx = 51.25 + d * 1.3, cy = 14.5, R = 0.59;
    const pt = k => [cx + R * Math.cos(k * Math.PI / 8), cy + R * Math.sin(k * Math.PI / 8), 2.31];
    for (let k = 0; k < 16; k += 2)
      cuad([cx, cy, 2.31], pt(k), pt(k + 1), pt(k + 2), 'liso', 0xcf3038);
  }
  aviso('frente', 50.6, 54.5, 12.82, 13.82, 2.33, 'Securitas', { fondo: FL, tinta: 0xffffff });

  // Rooftop plant, set well back from the street
  const equipos = [[8, 12, 19, 23], [16, 19, 20, 23], [41, 46, 19, 24], [50, 53, 20, 23], [67, 73, 26, 32], [66, 70, 42, 46], [74, 77, 43, 46]];
  for (const [a, b, c, d] of equipos){
    caja(a, b, HR, 18.4, c, d, 'metal', 0x8d9092);
    caja(a + 0.5, b - 0.5, 18.4, 18.55, c + 0.5, d - 0.5, 'metal', 0x4a4e51);
    pano('frente', a + 0.3, b - 0.3, HR + 0.4, 18.1, c - 0.03, 'metal', 0x5c6063);
  }
}
