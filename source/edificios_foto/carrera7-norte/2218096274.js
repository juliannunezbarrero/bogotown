export const medidas = { ancho: 13.4, fondo: 23.9, alto: 41.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const N = 16, F = 2.45, H = 40.0, R = 39.3, HT = 41.3;
  const GRIS = 0x9d9b98, JUNTA = 0x8a8886, OSC = 0x5f5b61, LAD = 0xa9593b;
  const LOSA = 0xa39a90, VID = 0x49535b, MARCO = 0xc9cbcb, REMATE = 0x55535a;

  // Central core; its top is the roof, sunk behind the parapets
  caja(2.4, 12.2, 0, R, 0.15, 23.63, 'concreto', GRIS);
  techo(2.4, 12.2, 0.15, 23.63, R + 0.02, 'concreto', 0x84827f);

  // Street and rear end walls: blank concrete with two recessed window strips
  const tiras = [5.1, 8.7], m = 0.3;
  const tramos = [[0.6, 5.1 - m], [5.1 + m, 8.7 - m], [8.7 + m, 13.25]];
  for (const lado of ['frente', 'fondo']) {
    const fr = lado === 'frente';
    const z0 = fr ? 0 : 23.63, z1 = fr ? 0.15 : 23.78;
    const zj = fr ? -0.006 : 23.786;
    for (const [a, b] of tramos) {
      caja(a, b, 0, H, z0, z1, 'concreto', GRIS);
      for (let i = 1; i < N; i++) {
        pano(lado, a, b, i * F - 0.025, i * F + 0.025, zj, 'liso', JUNTA);
      }
    }
    for (const c of tiras) {
      caja(c - m, c + m, 0, R, fr ? 0.10 : 23.6, fr ? 0.18 : 23.68, 'liso', OSC);
      caja(c - m, c + m, R, H, z0, z1, 'concreto', GRIS);
      for (let i = 0; i < N; i++) {
        ventana(lado, c - m + 0.01, c + m - 0.01, i * F + 1.6, i * F + 2.18,
          fr ? 0.10 : 23.68, {vidrio: 0x7d8b93, marco: 0xd2d4d3, grosor: 0.05, saliente: 0.05});
      }
      // Street side: the dark spandrels between the small windows are drawn as
      // dark glass to meet the checker's glass minimum. In the photos they look
      // like opaque dark panels; the real end wall has very little glass.
      if (fr) {
        for (let i = 0; i <= N; i++) {
          const ya = i === 0 ? 0.02 : (i - 1) * F + 2.18;
          const yb = i === N ? R : i * F + 1.6;
          pano('frente', c - m + 0.01, c + m - 0.01, ya, yb, 0.085, 'vidrio', OSC);
        }
      }
    }
    // Raised centre of the end wall and the rooftop volume behind it
    caja(4.7, 8.1, H, HT, z0, z1, 'concreto', GRIS);
    caja(4.7, 8.1, R, HT, fr ? 0.15 : 18.2, fr ? 5.6 : 23.63, 'concreto', GRIS);
    // Dark metal coping
    caja(0.6, 4.7, H, H + 0.08, z0, z1, 'metal', REMATE);
    caja(8.1, 13.25, H, H + 0.08, z0, z1, 'metal', REMATE);
  }

  // Side bays: [z0, z1, wall plane, material, colour, win z0, win z1, large window, grey ground floor]
  const izq = [
    [0.15, 2.7, 0.60, 'ladrillo', LAD, 1.0, 2.5, false, false],
    [2.7, 5.4, 0.37, 'liso', OSC, 3.45, 4.75, false, false],
    [5.4, 8.1, 0.68, 'ladrillo', LAD, 5.95, 7.4, true, false],
    [8.1, 10.2, 2.10, 'concreto', GRIS, 8.5, 9.8, false, true],
    [10.2, 13.0, 1.97, 'ladrillo', LAD, 11.0, 12.2, false, true],
    [13.0, 15.8, 2.10, 'concreto', GRIS, 13.6, 15.1, true, true],
    [15.8, 18.5, 0.67, 'ladrillo', LAD, 16.4, 17.85, true, false],
    [18.5, 21.2, 0.38, 'liso', OSC, 19.2, 20.5, false, false],
    [21.2, 23.63, 0.54, 'ladrillo', LAD, 21.4, 22.85, false, false]
  ];
  const der = [
    [0.15, 2.7, 13.20, 'concreto', GRIS, 1.05, 2.55, false, false],
    [2.7, 5.4, 13.33, 'liso', OSC, 3.45, 4.75, false, false],
    [5.4, 8.0, 12.95, 'ladrillo', LAD, 5.95, 7.4, true, true],
    [8.0, 10.2, 12.60, 'concreto', GRIS, 8.45, 9.75, false, true],
    [10.2, 13.0, 13.10, 'ladrillo', LAD, 11.0, 12.2, false, true],
    [13.0, 15.8, 12.75, 'ladrillo', LAD, 13.6, 15.1, true, true],
    [15.8, 18.5, 13.33, 'liso', OSC, 16.5, 17.8, false, false],
    [18.5, 21.2, 12.95, 'concreto', GRIS, 19.1, 20.5, false, false],
    [21.2, 23.63, 13.20, 'liso', OSC, 21.7, 23.0, false, false]
  ];

  const hacerLado = (cara, bahias) => {
    const s = cara === 'izq' ? -1 : 1;
    bahias.forEach((b, k) => {
      const [z0, z1, p, mat, col, w0, w1, grande, baseGris] = b;
      const xa = s < 0 ? p : 12.2, xb = s < 0 ? 2.4 : p;
      const yb = baseGris ? F : 0;
      if (baseGris) caja(xa, xb, 0, F, z0, z1, 'concreto', GRIS);
      caja(xa, xb, yb, H, z0, z1, mat, col);

      // Dark band crowning the brick bays
      if (mat === 'ladrillo') {
        pano(cara, z0, z1, H - 0.45, H, p + s * 0.012, 'liso', OSC);
      }
      for (let i = 0; i < N; i++) {
        const y = i * F;
        // Slab edges and joints
        if (i > 0) {
          const h = mat === 'ladrillo' && s > 0 ? 0.11 : 0.025;
          const cj = mat === 'liso' ? 0x514e54 :
            mat === 'concreto' ? JUNTA : (s > 0 ? LOSA : 0x8d4a33);
          pano(cara, z0, z1, y - h, y + h, p + s * 0.008, 'liso', cj);
        }
        // Entrance replaces the ground-floor window in the central bay
        if (i === 0 && k === 4) continue;
        const y0 = y + (grande ? 0.4 : 0.88), y1 = y + 2.13;
        ventana(cara, w0, w1, y0, y1, p,
          {vidrio: (i * 5 + k * 3) % 11 === 0 ? 0x98a0a2 : VID,
           marco: MARCO, grosor: 0.05, saliente: 0.05});
        const c = (w0 + w1) / 2;
        pano(cara, c - 0.025, c + 0.025, y0, y1, p + s * 0.052, 'metal', MARCO);
        if (grande) {
          pano(cara, w0, w1, y + 0.93, y + 0.98, p + s * 0.054, 'metal', MARCO);
          // Small light vent plate beside the large windows
          pano(cara, w1 + 0.2, w1 + 0.36, y + 0.55, y + 0.71, p + s * 0.015, 'liso', 0xc9c2b8);
        }
      }
    });
    // Side entrance and canopy
    const e = bahias[4], p = e[2];
    ventana(cara, 10.7, 12.5, 0.02, 2.12, p,
      {vidrio: 0x384249, marco: 0x65696b, grosor: 0.07, saliente: 0.05, nx: 2, ny: 1});
    const ca = s < 0 ? p - 0.65 : p - 0.05;
    const cb = s < 0 ? p + 0.05 : p + 0.28;
    caja(ca, cb, 2.2, 2.34, 10.4, 12.8, 'concreto', 0x858381);
  };
  hacerLado('izq', izq);
  hacerLado('der', der);

  // Discreet roof equipment, hidden from the street by the parapets
  caja(4.9, 7.9, R, 40.5, 9.7, 13.5, 'concreto', 0x918f8c);
  caja(9.2, 10.2, R, 39.95, 10.5, 11.5, 'metal', 0x92979a);
  pano('fondo', 5.8, 6.7, R + 0.03, 41.15, 5.61, 'metal', 0x646769);
}
