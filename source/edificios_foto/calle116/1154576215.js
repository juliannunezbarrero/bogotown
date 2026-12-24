export const medidas = { ancho: 27.9, fondo: 13.4, alto: 19.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xc39b6c, LAD2 = 0xb98f61, PIEDRA = 0xb9a88c, OSC = 0x2b2b2e;
  const VID = 0x39434a, VCLARO = 0x8d999c, VNEGRO = 0x1b2026, GRIS = 0x9a958a;
  const B = 1.2, H = 2.75, ROOF = 14.95, PAR = 15.5;
  const F = [0, 1, 2, 3, 4].map(i => B + i * H);

  // ---------- Main volumes ----------
  caja(0.5, 22.3, 0, ROOF, 0.9, 13.25, 'ladrillo', LAD);
  caja(0.12, 3.4, 0, PAR, 0.7, 4.9, 'ladrillo', LAD);
  // low two-storey wing on the right
  caja(22.3, 27.78, 0, 6.8, 0.9, 7.2, 'ladrillo', LAD);
  caja(22.3, 27.78, 6.8, 7.1, 0.8, 1.1, 'ladrillo', LAD2);
  caja(27.5, 27.78, 6.8, 7.1, 1.1, 7.2, 'ladrillo', LAD2);
  caja(22.3, 27.5, 6.8, 7.1, 6.95, 7.2, 'ladrillo', LAD2);
  techo(22.3, 27.5, 1.1, 6.95, 6.83, 'concreto', GRIS);

  // ---------- Projecting window bays, floors 2 to 5 ----------
  const bahias = [
    { x0: 3.4, x1: 11.1, v: [[3.6, 7.2, 5, VID], [7.4, 10.95, 5, VID]] },
    { x0: 13.7, x1: 21.5, v: [[13.85, 18.3, 6, VID], [18.6, 21.35, 4, VCLARO]] }
  ];
  for (const b of bahias) {
    caja(b.x0, b.x1, F[1], PAR, 0.35, 0.95, 'ladrillo', LAD2);
    for (let f = 1; f <= 5; f++) {
      const y0 = f === 1 ? F[1] : B + f * H - 0.4;
      const y1 = f === 5 ? PAR : F[f] + 0.95;
      caja(b.x0, b.x1, y0, y1, 0, 0.35, 'ladrillo', LAD);
      if (f < 5) {
        const w0 = F[f] + 0.95, w1 = F[f] + H - 0.4;
        for (const w of b.v)
          ventana('frente', w[0], w[1], w0, w1, 0.35, { vidrio: w[3], marco: OSC, nx: w[2], ny: 1, grosor: 0.05 });
        pano('izq', 0.37, 0.69, w0, w1, b.x0 - 0.015, 'vidrio', VNEGRO);
        pano('der', 0.37, 0.69, w0, w1, b.x1 + 0.015, 'vidrio', VNEGRO);
      }
    }
  }
  // right-hand brick pier, slightly taller
  caja(21.5, 22.3, F[1], 15.9, 0.2, 2.6, 'ladrillo', LAD);

  // ---------- Dark glazed vertical strip above the entrance ----------
  caja(11.1, 13.7, F[1] - 0.1, 15.2, 0.72, 0.95, 'liso', 0x24262a);
  for (let f = 1; f < 5; f++) {
    ventana('frente', 11.15, 13.65, F[f] + 0.05, F[f] + 1.0, 0.72, { vidrio: VNEGRO, marco: OSC, nx: 4, ny: 1, grosor: 0.05 });
    ventana('frente', 11.15, 13.65, F[f] + 1.05, F[f] + H - 0.02, 0.72, { vidrio: 0x26303a, marco: OSC, nx: 4, ny: 1, grosor: 0.05 });
  }

  // ---------- Front corner windows ----------
  for (let f = 0; f < 5; f++)
    ventana('frente', 1.0, f === 0 ? 3.1 : 2.8, F[f] + 0.75, F[f] + 2.2, 0.7, { vidrio: f < 2 ? VCLARO : VID, marco: OSC, nx: 3, ny: 1 });

  // ---------- Ground floor ----------
  const reja = (a0, a1, y0, y1, p) =>
    baranda('frente', a0, a1, y0, p, { alto: y1 - y0, color: 0x3a3632, cada: 0.22 });
  ventana('frente', 4.8, 6.6, 2.35, 3.0, 0.9, { vidrio: VNEGRO, marco: OSC, nx: 3, ny: 1 });
  ventana('frente', 7.5, 10.6, 1.9, 3.45, 0.9, { vidrio: VID, marco: OSC, nx: 5, ny: 1 });
  reja(7.5, 10.6, 1.9, 3.45, 0.86);
  // entrance
  caja(11.0, 11.15, B, F[1], 0.6, 0.95, 'liso', OSC);
  caja(12.75, 12.9, B, F[1], 0.6, 0.95, 'liso', OSC);
  caja(10.95, 13.7, 3.75, F[1], 0.1, 0.95, 'concreto', 0x6d675e);
  ventana('frente', 11.2, 12.7, B + 0.02, 3.7, 0.9, { vidrio: VNEGRO, marco: 0x4a4a4c, nx: 2, ny: 1, grosor: 0.09 });
  ventana('frente', 13.0, 14.7, 1.9, 3.45, 0.9, { vidrio: VID, marco: OSC, nx: 3, ny: 1 });
  reja(13.0, 14.7, 1.9, 3.45, 0.86);
  ventana('frente', 15.2, 16.4, 2.6, 3.2, 0.9, { vidrio: VNEGRO, marco: OSC, nx: 2, ny: 1 });
  ventana('frente', 17.1, 20.0, 1.95, 3.45, 0.9, { vidrio: VID, marco: OSC, nx: 5, ny: 1 });
  reja(17.1, 20.0, 1.95, 3.45, 0.86);
  ventana('frente', 20.1, 25.4, 1.95, 3.45, 0.9, { vidrio: VID, marco: OSC, nx: 8, ny: 1 });
  ventana('frente', 26.1, 26.8, 1.95, 3.45, 0.9, { vidrio: VNEGRO, marco: OSC });
  // wing, second floor
  ventana('frente', 22.9, 26.8, F[1] + 0.8, F[1] + 2.3, 0.9, { vidrio: VID, marco: OSC, nx: 5, ny: 1 });

  // ---------- Raised plinth and entrance stairs ----------
  caja(0.12, 10.7, 0, B - 0.05, -1.0, 0.75, 'concreto', PIEDRA);
  caja(13.7, 27.78, 0, B - 0.05, -1.0, 0.95, 'concreto', PIEDRA);
  caja(0.12, 10.7, B - 0.05, B + 0.12, -1.05, -0.8, 'concreto', 0xc8b89c);
  caja(13.7, 27.78, B - 0.05, B + 0.12, -1.05, -0.8, 'concreto', 0xc8b89c);
  for (let i = 0; i < 7; i++)
    caja(10.7, 13.7, i * B / 7, (i + 1) * B / 7, -1.45 + i * 0.27, 0.92, 'concreto', i % 2 ? 0xa39b8c : 0xaea696);
  baranda('izq', -0.95, 0.65, B, 13.75, { alto: 0.9, color: 0x77777a, cada: 0.8 });
  baranda('der', -0.95, 0.65, B, 10.65, { alto: 0.9, color: 0x77777a, cada: 0.8 });

  // ---------- Left side facade ----------
  for (let f = 0; f < 5; f++) {
    const y = F[f];
    ventana('izq', 1.7, 4.1, y + 0.75, y + 2.2, 0.12, { vidrio: VID, marco: OSC, nx: 3, ny: 1 });
    if (f > 0) ventana('izq', 5.35, 5.85, y + 1.3, y + 1.9, 0.5, { vidrio: VNEGRO, marco: OSC });
    ventana('izq', 6.4, 9.4, y + 0.75, y + 2.2, 0.5, { vidrio: f % 2 ? VID : VNEGRO, marco: OSC, nx: 4, ny: 1 });
    ventana('izq', 11.2, 12.2, y + 0.75, y + 2.1, 0.5, { vidrio: VID, marco: OSC, nx: 2, ny: 1 });
    // shallow projecting brick sills under the wide windows
    if (f > 0) caja(0.3, 0.5, y - 0.4, y + 0.65, 6.1, 9.9, 'ladrillo', LAD);
  }
  reja && baranda('izq', 1.7, 4.1, F[1] + 0.75, 0.07, { alto: 1.45, color: 0x3a3632, cada: 0.3 });
  caja(0.12, 0.5, 14.1, PAR, 5.9, 10.4, 'ladrillo', LAD);

  // ---------- Right side facade ----------
  for (let f = 0; f < 5; f++) {
    const y = F[f];
    if (f > 1) {
      ventana('der', 3.4, 4.4, y + 0.9, y + 2.2, 22.3, { vidrio: VID, marco: OSC });
      ventana('der', 5.6, 7.4, y + 0.75, y + 2.2, 22.3, { vidrio: VID, marco: OSC, nx: 2, ny: 1 });
    }
    ventana('der', 9.2, 11.6, y + 0.75, y + 2.2, 22.3, { vidrio: VID, marco: OSC, nx: 3, ny: 1 });
  }

  // ---------- Back (inferred) ----------
  rejilla(1.0, 21.8, B, ROOF, 6, 5, (a0, a1, y0, y1, i) => {
    const s = i === 2;
    ventana('fondo', a0 + (s ? 1.1 : 0.5), a1 - (s ? 1.1 : 0.5), y0 + (s ? 1.2 : 0.8), y0 + 2.2, 13.25,
      { vidrio: VID, marco: OSC, nx: s ? 1 : 3, ny: 1 });
  });
  for (let f = 0; f < 2; f++)
    ventana('fondo', 23.6, 26.4, F[f] + 0.8, F[f] + 2.2, 7.2, { vidrio: VID, marco: OSC, nx: 3, ny: 1 });

  // ---------- Roof terrace ----------
  techo(0.75, 22.05, 1.0, 13.0, ROOF + 0.03, 'concreto', 0x9b8f80);
  caja(0.5, 0.75, ROOF, PAR, 4.9, 13.25, 'ladrillo', LAD);
  caja(22.05, 22.3, ROOF, PAR, 2.6, 13.25, 'ladrillo', LAD);
  caja(0.75, 22.05, ROOF, PAR, 13.0, 13.25, 'ladrillo', LAD);
  caja(11.1, 13.7, 15.2, PAR, 0.65, 0.95, 'ladrillo', LAD);
  const bv = { alto: 0.75, color: 0xb4b9ba, vidrio: 0xa9bcc0 };
  baranda('frente', 0.3, 21.5, PAR, 0.8, bv);
  baranda('izq', 0.85, 4.8, PAR, 0.3, bv);
  baranda('izq', 4.9, 13.1, PAR, 0.62, bv);
  baranda('der', 2.6, 13.1, PAR, 22.18, bv);
  baranda('fondo', 0.62, 22.18, PAR, 13.12, bv);

  // brick roof house with chamfered top
  const x0 = 12.6, x1 = 17.6, z0 = 4.6, z1 = 9.0, yb = 16.9, yt = 17.6;
  caja(x0, x1, ROOF, yb, z0, z1, 'ladrillo', LAD);
  const u0 = x0 + 1.1, u1 = x1 - 1.1, w0 = z0 + 0.5, w1 = z1 - 0.5;
  cuad([x0, yb, z0], [x1, yb, z0], [u1, yt, w0], [u0, yt, w0], 'ladrillo', LAD2);
  cuad([x1, yb, z1], [x0, yb, z1], [u0, yt, w1], [u1, yt, w1], 'ladrillo', LAD2);
  cuad([x0, yb, z1], [x0, yb, z0], [u0, yt, w0], [u0, yt, w1], 'ladrillo', LAD2);
  cuad([x1, yb, z0], [x1, yb, z1], [u1, yt, w1], [u1, yt, w0], 'ladrillo', LAD2);
  techo(u0, u1, w0, w1, yt, 'concreto', GRIS);
  ventana('frente', 14.3, 15.0, 15.8, 16.7, z0, { vidrio: VNEGRO, marco: OSC });
  ventana('izq', 6.2, 7.2, 15.8, 16.7, x0, { vidrio: VNEGRO, marco: OSC });

  // TV antenna
  caja(13.98, 14.03, 17.5, 19.9, 6.0, 6.05, 'metal', 0x77797c);
  caja(13.4, 14.6, 19.75, 19.79, 6.0, 6.05, 'metal', 0x77797c);
  caja(13.6, 14.4, 18.7, 18.74, 6.0, 6.05, 'metal', 0x77797c);
  caja(13.75, 14.25, 18.35, 18.39, 6.0, 6.05, 'metal', 0x77797c);
}
