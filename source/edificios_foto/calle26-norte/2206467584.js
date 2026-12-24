export const medidas = { ancho: 44.4, fondo: 40.8, alto: 17.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 44.4, D = 40.8, H = 12.6, R = 11.35, S = 0.6;
  const gris = 0x77766e, aleta = 0x85847b, oscuro = 0x55564f, marco = 0x4b4f4f;
  const vidrios = [0x9fb4c0, 0x8ea6b5, 0xb4c3c9, 0x7d97a8, 0xa9bdc4];
  const pisos = [[0.35, 3.55], [4.1, 7.3], [7.85, 11.3]];
  const tono = (i, j) => vidrios[(i * 7 + j * 3 + ((i * i) % 4)) % 5];

  // Main volume, set back behind the fins
  caja(S, W - S, 0, 12.0, S, D - S, 'concreto', oscuro);
  techo(0.9, W - 0.9, 0.9, D - 0.9, 12.02, 'concreto', 0x8b8a83);

  // Deep parapet, flush with the front of the fins
  caja(0, W, R, H, 0, 0.95, 'concreto', gris);
  caja(0, W, R, H, D - 0.95, D, 'concreto', gris);
  caja(0, 0.95, R, H, 0.95, D - 0.95, 'concreto', gris);
  caja(W - 0.95, W, R, H, 0.95, D - 0.95, 'concreto', gris);
  // Metal coping
  caja(0, W, H, H + 0.06, 0, 0.98, 'metal', 0x8d8d86);
  caja(0, W, H, H + 0.06, D - 0.98, D, 'metal', 0x8d8d86);
  caja(0, 0.98, H, H + 0.06, 0.98, D - 0.98, 'metal', 0x8d8d86);
  caja(W - 0.98, W, H, H + 0.06, 0.98, D - 0.98, 'metal', 0x8d8d86);

  // Base plinth
  caja(0.1, 19.8, 0, 0.3, 0.1, S, 'concreto', gris);
  caja(24.6, W - 0.1, 0, 0.3, 0.1, S, 'concreto', gris);
  caja(0.1, W - 0.1, 0, 0.3, D - S, D - 0.1, 'concreto', gris);
  caja(0.1, S, 0, 0.3, S, D - S, 'concreto', gris);
  caja(W - S, W - 0.1, 0, 0.3, S, D - S, 'concreto', gris);

  // Recessed floor edges between glazed storeys
  for (const y of [3.6, 7.35]) {
    caja(0.45, W - 0.45, y, y + 0.45, 0.45, S, 'metal', 0x656b6b);
    caja(0.45, W - 0.45, y, y + 0.45, D - S, D - 0.45, 'metal', 0x656b6b);
    caja(0.45, S, y, y + 0.45, S, D - S, 'metal', 0x656b6b);
    caja(W - S, W - 0.45, y, y + 0.45, S, D - S, 'metal', 0x656b6b);
  }

  // Front and back: 38 narrow bays between vertical fins
  const N = 38, paso = W / N, f = 0.15;
  for (let i = 0; i <= N; i++) {
    const c = i * paso;
    const x0 = Math.max(0, c - f), x1 = Math.min(W, c + f);
    const y0 = (i >= 18 && i <= 20) ? 3.1 : 0;
    caja(x0, x1, y0, R, 0.04, S, 'concreto', aleta);
    caja(x0, x1, 0, R, D - S, D - 0.04, 'concreto', aleta);
  }
  for (let i = 0; i < N; i++) {
    const a0 = Math.max(S + 0.02, i * paso + f), a1 = Math.min(W - S - 0.02, (i + 1) * paso - f);
    for (let j = 0; j < 3; j++) {
      const y0 = pisos[j][0], y1 = pisos[j][1];
      if (!(j === 0 && i >= 17 && i <= 20)) {
        ventana('frente', a0, a1, y0, y1, S - 0.02, {
          vidrio: tono(i, j), marco: marco, grosor: 0.05, saliente: 0.05
        });
      }
      pano('fondo', a0, a1, y0, y1, D - S + 0.02, 'vidrio', tono(i + 2, j));
    }
  }

  // Sides: same rhythm
  const M = 35, pz = D / M;
  for (let i = 1; i < M; i++) {
    const c = i * pz;
    caja(0.04, S, 0, R, c - f, c + f, 'concreto', aleta);
    caja(W - S, W - 0.04, 0, R, c - f, c + f, 'concreto', aleta);
  }
  for (let i = 0; i < M; i++) {
    const a0 = Math.max(S + 0.02, i * pz + f), a1 = Math.min(D - S - 0.02, (i + 1) * pz - f);
    for (let j = 0; j < 3; j++) {
      const y0 = pisos[j][0], y1 = pisos[j][1];
      pano('izq', a0, a1, y0, y1, S - 0.02, 'vidrio', tono(i + 1, j));
      pano('der', a0, a1, y0, y1, W - S + 0.02, 'vidrio', tono(i + 3, j));
    }
  }

  // Main entrance, inferred behind the vegetation
  const e0 = 17 * paso + f, e1 = 21 * paso - f, ew = (e1 - e0) / 4;
  for (let i = 0; i < 4; i++) {
    ventana('frente', e0 + i * ew, e0 + (i + 1) * ew, 0.05, 2.95, S - 0.02, {
      vidrio: 0x718a98, marco: 0x3d4141, grosor: 0.06, saliente: 0.06
    });
  }
  for (const x of [e0 + 2 * ew - 0.14, e0 + 2 * ew + 0.09]) {
    caja(x, x + 0.05, 0.9, 1.9, 0.46, S, 'metal', 0xc0c3c2);
  }
  caja(e0 - 0.3, e1 + 0.3, 3.0, 3.25, -1.2, S, 'metal', 0x686a66);

  // Teleperformance sign and magenta logo on the parapet
  aviso('frente', 35.75, 41.2, 11.75, 12.45, -0.02, 'Teleperformance', { fondo: gris, tinta: 0xffffff });
  cuad([35.05, 12.05, -0.03], [35.3, 11.8, -0.03], [35.6, 12.1, -0.03], [35.35, 12.35, -0.03], 'liso', 0xb52b72);
  cuad([35.25, 12.0, -0.04], [35.4, 11.85, -0.04], [35.7, 12.15, -0.04], [35.55, 12.3, -0.04], 'liso', 0x70406f);

  // Mobile-phone antennas near the front edge
  const ax = 33.3, az = 1.8;
  caja(ax - 0.5, ax + 0.5, 12.0, 12.2, az - 0.5, az + 0.5, 'concreto', 0x8b8a83);
  caja(ax - 0.07, ax + 0.07, 12.2, 15.2, az - 0.07, az + 0.07, 'metal', 0xa5a8a8);
  caja(ax - 0.02, ax + 0.02, 15.2, 17.4, az - 0.02, az + 0.02, 'metal', 0x9a9d9e);
  caja(ax - 1.0, ax + 1.0, 13.45, 13.53, az - 0.04, az + 0.04, 'metal', 0x999c9c);
  caja(ax - 1.0, ax + 1.0, 14.5, 14.58, az - 0.04, az + 0.04, 'metal', 0x999c9c);
  caja(ax - 0.04, ax + 0.04, 13.8, 13.88, az, az + 0.9, 'metal', 0x999c9c);
  caja(ax - 1.12, ax - 0.88, 13.3, 15.0, az - 0.12, az + 0.12, 'liso', 0xc5c8c8);
  caja(ax + 0.88, ax + 1.12, 13.3, 15.0, az - 0.12, az + 0.12, 'liso', 0xc5c8c8);
  caja(ax - 0.12, ax + 0.12, 13.2, 14.8, az + 0.8, az + 1.04, 'liso', 0xc5c8c8);
  caja(ax - 0.32, ax - 0.07, 13.0, 13.45, az - 0.1, az + 0.1, 'liso', 0xb0b4b4);

  // Low rooftop equipment visible behind the sign
  caja(36.8, 38.8, 12.0, 13.05, 1.7, 3.2, 'metal', 0x91938f);
  for (let i = 0; i < 4; i++) {
    pano('frente', 36.9, 38.7, 12.68 + i * 0.09, 12.72 + i * 0.09, 1.68, 'metal', 0x565a59);
  }

  // Inferred roof services, set far enough back to stay hidden from the street
  caja(18, 26, 12.0, 14.2, 25, 31, 'concreto', 0x7f7e76);
  techo(17.98, 26.02, 24.98, 31.02, 14.22, 'concreto', 0x969590);
  pano('frente', 19, 20, 12.05, 14.0, 24.98, 'metal', 0x565a59);
  for (let i = 0; i < 3; i++) {
    const x = 7 + i * 3;
    caja(x, x + 2, 12.0, 13.2, 27, 29, 'metal', 0xa0a29d);
    techo(x + 0.35, x + 1.65, 27.35, 28.65, 13.22, 'metal', 0x4c5050);
  }
}
