export const medidas = { ancho: 27, fondo: 16, alto: 26.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0xaaa49d, JUNTA = 0x79746e, SOMBRA = 0x6d6862;
  const LADR = 0x8f5f4a, LADR2 = 0x86563f, BEIGE = 0x9c8672, SOFITO = 0xb0917d;
  const MARCO = 0x3b3d3b, ALU = 0x8d877c;
  const VID = [0x5f7b78, 0x6b8583, 0x567170, 0x64807a];
  const OSC = 0x20262b, TIENDA = 0x2c2a26;
  const X0 = 0.1, X1 = 18.4, XB = 20.4, XR = 26.9, ZB = 14, ZF = 16;
  const YB = 3.5, YT = 25.2, YR = 24.6, NP = 7;
  const sill = j => 4.2 + 3 * j, head = j => 6.15 + 3 * j;

  // ---------- Main volumes ----------
  caja(1.3, X1, 0, YB, 1.3, ZB, 'ladrillo', LADR);
  caja(0.4, X1, YB, YR, 0.3, ZB, 'concreto', PIEDRA);
  caja(X1, XB, 0, YR, 1.2, ZF, 'ladrillo', LADR);
  caja(1.1, X1, 0, YR, ZB, ZF, 'ladrillo', LADR);
  caja(XB, XR, 0, 4.6, 1.2, ZF, 'ladrillo', LADR);

  // Underside of the overhang
  cuad([X0, YB, 0], [X1, YB, 0], [X1, YB, 1.3], [X0, YB, 1.3], 'liso', SOFITO);
  cuad([X0, YB, 1.3], [1.3, YB, 1.3], [1.3, YB, ZB], [X0, YB, ZB], 'liso', SOFITO);

  // ---------- Stone-clad grid, front and left ----------
  function reticula(frente, ini, fin, borde, ancho, pilar, n, anchos) {
    const cara = frente ? 'frente' : 'izq';
    const plano = frente ? 0 : X0;
    const nucleo = frente ? 0.3 : 0.4;
    const base = frente ? ini : 0.3;
    const bloque = (a, b, y0, y1) => {
      if (frente) caja(a, b, y0, y1, 0, 0.3, 'concreto', PIEDRA);
      else caja(X0, 0.4, y0, y1, a, b, 'concreto', PIEDRA);
    };
    const wa = i => ini + borde + i * (ancho + pilar);
    const wb = i => wa(i) + ancho;
    // horizontal bands
    for (let j = 0; j <= NP; j++) {
      const y0 = j === 0 ? YB : head(j - 1);
      const y1 = j === NP ? YT : sill(j);
      bloque(base, fin, y0, y1);
      if (j > 0) {
        if (frente) cuad([ini, y0, 0], [fin, y0, 0], [fin, y0, 0.3], [ini, y0, 0.3], 'liso', SOMBRA);
        else cuad([X0, y0, 0.3], [0.4, y0, 0.3], [0.4, y0, fin], [X0, y0, fin], 'liso', SOMBRA);
      }
      for (let i = 0; i < n; i++) {
        pano(cara, wa(i) - 0.012, wa(i) + 0.012, y0, y1, plano - 0.008, 'liso', JUNTA);
        pano(cara, wb(i) - 0.012, wb(i) + 0.012, y0, y1, plano - 0.008, 'liso', JUNTA);
      }
    }
    // piers and windows
    for (let j = 0; j < NP; j++) {
      const s = sill(j), h = head(j), ultimo = j === NP - 1;
      const grupos = [];
      if (ultimo) {
        let k = 0;
        for (const g of anchos) { grupos.push([k, k + g - 1]); k += g; }
      } else {
        for (let i = 0; i < n; i++) grupos.push([i, i]);
      }
      let previo = base;
      for (const [a, b] of grupos) {
        bloque(previo, wa(a), s, h);
        pano(cara, previo, wa(a), (s + h) / 2 - 0.012, (s + h) / 2 + 0.012, plano - 0.008, 'liso', JUNTA);
        const oscuro = frente && j === 0 && a >= 5;
        ventana(cara, wa(a), wb(b), s, h, nucleo, {
          vidrio: oscuro ? OSC : VID[(a * 3 + j * 5) % 4],
          marco: MARCO, grosor: 0.06, saliente: 0.05, nx: b > a ? 2 : 1, ny: 1
        });
        previo = wb(b);
      }
      bloque(previo, fin, s, h);
      pano(cara, previo, fin, (s + h) / 2 - 0.012, (s + h) / 2 + 0.012, plano - 0.008, 'liso', JUNTA);
    }
  }
  reticula(true, X0, X1, 0.775, 1.75, 0.75, 7, [2, 1, 1, 1, 2]);
  reticula(false, 0, ZB, 0.775, 1.85, 0.8, 5, [2, 1, 2]);

  // ---------- Front ground floor ----------
  caja(1.3, 17.7, 3.0, YB, 1.2, 1.3, 'liso', BEIGE);
  for (const [a, b] of [[2.2, 3.1], [7.1, 8.1], [12.2, 13.1], [17.7, 18.4]])
    caja(a, b, 0, YB, 1.1, 1.3, 'ladrillo', LADR2);
  const local = { vidrio: TIENDA, marco: ALU, grosor: 0.07, saliente: 0.06 };
  ventana('frente', 1.35, 2.2, 0.05, 3.0, 1.3, { ...local, nx: 1, ny: 1 });
  ventana('frente', 3.1, 7.1, 0.05, 3.0, 1.3, { ...local, nx: 2, ny: 1 });
  ventana('frente', 8.1, 12.2, 0.05, 3.0, 1.3, { ...local, nx: 2, ny: 1 });
  ventana('frente', 13.1, 13.6, 0.05, 3.0, 1.3, { ...local, vidrio: OSC, nx: 1, ny: 1 });
  ventana('frente', 13.6, 17.7, 0.05, 3.0, 1.3, { ...local, vidrio: OSC, nx: 2, ny: 1 });
  // door bar and handles
  caja(13.65, 14.75, 1.08, 1.18, 1.22, 1.3, 'metal', 0xd9d9d6);
  caja(14.55, 14.6, 0.85, 1.9, 1.2, 1.3, 'metal', 0xc5bda9);
  caja(14.82, 14.87, 0.85, 1.9, 1.2, 1.3, 'metal', 0xc5bda9);
  caja(4.92, 4.97, 0.7, 2.1, 1.2, 1.3, 'metal', 0xd8d0b8);
  caja(5.24, 5.29, 0.7, 2.1, 1.2, 1.3, 'metal', 0xd8d0b8);
  // shop sign
  caja(4.45, 5.75, 2.98, 3.46, 1.12, 1.2, 'liso', 0x6f6255);
  aviso('frente', 4.47, 5.73, 3.0, 3.44, 1.11, 'ROOM STUDIO', { fondo: 0x6f6255, tinta: 0xf5f0e4 });

  // ---------- Left ground floor ----------
  caja(1.2, 1.3, 3.0, YB, 1.3, 6.4, 'liso', BEIGE);
  ventana('izq', 1.4, 2.6, 0.05, 3.0, 1.3, { ...local, nx: 1, ny: 1 });
  caja(1.15, 1.3, 0, YB, 2.6, 3.3, 'ladrillo', LADR2);
  ventana('izq', 3.3, 6.4, 0.05, 3.0, 1.3, { ...local, nx: 2, ny: 1 });
  caja(1.2, 1.3, 0.9, 2.1, 4.65, 4.7, 'metal', 0xd8d0b8);
  aviso('izq', 7.0, 9.4, 2.2, 2.75, 1.28, 'Calle 87', { fondo: LADR, tinta: 0xe6e0d6 });
  // side entrance with stone surround
  caja(1.1, 1.3, 0, 3.0, 10.0, 10.25, 'concreto', PIEDRA);
  caja(1.1, 1.3, 0, 3.0, 13.25, 13.5, 'concreto', PIEDRA);
  caja(1.1, 1.3, 2.75, 3.0, 10.25, 13.25, 'concreto', PIEDRA);
  ventana('izq', 10.25, 13.25, 0.05, 2.75, 1.3, { ...local, vidrio: 0x3c4744, nx: 3, ny: 1 });

  // ---------- Brick strips with small windows ----------
  const chica = { vidrio: 0x607b7a, marco: 0x8b8d88, grosor: 0.05, saliente: 0.04 };
  for (let j = 0; j < NP; j++) {
    const y0 = 4.7 + 3 * j, y1 = y0 + 1.3;
    ventana('frente', 18.75, 19.75, y0, y1, 1.2, { ...chica, vidrio: j === 0 ? OSC : 0x607b7a });
    pano('frente', 18.7, 19.8, y1, y1 + 0.1, 1.185, 'liso', 0x6e4636);
    ventana('izq', 14.55, 15.45, y0, y1, 1.1, chica);
  }
  ventana('frente', 18.75, 19.85, 0.8, 3.05, 1.2, { vidrio: OSC, marco: ALU, grosor: 0.06, saliente: 0.05 });

  // ---------- Low annex on the right ----------
  ventana('frente', 20.7, 25.5, 0.05, 3.15, 1.2, { vidrio: OSC, marco: ALU, grosor: 0.08, saliente: 0.06, nx: 2, ny: 1 });
  caja(20.95, 24.45, 3.38, 4.48, 1.12, 1.2, 'liso', 0xe9ebf0);
  aviso('frente', 20.97, 24.43, 3.9, 4.46, 1.11, 'Colliers  INMUEBLE DISPONIBLE', { fondo: 0xf1f2f5, tinta: 0x2b3a86 });
  aviso('frente', 20.97, 24.43, 3.4, 3.9, 1.11, '316 397 9827', { fondo: 0x2f3f92, tinta: 0xffffff });
  // slatted screen above the annex
  caja(XB, 24.4, 4.6, 6.2, 1.36, 1.42, 'liso', 0x4f4738);
  for (let i = 0; i < 36; i++) {
    const x = XB + 0.02 + i * 0.111;
    caja(x, x + 0.065, 4.6, 6.3, 1.28, 1.36, 'liso', i % 3 === 0 ? 0x7d705a : 0x706550);
  }
  caja(24.4, 25.6, 4.6, 6.6, 1.2, 2.2, 'ladrillo', LADR);
  caja(24.35, 25.65, 6.6, 6.7, 1.2, 2.25, 'concreto', 0x8c7a6b);
  // annex roof
  techo(XB, XR, 1.45, ZF, 4.62, 'concreto', 0x85807a);
  caja(26.7, XR, 4.6, 5.1, 2.2, ZF, 'ladrillo', LADR);
  caja(XB, 26.7, 4.6, 5.1, 15.8, ZF, 'ladrillo', LADR);

  // ---------- Back facade ----------
  rejilla(2, 19.6, 4.0, 25.0, 6, NP, (a0, a1, y0, y1, i, j) => {
    ventana('fondo', a0, a1, y0, y1, ZF - 0.08, { vidrio: VID[(i + j) % 4], marco: 0x6f706c, grosor: 0.18, saliente: 0.07 });
  }, { margenX: 0.75, margenY: 0.8 });
  pano('fondo', 9.4, 10.6, 0, 2.3, ZF - 0.001, 'metal', 0x55534f);

  // ---------- Right party wall: small stair windows ----------
  for (let j = 1; j < NP; j++) {
    ventana('der', 4.5, 5.5, 4.7 + 3 * j, 6.0 + 3 * j, XB, chica);
    ventana('der', 11.0, 12.0, 4.7 + 3 * j, 6.0 + 3 * j, XB, chica);
  }

  // ---------- Roof ----------
  techo(0.4, X1, 0.3, ZB, YR + 0.02, 'concreto', 0x7f7c77);
  techo(X1, XB, 1.2, ZF, YR + 0.02, 'concreto', 0x7f7c77);
  techo(1.1, X1, ZB, ZF, YR + 0.02, 'concreto', 0x7f7c77);
  caja(18.15, X1, YR, YT, 0.3, 1.2, 'concreto', PIEDRA);
  caja(X1, XB, YR, 25.0, 1.2, 1.4, 'ladrillo', LADR);
  caja(20.2, XB, YR, 25.0, 1.4, ZF, 'ladrillo', LADR);
  caja(1.1, 20.2, YR, 25.0, 15.8, ZF, 'ladrillo', LADR);
  caja(1.1, 1.3, YR, 25.0, ZB, 15.8, 'ladrillo', LADR);
  // lift and stair housing, set well back
  caja(11.5, 17.0, YR, 26.8, 8.5, 13.5, 'ladrillo', LADR);
  techo(11.5, 17.0, 8.5, 13.5, 26.8, 'concreto', 0x85807a);
  pano('frente', 12.2, 13.1, YR, 26.6, 8.48, 'metal', 0x62625f);
  caja(5.0, 7.2, YR, 25.7, 8.5, 10.2, 'metal', 0x9a9c9b);
}
