export const medidas = { ancho: 15.5, fondo: 14.9, alto: 14.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0xa98562, L2 = 0x94694a, LP = 0x9c6a4e, OSC = 0x2b2724, VID = 0x3a444b;
  const CUB = 0x77726b, NEG = 0x1c1c1e, CONC = 0x9a9288;
  const H = 12.7, X0 = 0.1, X1 = 15.4, F = 0.6;

  // ---------- main volumes ----------
  caja(X0, 4.5, 0, H, F, 8.8, 'ladrillo', L);
  caja(4.5, 8.5, 0, H, F, 6.3, 'ladrillo', L);
  caja(8.5, 11.9, 0, H, F, 11.3, 'ladrillo', L);

  // right-hand body, with the recessed entrance
  caja(11.9, X1, 0, 1.7, F, 11.3, 'ladrillo', L);
  caja(11.9, 13.1, 1.7, 4.2, F, 11.3, 'ladrillo', L);
  caja(13.1, X1, 1.7, 4.2, 1.3, 11.3, 'ladrillo', L);
  caja(15.25, X1, 1.7, 4.2, F, 1.3, 'ladrillo', L);
  caja(11.9, X1, 4.2, 7.3, F, 11.3, 'ladrillo', L);
  // stepped-back upper floors
  caja(11.9, X1, 7.3, 10, 2.2, 11.3, 'ladrillo', L);
  caja(11.9, X1, 10, H, 3.6, 11.3, 'ladrillo', L);

  // oblique rear volumes
  const muro = (a, b) => cuad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], H, b[1]], [a[0], H, a[1]], 'ladrillo', L);
  const tapa = (a, b, c, d) => cuad([a[0], H, a[1]], [b[0], H, b[1]], [c[0], H, c[1]], [d[0], H, d[1]], 'concreto', CUB);
  const cola = [[0.1, 8.8], [4.6, 13.4], [6.55, 14.85], [6.45, 9.4], [4.5, 9.4], [4.5, 8.8]];
  for (let i = 0; i < 5; i++) muro(cola[i], cola[i + 1]);
  tapa([0.1, 8.8], [4.5, 8.8], [4.5, 9.4], [4.6, 13.4]);
  tapa([4.5, 9.4], [6.45, 9.4], [6.55, 14.85], [4.6, 13.4]);
  muro([8.5, 11.3], [10.6, 12.7]);
  muro([10.6, 12.7], [12.0, 11.3]);
  tapa([8.5, 11.3], [10.6, 12.7], [12.0, 11.3], [10.2, 11.3]);

  // ---------- projecting upper bay ----------
  caja(5.8, 11.4, 7.3, 13.2, 0.25, F, 'ladrillo', L);
  caja(5.75, 11.45, 7.1, 7.3, 0.2, F, 'ladrillo', L2);
  caja(5.75, 11.45, 13.2, 13.28, 0.2, 0.7, 'ladrillo', L2);

  // ---------- roof surfaces and parapets ----------
  techo(X0, 4.5, F, 8.8, H + 0.01, 'concreto', CUB);
  techo(4.5, 8.5, F, 6.3, H + 0.01, 'concreto', CUB);
  techo(8.5, 11.9, F, 11.3, H + 0.01, 'concreto', CUB);
  techo(11.9, X1, 3.6, 11.3, H + 0.01, 'concreto', CUB);
  techo(11.9, X1, F, 2.2, 7.31, 'concreto', LP);
  techo(11.9, X1, 2.2, 3.6, 10.01, 'concreto', LP);
  caja(X0, 5.8, H, 13.2, F, 0.8, 'ladrillo', L);
  caja(11.4, 11.9, H, 13.2, F, 0.8, 'ladrillo', L);
  caja(X0, 0.3, H, 13.2, 0.8, 8.8, 'ladrillo', L);
  caja(11.7, 11.9, H, 13.2, 0.8, 3.6, 'ladrillo', L);
  caja(11.7, X1, H, 13.2, 3.6, 3.8, 'ladrillo', L);
  caja(15.2, X1, H, 13.2, 3.8, 11.3, 'ladrillo', L);
  caja(12.0, 15.2, H, 13.2, 11.1, 11.3, 'ladrillo', L);
  caja(4.5, 8.5, H, 13.2, 6.1, 6.3, 'ladrillo', L);
  caja(X0, 5.75, 13.2, 13.28, 0.55, 0.85, 'ladrillo', L2);

  // terrace parapets and railings
  caja(11.9, X1, 7.3, 7.8, F, 0.8, 'ladrillo', L);
  caja(15.2, X1, 7.3, 7.8, 0.8, 2.2, 'ladrillo', L);
  caja(11.9, X1, 7.8, 7.88, 0.54, 0.84, 'ladrillo', L2);
  baranda('frente', 11.95, 15.35, 7.88, 0.7, {alto: 0.5, color: NEG, cada: 0.2});
  caja(11.9, X1, 10, 10.35, 2.2, 2.4, 'ladrillo', L);
  baranda('frente', 11.95, 15.35, 10.35, 2.3, {alto: 0.6, color: NEG, cada: 0.2});

  // rooftop room with sloping roof
  caja(8.9, 11.3, H, 14.3, 1.6, 5, 'ladrillo', L2);
  inclinado(8.8, 11.4, 14.3, 1.5, 14.85, 3.3, 'metal', 0x5b5048);
  inclinado(8.8, 11.4, 14.85, 3.3, 14.3, 5.1, 'metal', 0x5b5048);
  cuad([8.9, 14.3, 1.6], [8.9, 14.3, 5], [8.9, 14.83, 3.3], [8.9, 14.3, 1.6], 'ladrillo', L2);
  cuad([11.3, 14.3, 1.6], [11.3, 14.3, 5], [11.3, 14.83, 3.3], [11.3, 14.3, 1.6], 'ladrillo', L2);
  ventana('frente', 9.2, 11.0, 13.0, 14.15, 1.6, {vidrio: VID, marco: OSC, nx: 3});

  // ---------- main facade windows ----------
  const vf = (a, b, y0, y1, p, nx, persiana) => {
    ventana('frente', a, b, y0, y1, p, {vidrio: VID, marco: OSC, nx: nx || 2, saliente: 0.05});
    caja(a - 0.08, b + 0.08, y0 - 0.12, y0, p - 0.08, p, 'ladrillo', L2);
    pano('frente', a - 0.08, b + 0.08, y1, y1 + 0.2, p - 0.012, 'ladrillo', L2);
    if (persiana) {
      const n = 9;
      for (let i = 1; i < n; i++) {
        const y = y0 + (y1 - y0) * i / n;
        pano('frente', a + 0.08, b - 0.08, y, y + 0.03, p - 0.045, 'liso', 0x737675);
      }
    }
  };
  // raised ground floor
  vf(1.4, 3.9, 1.95, 4.1, F, 2, false);
  pano('frente', 1.5, 2.6, 2.03, 4.02, F - 0.045, 'liso', 0xaeb2b3); // light curtain
  vf(7.3, 9.9, 1.95, 4.15, F, 2, true);
  // second storey
  vf(1.7, 2.8, 5.1, 6.75, F, 2, false);
  vf(3.7, 5.2, 5.1, 6.75, F, 2, false);
  vf(7.0, 8.45, 5.1, 6.8, F, 2, true);
  vf(9.5, 11.1, 5.1, 6.85, F, 2, true);
  vf(12.8, 14.45, 5.15, 6.9, F, 2, true);
  // third and fourth storeys
  for (let k = 0; k < 2; k++) {
    const y = 7.85 + k * 2.65;
    vf(1.7, 2.8, y, y + 1.65, F, 2, false);
    vf(3.7, 5.2, y, y + 1.65, F, 2, false);
    vf(6.4, 7.8, y, y + 1.65, 0.25, 2, false);
    vf(8.9, 11.0, y, y + 1.65, 0.25, 3, false);
    baranda('frente', 8.9, 11.0, y, 0.2, {alto: 0.65, color: NEG, cada: 0.15});
  }
  ventana('frente', 12.3, 15.0, 7.4, 9.6, 2.2, {vidrio: 0x7d8b93, marco: OSC, nx: 4});
  ventana('frente', 12.3, 15.0, 10.1, 12.3, 3.6, {vidrio: 0x7d8b93, marco: OSC, nx: 4});

  // ---------- entrance ----------
  ventana('frente', 13.12, 15.23, 1.72, 4.15, 1.3, {vidrio: 0x3b2b25, marco: 0x4a3024, nx: 3, grosor: 0.09});
  caja(13.0, X1, 4.2, 4.36, 0.4, F, 'metal', 0x463a32);
  // rust-coloured pipe and conduit beside the entrance
  caja(12.0, 12.08, 4.4, 7.3, 0.53, F, 'metal', 0x7a4a32);
  caja(12.0, 15.3, 4.4, 4.47, 0.53, F, 'metal', 0x4a3a30);
  caja(12.75, 12.9, 3.5, 3.75, 0.45, F, 'metal', OSC);
  // steps
  const N = 8;
  for (let i = 0; i < N; i++) {
    caja(13.1, X1, i * 1.7 / N, (i + 1) * 1.7 / N, -1.4 + i * 0.25, F, 'ladrillo', i % 2 ? LP : 0xa77458);
  }

  // ---------- front brick planter with fence ----------
  caja(X0, 13.1, 0, 1.4, -1.2, F, 'ladrillo', LP);
  caja(X0, 13.1, 1.4, 1.5, -1.25, -0.9, 'ladrillo', 0xb07e62);
  techo(X0, 13.1, -0.9, F, 1.415, 'liso', 0x35452a);
  baranda('frente', 0.15, 13.05, 1.5, -1.08, {alto: 1.45, color: NEG, cada: 0.16});
  for (let i = 0; i < 5; i++) {
    const x = 0.2 + i * 3.18;
    caja(x, x + 0.07, 1.5, 3.05, -1.11, -1.04, 'metal', NEG);
  }
  for (let i = 0; i < 3; i++) {
    const x = 1.6 + i * 4.3;
    pano('frente', x, x + 0.45, 0.22, 0.44, -1.215, 'metal', 0x2a2826);
  }

  // ---------- right side ----------
  const vd = (a, b, y0, y1) => {
    ventana('der', a, b, y0, y1, X1, {vidrio: VID, marco: OSC, nx: 2, ny: 2, saliente: 0.05});
    caja(X1, X1 + 0.07, y0 - 0.12, y0, a - 0.06, b + 0.06, 'ladrillo', L2);
  };
  for (let k = 0; k < 4; k++) {
    const y = 2.45 + k * 2.67;
    vd(4.3, 5.5, y, y + 1.65);
    vd(8.0, 9.2, y, y + 1.65);
  }

  // ---------- left side: largely blank wall with small openings ----------
  for (let k = 0; k < 4; k++) {
    const y = 2.6 + k * 2.67;
    ventana('izq', 5.6, 6.7, y, y + 1.3, X0, {vidrio: VID, marco: OSC, nx: 2, saliente: 0.05});
  }

  // ---------- back and courtyard ----------
  for (let k = 0; k < 4; k++) {
    const y = 2.4 + k * 2.67;
    ventana('fondo', 12.7, 14.6, y, y + 1.6, 11.3, {vidrio: VID, marco: OSC, nx: 3, saliente: 0.05});
    ventana('fondo', 5.4, 7.6, y, y + 1.6, 6.3, {vidrio: VID, marco: OSC, nx: 3, saliente: 0.05});
    ventana('izq', 7.6, 9.2, y, y + 1.6, 8.5, {vidrio: VID, marco: OSC, nx: 2, saliente: 0.05});
  }

  // floor bands on the side and rear faces
  for (let k = 0; k < 3; k++) {
    const y = 4.55 + k * 2.67;
    pano('der', 3.7, 11.3, y, y + 0.16, X1 + 0.012, 'ladrillo', L2);
    pano('fondo', 12.0, X1, y, y + 0.16, 11.312, 'ladrillo', L2);
  }
  // rooftop service box
  caja(1.4, 3.4, H, 14.0, 5.2, 7.4, 'concreto', CONC);
}
