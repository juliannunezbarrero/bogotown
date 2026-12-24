export const medidas = { ancho: 19.0, fondo: 28.4, alto: 33.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd6d6d3, PANEL = 0xc6ccd1, BANDA = 0xc4c6c9, JUNTA = 0x9b9d9e;
  const SOFITO = 0x8d8e8d, OSCURO = 0x3b3f43, LAMA = 0x62676c, VIDRIO = 0x3a4856, MARCO = 0x80868b;
  const H = 32;
  const bajo = (x0, x1, y, z0, z1, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // ---------- Main volumes ----------
  caja(0.1, 18.9, 0, 31.2, 2.0, 27.1, 'liso', PANEL);
  caja(1.4, 17.6, 0, 31.2, 27.1, 28.2, 'liso', PANEL);

  // Roof and parapets
  techo(0.3, 18.7, 2.2, 27.0, 31.23, 'concreto', 0x8f8f8b);
  caja(0.1, 0.35, 31.2, H, 2.0, 27.1, 'liso', BLANCO);
  caja(18.65, 18.9, 31.2, H, 2.0, 27.1, 'liso', BLANCO);
  caja(0.1, 18.9, 31.2, H, 26.85, 27.1, 'liso', BLANCO);
  caja(1.4, 17.6, 31.2, H, 27.95, 28.2, 'liso', BLANCO);
  caja(6.2, 12.8, 31.2, 33.5, 11, 17.5, 'concreto', 0xb9bab8);
  techo(6.1, 12.9, 10.9, 17.6, 33.55, 'concreto', 0x858682);
  pano('frente', 8.9, 9.9, 31.25, 33.2, 10.98, 'metal', 0x6a6f73);
  caja(3, 5, 31.2, 32.4, 19, 21.5, 'metal', 0x9a9fa2);
  caja(14, 16, 31.2, 32.4, 19, 21.5, 'metal', 0x9a9fa2);

  // ---------- Outer strips, louvre slots and projecting piers ----------
  caja(0.1, 0.85, 0, H, 1.45, 2.0, 'liso', BLANCO);
  caja(18.15, 18.9, 0, H, 1.45, 2.0, 'liso', BLANCO);
  caja(17.55, 18.15, 0, 3.2, 1.45, 2.0, 'liso', BLANCO);
  caja(0.85, 1.35, 3.2, H - 0.3, 1.65, 2.0, 'metal', OSCURO);
  caja(17.65, 18.15, 3.2, H - 0.3, 1.65, 2.0, 'metal', OSCURO);
  bajo(0.85, 1.35, 3.2, 1.45, 2.0, SOFITO);
  caja(1.35, 2.2, 3.2, H, 0.03, 2.0, 'liso', BLANCO);
  caja(16.8, 17.65, 3.2, H, 0.03, 2.0, 'liso', BLANCO);
  bajo(1.35, 2.2, 3.2, 0.03, 2.0, SOFITO);
  bajo(16.8, 17.65, 3.2, 0.03, 2.0, SOFITO);
  pano('izq', 0.2, 1.65, 3.3, H - 0.3, 1.34, 'metal', OSCURO);
  pano('der', 0.2, 1.65, 3.3, H - 0.3, 17.66, 'metal', OSCURO);
  for (let i = 0; i < 94; i++) {
    const y = 3.35 + i * 0.3;
    caja(0.85, 1.35, y, y + 0.13, 1.5, 1.65, 'metal', LAMA);
    caja(17.65, 18.15, y, y + 0.13, 1.5, 1.65, 'metal', LAMA);
    caja(1.305, 1.35, y, y + 0.13, 0.2, 1.5, 'metal', LAMA);
    caja(17.65, 17.695, y, y + 0.13, 0.2, 1.5, 'metal', LAMA);
  }
  // Cladding joints on piers and strips
  for (let i = 1; i < 34; i++) {
    const y = 3.2 + i * 0.85;
    if (y > H - 0.2) break;
    pano('frente', 1.35, 2.2, y, y + 0.025, 0.02, 'liso', JUNTA);
    pano('frente', 16.8, 17.65, y, y + 0.025, 0.02, 'liso', JUNTA);
    pano('der', 0.03, 2.0, y, y + 0.025, 2.21, 'liso', JUNTA);
    pano('izq', 0.03, 2.0, y, y + 0.025, 16.79, 'liso', JUNTA);
  }
  for (let i = 1; i < 37; i++) {
    const y = i * 0.85;
    pano('frente', 0.1, 0.85, y, y + 0.025, 1.44, 'liso', JUNTA);
    pano('frente', y < 3.2 ? 17.55 : 18.15, 18.9, y, y + 0.025, 1.44, 'liso', JUNTA);
  }

  // ---------- Typical floors 3 to 9 ----------
  const X0 = 2.2, W = 14.6;
  const cortes = [0, 0.03, 0.243, 0.273, 0.5, 0.727, 0.757, 0.97, 1];
  const banda = (x0, x1, y0, y1, z) => {
    caja(x0, x1, y0, y1, z, 2.0, 'liso', BANDA);
    bajo(x0, x1, y0, z, 2.0, SOFITO);
  };
  for (let k = 0; k < 7; k++) {
    const b = 7.6 + k * 3.4;
    for (let i = 0; i < 8; i++) {
      ventana('frente', X0 + W * cortes[i], X0 + W * cortes[i + 1], b + 0.02, b + 2.45, 2.0,
        { vidrio: VIDRIO, marco: MARCO, grosor: 0.06, saliente: 0.07 });
    }
    pano('frente', X0, X0 + W, b + 2.45, b + 2.5, 1.97, 'metal', 0x4b4f53);
    const y0 = k === 6 ? 30.6 : b + 2.5;
    const y1 = k === 6 ? 31.9 : b + 3.4;
    banda(X0, X0 + W, y0, y1, 0.75);
    for (let j = 1; j < 8; j++) {
      const x = X0 + W * j / 8;
      pano('frente', x, x + 0.025, y0, y1, 0.74, 'liso', JUNTA);
    }
  }
  aviso('frente', 11.4, 16.2, 30.75, 31.75, 0.72, 'fangelo', { fondo: BANDA, tinta: 0x25282b });

  // ---------- Second floor, either side of the portal ----------
  banda(2.2, 4.9, 6.7, 7.6, 1.0);
  banda(13.8, 16.8, 6.7, 7.6, 1.0);
  banda(2.2, 4.9, 3.2, 4.4, 1.15);
  banda(13.8, 16.8, 3.2, 4.4, 1.15);
  const v2 = { vidrio: VIDRIO, marco: MARCO, grosor: 0.06, saliente: 0.07 };
  ventana('frente', 2.2, 2.65, 4.42, 6.68, 2.0, v2);
  ventana('frente', 2.65, 4.9, 4.42, 6.68, 2.0, v2);
  ventana('frente', 13.8, 16.35, 4.42, 6.68, 2.0, v2);
  ventana('frente', 16.35, 16.8, 4.42, 6.68, 2.0, v2);

  // ---------- Garage gates ----------
  const porton = (x0, x1) => {
    caja(x0, x1, 0, 3.2, 1.75, 2.0, 'metal', 0x2f3236);
    for (let i = 0; i < 15; i++) {
      const y = 0.15 + i * 0.185;
      caja(x0 + 0.08, x1 - 0.08, y, y + 0.11, 1.69, 1.75, 'metal', 0x565a5f);
    }
    caja(x0, x0 + 0.08, 0, 3.0, 1.65, 1.75, 'metal', 0x85898c);
    caja(x1 - 0.08, x1, 0, 3.0, 1.65, 1.75, 'metal', 0x85898c);
    const m = (x0 + x1) / 2;
    caja(m - 0.04, m + 0.04, 0, 2.93, 1.66, 1.75, 'metal', 0x6d7175);
    pano('frente', m - 0.2, m + 0.2, 1.4, 1.7, 1.64, 'liso', 0xe4e6e6);
  };
  porton(0.85, 4.9);
  porton(13.8, 16.1);
  caja(1.95, 3.85, 2.93, 3.15, 1.6, 1.75, 'liso', 0xc8693a);
  aviso('frente', 1.95, 3.85, 2.93, 3.15, 1.58, 'PROPIETARIOS', { fondo: 0xc8693a, tinta: 0xffffff });
  caja(13.9, 15.75, 2.93, 3.15, 1.6, 1.75, 'liso', 0xc8693a);
  aviso('frente', 13.9, 15.75, 2.93, 3.15, 1.58, 'VISITANTES', { fondo: 0xc8693a, tinta: 0xffffff });
  // White service door on the right
  caja(16.1, 17.55, 0, 3.2, 1.75, 2.0, 'liso', 0xcfcfcb);
  pano('frente', 16.3, 17.4, 0.05, 2.45, 1.73, 'liso', 0xdcdcd8);
  for (let i = 1; i < 9; i++)
    pano('frente', 16.3, 17.4, i * 0.27, i * 0.27 + 0.02, 1.72, 'liso', 0xaaaba9);
  bajo(17.55, 18.15, 3.2, 1.45, 2.0, SOFITO);

  // ---------- Travertine portal ----------
  const PX0 = 4.9, PX1 = 13.8, IX0 = 5.7, IX1 = 13.0, PT = 7.72, PD = 6.4;
  caja(PX0, IX0, 0, PT, 0.03, 2.0, 'liso', 0xb7965f);
  caja(IX1, PX1, 0, PT, 0.03, 2.0, 'liso', 0xb7965f);
  caja(IX0, IX1, PD, PT, 0.03, 2.0, 'liso', 0xb7965f);
  bajo(IX0, IX1, PD, 0.03, 1.5, 0x8d6c41);
  const tonos = [0xb99a68, 0xc3a678, 0xa98350, 0xcbb48c, 0xb08d5b, 0xbf9c62, 0x9f7a4a];
  const piedra = (cara, a0, a1, y0, y1, p, nx, ny, s) => {
    const da = (a1 - a0) / nx, dy = (y1 - y0) / ny;
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const t = (i * 5 + j * 3 + ((i * i * 3 + j * j * 5 + i * j + s) % 11)) % 7;
      pano(cara, a0 + i * da + 0.004, a0 + (i + 1) * da - 0.004,
        y0 + j * dy + 0.004, y0 + (j + 1) * dy - 0.004, p, 'liso', tonos[t]);
    }
  };
  piedra('frente', PX0, IX0, 0, PD, 0.015, 2, 20, 1);
  piedra('frente', IX1, PX1, 0, PD, 0.015, 2, 20, 4);
  piedra('frente', PX0, PX1, PD, PT, 0.015, 20, 4, 2);
  piedra('der', 0.03, 1.5, 0, PD, IX0 + 0.015, 3, 20, 3);
  piedra('izq', 0.03, 1.5, 0, PD, IX1 - 0.015, 3, 20, 6);
  piedra('izq', 0.03, 1.7, 0, PT, PX0 - 0.015, 3, 24, 5);
  piedra('der', 0.03, 1.7, 0, PT, PX1 + 0.015, 3, 24, 7);

  // Recessed entrance glazing
  caja(IX0, IX1, 0, PD, 1.55, 2.0, 'liso', 0x3c4144);
  const e = [IX0, IX0 + 2.6, IX0 + 4.7, IX1];
  for (let i = 0; i < 3; i++) {
    ventana('frente', e[i], e[i + 1], 2.87, PD, 1.55,
      { vidrio: 0x4b5753, marco: 0x8b9092, grosor: 0.04, saliente: 0.05 });
    ventana('frente', e[i], e[i + 1], 0.03, 2.45, 1.55,
      { vidrio: 0x46504f, marco: 0x8b9092, grosor: 0.05, saliente: 0.05 });
  }
  caja(IX0, IX1, 2.45, 2.87, 1.38, 1.55, 'metal', 0xaeb2b5);
  aviso('frente', 8.75, 10.15, 2.5, 2.82, 1.36, '88-21', { fondo: 0xaeb2b5, tinta: 0x1d1f21 });

  // ---------- Side facades: blank panelled walls ----------
  for (const [cara, p, q] of [['izq', 0.09, 0.08], ['der', 18.91, 18.92]]) {
    pano(cara, 2.0, 27.1, 0, 3.6, p, 'concreto', 0xd2d2ce);
    for (let i = 0; i < 17; i++) {
      const y = 3.6 + i * 1.7;
      pano(cara, 2.0, 27.1, y, y + 0.03, q, 'liso', 0xa3a9ae);
    }
    for (let i = 1; i < 9; i++) {
      const z = 2.0 + i * 2.79;
      pano(cara, z, z + 0.03, 3.6, 31.2, q, 'liso', 0xa3a9ae);
    }
    // Narrow ventilation slits
    for (let f = 0; f < 8; f++) for (const z of [10.8, 14.2]) {
      const y = 4.6 + f * 3.4;
      pano(cara, z, z + 0.16, y, y + 1.5, q, 'metal', 0x6f767c);
    }
  }
  aviso('izq', 9.5, 16.5, 29.4, 31.0, 0.06, 'fangelo', { fondo: PANEL, tinta: 0x25282b });

  // ---------- Back facade (inferred) ----------
  for (let f = 1; f < 9; f++) {
    const b = f === 1 ? 4.4 : 7.6 + (f - 2) * 3.4;
    for (let i = 0; i < 4; i++) {
      const x = 2.2 + i * 3.75;
      ventana('fondo', x, x + 3.35, b + 0.35, b + 2.2, 28.2,
        { vidrio: VIDRIO, marco: MARCO, nx: 2 });
    }
    pano('fondo', 1.4, 17.6, b - 0.3, b - 0.26, 28.21, 'liso', JUNTA);
  }
  pano('fondo', 3, 5.6, 0, 2.6, 28.22, 'metal', 0x63686c);
  pano('fondo', 13, 14.1, 0, 2.3, 28.22, 'metal', 0x63686c);
  ventana('fondo', 7, 11.5, 1.0, 2.6, 28.2, { vidrio: VIDRIO, marco: MARCO, nx: 3 });
}
