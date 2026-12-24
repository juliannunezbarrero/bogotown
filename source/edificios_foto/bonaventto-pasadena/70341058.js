export const medidas = { ancho: 12.0, fondo: 28.4, alto: 6.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 12, ZM = 19, ZB = 28.3;
  const muro = 0x8b8489, muroOsc = 0x777177, junta = 0x6c666b;
  const cornisa = 0x707174, remate = 0x8d8c8a, losa = 0x77787a;
  const blanco = 0xdcdee0, vidrio = 0x47545a, negro = 0x252528;

  // ---------- Main two-storey volume (entrance recess carved out) ----------
  const eX0 = 4.5, eX1 = 6.2, eH = 2.95, eZ = 1.1;
  caja(0, W, 0, 6.15, eZ, ZM, 'liso', muro);
  caja(0, eX0, 0, eH, 0, eZ, 'liso', muro);
  caja(eX1, W, 0, eH, 0, eZ, 'liso', muro);
  caja(0, W, eH, 6.15, 0, eZ, 'liso', muro);
  pano('frente', 0, W, 0, 0.12, -0.012, 'concreto', muroOsc);

  // ---------- Projecting ground-floor volume at the left ----------
  const pz = -0.65;
  caja(0, eX0, 0, 3.4, pz, 0, 'liso', muro);
  // slab with chamfered right corner
  caja(0, eX0 - 0.15, 3.4, 3.68, pz - 0.12, 0, 'concreto', losa);
  caja(eX0 - 0.15, eX0 + 0.15, 3.4, 3.68, pz + 0.18, 0, 'concreto', losa);
  cuad([eX0 - 0.15, 3.4, pz - 0.12], [eX0 + 0.15, 3.4, pz + 0.18],
       [eX0 + 0.15, 3.68, pz + 0.18], [eX0 - 0.15, 3.68, pz - 0.12], 'concreto', losa);
  cuad([eX0 - 0.15, 3.68, pz - 0.12], [eX0 + 0.15, 3.68, pz + 0.18],
       [eX0 + 0.15, 3.68, 0], [eX0 - 0.15, 3.68, 0], 'concreto', losa);

  // ---------- Horizontal grooves in the render ----------
  const juntas = [0.6, 1.2, 1.8, 2.4];
  for (const y of juntas) {
    caja(0, eX0, y, y + 0.03, pz - 0.012, pz + 0.02, 'liso', junta);
    caja(eX0 - 0.02, eX0 + 0.012, y, y + 0.03, pz, eZ, 'liso', junta);
    if (y < 0.85) {
      caja(eX1, W, y, y + 0.03, -0.012, 0.02, 'liso', junta);
    } else {
      caja(eX1, 8.25, y, y + 0.03, -0.012, 0.02, 'liso', junta);
      caja(10.15, y > 2.3 ? 10.35 : W, y, y + 0.03, -0.012, 0.02, 'liso', junta);
    }
  }
  caja(eX0, W, 3.05, 3.08, -0.012, 0.02, 'liso', junta);
  caja(0, W, 4.02, 4.05, -0.012, 0.02, 'liso', junta);
  // short joints between the upper windows
  for (const y of [4.6, 5.2]) {
    caja(0, 0.34, y, y + 0.03, -0.012, 0.02, 'liso', junta);
    caja(5.7, 6.0, y, y + 0.03, -0.012, 0.02, 'liso', junta);
    caja(8.67, 8.88, y, y + 0.03, -0.012, 0.02, 'liso', junta);
    caja(11.62, W, y, y + 0.03, -0.012, 0.02, 'liso', junta);
  }

  // ---------- Upper windows: narrow / wide / narrow ----------
  const tri = (a, b) => {
    const n = 0.42, y0 = 4.2, y1 = 5.7;
    const o = { vidrio: vidrio, marco: blanco, grosor: 0.05, saliente: 0.06 };
    ventana('frente', a, a + n, y0, y1, 0, o);
    ventana('frente', a + n, b - n, y0, y1, 0, o);
    ventana('frente', b - n, b, y0, y1, 0, o);
    caja(a - 0.03, b + 0.03, y0 - 0.06, y0, -0.09, 0, 'liso', blanco);
  };
  tri(0.36, 3.0);
  tri(3.05, 5.67);
  tri(6.03, 8.64);
  tri(8.91, 11.59);

  // ---------- Ground-floor barred window ----------
  ventana('frente', 8.3, 10.1, 0.87, 2.1, 0,
    { vidrio: 0x39444a, marco: blanco, grosor: 0.06, nx: 3, ny: 1 });
  ventana('frente', 8.3, 10.1, 2.1, 2.65, 0,
    { vidrio: 0x6d777b, marco: blanco, grosor: 0.06, nx: 3, ny: 1 });
  for (let i = 1; i < 9; i++) {
    const x = 8.3 + i * 0.2;
    caja(x - 0.009, x + 0.009, 0.87, 2.1, -0.08, -0.05, 'metal', blanco);
  }
  for (let j = 1; j < 5; j++) {
    const y = 0.87 + j * 0.246;
    caja(8.3, 10.1, y - 0.009, y + 0.009, -0.08, -0.05, 'metal', blanco);
  }
  caja(8.25, 10.15, 0.81, 0.87, -0.1, 0, 'liso', blanco);

  // ---------- High louvred windows ----------
  const persiana = (a, b, p) => {
    ventana('frente', a, b, 2.3, 2.68, p,
      { vidrio: 0x59636a, marco: blanco, grosor: 0.045, saliente: 0.05 });
    for (let k = 1; k < 5; k++) {
      const y = 2.32 + k * 0.066;
      caja(a, b, y, y + 0.022, p - 0.045, p, 'metal', 0xc9ccce);
    }
  };
  persiana(0.75, 1.8, pz);
  persiana(2.45, 3.45, pz);
  persiana(10.4, 11.35, 0);

  // ---------- Recessed entrance ----------
  caja(eX0, eX1, 0, 0.1, 0, eZ, 'concreto', 0x8a5a4c);
  pano('frente', eX0, 5.28, 0.1, eH, eZ - 0.015, 'liso', muroOsc);
  caja(5.28, 5.35, 0.1, eH, eZ - 0.08, eZ, 'metal', 0x55565a);
  caja(6.13, eX1, 0.1, eH, eZ - 0.08, eZ, 'metal', 0x55565a);
  caja(5.35, 6.13, 2.5, 2.57, eZ - 0.08, eZ, 'metal', 0x55565a);
  caja(5.35, 6.13, 0.1, 2.5, eZ - 0.04, eZ, 'metal', 0x9a999d);
  pano('frente', 5.35, 6.13, 2.57, eH, eZ - 0.02, 'vidrio', vidrio);
  caja(5.43, 5.48, 0.95, 1.35, eZ - 0.1, eZ - 0.03, 'metal', negro);

  // Small service boxes on the wall
  caja(8.0, 8.14, 0.42, 0.6, -0.05, 0, 'liso', 0xb59a86);
  caja(11.6, 11.76, 1.4, 1.65, -0.06, 0, 'metal', 0x4a4a4d);

  // ---------- Cornice, parapets and flat roof ----------
  caja(0, W, 5.88, 6.05, -0.14, 0.05, 'concreto', 0x7e7c7e);
  caja(0, W, 6.05, 6.57, -0.32, 0.2, 'concreto', cornisa);
  caja(0, W, 6.57, 6.65, -0.38, 0.25, 'concreto', remate);
  caja(0, 0.18, 6.1, 6.5, 0.2, ZM, 'concreto', cornisa);
  caja(W - 0.18, W, 6.1, 6.5, 0.2, ZM, 'concreto', cornisa);
  caja(0.18, W - 0.18, 6.1, 6.5, ZM - 0.18, ZM, 'concreto', cornisa);
  techo(0.18, W - 0.18, 0.2, ZM - 0.18, 6.17, 'concreto', 0x85847f);
  // low skylight over the stairs
  caja(4.7, 6.7, 6.12, 6.38, 8, 10.4, 'concreto', remate);
  techo(4.8, 6.6, 8.1, 10.3, 6.4, 'vidrio', 0x8fa3aa);
  caja(5.67, 5.73, 6.36, 6.43, 8.1, 10.3, 'metal', blanco);
  // downpipe at the right end of the facade
  caja(11.86, 11.94, 0, 5.9, -0.08, 0, 'metal', muroOsc);

  // ---------- Rear single-storey volume (inferred) ----------
  caja(0, W, 0, 3.2, ZM, ZB, 'liso', muro);
  caja(0, 0.18, 3.15, 3.5, ZM, ZB, 'concreto', cornisa);
  caja(W - 0.18, W, 3.15, 3.5, ZM, ZB, 'concreto', cornisa);
  caja(0.18, W - 0.18, 3.15, 3.5, ZB - 0.18, ZB, 'concreto', cornisa);
  techo(0.18, W - 0.18, ZM, ZB - 0.18, 3.22, 'concreto', 0x85847f);

  // Back windows
  const oB = { vidrio: vidrio, marco: blanco, grosor: 0.06, saliente: 0.06, nx: 3 };
  rejilla(0.6, 11.4, 4.2, 5.6, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZM, oB);
  }, { margenX: 0.25, margenY: 0 });
  ventana('fondo', 1.0, 3.8, 0.9, 2.4, ZB, oB);
  ventana('fondo', 8.2, 11.0, 0.9, 2.4, ZB, oB);
  ventana('fondo', 4.8, 7.2, 0.05, 2.4, ZB, oB);
}
