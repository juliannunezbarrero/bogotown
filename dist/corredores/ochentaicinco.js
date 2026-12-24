export default {
  nombre:'Avenida Calle 85 · Carrera 7–20',
  vias:['Avenida Calle 85'],
  eje:'x',
  tramos:[
    {desde:1188,hasta:1040,nombre:'Carrera 7–9 · torres y locales',radio:52,izq:['comercio','cristal','ladrillo'],der:['comercio','cristal','torre'],calle:'comercio',anden:'mixto',guia:true},
    {desde:1040,hasta:743,nombre:'Carrera 9–11 · torres y comercio',radio:55,izq:['cristal','ladrillo','comercio'],der:['cristal','comercio','ladrillo'],calle:'avenida',anden:'mixto',guia:true},
    {desde:743,hasta:592,nombre:'Carrera 11 · cruce y locales',radio:58,izq:['cristal','bandas','comercio'],der:['ladrillo','comercio','cristal'],calle:'comercio',anden:'mixto',guia:true},
    {desde:592,hasta:389,nombre:'Carrera 12–13 · oficinas y vivienda',radio:52,izq:['ladrillo','cristal','comercio'],der:['cristal','ladrillo','bandas'],calle:'comercio',anden:'mixto',guia:false},
    {desde:389,hasta:289,nombre:'Carrera 13 · edificios mixtos',radio:52,izq:['cristal','comercio','ladrillo'],der:['ladrillo','cristal','comercio'],calle:'comercio',anden:'mixto',guia:false},
    {desde:289,hasta:158,nombre:'Carrera 14–15 · locales y oficinas',radio:52,izq:['cristal','ladrillo','comercio'],der:['comercio','ladrillo','bandas'],calle:'comercio',anden:'mixto',guia:false},
    {desde:158,hasta:68,nombre:'Carrera 15 · avenida arbolada',radio:55,izq:['cristal','bandas','comercio'],der:['ladrillo','cristal','comercio'],calle:'avenida',anden:'loseta',guia:false},
    {desde:68,hasta:-1,nombre:'Carrera 16–16A · vivienda y locales',radio:52,izq:['ladrillo','balcones','cristal'],der:['ladrillo','cristal','comercio'],calle:'comercio',anden:'mixto',guia:false},
    {desde:-1,hasta:-163,nombre:'Carrera 16A–19A · vivienda mixta',radio:52,izq:['ladrillo','balcones','cristal'],der:['ladrillo','cristal','comercio'],calle:'residencial',anden:'mixto',guia:false},
    {desde:-163,hasta:-238,nombre:'Carrera 19A · esquina',radio:55,izq:['ladrillo','cristal','comercio'],der:['ladrillo','cristal','comercio'],calle:'avenida',anden:'mixto',guia:false},
    {desde:-238,hasta:-382,nombre:'Carrera 19A–20 · enlace con Autopista',radio:65,izq:['cristal','comercio','ladrillo'],der:['ladrillo','cristal','comercio'],calle:'avenida',anden:'mixto',guia:true},
  ],
  hitos:[]
}
