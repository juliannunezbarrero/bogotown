export const medidas = { ancho: 31, fondo: 26.4, alto: 15.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8694c, BR2 = 0x8f5540, GRIS = 0x62564f, GRIS2 = 0x4c423d;
  const VID = 0x59656b, MAR = 0x51473a, OSC = 0x2c2624, ROOF = 0x77716a;
  const L = 'ladrillo';
  const H0 = 2.7, HT = 14.1;
  const sills = [4.0, 6.6, 9.2, 11.8], WH = 1.5;

  // ---------- main volumes ----------
  caja(0.2, 29.2, H0, 13.8, 1.0, 26.2, L, BR);
  caja(29.2, 29.9, 0, 13.8, 3.2, 26.2, L, BR);
  caja(0.2, 12.2, 0, H0, 1.2, 26.2, L, BR);
  caja(17.2, 29.2, 0, H0, 1.2, 26.2, L, BR);
  caja(12.2, 17.2, 0, H0, 3.0, 26.2, L, BR);

  // ---------- street facades (front and right side share the composition) ----------
  function fachada(cara) {
    const fr = cara === 'frente';
    const k = fr ? 1 : 23 / 29;
    const o = fr ? 0.2 : 3.2;
    for (const s of [-1, 1]) {
      const A = h => o + (14.5 + s * h) * k;
      const B = (h0, h1, y0, y1, d0, d1, m, c) => {
        const a = Math.min(A(h0), A(h1)), b = Math.max(A(h0), A(h1));
        if (fr) caja(a, b, y0, y1, d0, d1, m, c);
        else caja(30.9 - d1, 30.9 - d0, y0, y1, a, b, m, c);
      };
      const P = (h, y, d) => fr ? [A(h), y, d] : [30.9 - d, y, A(h)];
      const V = (h0, h1, y0, y1, d, op) => {
        const a = Math.min(A(h0), A(h1)), b = Math.max(A(h0), A(h1));
        ventana(cara, a, b, y0, y1, fr ? d : 30.9 - d,
          Object.assign({ vidrio: VID, marco: MAR, grosor: 0.07, saliente: 0.05 }, op || {}));
      };

      // side bay with two window columns
      B(12.9, 14.5, H0, HT, 0.1, 1.0, L, BR);
      B(7.0, 12.9, H0, HT, 0.4, 1.0, L, BR);
      B(9.4, 10.3, 3.85, 13.4, 0.1, 0.4, L, BR);
      B(7.0, 12.9, H0, 3.85, 0.1, 0.4, L, BR);
      B(7.0, 12.9, 13.4, HT, 0.1, 0.4, L, BR);
      for (const c of [[7.0, 9.4], [10.3, 12.9]]) {
        B(c[0] - 0.12, c[1] + 0.12, 3.83, 3.98, 0.0, 0.4, L, BR2);
        B(c[0] - 0.12, c[0] + 0.02, 3.98, 13.4, 0.03, 0.4, L, BR2);
        B(c[1] - 0.02, c[1] + 0.12, 3.98, 13.4, 0.03, 0.4, L, BR2);
        for (let i = 0; i < 4; i++) {
          const y = sills[i], a = c[0] + 0.03, b = c[1] - 0.03, w = b - a;
          V(a, a + w * 0.2, y, y + WH, 0.4);
          V(a + w * 0.2, b - w * 0.16, y, y + WH, 0.4);
          V(b - w * 0.16, b, y, y + WH, 0.4);
          if (i < 3) {
            B(a, b, y + WH, y + 2.6, 0.32, 0.4, 'concreto', GRIS);
            B(a, b, y + 2.02, y + 2.05, 0.3, 0.32, 'liso', GRIS2);
          }
        }
      }
      B(7.0, 14.5, 13.95, 14.15, 0.04, 0.4, L, BR2);

      // tower pier with corbelled chimney top
      B(5.2, 7.0, H0, 14.5, 0.06, 1.0, L, BR);
      B(5.2, 7.0, 13.8, 14.5, 1.0, 1.4, L, BR);
      B(5.35, 6.85, 14.5, 15.0, 0.16, 1.3, L, BR);
      B(5.27, 6.93, 15.0, 15.12, 0.09, 1.38, L, BR2);
      B(5.2, 7.0, 15.12, 15.28, 0.02, 1.45, L, BR2);
      B(5.2, 7.0, 0, H0, 0.85, 1.25, L, BR);

      // recessed window column
      B(3.5, 5.2, H0, HT, 0.8, 1.0, L, BR);
      B(3.5, 5.2, 13.9, 14.15, 0.7, 0.8, L, BR2);
      for (let i = 0; i < 4; i++) {
        const y = sills[i];
        V(3.55, 5.15, y - 0.1, y + WH, 0.8, { nx: 2 });
        B(3.55, 5.15, y + 0.28, y + 0.33, 0.73, 0.8, 'metal', MAR);
        if (i < 3) B(3.52, 5.18, y + WH, y + 2.5, 0.74, 0.8, 'concreto', GRIS);
      }

      // pilaster beside the centre
      B(2.5, 3.5, H0, 14.45, 0.0, 1.0, L, BR);
      B(2.5, 3.5, 13.8, 14.45, 1.0, 1.2, L, BR);
      B(2.42, 3.58, 14.45, 14.6, -0.05, 1.25, L, BR2);
      B(2.55, 3.45, 14.6, 14.85, 0.03, 1.15, L, BR);

      // centre
      B(0, 2.5, H0, 13.9, 0.4, 1.0, L, BR);
      B(0, 2.5, H0, 3.85, 0.1, 0.4, L, BR);
      B(0, 0.25, 3.85, 10.75, 0.1, 0.4, L, BR);
      B(2.1, 2.5, 3.85, 10.75, 0.1, 0.4, L, BR);
      B(0, 2.5, 10.75, 13.9, 0.1, 0.4, L, BR);
      B(0.2, 2.2, 3.83, 3.98, 0.0, 0.4, L, BR2);
      B(0.15, 0.27, 3.98, 10.85, 0.03, 0.4, L, BR2);
      B(2.08, 2.2, 3.98, 10.85, 0.03, 0.4, L, BR2);
      B(0.15, 2.2, 10.75, 10.9, 0.02, 0.1, L, BR2);
      for (let i = 0; i < 3; i++) {
        const y = sills[i];
        V(0.28, 2.07, y, y + WH, 0.4, { nx: 2 });
        B(0.28, 2.07, y + 0.33, y + 0.38, 0.32, 0.4, 'metal', MAR);
        if (i < 2) B(0.28, 2.07, y + WH, y + 2.6, 0.32, 0.4, 'concreto', GRIS);
      }
      // dentilled cornice below the attic windows
      B(0, 2.5, 11.42, 11.56, 0.0, 0.1, L, BR2);
      for (let q = 0; q < 10; q++) B(0.06 + q * 0.25, 0.18 + q * 0.25, 11.3, 11.42, 0.03, 0.1, L, BR2);
      V(0.45, 1.9, 11.85, 13.15, 0.1, { nx: 2 });

      // stepped gable
      cuad(P(2.5, 13.9, 0.1), P(2.5, 14.1, 0.1), P(0, 15.4, 0.1), P(0, 13.9, 0.1), L, BR);
      cuad(P(2.5, 13.8, 0.5), P(2.5, 14.1, 0.5), P(0, 15.4, 0.5), P(0, 13.8, 0.5), L, BR);
      cuad(P(2.5, 14.12, 0.02), P(2.5, 14.12, 0.55), P(0, 15.42, 0.55), P(0, 15.42, 0.02), L, BR2);
      cuad(P(2.5, 13.94, 0.04), P(2.5, 14.12, 0.04), P(0, 15.42, 0.04), P(0, 15.24, 0.04), L, BR2);

      // soldier course at the bottom edge and soffit
      B(7.0, 14.5, H0, 2.95, 0.07, 0.1, L, BR2);
      B(5.2, 7.0, H0, 2.95, 0.03, 0.06, L, BR2);
      B(3.5, 5.2, H0, 2.95, 0.77, 0.8, L, BR2);
      B(0, 2.5, H0, 2.95, 0.07, 0.1, L, BR2);
      for (const r of [[0, 3.5, 0.1], [3.5, 5.2, 0.8], [5.2, 14.5, 0.1]])
        cuad(P(r[0], H0, r[2]), P(r[1], H0, r[2]), P(r[1], H0, 1.2), P(r[0], H0, 1.2), 'liso', 0x8a6b55);

      // ground floor
      const g = fr ? 1.2 : 1.0;
      B(fr ? 2.5 : 0, 14.5, 0, 0.16, g - 0.04, g, 'liso', OSC);
      if (fr && s < 0) {
        // left: gate and barred windows
        V(11.0, 13.0, 0.16, 2.45, g, { vidrio: 0x23282a, marco: OSC, nx: 6, ny: 2 });
        V(7.7, 9.5, 1.0, 2.4, g, { nx: 5, ny: 3 });
        V(3.6, 5.1, 1.0, 2.45, g, { nx: 5, ny: 3 });
      } else {
        V(10.1, 10.55, 1.1, 2.5, g, { vidrio: 0x343b3e });
        V(10.55, 12.3, 1.1, 2.5, g, { vidrio: 0x343b3e });
        V(12.3, 12.8, 1.1, 2.5, g, { vidrio: 0x343b3e });
        B(10.0, 12.9, 0.95, 1.08, g - 0.05, g, L, BR2);
        V(7.15, 7.95, 2.0, 2.5, g, { vidrio: 0x2a2f31 });
        V(3.6, 5.1, 1.15, 2.5, g, { vidrio: 0x343b3e, nx: 2 });
        if (!fr) V(0.4, 2.1, 1.1, 2.5, g, { nx: 2 });
      }
    }
  }
  fachada('frente');
  fachada('der');

  // ---------- entrance porch ----------
  cuad([12.2, H0, 1.2], [17.2, H0, 1.2], [17.2, H0, 3.0], [12.2, H0, 3.0], 'liso', 0x8a6b55);
  caja(12.2, 17.2, 0, 0.15, 0.6, 3.0, L, 0x8b5a48);
  caja(12.3, 12.95, 0, H0, 0.25, 0.9, L, BR);
  caja(16.45, 17.1, 0, H0, 0.25, 0.9, L, BR);
  ventana('frente', 13.6, 14.7, 0.15, 2.45, 3.0, { vidrio: 0x23282a, marco: OSC, nx: 3, ny: 3 });
  ventana('frente', 14.7, 15.8, 0.15, 2.45, 3.0, { vidrio: 0x23282a, marco: OSC, nx: 3, ny: 3 });
  ventana('frente', 12.5, 13.3, 0.9, 2.4, 3.0, { vidrio: 0x343b3e, marco: MAR });
  ventana('frente', 16.1, 16.9, 0.9, 2.4, 3.0, { vidrio: 0x343b3e, marco: MAR });
  aviso('frente', 13.4, 16.0, 3.05, 3.5, 0.08, 'CARAGOLI', { fondo: 0xa8694c, tinta: 0x3a2a22 });
  // street nameplate on the right corner pier
  caja(27.75, 28.75, 3.3, 3.62, 0.07, 0.1, 'liso', 0x4f7f7c);

  // ---------- small windows on the blank side walls ----------
  for (let i = 0; i < 4; i++) {
    const y = sills[i] + 0.6;
    ventana('der', 2.35, 2.95, y, y + 0.6, 29.2, { vidrio: 0x2f3638, marco: MAR, saliente: 0.04 });
    ventana('izq', 9.4, 10.1, y, y + 0.6, 0.2, { vidrio: 0x2f3638, marco: MAR, saliente: 0.04 });
    // rear part of the left side
    for (const z of [14.0, 18.0, 22.0])
      ventana('izq', z, z + 1.8, sills[i], sills[i] + 1.4, 0.2, { vidrio: VID, marco: MAR, saliente: 0.04, nx: 2 });
  }

  // ---------- back facade ----------
  for (let c = 0; c < 6; c++) {
    const x = 1.9 + c * 4.65;
    for (let i = 0; i < 4; i++) {
      ventana('fondo', x, x + 2.5, sills[i], sills[i] + WH, 26.2, { vidrio: VID, marco: MAR, nx: 3 });
      if (i < 3) caja(x, x + 2.5, sills[i] + WH, sills[i] + 2.6, 26.2, 26.25, 'concreto', GRIS);
    }
    caja(x - 0.1, x + 2.6, 3.85, 4.0, 26.2, 26.3, L, BR2);
    ventana('fondo', x, x + 2.5, 1.1, 2.4, 26.2, { vidrio: 0x343b3e, marco: MAR, nx: 3 });
  }

  // ---------- roof and parapets ----------
  techo(0.4, 29.2, 1.0, 26.0, 13.83, 'concreto', ROOF);
  techo(29.2, 29.9, 3.4, 26.0, 13.83, 'concreto', ROOF);
  caja(0.2, 0.42, 13.8, 14.1, 1.0, 26.2, L, BR);
  caja(0.2, 0.44, 14.1, 14.18, 0.4, 26.2, L, BR2);
  caja(0.42, 30.0, 13.8, 14.1, 25.98, 26.2, L, BR);
  caja(0.42, 30.0, 14.1, 14.18, 25.96, 26.22, L, BR2);
  caja(28.98, 29.2, 13.8, 14.1, 1.0, 3.4, L, BR);
  caja(29.2, 30.0, 13.8, 14.1, 3.2, 3.42, L, BR);
  // stair and lift head, set back from both streets
  caja(12.2, 17.2, 13.8, 15.3, 11.5, 16.5, L, BR);
  caja(12.1, 17.3, 15.3, 15.42, 11.4, 16.6, 'concreto', 0x8b857c);
  ventana('fondo', 14.0, 14.9, 13.85, 15.1, 16.5, { vidrio: 0x343b3e, marco: MAR });
  caja(6.0, 7.2, 13.8, 14.7, 13.0, 14.2, L, BR);
  caja(22.0, 23.2, 13.8, 14.7, 13.0, 14.2, L, BR);
}
