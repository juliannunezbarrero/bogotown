export const medidas = { ancho: 9.0, fondo: 24.2, alto: 6.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdcdcda, FASCIA = 0xc4c4c0, OSCURO = 0x3c3f40, VERDE = 0x17392f, VERDE2 = 0x10291f;
  const MARCO = 0xd6d3c8, VID = 0x59636a, CONC = 0x97938a, ZF = 1.0, ZB = 3.0;

  // ---------- main volumes ----------
  caja(0, 9, 0, 2.65, ZB, 15.9, 'concreto', BLANCO);          // recessed ground floor
  caja(0, 9, 2.65, 5.8, ZF, 15.9, 'concreto', BLANCO);        // upper floor, overhanging
  cuad([0, 2.64, ZF], [9, 2.64, ZF], [9, 2.64, ZB], [0, 2.64, ZB], 'liso', 0xb9b9b5);
  caja(3.0, 9, 0, 2.9, 15.9, 24.05, 'concreto', 0xd2d1cc);    // single-storey rear wing
  caja(3.0, 9, 2.9, 3.02, 15.9, 24.05, 'concreto', FASCIA);

  // side walls of the front yard, carrying the overhang
  caja(0, 0.15, 0, 2.65, 0.14, ZB, 'concreto', BLANCO);
  caja(8.85, 9, 0, 2.65, 0.14, ZB, 'concreto', BLANCO);
  techo(0.15, 8.85, 0.14, ZB, 0.03, 'concreto', 0x8a8780);

  // ---------- roof ----------
  caja(0, 9, 5.65, 5.93, 0.75, ZF, 'liso', FASCIA);           // projecting eave
  cuad([0, 5.64, 0.75], [9, 5.64, 0.75], [9, 5.64, ZF], [0, 5.64, ZF], 'liso', 0x8f8f8c);
  caja(0, 9, 5.93, 6.0, 0.7, 1.2, 'liso', OSCURO);
  caja(0, 9, 5.8, 5.93, ZF, 1.2, 'liso', FASCIA);
  caja(0, 0.15, 5.8, 6.0, 1.2, 15.9, 'concreto', FASCIA);
  caja(8.85, 9, 5.8, 6.0, 1.2, 15.9, 'concreto', FASCIA);
  caja(0.15, 8.85, 5.8, 6.0, 15.75, 15.9, 'concreto', FASCIA);
  techo(0.15, 8.85, 1.2, 15.75, 5.83, 'concreto', 0x85847f);
  caja(3.9, 5.5, 5.8, 6.15, 7.5, 9.3, 'liso', 0xb5b5b0);      // skylight
  techo(4.0, 5.4, 7.6, 9.2, 6.17, 'vidrio', 0x8fa3ab);
  caja(6.6, 7.8, 5.8, 6.85, 12.6, 13.8, 'liso', 0x55595c);    // water tank

  // ---------- upper floor windows: narrow / wide / narrow ----------
  const ventanal = (x0, m1, m2, x1) => {
    const y0 = 4.0, y1 = 5.35;
    ventana('frente', x0, m1, y0, y1, ZF, {vidrio: VID, marco: MARCO, grosor: 0.05});
    ventana('frente', m1, m2, y0, y1, ZF, {vidrio: VID, marco: MARCO, grosor: 0.05});
    ventana('frente', m2, x1, y0, y1, ZF, {vidrio: VID, marco: MARCO, grosor: 0.05});
    caja(x0 - 0.05, x1 + 0.05, y0 - 0.08, y0, ZF - 0.12, ZF, 'liso', 0x4a3a34);
    caja(x0 - 0.05, x0, y0, y1 + 0.05, ZF - 0.08, ZF, 'liso', MARCO);
    caja(x1, x1 + 0.05, y0, y1 + 0.05, ZF - 0.08, ZF, 'liso', MARCO);
    caja(x0, x1, y1, y1 + 0.05, ZF - 0.08, ZF, 'liso', MARCO);
  };
  ventanal(0.9, 1.2, 3.25, 3.75);
  ventanal(5.4, 5.72, 7.95, 8.55);

  // for-sale sign and paper notice on the glass
  caja(6.02, 7.52, 4.4, 5.08, ZF - 0.07, ZF, 'liso', 0xf0eeee);
  aviso('frente', 6.04, 7.5, 4.42, 5.06, ZF - 0.075, 'SE VENDE', {fondo: 0xf4f0ef, tinta: 0xc8322f});
  caja(1.45, 2.15, 4.58, 5.05, ZF - 0.06, ZF, 'liso', 0xe6e8ea);

  // house number plate
  caja(4.85, 5.1, 2.98, 3.1, ZF - 0.03, ZF, 'liso', 0x35433f);

  // ---------- recessed ground floor ----------
  ventana('frente', 0.9, 3.8, 1.75, 2.5, ZB, {vidrio: 0x2c3436, marco: 0x26352f, nx: 4, ny: 1});
  caja(4.15, 8.6, 0, 2.55, ZB - 0.06, ZB, 'metal', VERDE2);
  for (let i = 0; i <= 14; i++) {
    const x = 4.15 + i * (4.39 / 14);
    caja(x, x + 0.06, 0, 2.55, ZB - 0.11, ZB - 0.06, 'metal', VERDE);
  }
  caja(4.15, 8.6, 2.0, 2.1, ZB - 0.12, ZB - 0.06, 'metal', VERDE);

  // ---------- street fence ----------
  const F0 = 0.2, F1 = 0.25, ALTO = 2.6;
  caja(0.1, 5.35, 0, 0.72, 0.14, 0.34, 'concreto', CONC);     // rough concrete plinth
  // fixed section
  caja(0.1, 5.3, 0.78, 0.84, 0.19, 0.26, 'metal', VERDE);
  caja(0.1, 5.3, 2.3, 2.36, 0.19, 0.26, 'metal', VERDE);
  for (let i = 0; i < 32; i++) {
    const x = 0.18 + i * 0.16;
    caja(x, x + 0.035, 0.7, ALTO, F0, F1, 'metal', VERDE);
  }
  // posts
  for (const x of [5.28, 6.88, 8.78]) caja(x, x + 0.11, 0, 2.62, 0.16, 0.29, 'metal', VERDE);
  // pedestrian and vehicle gates
  for (const [a, b] of [[5.39, 6.88], [6.99, 8.78]]) {
    for (const y of [0.08, 0.8, 2.3]) caja(a, b, y, y + 0.07, 0.18, 0.27, 'metal', VERDE);
    const n = Math.round((b - a) / 0.13);
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      caja(x - 0.02, x + 0.02, 0.08, 2.5, F0, F1, 'metal', VERDE);
    }
  }
  caja(5.05, 5.39, 0.72, 1.3, 0.17, 0.28, 'metal', VERDE);    // lock plate
  caja(5.31, 5.37, 1.8, 1.95, 0.14, 0.17, 'metal', 0xb8b8ae);

  // ---------- back ----------
  ventana('fondo', 0.7, 2.3, 0.9, 2.2, 15.9, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('fondo', 0.7, 2.3, 4.0, 5.3, 15.9, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('fondo', 3.7, 5.5, 4.0, 5.3, 15.9, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  ventana('fondo', 6.5, 8.3, 4.0, 5.3, 15.9, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  ventana('fondo', 3.7, 5.3, 1.0, 2.2, 24.05, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('fondo', 6.6, 8.2, 1.0, 2.2, 24.05, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});

  // rear wing, side facing the left-hand patio
  ventana('izq', 17.2, 18.8, 0.95, 2.2, 3.0, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('izq', 21.0, 22.6, 0.95, 2.2, 3.0, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  caja(2.95, 3.0, 0, 2.1, 19.5, 20.4, 'liso', 0x5b4a3c);
}
