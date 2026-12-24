export const medidas = { ancho: 17.0, fondo: 6.8, alto: 4.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const azar = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
  const verdes = [0x2f3d22, 0x3a4a2a, 0x26331d, 0x46552f, 0x34452a, 0x2b3820, 0x54643a, 0x43382a];
  const LADRILLO = 0x8f5a48, TEJA = 0xa8694e, TEJA2 = 0xb97c5e, TEJA3 = 0x935a45;
  const VIDRIO = 0x4a5860, BLANCO = 0xe4e0d6;

  // ---------- Ground slab tying everything together ----------
  caja(0.55, 16.45, 0, 0.1, 0.1, 5.45, 'concreto', 0x8a8479);

  // ---------- Ivy-covered street wall ----------
  const HX0 = 0.5, HX1 = 16.9, HZ = 0.55;
  const huecos = [[4.7, 5.4], [10.2, 11.1], [13.0, 14.2], [15.0, 15.8]];
  const G0 = 2.25, G1 = 2.75;
  caja(HX0, HX1, 0, G0, 0, HZ, 'liso', 0x27331d);
  let x = HX0;
  for (const h of huecos) {
    caja(x, h[0], G0, G1, 0, HZ, 'liso', 0x27331d);
    x = h[1];
  }
  caja(x, HX1, G0, G1, 0, HZ, 'liso', 0x27331d);
  caja(HX0, HX1, G1, 3.08, 0, HZ, 'liso', 0x2c3920);

  // irregular trimmed top
  const nt = 41, dt = (HX1 - HX0) / nt;
  for (let i = 0; i < nt; i++) {
    const a = HX0 + i * dt;
    caja(a, a + dt, 3.05, 3.12 + 0.16 * azar(i, 3), 0.02 + 0.06 * azar(i, 5), HZ - 0.06 * azar(i, 7),
      'liso', [0x4c5c32, 0x5a693a, 0x42522d, 0x66703f][Math.floor(azar(i, 9) * 4)]);
  }

  // leaves on the street face
  const nx = 60, ny = 13, dx = (HX1 - HX0) / nx, dy = 3.08 / ny;
  for (let i = 0; i < nx; i++) {
    for (let j = 0; j < ny; j++) {
      for (let k = 0; k < 2; k++) {
        const r1 = azar(i + k * 71, j), r2 = azar(i, j + 37 + k * 19), r3 = azar(i + 13, j + 91 + k * 7);
        const w = 0.18 + 0.1 * r2, alt = 0.15 + 0.08 * r1;
        const cx = Math.min(HX1 - 0.16, Math.max(HX0 + 0.16, HX0 + (i + (k + r1) / 2) * dx));
        const y0 = Math.min(3.08 - alt, Math.max(0.01, (j + r3 * 0.6) * dy));
        let libre = true;
        for (const h of huecos) {
          if (cx + w / 2 > h[0] && cx - w / 2 < h[1] && y0 + alt > G0 && y0 < G1) libre = false;
        }
        if (!libre) continue;
        const sal = -0.04 - 0.09 * r2, giro = (r3 - 0.5) * 0.06;
        cuad([cx - w / 2, y0 + alt, 0.02], [cx + w / 2, y0 + alt, 0.02],
             [cx + w / 2 - 0.04, y0, sal + giro * 0.5], [cx - w / 2 + 0.04, y0, sal - giro * 0.5],
             'liso', verdes[Math.floor(r1 * 7.99)]);
      }
    }
  }

  // ivy-covered returns joining the street wall to the house
  caja(0.6, 0.85, 0, 2.6, 0.5, 1.1, 'ladrillo', LADRILLO);
  caja(16.15, 16.4, 0, 2.5, 0.5, 1.1, 'ladrillo', LADRILLO);

  // ---------- Low brick house behind the wall ----------
  caja(0.65, 5.75, 0, 2.7, 1.0, 6.4, 'ladrillo', LADRILLO);
  caja(5.75, 8.7, 0, 2.8, 1.0, 5.45, 'ladrillo', LADRILLO);
  caja(8.7, 16.35, 0, 2.6, 1.0, 5.45, 'ladrillo', LADRILLO);
  caja(8.85, 16.35, 0, 2.6, 5.4, 6.4, 'ladrillo', LADRILLO);

  // ---------- Clay tile roofs ----------
  const ZR = 3.5, ZF = 0.7;
  const faldon = (x0, x1, yr, m, ze, s) => {
    const ye = yr - m * Math.abs(ze - ZR);
    cuad([x0, ye, ze], [x1, ye, ze], [x1, yr, ZR], [x0, yr, ZR], 'liso', TEJA3);
    // fascia under the eave
    const f0 = Math.min(ze, ze - s * 0.05), f1 = Math.max(ze, ze - s * 0.05);
    caja(x0, x1, ye - 0.1, ye + 0.01, f0, f1, 'liso', 0x5d4437);
    // barrel tile rows
    const n = Math.round((x1 - x0) / 0.27), d = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * d + 0.03, b = x0 + (i + 1) * d - 0.03, c = (a + b) / 2;
      const t = azar(i + x0, ze);
      const col = t < 0.4 ? TEJA : (t < 0.75 ? TEJA2 : 0x9d6650);
      cuad([a, ye, ze], [c, ye + 0.07, ze], [c, yr + 0.07, ZR], [a, yr, ZR], 'liso', col);
      cuad([c, ye + 0.07, ze], [b, ye, ze], [b, yr, ZR], [c, yr + 0.07, ZR], 'liso', col);
    }
  };
  const cumbrera = (x0, x1, yr) => {
    const n = Math.round((x1 - x0) / 0.4), d = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      caja(x0 + i * d, x0 + (i + 1) * d, yr - 0.03, yr + (i % 2 ? 0.08 : 0.095), ZR - 0.1, ZR + 0.1,
        'liso', i % 2 ? TEJA2 : TEJA);
    }
  };
  const YA = 4.0, MA = 0.41, YC = 3.55, MC = 0.304;
  faldon(0.5, 8.7, YA, MA, ZF, -1);
  faldon(0.5, 5.9, YA, MA, 6.65, 1);
  faldon(5.9, 8.7, YA, MA, 5.65, 1);
  faldon(8.7, 16.5, YC, MC, ZF, -1);
  faldon(8.7, 16.5, YC, MC, 6.65, 1);
  cumbrera(0.5, 8.7, YA);
  cumbrera(8.7, 16.5, YC);

  // gable ends and the step between the two roofs
  const hastial = (px, yb, yr, m, z0, z1) => {
    const ya = yr - m * (ZR - z0), yc = yr - m * (z1 - ZR);
    cuad([px, yb, z0], [px, ya, z0], [px, yr, ZR], [px, yb, ZR], 'ladrillo', LADRILLO);
    cuad([px, yb, ZR], [px, yr, ZR], [px, yc, z1], [px, yb, z1], 'ladrillo', LADRILLO);
  };
  hastial(0.65, 2.68, YA, MA, 1.0, 6.4);
  hastial(5.75, 2.68, YA, MA, 1.0, 6.4);
  hastial(8.69, 2.58, YA, MA, 1.0, 5.45);
  hastial(8.86, 2.58, YC, MC, 1.0, 6.4);
  hastial(16.35, 2.58, YC, MC, 1.0, 6.4);
  // wall strips closing the gap below the eaves
  pano('frente', 0.65, 8.7, 2.65, 2.96, 1.0, 'ladrillo', LADRILLO);
  pano('frente', 8.7, 16.35, 2.55, 2.78, 1.0, 'ladrillo', LADRILLO);
  pano('fondo', 0.65, 5.75, 2.65, 2.8, 6.4, 'ladrillo', LADRILLO);
  pano('fondo', 5.75, 8.7, 2.75, 3.19, 5.45, 'ladrillo', LADRILLO);
  pano('fondo', 8.85, 16.35, 2.55, 2.66, 6.4, 'ladrillo', LADRILLO);

  // ---------- White-framed windows ----------
  // street side, glimpsed through the gaps in the ivy
  for (const c of [2.4, 5.05, 7.4, 10.65, 13.6, 15.4]) {
    ventana('frente', c - 0.65, c + 0.65, 1.0, 2.55, 1.0,
      { vidrio: VIDRIO, marco: BLANCO, nx: 3, ny: 3 });
  }
  // back
  for (const c of [2.0, 4.4, 10.4, 12.6, 14.8]) {
    ventana('fondo', c - 0.6, c + 0.6, 1.0, 2.3, 6.4,
      { vidrio: VIDRIO, marco: BLANCO, nx: 3, ny: 2 });
  }
  // back door in the recess
  caja(6.75, 7.85, 0, 2.2, 5.43, 5.5, 'liso', 0x5a3d2c);
  ventana('fondo', 6.95, 7.65, 1.2, 2.0, 5.5, { vidrio: VIDRIO, marco: BLANCO, nx: 2, ny: 2, saliente: 0.03 });
  // sides
  ventana('izq', 3.0, 4.0, 1.0, 2.3, 0.65, { vidrio: VIDRIO, marco: BLANCO, nx: 2, ny: 3 });
  ventana('der', 3.0, 4.0, 1.0, 2.3, 16.35, { vidrio: VIDRIO, marco: BLANCO, nx: 2, ny: 3 });

  // white downpipes at the rear corners
  caja(0.75, 0.84, 0, 2.72, 6.38, 6.48, 'liso', BLANCO);
  caja(16.15, 16.24, 0, 2.6, 6.38, 6.48, 'liso', BLANCO);
}
