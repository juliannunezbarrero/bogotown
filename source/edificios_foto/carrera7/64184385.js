export const medidas = { ancho: 12.7, fondo: 12.5, alto: 4.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdfe1e0, BLANCO2 = 0xcfd3d4, LADRILLO = 0xa6593f, GRIS = 0x8f918e;
  const CUBIERTA = 0xb9bdbd, VIDRIO = 0x53697a, MARCO = 0xe6e8e8, OSCURO = 0x5b5f61;
  const X0 = 0.75, X1 = 11.4, ZF = 4.5, ZB = 12.3;

  // Low white front volume, seen behind the hedge
  caja(X0, X1, 0, 0.25, 1.62, ZF, 'concreto', GRIS);
  caja(X0, X1, 0.25, 1.2, 1.7, ZF, 'liso', BLANCO);
  caja(X0, X1, 1.2, 1.32, 1.62, ZF, 'concreto', BLANCO2);
  techo(X0 + 0.15, X1 - 0.15, 1.85, ZF - 0.02, 1.335, 'concreto', CUBIERTA);
  for (let i = 1; i < 5; i++) {
    const x = X0 + (X1 - X0) * i / 5;
    pano('frente', x - 0.02, x + 0.02, 0.25, 1.2, 1.69, 'liso', 0xb4b8b9);
  }

  // Main volume: brick body with a white top band
  caja(X0, X1, 0, 3.0, ZF, ZB, 'ladrillo', LADRILLO);
  caja(X0 - 0.08, X1 + 0.08, 2.9, 3.55, ZF - 0.14, ZB + 0.08, 'liso', BLANCO);
  caja(X0 - 0.08, X1 + 0.08, 3.55, 3.63, ZF - 0.14, ZF + 0.1, 'metal', BLANCO2);
  caja(X0 - 0.08, X1 + 0.08, 3.55, 3.63, ZB - 0.16, ZB + 0.08, 'metal', BLANCO2);
  caja(X0 - 0.08, X0 + 0.14, 3.55, 3.63, ZF + 0.1, ZB - 0.16, 'metal', BLANCO2);
  caja(X1 - 0.14, X1 + 0.08, 3.55, 3.63, ZF + 0.1, ZB - 0.16, 'metal', BLANCO2);
  techo(X0 + 0.14, X1 - 0.14, ZF + 0.1, ZB - 0.16, 3.56, 'concreto', CUBIERTA);

  // Main facade: ribbon windows between white piers
  const n = 5, paso = (X1 - X0) / n;
  for (let i = 0; i < n; i++) {
    const a = X0 + i * paso;
    ventana('frente', a + 0.16, a + paso - 0.16, 1.85, 2.88, ZF,
      { vidrio: VIDRIO, marco: MARCO, nx: 3, ny: 1, grosor: 0.06 });
  }
  for (let i = 0; i <= n; i++) {
    const c = X0 + i * paso;
    const a = Math.max(X0, c - 0.13), b = Math.min(X1, c + 0.13);
    caja(a, b, 1.32, 2.9, ZF - 0.1, ZF, 'liso', BLANCO);
  }
  caja(X0, X1, 1.75, 1.84, ZF - 0.12, ZF, 'concreto', BLANCO2);

  // Side facades
  for (const [cara, p] of [['izq', X0], ['der', X1]]) {
    rejilla(5.0, 11.9, 1.3, 2.75, 3, 1, (a0, a1, y0, y1) => {
      ventana(cara, a0, a1, y0, y1, p, { vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1 });
    }, { margenX: 0.35, margenY: 0.05 });
    const q = cara === 'izq' ? p - 0.015 : p + 0.015;
    pano(cara, ZF, ZB, 0, 0.3, q, 'concreto', GRIS);
  }

  // Back: windows and service door
  for (let i = 0; i < n; i++) {
    const a = X0 + i * paso;
    if (i === 2) {
      pano('fondo', a + 0.5, a + 1.55, 0, 2.2, ZB + 0.02, 'metal', OSCURO);
    } else {
      ventana('fondo', a + 0.3, a + paso - 0.3, 1.2, 2.7, ZB,
        { vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1 });
    }
  }

  // Stepped white rooftop volumes
  caja(7.9, 10.6, 3.5, 4.45, 6.4, 9.6, 'liso', BLANCO);
  caja(7.82, 10.68, 4.45, 4.55, 6.32, 9.68, 'concreto', BLANCO2);
  ventana('frente', 8.2, 10.3, 3.78, 4.3, 6.4,
    { vidrio: VIDRIO, marco: MARCO, nx: 3, ny: 1, grosor: 0.05 });
  caja(2.0, 5.4, 3.5, 4.0, 7.2, 10.4, 'liso', BLANCO2);
  caja(1.93, 5.47, 4.0, 4.08, 7.13, 10.47, 'concreto', BLANCO);

  // Skylights and small roof equipment
  for (let i = 0; i < 3; i++) {
    const x = 2.35 + i * 1.0;
    caja(x, x + 0.7, 4.08, 4.2, 7.7, 9.9, 'metal', GRIS);
    techo(x + 0.06, x + 0.64, 7.76, 9.84, 4.21, 'vidrio', VIDRIO);
  }
  caja(6.2, 7.0, 3.5, 4.1, 8.2, 9.0, 'metal', GRIS);
  pano('frente', 6.28, 6.92, 3.68, 4.02, 8.185, 'metal', OSCURO);

  // Downpipes on the front corners
  caja(X0 + 0.02, X0 + 0.1, 1.32, 2.95, ZF - 0.18, ZF - 0.1, 'metal', GRIS);
  caja(X1 - 0.1, X1 - 0.02, 1.32, 2.95, ZF - 0.18, ZF - 0.1, 'metal', GRIS);
}
