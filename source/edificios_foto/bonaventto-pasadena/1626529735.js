export const medidas = { ancho: 11, fondo: 19, alto: 3.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9c5a42, LAD2 = 0x8a4e3a, BLA = 0xdedcd4, GRIS = 0xa9a69c;
  const VER = 0x2f5a4c, REJ = 0xe6e4de, OSC = 0x3a3d3c, VID = 0x46525a;
  const W = 11, ZC = 4.6, ZF = 16.6;

  // ground slab: front yard and rear patio
  caja(0, W, 0, 0.08, 0, ZC, 'concreto', 0x9a978e);
  caja(0, W, 0, 0.08, ZF, 19, 'concreto', 0x96938a);
  caja(0.25, 3.0, 0.08, 0.14, 1.4, ZC, 'liso', 0x5c7a3e);

  // main single-storey volume and projecting white roof slab
  caja(0, W, 0, 3.3, ZC, ZF, 'ladrillo', LAD);
  caja(0, W, 3.3, 3.58, 3.7, ZF + 0.3, 'liso', BLA);
  techo(0.15, W - 0.15, 3.85, ZF + 0.15, 3.59, 'concreto', GRIS);
  caja(0, W, 3.24, 3.3, 3.8, ZC, 'liso', 0xb9b6ad);

  // roof kerb and skylight
  caja(0, 0.15, 3.58, 3.72, 3.7, ZF + 0.3, 'concreto', BLA);
  caja(W - 0.15, W, 3.58, 3.72, 3.7, ZF + 0.3, 'concreto', BLA);
  caja(4.4, 6.6, 3.58, 3.8, 9, 11.4, 'concreto', BLA);
  caja(4.5, 6.5, 3.8, 3.9, 9.1, 11.3, 'vidrio', 0x6f8088);

  // yard side walls
  caja(0, 0.2, 0, 2.55, 0.3, ZC, 'ladrillo', LAD2);
  caja(W - 0.2, W, 0, 2.55, 0.3, ZC, 'ladrillo', LAD2);

  // brick pillars on the street line
  caja(0, 0.3, 0, 2.55, 0, 0.35, 'ladrillo', LAD);
  caja(10.2, W, 0, 2.75, 0, 0.5, 'ladrillo', LAD);
  caja(10.15, W, 2.75, 2.85, -0.05, 0.55, 'concreto', BLA);

  // lower white canopy over the green gate and part of the white one
  caja(0, 7.2, 2.55, 2.78, -0.25, ZC, 'liso', BLA);
  caja(0, 7.2, 2.5, 2.55, -0.05, 0.15, 'concreto', GRIS);
  caja(5.0, 5.18, 0, 2.55, 0, 0.18, 'metal', REJ);
  caja(7.02, 7.2, 0, 2.55, 3.0, 3.18, 'concreto', BLA);

  // gates
  function porton(a0, a1, y1, hojas, paso, color, travesanos){
    const w = (a1 - a0) / hojas;
    for (let h = 0; h < hojas; h++){
      const b0 = a0 + h * w, b1 = b0 + w;
      caja(b0, b0 + 0.07, 0, y1, 0.05, 0.12, 'metal', color);
      caja(b1 - 0.07, b1, 0, y1, 0.05, 0.12, 'metal', color);
      for (let t = 0; t < travesanos.length; t++){
        caja(b0, b1, travesanos[t], travesanos[t] + 0.06, 0.05, 0.12, 'metal', color);
      }
      const n = Math.round(w / paso);
      for (let i = 1; i < n; i++){
        const x = b0 + i * w / n;
        caja(x - 0.012, x + 0.012, 0.1, y1, 0.07, 0.1, 'metal', color);
      }
    }
  }
  // green mesh gate (left)
  porton(0.3, 5.0, 2.5, 3, 0.11, VER, [0.08, 0.45, 0.85, 1.25, 1.65, 2.05, 2.44]);
  // white barred gate (right)
  porton(5.18, 10.2, 2.4, 3, 0.14, REJ, [0.08, 0.9, 1.65, 2.34]);

  // dark grille above the white gate
  caja(5.18, 10.2, 2.4, 2.45, 0.05, 0.12, 'metal', OSC);
  caja(7.2, 10.2, 3.02, 3.06, 0.05, 0.12, 'metal', OSC);
  for (let i = 0; i <= 24; i++){
    const x = 7.215 + i * (2.97 / 24);
    caja(x - 0.012, x + 0.012, 2.43, 3.06, 0.07, 0.1, 'metal', OSC);
  }

  // razor-wire coil on the canopy edge
  const R = 0.23, SEG = 8;
  caja(0, 7.2, 2.78, 2.81, 0.07, 0.11, 'metal', 0x7d8180);
  for (let k = 0; k < 24; k++){
    const xc = 0.3 + k * 0.28;
    for (let s = 0; s < SEG; s++){
      const t0 = s * 2 * Math.PI / SEG, t1 = (s + 1) * 2 * Math.PI / SEG;
      const xa = xc + R * Math.sin(t0), xb = xc + R * Math.sin(t1);
      const ya = 3.0 - R * Math.cos(t0), yb = 3.0 - R * Math.cos(t1);
      const za = 0.09 + 0.1 * Math.sin(t0), zb = 0.09 + 0.1 * Math.sin(t1);
      cuad([xa, ya, za], [xb, yb, zb], [xb, yb + 0.02, zb], [xa, ya + 0.02, za], 'metal', 0x8b908f);
    }
  }

  // recessed house front
  caja(0.2, W - 0.2, 0.08, 0.5, ZC - 0.05, ZC, 'concreto', 0x8d8a82);
  ventana('frente', 0.7, 3.5, 0.85, 2.35, ZC, {vidrio: VID, marco: REJ, nx: 4, ny: 1});
  caja(0.6, 3.6, 0.75, 0.85, ZC - 0.15, ZC, 'concreto', BLA);
  caja(4.1, 5.1, 0.08, 2.3, ZC - 0.08, ZC, 'liso', 0x5a3b2a);
  ventana('frente', 5.15, 5.65, 0.55, 2.3, ZC, {vidrio: VID, marco: REJ});
  ventana('frente', 6.1, 10.2, 0.7, 2.35, ZC, {vidrio: VID, marco: REJ, nx: 5, ny: 2});
  caja(6.0, 10.3, 0.6, 0.7, ZC - 0.15, ZC, 'concreto', BLA);
  // clerestory between the canopy and the roof slab
  rejilla(0.5, 10.5, 2.84, 3.2, 6, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, ZC, {vidrio: VID, marco: OSC, grosor: 0.05});
  }, {margenX: 0.08, margenY: 0});

  // side party walls: plain render with concrete base
  pano('izq', ZC, ZF, 0, 0.4, -0.0, 'concreto', GRIS);
  pano('der', ZC, ZF, 0, 0.4, W, 'concreto', GRIS);

  // back facade
  ventana('fondo', 0.9, 3.3, 0.9, 2.3, ZF, {vidrio: VID, marco: REJ, nx: 3});
  ventana('fondo', 4.4, 6.6, 0.1, 2.3, ZF, {vidrio: VID, marco: REJ, nx: 2});
  ventana('fondo', 7.7, 10.1, 0.9, 2.3, ZF, {vidrio: VID, marco: REJ, nx: 3});

  // rear patio walls
  caja(0, 0.2, 0, 2.5, ZF, 19, 'ladrillo', LAD2);
  caja(W - 0.2, W, 0, 2.5, ZF, 19, 'ladrillo', LAD2);
  caja(0, W, 0, 2.5, 18.8, 19, 'ladrillo', LAD2);
  caja(0, W, 2.5, 2.58, 18.75, 19, 'concreto', GRIS);
}
