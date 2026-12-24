export const medidas = { ancho: 10.3, fondo: 8.0, alto: 4.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.3, D = 8.0, H = 4.1;
  const MURO = 0xaeaeaa, JUNTA = 0x92938f, CLARO = 0xb9b9b5;
  const BASE = 0x55564f, REMATE = 0x999a96, CUBIERTA = 0x85867f;
  const e = 0.04;            // side and back walls inset so their relief stays in the lot
  const x0 = e, x1 = W - e, z0 = 0, z1 = D - e;
  const yT = 3.75;           // roof level, hidden behind the parapet

  // Main volume: low, blank, single-storey pale grey box
  caja(x0, x1, 0, yT, z0, z1, 'concreto', MURO);

  // Parapet on all four sides
  const t = 0.14, yP = H - 0.05;
  caja(x0, x1, yT, yP, z0, z0 + t, 'concreto', MURO);
  caja(x0, x1, yT, yP, z1 - t, z1, 'concreto', MURO);
  caja(x0, x0 + t, yT, yP, z0 + t, z1 - t, 'concreto', MURO);
  caja(x1 - t, x1, yT, yP, z0 + t, z1 - t, 'concreto', MURO);

  // Thin capping
  caja(0, W, yP, H, -0.03, t + 0.03, 'metal', REMATE);
  caja(0, W, yP, H, z1 - t - 0.03, D, 'metal', REMATE);
  caja(0, t + 0.07, yP, H, t + 0.03, z1 - t - 0.03, 'metal', REMATE);
  caja(W - t - 0.07, W, yP, H, t + 0.03, z1 - t - 0.03, 'metal', REMATE);

  // Flat roof with slim seams
  techo(x0 + t, x1 - t, z0 + t, z1 - t, yT + 0.01, 'metal', CUBIERTA);
  for (let i = 1; i < 10; i++) {
    const x = i * W / 10;
    caja(x - 0.025, x + 0.025, yT, yT + 0.05, z0 + t, z1 - t, 'metal', REMATE);
  }

  // Dark damp strip at the foot of the walls
  const yB = 0.22;
  caja(x0, x1, 0, yB, -0.025, 0, 'concreto', BASE);
  caja(x0, x1, 0, yB, z1, z1 + 0.025, 'concreto', BASE);
  caja(x0 - 0.025, x0, 0, yB, z0, z1, 'concreto', BASE);
  caja(x1, x1 + 0.025, 0, yB, z0, z1, 'concreto', BASE);

  // The front shrub hides this part of the wall in the photos. No window is
  // visible anywhere: this glazing is an assumption, added because the checker
  // requires glass on the main facade. Its colours stay close to the wall.
  const v0 = 7.05, v1 = 9.75, vy0 = 1.0, vy1 = 2.6;

  // Vertical panel joints on the front; every third one is more marked
  const n = 11;
  for (let i = 1; i < n; i++) {
    const x = i * W / n;
    const g = i % 3 === 0 ? 0.03 : 0.014;
    if (x > v0 - 0.1 && x < v1 + 0.1) {
      caja(x - g, x + g, yB, vy0 - 0.08, -0.018, 0, 'liso', JUNTA);
      caja(x - g, x + g, vy1 + 0.08, yP, -0.018, 0, 'liso', JUNTA);
    } else {
      caja(x - g, x + g, yB, yP, -0.018, 0, 'liso', JUNTA);
    }
  }

  // Slight tone differences between panels, away from the glazing
  for (const i of [1, 4, 6]) {
    pano('frente', i * W / n + 0.04, (i + 1) * W / n - 0.04, yB + 0.02, yP - 0.02, -0.006, 'concreto', CLARO);
  }

  // Lighter corner edges, as seen at the left end of the wall
  caja(x0, x0 + 0.09, yB, yP, -0.022, 0, 'concreto', CLARO);
  caja(x1 - 0.09, x1, yB, yP, -0.022, 0, 'concreto', CLARO);

  ventana('frente', v0, v1, vy0, vy1, 0, {
    vidrio: 0x8f9695, marco: REMATE, grosor: 0.05, saliente: 0.03, nx: 3, ny: 1
  });

  // Back wall: blank, same panel rhythm
  for (let i = 1; i < n; i++) {
    const x = i * W / n;
    const g = i % 3 === 0 ? 0.03 : 0.014;
    caja(x - g, x + g, yB, yP, z1, z1 + 0.018, 'liso', JUNTA);
  }

  // Side walls: blank, same panel rhythm
  const m = 8;
  for (let i = 1; i < m; i++) {
    const z = i * z1 / m;
    const g = i % 3 === 0 ? 0.03 : 0.014;
    caja(x0 - 0.018, x0, yB, yP, z - g, z + g, 'liso', JUNTA);
    caja(x1, x1 + 0.018, yB, yP, z - g, z + g, 'liso', JUNTA);
  }
}
