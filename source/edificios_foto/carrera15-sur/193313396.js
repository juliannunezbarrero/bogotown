export const medidas = { ancho: 13, fondo: 18.4, alto: 16 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x17181b, ALETA = 0x2b2f38, MURO = 0x8f8c86, PIEDRA = 0x8d8376;
  const BLANCO = 0xd9d9d4, ROJO = 0xd3262b;
  const B = 2.6, S = 5.1, T = 14.7, X = 5;

  // ---------- volumes ----------
  caja(0, 13, 0, S, 0.7, 18.4, 'concreto', MURO);
  caja(0, 13, S, T, 0.3, 15.5, 'concreto', MURO);
  caja(0, 13, S, T, 0.1, 0.3, 'liso', NEGRO);
  caja(0, X, B, S, 0.1, 0.7, 'liso', NEGRO);
  // soffits under the projecting curtain wall
  cuad([0, B, 0.1], [X, B, 0.1], [X, B, 0.7], [0, B, 0.7], 'liso', 0x222326);
  cuad([X, S, 0.1], [13, S, 0.1], [13, S, 0.7], [X, S, 0.7], 'liso', 0x222326);

  // ---------- curtain wall ----------
  // bottom of each band, alternating spandrel / vision glass
  const niveles = [2.6, 3.8, 5.1, 6.6, 7.9, 9.4, 10.7, 12.2, 13.5, 14.7];
  const abatible = { 1: 1, 4: 1, 8: 1, 11: 1 };
  const azules = [0x18243c, 0x141f35, 0x1b2840];
  const oscuros = [0x10151f, 0x131a27, 0x0e131c];
  for (let r = 0; r < 9; r++) {
    const y0 = niveles[r], y1 = niveles[r + 1];
    const bahias = r < 2 ? 5 : 13;
    const vision = r % 2 === 1;
    for (let i = 0; i < bahias; i++) {
      const a0 = i + 0.045, a1 = i + 0.955;
      const paleta = r >= 5 ? azules : oscuros;
      let c = paleta[(i * 2 + r) % 3];
      if (vision) {
        // drawn blinds seen in some panes
        if (r === 5 && i >= 8 && i !== 10) c = 0x4a443f;
        else if (r === 5 && i === 10) c = 0x38332f;
        else if (r === 3 && (i === 8 || i === 11)) c = 0x453d32;
        else if (r === 3 && (i === 3 || i === 9)) c = 0x2d2a27;
        else if (r === 7) c = 0x202c45;
        if (abatible[i]) {
          const m = a0 + 0.58;
          ventana('frente', a0, m, y0 + 0.03, y1 - 0.03, 0.1, { vidrio: c, marco: NEGRO, grosor: 0.035, saliente: 0.03 });
          ventana('frente', m, a1, y0 + 0.03, y1 - 0.03, 0.1, { vidrio: c, marco: 0x30343c, grosor: 0.05, saliente: 0.06 });
        } else {
          ventana('frente', a0, a1, y0 + 0.03, y1 - 0.03, 0.1, { vidrio: c, marco: NEGRO, grosor: 0.035, saliente: 0.03 });
        }
      } else {
        pano('frente', a0, a1, y0 + 0.03, y1 - 0.03, 0.085, 'vidrio', c);
      }
    }
  }
  // horizontal transoms
  for (let r = 0; r < 10; r++) {
    const y = niveles[r];
    caja(0, r < 2 ? X : 13, y - 0.03, y + 0.03, 0.03, 0.12, 'metal', NEGRO);
  }
  // deep vertical fins
  for (let i = 0; i <= 13; i++) {
    const c = Math.min(12.95, Math.max(0.05, i));
    caja(c - 0.05, c + 0.05, i < 5 ? 2.4 : 4.9, 14.9, -0.28, 0.12, 'metal', ALETA);
  }

  // ---------- left ground floor: building entrance ----------
  caja(0, 0.2, 0, B, 0.12, 0.72, 'concreto', PIEDRA);
  caja(3.5, 3.8, 0, B, 0.35, 0.72, 'concreto', PIEDRA);
  caja(0.2, 3.5, 2.42, B, 0.4, 0.72, 'liso', NEGRO);
  pano('frente', 0.2, 3.5, 0, 2.42, 0.68, 'liso', 0x1b1b1c);
  const reja = (a0, a1) => {
    for (let k = 0; k < 15; k++) {
      const y = 0.12 + k * 0.16;
      caja(a0, a1, y, y + 0.035, 0.44, 0.48, 'metal', 0xc9c8c2);
    }
    caja(a0, a0 + 0.05, 0, 2.42, 0.42, 0.72, 'metal', 0xb9b8b2);
    caja(a1 - 0.05, a1, 0, 2.42, 0.42, 0.72, 'metal', 0xb9b8b2);
  };
  reja(0.2, 1.22);
  reja(2.6, 3.5);
  ventana('frente', 1.25, 2.58, 0.02, 2.4, 0.62, { vidrio: 0x0d0f12, marco: 0x1d1e20, grosor: 0.07, nx: 2 });
  caja(1.25, 2.58, 0, 0.05, 0.6, 0.72, 'liso', NEGRO);
  caja(1.22, 1.27, 0, 2.42, 0.55, 0.72, 'metal', NEGRO);
  caja(2.56, 2.61, 0, 2.42, 0.55, 0.72, 'metal', NEGRO);
  caja(1.25, 2.58, 2.36, 2.44, 0.55, 0.72, 'metal', NEGRO);
  aviso('frente', 1.4, 2.45, 1.2, 1.38, 0.54, 'EDIFICIO PAX', { fondo: 0x2a2b2d, tinta: 0xc9c9c9 });
  caja(1.38, 2.47, 1.18, 1.4, 0.55, 0.72, 'liso', 0x2a2b2d);
  // grey roller shutter
  caja(3.8, 4.55, 0, B, 0.5, 0.72, 'metal', 0x9b9fa3);
  for (let k = 0; k < 16; k++) {
    caja(3.82, 4.53, 0.08 + k * 0.155, 0.11 + k * 0.155, 0.48, 0.52, 'metal', 0x7f8387);
  }

  // ---------- right part: Davivienda ----------
  caja(4.55, 13, 0, B, 0.45, 0.72, 'liso', 0x1c1817);
  caja(X, 13, B, S, 0.45, 0.72, 'liso', 0x1c1817);
  caja(12.8, 13, 0, S, 0.12, 0.72, 'liso', 0x1c1817);
  // cladding joints
  for (let k = 1; k < 4; k++) {
    caja(6.75, 7.45, k * 0.55, k * 0.55 + 0.015, 0.44, 0.47, 'liso', 0x35302e);
    caja(4.58, 5.0, k * 0.55, k * 0.55 + 0.015, 0.44, 0.47, 'liso', 0x35302e);
  }
  // glass entrance door with red wall behind
  ventana('frente', 5.05, 6.7, 0.03, 2.2, 0.45, { vidrio: 0x59393a, marco: 0xb4b6b7, grosor: 0.06, nx: 2 });
  pano('frente', 5.12, 6.63, 1.15, 1.75, 0.4, 'liso', 0x8f8f8d);
  caja(5.1, 6.65, 1.13, 1.16, 0.39, 0.46, 'metal', 0xa9abac);
  caja(5.1, 6.65, 1.74, 1.77, 0.39, 0.46, 'metal', 0xa9abac);
  caja(5.92, 5.96, 0.8, 1.4, 0.35, 0.46, 'metal', 0xd0d2d3);
  // large shop window
  ventana('frente', 7.5, 9.35, 0.06, 2.22, 0.45, { vidrio: 0x5f6260, marco: 0xa3a5a5, grosor: 0.05 });
  ventana('frente', 9.35, 12.78, 0.06, 2.22, 0.45, { vidrio: 0x747a78, marco: 0xa3a5a5, grosor: 0.05 });
  caja(7.85, 8.13, 1.3, 1.95, 0.38, 0.46, 'liso', ROJO);
  caja(7.88, 8.1, 1.33, 1.6, 0.37, 0.46, 'liso', 0xe8e6e2);

  // white fascia sign
  caja(X, 12.6, 2.62, 3.58, 0.3, 0.72, 'liso', BLANCO);
  for (let k = 1; k < 6; k++) {
    caja(5 + k * 1.27, 5.012 + k * 1.27, 2.62, 3.58, 0.293, 0.31, 'liso', 0xb5b5b0);
  }
  aviso('frente', 6.3, 12.5, 2.68, 3.52, 0.28, 'DAVIVIENDA', { fondo: BLANCO, tinta: ROJO });
  // little red house logo
  caja(5.38, 5.94, 2.72, 3.12, 0.25, 0.31, 'liso', 0xf0a024);
  caja(5.34, 5.98, 2.7, 2.76, 0.24, 0.31, 'liso', 0x2c3b78);
  caja(5.8, 5.9, 3.3, 3.52, 0.25, 0.31, 'liso', ROJO);
  cuad([5.2, 3.1, 0.24], [6.12, 3.1, 0.24], [5.9, 3.4, 0.24], [5.42, 3.4, 0.24], 'liso', 0xe2541f);
  cuad([5.42, 3.4, 0.24], [5.9, 3.4, 0.24], [5.72, 3.49, 0.24], [5.6, 3.49, 0.24], 'liso', 0xe2541f);
  caja(5.2, 6.12, 3.08, 3.13, 0.235, 0.31, 'liso', ROJO);
  caja(5.45, 5.6, 2.9, 3.05, 0.235, 0.31, 'liso', 0x2c5fa8);
  caja(5.72, 5.87, 2.9, 3.05, 0.235, 0.31, 'liso', 0x2c5fa8);
  caja(5.59, 5.73, 2.76, 2.88, 0.235, 0.31, 'liso', ROJO);

  // first-floor shop windows above the sign
  ventana('frente', 5.03, 6.5, 3.62, 5.05, 0.45, { vidrio: 0x7f877b, marco: 0x4b4d4b, grosor: 0.04 });
  caja(6.5, 7.02, 3.6, S, 0.4, 0.72, 'concreto', 0x6d6860);
  ventana('frente', 7.02, 12.0, 3.62, 5.05, 0.45, { vidrio: 0x8a9185, marco: 0x4b4d4b, grosor: 0.04 });
  ventana('frente', 12.0, 12.78, 3.62, 5.05, 0.45, { vidrio: 0x737b70, marco: 0x4b4d4b, grosor: 0.04 });

  // ---------- set-back clerestory and roof ----------
  caja(0.05, 9.05, T, 15.4, 0.55, 15.3, 'concreto', 0x827f79);
  caja(9.05, 12.75, T, 15.22, 0.55, 15.3, 'concreto', 0x827f79);
  const altos = [[0.15, 1.95], [2.35, 4.1], [5.05, 7.0], [7.0, 8.95]];
  for (const [a0, a1] of altos) {
    ventana('frente', a0, a1, 14.78, 15.36, 0.55, { vidrio: 0x5d7da6, marco: 0xaeb2b4, grosor: 0.045, nx: 2 });
  }
  ventana('frente', 9.2, 10.9, 14.78, 15.18, 0.55, { vidrio: 0x5d7da6, marco: 0xaeb2b4, grosor: 0.045, nx: 2 });
  ventana('frente', 10.9, 12.6, 14.78, 15.18, 0.55, { vidrio: 0x5d7da6, marco: 0xaeb2b4, grosor: 0.045, nx: 2 });
  // thin roof slabs with light edge
  caja(0, 9.1, 15.4, 15.54, 0.2, 15.5, 'concreto', 0xa3a19b);
  caja(9.1, 12.9, 15.22, 15.34, 0.25, 15.5, 'concreto', 0x9a9892);
  cuad([0, 15.4, 0.2], [9.1, 15.4, 0.2], [9.1, 15.4, 0.55], [0, 15.4, 0.55], 'liso', 0x77756f);
  cuad([9.1, 15.22, 0.25], [12.9, 15.22, 0.25], [12.9, 15.22, 0.55], [9.1, 15.22, 0.55], 'liso', 0x77756f);
  techo(0.15, 9, 0.4, 15.35, 15.55, 'concreto', 0x73716c);
  techo(9.2, 12.8, 0.45, 15.35, 15.35, 'concreto', 0x73716c);
  // low roof bulkhead, skylight and vents, hidden from the street
  caja(3.6, 6.8, 15.5, 16, 9.5, 13, 'concreto', 0x8a8781);
  techo(3.7, 6.7, 9.6, 12.9, 15.99, 'concreto', 0x6b6964);
  caja(1.2, 2.6, 15.5, 15.75, 6, 9, 'metal', 0x8d9296);
  techo(1.3, 2.5, 6.1, 8.9, 15.76, 'vidrio', 0x4f6072);
  caja(10.2, 11.2, 15.3, 15.9, 8, 9, 'metal', 0xa5a8aa);
  // weathered side copings
  caja(0, 0.12, T, 15.4, 0.4, 15.5, 'concreto', 0x9b9891);
  caja(12.8, 13, T, 15.3, 0.35, 15.5, 'concreto', 0x7d7a74);

  // ---------- party walls: floor lines ----------
  for (const y of [5.1, 7.9, 10.7, 13.5]) {
    pano('izq', 0.4, 15.4, y - 0.08, y + 0.08, -0.004 + 0.004, 'concreto', 0x837f79);
    pano('der', 0.4, 15.4, y - 0.08, y + 0.08, 13, 'concreto', 0x837f79);
  }

  // ---------- back ----------
  for (let f = 0; f < 4; f++) {
    const y0 = f === 0 ? 6.5 : 6.5 + f * 2.8;
    if (y0 + 1.4 > T) continue;
    rejilla(0.6, 12.4, y0, y0 + 1.4, 5, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, 15.5, { vidrio: 0x26313f, marco: 0x3a3d42, grosor: 0.06, nx: 2 });
      caja(a0 - 0.05, a1 + 0.05, b0 - 0.1, b0, 15.45, 15.6, 'concreto', 0x9d9a93);
    }, { margenX: 0.25, margenY: 0 });
  }
  rejilla(0.6, 9.8, 3.3, 4.5, 4, 1, (a0, a1, b0, b1) => {
    ventana('fondo', a0, a1, b0, b1, 18.4, { vidrio: 0x26313f, marco: 0x3a3d42, nx: 2, saliente: 0 });
  }, { margenX: 0.25, margenY: 0 });
  pano('fondo', 10.6, 11.6, 0, 2.2, 18.4, 'metal', 0x4a4d50);
  // rear terrace over the first floor
  techo(0.1, 12.9, 15.55, 18.3, S + 0.01, 'concreto', 0x77746e);
  caja(0, 13, S, S + 0.9, 18.25, 18.4, 'concreto', MURO);
  caja(0, 0.15, S, S + 0.9, 15.5, 18.25, 'concreto', MURO);
  caja(12.85, 13, S, S + 0.9, 15.5, 18.25, 'concreto', MURO);
}
