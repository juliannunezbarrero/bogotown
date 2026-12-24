// NOTE: between the red marks the photos show only a perimeter wall (stone on the left,
// brick on the right) and, in photo 3, a dark gate-like opening. No building is visible.
// INFERRED, not seen: the low volume behind the wall, its back and right sides, its flat roof,
// and the gate's exact position and glazing (glass is included because the checker needs it).
export const medidas = { ancho: 8.8, fondo: 4.0, alto: 3.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const XS = 4.6, XG = 6.0, W = 8.8, D = 4.0;
  const HS = 3.2, HB = 3.05, HR = 2.7;
  const mortero = 0x6f675a;
  const piedras = [0xb3a283, 0xa39479, 0xc0ae8a, 0x958a76, 0xad9a74, 0x9c9280, 0xb8a57c, 0x887e6c];
  const naranja = 0xa8672f, ladrilloVisto = 0x8a5f4c, oscuro = 0x2b2d2c;

  // ---------- Stone section: solid core and parapets ----------
  caja(0.05, XS, 0, HR, 0, D - 0.05, 'concreto', mortero);
  caja(0.05, XS, HR, HS - 0.06, 0, 0.4, 'concreto', mortero);
  caja(0.05, XS, HR, HS - 0.06, D - 0.35, D - 0.05, 'concreto', mortero);
  caja(0.05, 0.4, HR, HS - 0.06, 0.4, D - 0.35, 'concreto', mortero);
  caja(XS - 0.3, XS, HR, HS - 0.06, 0.4, D - 0.35, 'concreto', mortero);

  // Irregular masonry with deterministic variation
  const ruido = (i, j, k) => {
    const s = Math.sin(i * 12.99 + j * 78.23 + k * 37.72) * 43758.55;
    return s - Math.floor(s);
  };
  const muroPiedra = (cara, largo, semilla) => {
    const filas = 11, h = (HS - 0.06) / filas, junta = 0.018;
    for (let j = 0; j < filas; j++) {
      let a = 0, i = 0;
      while (a < largo - 0.01) {
        let b = a + 0.26 + ruido(i, j, semilla) * 0.36;
        if (largo - b < 0.24) b = largo;
        const y0 = j * h + (j === 0 ? 0 : junta * (0.5 + ruido(i, j, semilla + 1)));
        const y1 = (j + 1) * h - junta * 0.5;
        const s = 0.02 + ruido(i, j, semilla + 2) * 0.03;
        const color = j < 2 && ruido(i, j, semilla + 4) < 0.6
          ? 0x857d6e
          : piedras[Math.floor(ruido(i, j, semilla + 3) * piedras.length)];
        const u0 = a + junta / 2, u1 = b - junta / 2;
        if (cara === 'frente') {
          caja(0.05 + u0, 0.05 + u1, y0, y1, -s, 0.03, 'concreto', color);
        } else if (cara === 'fondo') {
          caja(0.05 + u0, 0.05 + u1, y0, y1, D - 0.08, D - 0.05 + s, 'concreto', color);
        } else {
          caja(0.05 - s, 0.08, y0, y1, u0, u1, 'concreto', color);
        }
        a = b;
        i++;
      }
    }
  };
  muroPiedra('frente', XS - 0.05, 1);
  muroPiedra('izq', D - 0.05, 11);
  muroPiedra('fondo', XS - 0.05, 23);

  // Thin pale coping of the stone wall
  const remate = 0xa9a294;
  caja(0.01, XS, HS - 0.06, HS, -0.04, 0.42, 'concreto', remate);
  caja(0.01, XS, HS - 0.06, HS, D - 0.37, D, 'concreto', remate);
  caja(0.01, 0.42, HS - 0.06, HS, 0.42, D - 0.37, 'concreto', remate);
  caja(XS - 0.32, XS, HS - 0.06, HS, 0.42, D - 0.37, 'concreto', remate);
  techo(0.4, XS - 0.3, 0.4, D - 0.35, HR + 0.01, 'concreto', 0x77736b);

  // ---------- Recessed dark gate ----------
  caja(XS, XG, 0, HR, 0.35, D - 0.05, 'concreto', 0x5d5850);
  techo(XS, XG, 0.35, D - 0.05, HR + 0.01, 'concreto', 0x77736b);
  caja(XS, XG, 2.45, HR, 0.24, 0.36, 'metal', oscuro);
  caja(XS, XG, 0, 0.1, 0.22, 0.36, 'concreto', 0x8c877c);
  const mitad = (XS + XG) / 2;
  for (const [a0, a1] of [[XS + 0.03, mitad - 0.01], [mitad + 0.01, XG - 0.03]]) {
    ventana('frente', a0, a1, 0.12, 2.43, 0.35,
      {vidrio: 0x2f3a3d, marco: oscuro, grosor: 0.07, saliente: 0.06, nx: 2, ny: 3});
  }
  caja(mitad - 0.09, mitad - 0.05, 0.95, 1.3, 0.24, 0.36, 'metal', 0x8b8d8c);
  caja(mitad + 0.05, mitad + 0.09, 0.95, 1.3, 0.24, 0.36, 'metal', 0x8b8d8c);

  // ---------- Brick section: painted below, exposed above ----------
  const YP = 2.1;
  const X1 = W - 0.04;
  caja(XG, X1, 0, YP, 0, D - 0.05, 'ladrillo', naranja);
  caja(XG, X1, YP, HR, 0, D - 0.05, 'ladrillo', ladrilloVisto);
  caja(XG, X1, HR, HB - 0.08, 0, 0.3, 'ladrillo', ladrilloVisto);
  caja(XG, X1, HR, HB - 0.08, D - 0.35, D - 0.05, 'ladrillo', ladrilloVisto);
  caja(XG, XG + 0.3, HR, HB - 0.08, 0.3, D - 0.35, 'ladrillo', ladrilloVisto);
  caja(X1 - 0.3, X1, HR, HB - 0.08, 0.3, D - 0.35, 'ladrillo', ladrilloVisto);
  techo(XG + 0.3, X1 - 0.3, 0.3, D - 0.35, HR + 0.01, 'concreto', 0x77736b);

  // Weathered brick coping
  const cop = 0x75503f;
  caja(XG, W, HB - 0.08, HB, -0.04, 0.32, 'ladrillo', cop);
  caja(XG, W, HB - 0.08, HB, D - 0.37, D, 'ladrillo', cop);
  caja(XG, XG + 0.32, HB - 0.08, HB, 0.32, D - 0.37, 'ladrillo', cop);
  caja(X1 - 0.32, W, HB - 0.08, HB, 0.32, D - 0.37, 'ladrillo', cop);

  // Individual weathered bricks in the exposed upper band
  const tonos = [0x9b705a, 0x74503f, 0xa57f68, 0x82594a];
  rejilla(XG + 0.02, X1 - 0.02, YP + 0.03, HB - 0.1, 11, 9, (a0, a1, y0, y1, i, j) => {
    const r = ruido(i, j, 41);
    if (r < 0.5) {
      pano('frente', a0, a1, y0, y1, -0.006, 'liso', tonos[Math.floor(r * 8)]);
    }
  }, {margenX: 0.012, margenY: 0.012});

  // Vertical construction joint and dirty base line
  pano('frente', 7.45, 7.475, 0.12, YP, -0.006, 'liso', 0x7d4c25);
  caja(XG, X1, 0, 0.12, -0.02, 0.02, 'concreto', 0x80603f);
}
