// The lot building is largely hidden behind the footbridge, trees and hedge. What shows is a
// row of low orange-brick houses with pitched clay-tile roofs and sloping brick walls.
// The footbridge is street infrastructure, so it is not modelled. Hidden parts (doors, exact
// window layout, back, sides) and the staggered plan are inferred.
export const medidas = { ancho: 32.6, fondo: 10.7, alto: 9.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = [0xa65f45, 0x9f5a42, 0xab654a, 0xa05c44, 0xa86148];
  const TEJA = 0xa8664c, CONC = 0xb5aa9b, MARCO = 0xe4e0d8, VID = 0x46545c;
  const MAD = 0x5a3a28, OSC = 0x4a4642;
  const N = 5, W = 32.6 / N, D = 7.6, BASE = 5.0;
  const offs = [0, 0.7, 1.4, 2.1, 2.8];
  const dy = [0, 0.3, 0, 0.3, 0];

  for (let i = 0; i < N; i++) {
    const xa = i * W, xb = (i + 1) * W;
    const z0 = offs[i], z1 = z0 + D, zm = z0 + D / 2;
    const ye = 5.5 + dy[i], yr = ye + 2.4;
    const br = BR[i];
    const m = (yr - ye) / (D / 2);
    const ov = 0.3, yo = ye - m * ov;

    // Main volume and wall strip up to the eaves
    caja(xa, xb, 0, BASE, z0, z1, 'ladrillo', br);
    pano('frente', xa, xb, BASE, ye, z0, 'ladrillo', br);
    pano('fondo', xa, xb, BASE, ye, z1, 'ladrillo', br);

    // Gable ends
    for (const x of [xa, xb]) {
      cuad([x, BASE, z0], [x, BASE, zm], [x, yr, zm], [x, ye, z0], 'ladrillo', br);
      cuad([x, BASE, zm], [x, BASE, z1], [x, ye, z1], [x, yr, zm], 'ladrillo', br);
    }

    // Clay-tile roof, ridge and eaves
    cuad([xa, yo, z0 - ov], [xb, yo, z0 - ov], [xb, yr, zm], [xa, yr, zm], 'liso', TEJA);
    cuad([xa, yr, zm], [xb, yr, zm], [xb, yo, z1 + ov], [xa, yo, z1 + ov], 'liso', TEJA);
    caja(xa, xb, yr - 0.08, yr + 0.08, zm - 0.12, zm + 0.12, 'liso', 0x94553f);
    caja(xa, xb, yo - 0.12, yo + 0.03, z0 - ov, z0 + 0.02, 'liso', OSC);
    caja(xa, xb, yo - 0.12, yo + 0.03, z1 - 0.02, z1 + ov, 'liso', OSC);
    // Tile courses
    for (let k = 1; k < 9; k++) {
      const t = k / 9, y = ye + (yr - ye) * t;
      const zf = z0 + (zm - z0) * t, zb = z1 - (z1 - zm) * t;
      caja(xa, xb, y - 0.05, y + 0.035, zf - 0.03, zf + 0.03, 'liso', 0x99583f);
      caja(xa, xb, y - 0.05, y + 0.035, zb - 0.03, zb + 0.03, 'liso', 0x99583f);
    }

    // Sloping brick party walls rising above the roof
    const muros = i === N - 1 ? [[xa, xa + 0.22], [xb - 0.22, xb]] : [[xa, xa + 0.22]];
    for (const [p, q] of muros) {
      const h = 0.35;
      for (const [za, ya, zb, yb] of [[z0, ye, zm, yr], [zm, yr, z1, ye]]) {
        for (const x of [p, q]) {
          cuad([x, ya - 0.1, za], [x, yb - 0.1, zb], [x, yb + h, zb], [x, ya + h, za], 'ladrillo', br);
        }
        cuad([p, ya + h, za], [q, ya + h, za], [q, yb + h, zb], [p, yb + h, zb], 'concreto', CONC);
      }
      pano('frente', p, q, ye - 0.1, ye + h, z0, 'ladrillo', br);
      pano('fondo', p, q, ye - 0.1, ye + h, z1, 'ladrillo', br);
    }

    // Chimney
    const cx = i % 2 ? xb - 1.5 : xa + 1.3;
    caja(cx, cx + 0.7, yr - 0.9, yr + 0.75, zm + 0.3, zm + 0.95, 'ladrillo', br);
    caja(cx - 0.07, cx + 0.77, yr + 0.75, yr + 0.87, zm + 0.23, zm + 1.02, 'concreto', CONC);

    // Plinth and floor band
    caja(xa, xb, 0, 0.3, z0 - 0.05, z0, 'concreto', 0x8f877c);
    caja(xa, xb, 2.65, 2.83, z0 - 0.06, z0, 'concreto', CONC);
    caja(xa, xb, 2.65, 2.83, z1, z1 + 0.06, 'concreto', CONC);

    // Main facade, mirrored on alternate houses
    const s = (a, b) => i % 2 ? [xb - b, xb - a] : [xa + a, xa + b];
    const v = (a, b, y0, y1, nx, ny) => {
      const [p, q] = s(a, b);
      ventana('frente', p, q, y0, y1, z0, { vidrio: VID, marco: MARCO, nx, ny });
      caja(p - 0.1, q + 0.1, y0 - 0.12, y0, z0 - 0.12, z0, 'concreto', CONC);
      caja(p - 0.1, q + 0.1, y1, y1 + 0.16, z0 - 0.05, z0, 'concreto', CONC);
    };
    v(2.6, 5.7, 0.85, 2.3, 3, 1);
    v(0.8, 2.3, 3.65, 4.95, 2, 1);
    v(3.4, 5.6, 3.65, 4.95, 3, 1);

    // Entrance: door, side light, step and canopy
    const [d0, d1] = s(0.75, 1.7);
    caja(d0 - 0.08, d1 + 0.08, 0.1, 2.28, z0 - 0.07, z0, 'liso', MARCO);
    pano('frente', d0, d1, 0.15, 2.2, z0 - 0.08, 'liso', MAD);
    const [l0, l1] = s(1.85, 2.2);
    ventana('frente', l0, l1, 0.4, 2.2, z0, { vidrio: VID, marco: MARCO });
    const [c0, c1] = s(0.5, 2.4);
    caja(c0, c1, 2.42, 2.56, z0 - 0.8, z0, 'concreto', CONC);
    caja(c0, c1, 0, 0.14, z0 - 0.7, z0, 'concreto', 0x8f877c);

    // Downpipe
    const [b0, b1] = s(6.1, 6.2);
    caja(b0, b1, 0, yo, z0 - 0.1, z0, 'metal', 0x6b625a);

    // Back
    const o = { vidrio: VID, marco: MARCO, nx: 2 };
    ventana('fondo', xa + 0.8, xa + 2.5, 3.65, 4.9, z1, o);
    ventana('fondo', xa + 3.9, xa + 5.6, 3.65, 4.9, z1, o);
    ventana('fondo', xa + 0.8, xa + 3.2, 0.15, 2.25, z1, { vidrio: VID, marco: MARCO, nx: 3 });
    ventana('fondo', xa + 4.1, xa + 5.5, 1.1, 2.25, z1, o);
  }

  // Exposed end walls
  const zi = offs[0], zd = offs[N - 1];
  for (const [cara, p, z] of [['izq', 0, zi], ['der', 32.6, zd]]) {
    ventana(cara, z + 1.5, z + 2.5, 3.65, 4.8, p, { vidrio: VID, marco: MARCO, saliente: 0 });
    ventana(cara, z + 5.0, z + 6.0, 3.65, 4.8, p, { vidrio: VID, marco: MARCO, saliente: 0 });
  }
}
