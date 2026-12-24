// Note: between the red marks the photos show no conventional building, only a fenced lot:
// blue mesh, corrugated zinc sheets and a low blue cabin with a small pane.
// That is what is modelled here. The back and the right side are inferred.
export const medidas = { ancho: 4.2, fondo: 8.3, alto: 2.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 4.2, D = 8.3;
  const AZUL = 0x24406f, AZUL_OSC = 0x1a2f55, MALLA = 0x2a6488, MALLA_OSC = 0x1f4f70;
  const ZINC = 0x9a9b98, ZINC_CLARO = 0xb0b0ab, OXIDO = 0x857567, POSTE = 0x5f5448;

  // Lot floor, ties the whole enclosure together
  caja(0, W, 0, 0.08, 0, D, 'concreto', 0xa58f72);

  // Blue cabin at the right end of the front
  const cx0 = 2.4, cx1 = 4.14, cz0 = 0.12, cz1 = 1.7, ch = 1.75;
  caja(cx0, cx1, 0.08, ch, cz0, cz1, 'metal', AZUL);
  caja(cx0 - 0.04, W, ch, ch + 0.07, cz0 - 0.06, cz1 + 0.05, 'metal', AZUL_OSC);
  caja(cx0, cx1, 0.08, 0.2, cz0 - 0.03, cz0, 'metal', AZUL_OSC);
  caja(cx0, cx0 + 0.06, 0.2, ch, cz0 - 0.03, cz0, 'metal', AZUL_OSC);
  caja(cx1 - 0.06, cx1, 0.2, ch, cz0 - 0.03, cz0, 'metal', AZUL_OSC);
  // Small pane with a pale frame
  ventana('frente', 2.78, 3.76, 0.92, 1.47, cz0,
    {vidrio: 0x59636a, marco: 0xc2c4c0, grosor: 0.07, saliente: 0.05, nx: 2, ny: 1});
  // Panel joints on the front
  caja(cx0 + 0.06, cx1 - 0.06, 0.72, 0.75, cz0 - 0.015, cz0, 'metal', AZUL_OSC);
  // Cabin back door
  pano('fondo', 2.85, 3.65, 0.1, 1.62, cz1 + 0.01, 'metal', AZUL_OSC);

  // Sagging blue mesh along the front
  const xs = [0.04, 0.45, 0.9, 1.35, 1.8, 2.36];
  const hs = [2.05, 1.8, 1.62, 1.56, 1.66, 1.98];
  const zs = [0.08, 0.13, 0.08, 0.14, 0.09, 0.1];
  for (let i = 0; i < xs.length - 1; i++) {
    cuad([xs[i], 0.06, zs[i]], [xs[i + 1], 0.06, zs[i + 1]],
         [xs[i + 1], hs[i + 1], zs[i + 1]], [xs[i], hs[i], zs[i]],
         'liso', i % 2 ? MALLA_OSC : MALLA);
    // Darker folded top hem
    cuad([xs[i], hs[i] - 0.09, zs[i] - 0.012], [xs[i + 1], hs[i + 1] - 0.09, zs[i + 1] - 0.012],
         [xs[i + 1], hs[i + 1], zs[i + 1] - 0.012], [xs[i], hs[i], zs[i] - 0.012],
         'liso', AZUL_OSC);
  }
  // Front posts
  caja(0, 0.08, 0, 2.3, 0.04, 0.12, 'liso', POSTE);
  caja(1.31, 1.39, 0, 1.62, 0.14, 0.22, 'liso', POSTE);
  caja(2.32, 2.4, 0, 2.2, 0.08, 0.16, 'metal', AZUL_OSC);

  // Corrugated zinc sheets on both sides
  const lado = (izq, z0) => {
    const n = Math.round((D - z0) / 0.83), paso = (D - z0) / n;
    const a = izq ? 0.03 : W - 0.07, b = izq ? 0.07 : W - 0.03;
    for (let i = 0; i < n; i++) {
      const za = z0 + i * paso, zb = za + paso;
      const h = 1.88 + ((i * 3) % 4) * 0.05;
      const col = i % 4 === 2 ? OXIDO : (i % 2 ? ZINC : ZINC_CLARO);
      caja(a, b, 0.05, h, za, zb, 'metal', col);
      for (let k = 0; k < 4; k++) {
        const zc = za + (k + 0.5) * paso / 4;
        if (izq) caja(0, 0.03, 0.05, h, zc - 0.035, zc + 0.035, 'metal', col);
        else caja(W - 0.03, W, 0.05, h, zc - 0.035, zc + 0.035, 'metal', col);
      }
      // Inner post at every other joint
      if (i % 2 === 0) {
        if (izq) caja(0.07, 0.15, 0, 2.12, za, za + 0.08, 'liso', POSTE);
        else caja(W - 0.15, W - 0.07, 0, 2.12, za, za + 0.08, 'liso', POSTE);
      }
    }
    // Inner rail
    if (izq) caja(0.07, 0.12, 1.4, 1.48, z0, D, 'liso', POSTE);
    else caja(W - 0.12, W - 0.07, 1.4, 1.48, z0, D, 'liso', POSTE);
  };
  lado(true, 0.12);
  lado(false, 1.7);

  // Corrugated back fence
  for (let i = 0; i < 5; i++) {
    const xa = i * W / 5, xb = xa + W / 5;
    const h = 1.9 + (i % 3) * 0.05;
    const col = i === 3 ? OXIDO : (i % 2 ? ZINC : ZINC_CLARO);
    caja(xa, xb, 0.05, h, D - 0.07, D - 0.03, 'metal', col);
    for (let k = 0; k < 4; k++) {
      const xc = xa + (k + 0.5) * W / 20;
      caja(xc - 0.035, xc + 0.035, 0.05, h, D - 0.03, D, 'metal', col);
    }
  }
  caja(0.07, W - 0.07, 1.4, 1.48, D - 0.12, D - 0.07, 'liso', POSTE);
}
