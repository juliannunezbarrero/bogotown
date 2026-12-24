export const medidas = { ancho: 15.2, fondo: 18.0, alto: 15.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xc9b993, CREMA2 = 0xb5a582, CORN = 0x9c907a, GRIS = 0x85817a;
  const OSC = 0x24262a, VID = 0x39444c, CLARO = 0xaab2b2, CORT = 0x5d5f60;
  const X0 = 0.1, X1 = 15.1, R = 12.3, PB = 3.5, G = 0.9;

  // ---------- Massing, with the two light wells left open ----------
  caja(X0, X1, 0, PB, G, 4.9, 'liso', 0x6f685c);
  caja(X0, X1, PB, R, 0, 4.9, 'liso', CREMA);
  caja(2.9, X1, 0, R, 4.9, 7.8, 'liso', CREMA2);
  caja(2.9, 12.3, 0, R, 7.8, 8.0, 'liso', CREMA2);
  caja(X0, 12.3, 0, R, 8.0, 10.7, 'liso', CREMA2);
  caja(X0, X1, 0, R, 10.7, 17.9, 'liso', CREMA2);

  // Roof finish
  const T = R + 0.02, CT = 0x77736b;
  techo(X0, X1, 0, 4.9, T, 'concreto', CT);
  techo(2.9, X1, 4.9, 7.8, T, 'concreto', CT);
  techo(2.9, 12.3, 7.8, 8.0, T, 'concreto', CT);
  techo(X0, 12.3, 8.0, 10.7, T, 'concreto', CT);
  techo(X0, X1, 10.7, 17.9, T, 'concreto', CT);

  // Cornice, parapets and floor ledges
  caja(X0, X1, 12.28, 12.6, -0.4, 0.2, 'concreto', CORN);
  caja(X0, X1, 12.6, 12.68, -0.45, 0.25, 'concreto', 0x6d675d);
  caja(X0, X0 + 0.15, R, 12.6, 0.2, 4.9, 'concreto', CORN);
  caja(X0, X0 + 0.15, R, 12.6, 8.0, 17.9, 'concreto', CORN);
  caja(X1 - 0.15, X1, R, 12.6, 0.2, 7.8, 'concreto', CORN);
  caja(X1 - 0.15, X1, R, 12.6, 10.7, 17.9, 'concreto', CORN);
  caja(X0, X1, R, 12.6, 17.75, 17.9, 'concreto', CORN);
  caja(X0, X1, 9.62, 9.87, -0.22, 0.05, 'concreto', CORN);
  caja(X0, X1, 6.68, 6.88, -0.14, 0.05, 'concreto', CORN);
  caja(X0, X1, 3.4, 3.75, -0.16, 0.05, 'concreto', CORN);

  // Rooftop stair and tank rooms
  caja(1.2, 3.7, R, 15.0, 8.6, 11.8, 'concreto', 0x5f5b55);
  caja(1.1, 3.8, 15.0, 15.15, 8.5, 11.9, 'concreto', 0x4c4945);
  caja(6.1, 9.1, R, 14.6, 8.4, 11.6, 'concreto', 0x9a917f);
  caja(5.95, 9.25, 14.6, 14.78, 8.25, 11.75, 'concreto', 0x7d766a);
  ventana('frente', 6.8, 8.3, 13.5, 14.2, 8.4, {vidrio: VID, marco: OSC, nx: 2});
  // Antenna
  caja(7.5, 7.54, 14.78, 15.28, 9.5, 9.54, 'metal', 0x8a8a8a);
  caja(7.1, 7.94, 15.12, 15.15, 9.5, 9.54, 'metal', 0x8a8a8a);

  // ---------- Upper floors, main facade ----------
  const pisos = [[4.85, 6.35], [7.75, 9.25], [10.3, 11.9]];
  const chicas = [[0.45, 2.5], [3.4, 5.6], [6.6, 8.7]];
  for (let f = 0; f < 3; f++) {
    const y0 = pisos[f][0], y1 = pisos[f][1];
    for (let i = 0; i < 3; i++) {
      const a = chicas[i][0], b = chicas[i][1];
      const vid = (f === 2 && i === 2) ? CORT : VID;
      ventana('frente', a, b, y0, y1, 0, {vidrio: vid, marco: OSC, nx: 3, ny: 1, grosor: 0.08});
      caja(a - 0.08, b + 0.08, y0 - 0.1, y0, -0.12, 0.02, 'concreto', CORN);
      if (f === 0) {
        for (let k = 1; k < 6; k++) {
          const y = y0 + (y1 - y0) * k / 6;
          caja(a, b, y - 0.018, y + 0.018, -0.1, 0.01, 'metal', 0x3a3a3a);
        }
        for (let k = 1; k < 8; k++) {
          const x = a + (b - a) * k / 8;
          caja(x - 0.015, x + 0.015, y0, y1, -0.1, 0.01, 'metal', 0x3a3a3a);
        }
      }
    }
    // Wide glazed strip at the right end
    ventana('frente', 9.3, 10.7, y0, y1, 0, {vidrio: CLARO, marco: OSC, nx: 2, grosor: 0.08});
    ventana('frente', 10.7, 12.05, y0, y1, 0, {vidrio: f === 2 ? 0x899093 : VID, marco: OSC, nx: 2, grosor: 0.08});
    ventana('frente', 12.2, 14.85, y0, y1, 0, {vidrio: VID, marco: OSC, nx: 4, grosor: 0.08});
    caja(9.2, 14.95, y0 - 0.1, y0, -0.12, 0.02, 'concreto', CORN);
    for (let k = 1; k < 8; k++) {
      const y = y0 + (y1 - y0) * k / 8;
      caja(10.75, 12.0, y - 0.022, y + 0.022, -0.09, 0.01, 'metal', 0xb9bab4);
      caja(12.25, 14.8, y - 0.022, y + 0.022, -0.09, 0.01, 'metal', f === 2 ? 0x55585a : 0x8f9490);
    }
  }
  // Small window signs
  aviso('frente', 13.2, 14.1, 11.0, 11.55, -0.11, 'G', {fondo: 0x25291f, tinta: 0xc6b83c});
  aviso('frente', 0.75, 2.2, 8.35, 8.75, -0.08, 'Se Arrienda', {fondo: 0x2a2d30, tinta: 0xf0f0f0});

  // ---------- Recessed ground floor ----------
  const cols = [0.1, 2.85, 5.95, 8.85, 11.85, 14.75];
  for (let i = 0; i < cols.length; i++)
    caja(cols[i], cols[i] + 0.35, 0, PB, 0.05, G + 0.05, 'concreto', 0x8d8371);
  caja(X0, X1, 0, 0.12, 0.05, G + 0.05, 'concreto', GRIS);
  caja(X0, X1, 2.75, PB, 0.7, G + 0.05, 'liso', 0x4d4840);

  function cortina(a, b, color) {
    pano('frente', a, b, 0.12, 2.75, G - 0.03, 'metal', color);
    for (let k = 0; k < 11; k++) {
      const y = 0.25 + k * 0.23;
      caja(a, b, y, y + 0.04, G - 0.07, G + 0.01, 'metal', 0x4b4d4e);
    }
  }
  // Bay 1: dark roller shutter
  cortina(0.55, 2.75, 0x5b5d5e);
  // Bay 2: residential entrance and side glazing
  caja(3.3, 4.65, 0.12, 2.5, G - 0.06, G + 0.02, 'metal', 0x33302c);
  ventana('frente', 3.45, 4.5, 0.3, 2.35, G - 0.06, {vidrio: 0x2c3438, marco: OSC, nx: 2, ny: 3});
  ventana('frente', 4.8, 5.85, 0.6, 2.6, G, {vidrio: VID, marco: OSC, nx: 1, ny: 2});
  // Bay 3: shutter
  cortina(6.4, 8.75, 0x4d4a47);
  // Bays 4 and 5: shopfronts
  ventana('frente', 9.3, 10.75, 0.4, 2.65, G, {vidrio: 0x66757a, marco: 0x9a9c9c, nx: 2});
  ventana('frente', 10.8, 11.75, 0.12, 2.65, G, {vidrio: 0x2f383c, marco: 0x9a9c9c, nx: 1});
  ventana('frente', 12.3, 13.6, 0.4, 2.65, G, {vidrio: 0x6d7a7c, marco: 0x9a9c9c, nx: 2});
  cortina(13.7, 14.65, 0x74777a);
  // Shop signs
  aviso('frente', 9.25, 11.8, 2.8, 3.35, 0.66, 'VARIEDADES', {fondo: 0x2858a0, tinta: 0xf4d63a});
  caja(9.25, 11.8, 2.8, 3.35, 0.67, 0.75, 'liso', 0x2858a0);
  aviso('frente', 12.25, 14.7, 2.8, 3.35, 0.66, 'TIENDA', {fondo: 0x4e8a4a, tinta: 0xf5f0d8});
  caja(12.25, 14.7, 2.8, 3.35, 0.67, 0.75, 'liso', 0x4e8a4a);

  // ---------- Back facade ----------
  for (let f = 0; f < 3; f++) {
    rejilla(0.6, 14.6, pisos[f][0], pisos[f][1], 5, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 17.9, {vidrio: VID, marco: OSC, nx: 2});
    }, {margenX: 0.4, margenY: 0});
    caja(X0, X1, pisos[f][0] - 0.5, pisos[f][0] - 0.32, 17.88, 17.97, 'concreto', CORN);
  }
  ventana('fondo', 1.2, 4.2, 1.0, 2.5, 17.9, {vidrio: VID, marco: OSC, nx: 3});
  ventana('fondo', 10.8, 13.8, 1.0, 2.5, 17.9, {vidrio: VID, marco: OSC, nx: 3});
  caja(7.0, 8.0, 0, 2.2, 17.88, 17.96, 'metal', 0x4a4744);

  // ---------- Light well windows; the outer side walls are blank party walls ----------
  for (let f = 0; f < 3; f++) {
    const y0 = pisos[f][0], y1 = pisos[f][1];
    ventana('izq', 5.6, 7.2, y0, y1, 2.9, {vidrio: VID, marco: OSC, nx: 2});
    ventana('der', 8.5, 10.1, y0, y1, 12.3, {vidrio: VID, marco: OSC, nx: 2});
    ventana('fondo', 0.8, 2.2, y0, y1, 4.9, {vidrio: VID, marco: OSC, nx: 2});
    ventana('frente', 13.0, 14.4, y0, y1, 10.7, {vidrio: VID, marco: OSC, nx: 2});
  }
}
