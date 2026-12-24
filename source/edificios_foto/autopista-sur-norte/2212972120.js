export const medidas = { ancho: 6.0, fondo: 13.7, alto: 7.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const muro = 0xb98563, muroLado = 0xa9795c, claro = 0xcaa587;
  const teja = 0x9a5640, tejaOsc = 0x7f4434, blanco = 0xe4e2da;
  const vid = 0x39454b, madera = 0x5b3a28, zocalo = 0x77706a;
  const H = 5.2, ZR = 7.5, YR = 7.2, F = 13.7;

  // Main volumes, following the L-shaped outline
  caja(2.4, 6, 0, H, 0, F, 'ladrillo', muro);
  caja(0, 2.4, 0, H, 3, F, 'ladrillo', muro);

  // Upper walls and gables under the pitched roof
  pano('frente', 0, 2.4, H, 6, 3, 'ladrillo', muro);
  cuad([2.4, H, 0], [2.4, 5.6, 1.5], [2.4, 6, 3], [2.4, H, 3], 'ladrillo', muroLado);
  cuad([6, H, ZR], [6, H, 0], [6, YR, ZR], [6, H, F], 'ladrillo', muroLado);
  cuad([0, H, 3], [0, 6, 3], [0, YR, ZR], [0, H, ZR], 'ladrillo', muroLado);
  cuad([0, H, ZR], [0, YR, ZR], [0, 6.2, 10.6], [0, H, F], 'ladrillo', muroLado);

  // Ribbed clay-tile roof
  const yF = z => H + 0.05 + (YR - H) * z / ZR;
  const yB = H + 0.05, yT = YR + 0.05, r = 0.07;
  const n = 30, w = 6 / n;
  for (let i = 0; i < n; i++) {
    const a = i * w, m = a + w / 2, b = Math.min(6, a + w);
    const z0 = m < 2.4 ? 2.6 : -0.4;
    const y0 = yF(z0);
    cuad([a, y0, z0], [m, y0 + r, z0], [m, yT + r, ZR], [a, yT, ZR], 'liso', teja);
    cuad([m, y0 + r, z0], [b, y0, z0], [b, yT, ZR], [m, yT + r, ZR], 'liso', tejaOsc);
    cuad([a, yT, ZR], [m, yT + r, ZR], [m, yB + r, F], [a, yB, F], 'liso', teja);
    cuad([m, yT + r, ZR], [b, yT, ZR], [b, yB, F], [m, yB + r, F], 'liso', tejaOsc);
  }
  caja(0, 6, 7.18, 7.38, ZR - 0.13, ZR + 0.13, 'liso', tejaOsc);

  // Eaves: fascias and soffits
  caja(2.4, 6, 4.98, 5.16, -0.42, -0.34, 'liso', madera);
  techo(2.4, 6, -0.36, 0.02, 5.02, 'liso', madera);
  cuad([2.4, 5, -0.36], [6, 5, -0.36], [6, 5, 0], [2.4, 5, 0], 'liso', madera);
  caja(0, 2.4, 5.78, 5.96, 2.58, 2.66, 'liso', madera);
  cuad([0, 5.8, 2.64], [2.4, 5.8, 2.64], [2.4, 5.8, 3], [0, 5.8, 3], 'liso', madera);

  // Projecting pale terracotta pier
  caja(2.4, 2.8, 0, 5.75, -0.45, 0.25, 'liso', claro);
  caja(2.4, 2.86, 5.75, 5.85, -0.5, 0.3, 'concreto', 0xa58b78);

  // Plinth and floor band
  caja(2.8, 6, 0, 0.35, -0.06, 0, 'concreto', zocalo);
  caja(0, 2.4, 0, 0.35, 2.94, 3, 'concreto', zocalo);
  caja(2.8, 6, 2.6, 2.78, -0.08, 0, 'liso', claro);
  caja(0, 2.4, 2.6, 2.78, 2.92, 3, 'liso', claro);

  // White security grille attached to a window
  const reja = (a0, a1, y0, y1, p, k) => {
    caja(a0, a1, y0, y0 + 0.04, p - 0.12, p, 'metal', blanco);
    caja(a0, a1, y1 - 0.04, y1, p - 0.12, p, 'metal', blanco);
    for (let i = 0; i <= k; i++) {
      const x = a0 + (a1 - a0 - 0.03) * i / k;
      caja(x, x + 0.03, y0, y1, p - 0.12, p - 0.09, 'metal', blanco);
    }
  };

  // Front wing windows
  const op = { vidrio: vid, marco: blanco, nx: 3, ny: 1 };
  ventana('frente', 3.2, 5.6, 3.25, 4.65, 0, op);
  reja(3.15, 5.65, 3.2, 4.7, 0, 14);
  caja(3.1, 5.7, 3.08, 3.2, -0.16, 0, 'concreto', claro);
  ventana('frente', 3.2, 5.6, 0.95, 2.3, 0, op);
  reja(3.15, 5.65, 0.9, 2.35, 0, 14);
  caja(3.1, 5.7, 0.78, 0.9, -0.16, 0, 'concreto', claro);

  // Recessed left wing: entrance and upper window
  caja(0.65, 1.75, 0, 2.3, 2.93, 3, 'liso', blanco);
  caja(0.73, 1.67, 0.05, 2.22, 2.89, 2.94, 'liso', madera);
  caja(1.52, 1.58, 1, 1.2, 2.84, 2.9, 'metal', 0xb8b4a8);
  ventana('frente', 1.88, 2.24, 0.9, 2.2, 3, { vidrio: vid, marco: blanco });
  caja(0.45, 2.4, 2.4, 2.52, 2.2, 3, 'concreto', claro);
  caja(0.5, 1.9, 0, 0.12, 2.45, 3, 'concreto', zocalo);
  ventana('frente', 0.5, 1.9, 3.3, 4.7, 3, { vidrio: vid, marco: blanco, nx: 2 });
  reja(0.45, 1.95, 3.25, 4.75, 3, 8);

  // Small window on the recess side
  ventana('izq', 1.1, 2.0, 3.4, 4.5, 2.4, { vidrio: vid, marco: blanco });

  // Rear facade
  const zf = F - 0.08;
  caja(0, 6, 2.6, 2.75, zf, F, 'liso', claro);
  const opB = { vidrio: vid, marco: blanco, nx: 2, saliente: 0 };
  ventana('fondo', 0.7, 2.3, 3.3, 4.6, F, opB);
  ventana('fondo', 3.6, 5.2, 3.3, 4.6, F, opB);
  ventana('fondo', 3.3, 5.4, 0.1, 2.3, F, { vidrio: vid, marco: blanco, nx: 3, saliente: 0 });
  ventana('fondo', 0.8, 2.0, 1.0, 2.2, F, opB);
}
