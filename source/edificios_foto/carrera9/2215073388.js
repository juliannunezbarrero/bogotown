export const medidas = { ancho: 11.0, fondo: 15.6, alto: 4.85 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 11.0, D = 15.6, X0 = 0.08, H = 4.15, HR = 3.65, T = 0.25;
  const GRIS = 0x73757c, LADO = 0x918c84, OSC = 0x5d5f66, VERDE = 0x7f8450, VERDE2 = 0x697042;
  const NEGRO = 0x1c1f20, CLARO = 0xa3a5a9;

  // main volume, behind the front wall
  caja(X0, W, 0, HR, T, D, 'concreto', LADO);

  // front wall, built around the gate and door openings
  const g0 = 0.4, g1 = 2.3, gH = 2.65;
  const d0 = 8.85, d1 = 10.15, dH = 2.45;
  caja(X0, g0, 0, H, 0, T, 'concreto', GRIS);
  caja(g0, g1, gH, H, 0, T, 'concreto', GRIS);
  caja(g1, d0, 0, H, 0, T, 'concreto', GRIS);
  caja(d0, d1, dH, H, 0, T, 'concreto', GRIS);
  caja(d1, W, 0, H, 0, T, 'concreto', GRIS);

  // side and back parapets
  caja(X0, X0 + 0.18, HR, H, T, D, 'concreto', LADO);
  caja(W - 0.18, W, HR, H, T, D, 'concreto', LADO);
  caja(X0 + 0.18, W - 0.18, HR, H, D - 0.18, D, 'concreto', LADO);

  // thin weathered coping
  caja(X0 - 0.03, W, H, H + 0.04, -0.03, T, 'concreto', 0x85827d);
  caja(X0 - 0.03, X0 + 0.2, H, H + 0.04, T, D, 'concreto', 0x7d7972);
  caja(W - 0.2, W, H, H + 0.04, T, D, 'concreto', 0x7d7972);
  caja(X0 + 0.2, W - 0.2, H, H + 0.04, D - 0.2, D, 'concreto', 0x7d7972);

  // low sheet roof hidden by the parapets
  techo(X0 + 0.18, W - 0.18, T, D - 0.18, HR + 0.01, 'concreto', 0x77756f);
  inclinado(X0 + 0.18, W - 0.18, HR + 0.03, T, HR + 0.38, D - 0.18, 'metal', 0x8b8c8a);
  for (let i = 1; i < 14; i++) {
    const x = X0 + 0.18 + i * 0.76;
    inclinado(x, x + 0.07, HR + 0.05, T, HR + 0.4, D - 0.18, 'metal', 0x6f706e);
  }

  // sheet-metal leaf with ribs and frame
  function hoja(a0, a1, y0, y1, z0, z1) {
    caja(a0, a1, y0, y1, z0, z1, 'metal', VERDE);
    const n = Math.max(3, Math.round((a1 - a0) / 0.2));
    for (let i = 0; i <= n; i++) {
      const x = a0 + (a1 - a0 - 0.03) * i / n;
      caja(x, x + 0.03, y0, y1, z0 - 0.025, z0, 'metal', VERDE2);
    }
    caja(a0, a1, y1 - 0.06, y1, z0 - 0.03, z0, 'metal', VERDE2);
    caja(a0, a1, y0, y0 + 0.06, z0 - 0.03, z0, 'metal', VERDE2);
  }

  // vehicle gate: one leaf closed, one folded open against the wall
  hoja(g0, 1.3, 0.04, gH, 0.08, 0.14);
  pano('frente', 1.3, g1, 0, gH, T - 0.02, 'vidrio', NEGRO);
  caja(g0, g1, gH - 0.07, gH, 0.03, 0.2, 'metal', VERDE2);
  caja(g1 - 0.06, g1, 0, gH, 0.03, 0.2, 'metal', VERDE2);
  hoja(g1, 3.25, 0.06, gH, -0.08, 0);

  // double pedestrian door
  const dm = (d0 + d1) / 2;
  hoja(d0 + 0.05, dm - 0.01, 0.05, dH - 0.05, 0.1, 0.16);
  hoja(dm + 0.01, d1 - 0.05, 0.05, dH - 0.05, 0.1, 0.16);
  caja(d0, d0 + 0.05, 0, dH, 0.02, T, 'metal', VERDE2);
  caja(d1 - 0.05, d1, 0, dH, 0.02, T, 'metal', VERDE2);
  caja(d0, d1, dH - 0.05, dH, 0.02, T, 'metal', VERDE2);
  caja(d0, d1, 0, 0.05, 0, T, 'concreto', 0x8a8780);
  caja(dm + 0.05, dm + 0.09, 1.0, 1.2, 0.04, 0.1, 'metal', 0x2e2e2c);

  // narrow white louvred window beside the door
  ventana('frente', 10.24, 10.86, 0.85, 2.25, 0, {vidrio: 0x7d8a90, marco: 0xe4e4e0, grosor: 0.06, saliente: 0.06, nx: 1, ny: 1});
  for (let i = 0; i < 9; i++) {
    const y = 0.96 + i * 0.138;
    caja(10.29, 10.81, y, y + 0.05, -0.05, 0, 'metal', 0xdadbd8);
  }

  // stains, damp base and whitewashed patches
  pano('frente', 3.25, d0, 0, 0.32, -0.006, 'concreto', OSC);
  pano('frente', d1, W, 0, 0.32, -0.006, 'concreto', OSC);
  pano('frente', 5.7, 8.6, 1.28, 1.44, -0.012, 'liso', 0xb9babb);
  pano('frente', 6.9, 8.3, 1.44, 2.35, -0.008, 'concreto', CLARO);
  pano('frente', 5.8, 6.8, 0.6, 1.28, -0.008, 'concreto', 0x85868b);
  pano('frente', 7.1, 8.4, 0.55, 1.28, -0.008, 'concreto', 0x8e9094);
  pano('frente', 5.95, 6.4, 1.5, 2.2, -0.008, 'concreto', 0x75605b);

  // faded blue graffiti
  function trazo(xa, ya, xb, yb) {
    const dx = xb - xa, dy = yb - ya, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * 0.022, ny = dx / l * 0.022, z = -0.014;
    cuad([xa - nx, ya - ny, z], [xb - nx, yb - ny, z], [xb + nx, yb + ny, z], [xa + nx, ya + ny, z], 'liso', 0x4b5c78);
  }
  trazo(3.55, 1.0, 3.75, 1.9);
  trazo(3.75, 1.9, 3.95, 1.0);
  trazo(3.62, 1.35, 3.9, 1.35);
  trazo(4.1, 1.0, 4.1, 1.8);
  trazo(4.1, 1.8, 4.4, 1.6);
  trazo(4.4, 1.6, 4.1, 1.4);
  trazo(4.55, 1.05, 4.75, 1.85);
  trazo(4.75, 1.85, 5.0, 1.05);

  // service conduits and cable at the right end
  caja(10.38, 10.43, 2.85, 4.85, -0.06, 0, 'metal', 0x9a9c9e);
  caja(10.52, 10.57, 2.65, 4.75, -0.06, 0, 'metal', 0x8b8d90);
  caja(10.34, 10.61, 3.7, 3.74, -0.07, 0, 'metal', 0x55575a);
  caja(10.34, 10.61, 3.0, 3.04, -0.07, 0, 'metal', 0x55575a);

  // left side: long blank rendered wall with one small dark vent near the front
  pano('izq', 0, T, 0, H, X0 - 0.005, 'concreto', LADO);
  pano('izq', T, D, 0, 0.3, X0 - 0.008, 'concreto', 0x7b766e);
  caja(0.02, X0, 1.65, 2.0, 0.9, 1.45, 'metal', 0x24262a);
  for (let i = 0; i < 3; i++) {
    caja(0.005, 0.02, 1.7 + i * 0.1, 1.74 + i * 0.1, 0.93, 1.42, 'metal', 0x3b3e42);
  }
}
