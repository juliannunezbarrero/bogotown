export const medidas = { ancho: 10.7, fondo: 25.5, alto: 6.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.7, D = 25.5;
  const blanco = 0xe6e7e8, blanco2 = 0xd6d8da, negro = 0x1d1e21, negro2 = 0x2a2b2f;
  const gris = 0x9a9c9e, lama = 0xd3d6da;
  const R = 1.2;      // ground floor recess
  const H1 = 2.5;     // underside of the white band
  const L0 = 3.5, L1 = 4.98, T = 5.5;

  // ---- main volumes ----
  caja(0, W, 0, H1, R, D, 'liso', blanco2);
  caja(0, W, H1, 5.0, 0.3, D, 'liso', blanco);

  // ---- white front frame ----
  caja(0, W, H1, L0, 0, 0.3, 'liso', blanco);
  caja(0, W, L1, T, 0, 0.3, 'liso', blanco);
  caja(0, 0.72, L0, L1, 0, 0.3, 'liso', blanco);
  caja(W - 0.38, W, L0, L1, 0, 0.3, 'liso', blanco);

  // ---- horizontal louvres ----
  const la = 0.72, lb = W - 0.38;
  pano('frente', la, lb, L0, L1, 0.29, 'liso', 0x25272b);
  const n = 10, paso = (L1 - L0) / n;
  for (let i = 0; i < n; i++) {
    const y = L0 + i * paso + 0.03;
    caja(la, lb, y, y + paso * 0.56, 0.1, 0.3, 'metal', lama);
  }
  // vertical supports between slats
  for (let i = 1; i < 6; i++) {
    const x = la + (lb - la) * i / 6;
    caja(x - 0.02, x + 0.02, L0, L1, 0.2, 0.3, 'metal', 0x6d7074);
  }

  // ---- ground floor piers and recess ----
  caja(0, 0.6, 0, H1, 0, R, 'liso', blanco);
  caja(0.6, 0.86, 0, H1, 0.35, R, 'liso', blanco2);
  caja(W - 0.4, W, 0, H1, 0.2, R, 'liso', blanco);
  caja(6.02, 6.26, 0, H1, 0.35, R, 'liso', blanco);
  caja(0.86, W - 0.4, 0, 0.04, 0.3, R, 'concreto', 0xb4b8be);

  // dark head strip above the openings
  caja(0.86, 6.02, 2.22, H1, R - 0.12, R, 'metal', negro);
  caja(6.26, W - 0.4, 2.12, H1, R - 0.12, R, 'metal', negro);

  // left: black panelled door
  caja(0.86, 2.6, 0.04, 2.22, R - 0.1, R, 'metal', negro);
  for (let i = 0; i < 5; i++) {
    const y = 0.12 + i * 0.42;
    caja(0.94, 2.52, y, y + 0.36, R - 0.13, R - 0.1, 'metal', negro2);
  }
  // dark glazed opening and black door leaf
  ventana('frente', 2.6, 3.3, 0.04, 2.22, R - 0.02, {vidrio: 0x23272b, marco: negro, grosor: 0.05});
  caja(3.3, 4.2, 0.04, 2.22, R - 0.1, R, 'metal', negro2);
  caja(3.4, 3.44, 0.9, 1.3, R - 0.16, R - 0.1, 'metal', 0x8a8c8e);

  // central entrance: white jambs and clear glass doors
  caja(4.2, 4.42, 0.04, 2.22, R - 0.2, R, 'liso', blanco);
  ventana('frente', 4.42, 6.02, 0.04, 2.22, R - 0.02, {vidrio: 0xaeb5b4, marco: 0xd0d2d3, grosor: 0.06, nx: 2});
  caja(5.12, 5.15, 0.9, 1.35, R - 0.14, R, 'metal', 0x55585b);
  caja(5.29, 5.32, 0.9, 1.35, R - 0.14, R, 'metal', 0x55585b);

  // right: greenish shop window, then darker window
  ventana('frente', 6.26, 8.3, 0.04, 2.12, R - 0.02, {vidrio: 0x6f8f86, marco: 0x3a4442, grosor: 0.05, nx: 2});
  caja(8.3, 8.42, 0.04, 2.12, R - 0.12, R, 'metal', negro);
  ventana('frente', 8.42, W - 0.4, 0.04, 1.3, R - 0.02, {vidrio: 0x3b4547, marco: negro, grosor: 0.05, nx: 2});
  caja(8.42, W - 0.4, 1.3, 2.12, R - 0.06, R, 'metal', negro);
  for (let i = 0; i < 6; i++) {
    const y = 1.34 + i * 0.13;
    caja(8.42, W - 0.4, y, y + 0.07, R - 0.1, R - 0.06, 'metal', 0x34363a);
  }

  // ---- roof and parapets ----
  techo(0.2, W - 0.2, 0.3, D - 0.2, 5.02, 'concreto', gris);
  caja(0, 0.2, 5.0, 5.4, 0.3, D, 'liso', blanco2);
  caja(W - 0.2, W, 5.0, 5.4, 0.3, D, 'liso', blanco2);
  caja(0.2, W - 0.2, 5.0, 5.4, D - 0.2, D, 'liso', blanco2);
  // low skylights
  for (let i = 0; i < 3; i++) {
    const z = 8 + i * 5;
    caja(3.6, 7.1, 5.0, 5.2, z, z + 1.6, 'metal', 0xb9bcbe);
    techo(3.7, 7.0, z + 0.1, z + 1.5, 5.215, 'vidrio', 0x8fa3a8);
  }

  // black water tank behind the parapet, on the right
  caja(8.5, 9.9, 5.0, 5.4, 2.2, 3.6, 'concreto', 0x8b8c8c);
  const cx = 9.2, cz = 2.9, m = 12;
  const pt = (i, r, y) => {
    const a = 2 * Math.PI * i / m;
    return [cx + r * Math.cos(a), y, cz + r * Math.sin(a)];
  };
  for (let i = 0; i < m; i++) {
    cuad(pt(i, 0.5, 5.4), pt(i + 1, 0.5, 5.4), pt(i + 1, 0.6, 6.12), pt(i, 0.6, 6.12), 'liso', 0x17181a);
    cuad(pt(i, 0.6, 6.12), pt(i + 1, 0.6, 6.12), pt(i + 1, 0.25, 6.28), pt(i, 0.25, 6.28), 'liso', 0x202124);
  }
  caja(cx - 0.22, cx + 0.22, 6.12, 6.35, cz - 0.22, cz + 0.22, 'liso', 0x17181a);

  // ---- back facade ----
  caja(4.6, 5.8, 0, 2.2, D - 0.06, D, 'metal', 0x3a3c40);
  ventana('fondo', 1.2, 3.6, 1.0, 2.2, D - 0.06, {vidrio: 0x56646a, marco: negro2, nx: 3, saliente: 0.05});
  ventana('fondo', 7.0, 9.4, 1.0, 2.2, D - 0.06, {vidrio: 0x56646a, marco: negro2, nx: 3, saliente: 0.05});
  pano('fondo', 1.2, 3.6, 1.0, 2.2, D, 'vidrio', 0x56646a);
  pano('fondo', 7.0, 9.4, 1.0, 2.2, D, 'vidrio', 0x56646a);
  pano('fondo', 1.2, 9.4, 3.6, 4.4, D, 'vidrio', 0x56646a);
}
