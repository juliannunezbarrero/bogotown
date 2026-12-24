export const medidas = { ancho: 17.3, fondo: 31.1, alto: 28.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1d2024, GRAFITO = 0x2b2f35, CONC = 0xa3988a, GRIS = 0xb4b8bb;
  const AZUL = 0x86abd2, AZULCLARO = 0xa9c4de, MARCO = 0x34568f, VIDRIO = 0x65757c, BLANCO = 0xd9dad6;
  const X0 = 0.32, X1 = 17.28, ZF = 30.95;

  // ---------- PODIUM: two storeys ----------
  const zi = 2.6, zd = 1.7, hi = 8.0, hd = 6.3;
  caja(X0, 8.8, 0, hi, zi, ZF, 'liso', GRAFITO);
  caja(8.8, X1, 0, hd, zd, ZF, 'liso', GRAFITO);
  techo(X0, 8.8, zi, ZF, hi + 0.01, 'concreto', 0x8c8d8b);
  techo(8.8, X1, zd, ZF, hd + 0.01, 'concreto', 0x8c8d8b);

  // Projecting concrete blade wall at the left end
  caja(X0, 0.8, 0, 8.3, 0.75, 7.0, 'concreto', CONC);
  for (let k = 1; k < 5; k++) pano('der', 0.76, zi, k * 1.65, k * 1.65 + 0.03, 0.81, 'liso', 0x867c70);

  // Left double-height glazed bay
  caja(0.8, 1.3, 0, hi + 0.1, zi - 0.5, zi, 'metal', NEGRO);
  const ejes = [1.3, 2.9, 4.8, 6.6, 8.3];
  for (let i = 0; i < 4; i++) {
    const a = ejes[i], b = ejes[i + 1];
    if (i < 3) {
      ventana('frente', a, b, 0.1, 3.2, zi, { vidrio: VIDRIO, marco: NEGRO, grosor: 0.06 });
    } else {
      ventana('frente', a, b, 0.05, 2.5, zi, { vidrio: 0x2d363b, marco: NEGRO, grosor: 0.09, nx: 2 });
      ventana('frente', a, b, 2.5, 3.2, zi, { vidrio: VIDRIO, marco: NEGRO, grosor: 0.06 });
      caja(7.32, 7.36, 0.95, 1.5, zi - 0.12, zi, 'metal', 0xb8bcc0);
      caja(7.54, 7.58, 0.95, 1.5, zi - 0.12, zi, 'metal', 0xb8bcc0);
    }
    ventana('frente', a, b, 3.75, 6.1, zi, { vidrio: 0x7b8c93, marco: NEGRO, grosor: 0.05 });
    ventana('frente', a, b, 6.1, 7.85, zi, { vidrio: 0x8fa1a9, marco: NEGRO, grosor: 0.05 });
  }
  caja(0.8, 8.3, 3.2, 3.75, zi - 0.25, zi, 'metal', NEGRO);
  caja(0.8, 8.3, 7.85, 8.1, zi - 0.12, zi + 0.2, 'metal', NEGRO);
  caja(0.8, 8.3, 0, 0.1, zi - 0.12, zi, 'metal', NEGRO);

  // Black portal pier between the two bays
  caja(8.3, 9.3, 0, hi + 0.1, 1.0, 3.2, 'metal', NEGRO);
  pano('frente', 8.78, 8.81, 0, hi, 0.99, 'liso', 0x3d4249);

  // Right glazed bay, lower and with a black fascia
  const n = 6, w = (17.0 - 9.3) / n;
  for (let i = 0; i < n; i++) {
    const a = 9.3 + i * w, b = a + w;
    ventana('frente', a, b, 0.1, 2.35, zd, { vidrio: 0x56656c, marco: NEGRO, grosor: 0.06, nx: i === 2 || i === 3 ? 2 : 1 });
    ventana('frente', a, b, 2.35, 3.2, zd, { vidrio: 0x62727a, marco: NEGRO, grosor: 0.06 });
    ventana('frente', a, b, 3.75, 5.65, zd, { vidrio: 0x6d7e87, marco: NEGRO, grosor: 0.06 });
  }
  caja(9.3, X1, 3.2, 3.75, zd - 0.25, zd, 'metal', NEGRO);
  caja(9.3, X1, 5.65, 6.4, zd - 0.7, zd + 0.2, 'metal', NEGRO);
  caja(9.3, X1, 0, 0.1, zd - 0.12, zd, 'metal', NEGRO);
  caja(17.0, X1, 0, 5.65, zd - 0.3, zd, 'metal', NEGRO);
  caja(11.0, 11.6, 0, 2.5, zd - 0.4, zd, 'liso', BLANCO);

  // ---------- SET-BACK GLASS TOWER ----------
  const H = 26.8, zt = 8.4, zp = 6.2, zr = 28.0;
  const niveles = [8.0, 10.8, 14.2, 17.6, 21.0, 24.5, H];
  caja(6.9, X1, 6.0, H, zt, zr, 'liso', GRIS);
  caja(0.9, 5.2, 7.8, H, zp, zr, 'liso', GRIS);
  caja(5.2, 6.9, 7.8, H - 0.1, zt + 0.7, zr, 'liso', GRIS);

  // Main curtain wall: irregular vertical rhythm
  const cols = [7.15, 8.5, 10.25, 12.9, 14.35, 15.8, 17.2];
  const filas = [6.3, 7.8, 10.8, 14.2, 17.6, 21.0, 24.5, H];
  for (let j = 0; j < filas.length - 1; j++) {
    for (let i = 0; i < cols.length - 1; i++) {
      ventana('frente', cols[i], cols[i + 1], filas[j], filas[j + 1], zt, {
        vidrio: j > 3 ? AZUL : AZULCLARO, marco: MARCO, grosor: 0.035, saliente: 0.04
      });
    }
  }
  // Deep blue vertical fin and edge trims
  caja(6.85, 7.15, 7.8, H + 0.12, zt - 0.4, zt + 0.1, 'metal', 0x1f3563);
  caja(17.16, X1, 6.3, H + 0.12, zt - 0.12, zt, 'metal', 0x2b4675);
  caja(6.9, X1, H, H + 0.15, zt - 0.08, zt + 0.2, 'metal', 0x2b4675);

  // Projecting glass prism on the left
  for (let j = 0; j < niveles.length - 1; j++) {
    const y0 = niveles[j], y1 = niveles[j + 1];
    ventana('frente', 0.9, 3.05, y0, y1, zp, { vidrio: 0x78a2d2, marco: MARCO, grosor: 0.045, saliente: 0.04 });
    ventana('frente', 3.05, 5.2, y0, y1, zp, { vidrio: 0x78a2d2, marco: MARCO, grosor: 0.045, saliente: 0.04 });
    ventana('der', zp, zt + 0.7, y0, y1, 5.2, { vidrio: 0x40566d, marco: 0x202a38, grosor: 0.06, saliente: 0.04, nx: 2 });
    ventana('izq', zp, 12.2, y0, y1, 0.9, { vidrio: AZUL, marco: MARCO, grosor: 0.045, saliente: 0.04, nx: 3 });
    // Recessed glazed joint between prism and main volume
    ventana('frente', 5.2, 6.9, y0, y1 - (j === 5 ? 0.1 : 0), zt + 0.7, { vidrio: 0xb4c7d6, marco: MARCO, grosor: 0.05, saliente: 0.04 });
  }
  caja(0.85, 5.25, H, H + 0.15, zp - 0.06, zp + 0.2, 'metal', 0x2b4675);
  caja(5.02, 5.25, H, H + 0.15, zp, zt + 0.7, 'metal', 0x2b4675);
  caja(0.85, 1.05, H, H + 0.15, zp, zr, 'metal', 0x2b4675);

  // ---------- SIDES: party walls with panel joints ----------
  for (let j = 1; j < niveles.length - 1; j++) {
    const y = niveles[j];
    pano('izq', 12.2, zr, y - 0.03, y + 0.03, 0.885, 'liso', 0x8b9094);
    pano('der', zt, zr, y - 0.03, y + 0.03, 17.29, 'liso', 0x8b9094);
  }
  for (let k = 0; k < 4; k++) {
    const z = 15 + k * 3.2;
    pano('izq', z, z + 0.05, 8, H, 0.885, 'liso', 0x8b9094);
    pano('der', z, z + 0.05, 6.3, H, 17.29, 'liso', 0x8b9094);
  }

  // ---------- BACK ----------
  for (let j = 0; j < niveles.length - 1; j++) {
    const y0 = niveles[j], y1 = niveles[j + 1];
    rejilla(1.3, 16.9, y0 + 0.7, y1 - 0.35, 6, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, zr, { vidrio: AZULCLARO, marco: 0x4a5560, nx: 2 });
    }, { margenX: 0.12, margenY: 0 });
  }
  rejilla(1.0, 16.8, 3.9, 5.7, 6, 1, (a0, a1, b0, b1) => {
    ventana('fondo', a0, a1, b0, b1, ZF, { vidrio: VIDRIO, marco: NEGRO, nx: 2 });
  }, { margenX: 0.25, margenY: 0 });
  ventana('fondo', 7.6, 9.8, 0.05, 2.6, ZF, { vidrio: 0x39444a, marco: NEGRO, nx: 2 });

  // ---------- ROOF ----------
  techo(0.9, 5.2, zp, zr, H + 0.01, 'concreto', 0x969896);
  techo(5.2, 6.9, zt + 0.7, zr, H - 0.09, 'concreto', 0x969896);
  techo(6.9, X1, zt, zr, H + 0.01, 'concreto', 0x969896);
  caja(0.9, X1, H - 0.1, H + 0.15, zr - 0.2, zr, 'liso', GRIS);
  caja(17.08, X1, H, H + 0.15, zt, zr, 'liso', GRIS);
  caja(6.5, 11.5, H - 0.1, 28.6, 18.5, 24.5, 'liso', 0xa7abad);
  techo(6.5, 11.5, 18.5, 24.5, 28.6, 'concreto', 0x8f9190);
  caja(12.8, 15.2, H, H + 1.1, 19.5, 21.5, 'metal', 0x9da2a5);
  caja(12.8, 15.2, H, H + 1.1, 22.5, 24.5, 'metal', 0x9da2a5);
}
