export const medidas = { ancho: 8.3, fondo: 4.0, alto: 5.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 8.3, D = 4.0, H = 5.8;
  const LAD = 0xb9a18a, LAD2 = 0xa8907a, REMATE = 0xcbb8a4;
  const GRIS = 0x8b8b88, ZOC = 0x77746f, MARCO = 0x222427, VID = 0x9ba7a5;
  const R = 0.25;            // depth of the window recess
  const yT = 4.35, yB = 0.15; // window head and sill
  const yR = 5.3;            // roof slab level

  // main volume behind the front wall
  caja(0, W, 0, yR, R, D, 'ladrillo', LAD);

  // front brick wall, with real openings
  caja(0, W, yT, H, 0, R, 'ladrillo', LAD);
  caja(0, W, 0, yB, 0, R, 'concreto', ZOC);
  const piers = [[0, 0.3], [3.4, 4.2], [8.0, W]];
  for (const [a, b] of piers) caja(a, b, yB, yT, 0, R, 'ladrillo', LAD);

  // parapets on the sides and back
  caja(0, 0.2, yR, H, R, D, 'ladrillo', LAD);
  caja(W - 0.2, W, yR, H, R, D, 'ladrillo', LAD);
  caja(0.2, W - 0.2, yR, H, D - 0.2, D, 'ladrillo', LAD);

  // roof surface
  techo(0.2, W - 0.2, R, D - 0.2, yR + 0.02, 'concreto', GRIS);

  // thin coping, flush with the parapet top
  caja(0, W, H - 0.07, H, -0.03, 0, 'concreto', REMATE);
  // subtle brick courses on the upper band
  for (let i = 0; i < 3; i++) {
    const y = yT + 0.33 + i * 0.35;
    pano('frente', 0, W, y, y + 0.025, -0.006, 'ladrillo', LAD2);
  }
  // dark steel lintels
  caja(0.3, 3.4, yT - 0.08, yT, 0.02, R, 'metal', MARCO);
  caja(4.2, 8.0, yT - 0.08, yT, 0.02, R, 'metal', MARCO);

  const op = { vidrio: VID, marco: MARCO, grosor: 0.09, saliente: 0.07 };
  const yW = yT - 0.08;

  // left glazing: two narrow leaves, then two wide panes
  const izq = [0.3, 0.85, 1.4, 2.4, 3.4];
  for (let i = 0; i < izq.length - 1; i++)
    ventana('frente', izq[i], izq[i + 1], yB, yW, R, op);

  // right glazing: four large panes
  const n = 4, a0 = 4.2, paso = (8.0 - 4.2) / n;
  for (let i = 0; i < n; i++)
    ventana('frente', a0 + i * paso, a0 + (i + 1) * paso, yB, yW, R, op);

  // heavier posts between the panes
  for (const x of [1.4, 2.4, a0 + paso, a0 + 2 * paso, a0 + 3 * paso])
    caja(x - 0.06, x + 0.06, yB, yW, R - 0.1, R, 'metal', MARCO);

  // door handles on the central leaves
  const xc = a0 + 2 * paso;
  for (const s of [-1, 1])
    caja(xc + s * 0.11 - 0.02, xc + s * 0.11 + 0.02, 1.0, 1.7, R - 0.12, R, 'metal', 0xb5b8b8);

  // back: service door and high windows (inferred)
  pano('fondo', 0.8, 1.8, 0, 2.3, D - 0.001 + 0.001, 'metal', 0x55585a);
  ventana('fondo', 3.0, 4.6, 2.4, 3.6, D - 0.06, { vidrio: VID, marco: MARCO, saliente: 0.06, nx: 2 });
  ventana('fondo', 5.6, 7.2, 2.4, 3.6, D - 0.06, { vidrio: VID, marco: MARCO, saliente: 0.06, nx: 2 });

  // small rooftop unit, hidden behind the parapet
  caja(5.6, 6.5, yR, yR + 0.42, 2.2, 2.9, 'metal', 0xa9acab);
}
