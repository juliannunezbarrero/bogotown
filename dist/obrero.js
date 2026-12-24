import {construir} from './geometria.js';
self.onmessage = ({data}) => {
  try {
    const m=construir(...data);
    self.postMessage({m},m.flatMap(g=>[g.p.buffer,g.n.buffer,g.c.buffer,g.i.buffer]));
  } catch(err){ self.postMessage({error:String(err)}) }
};
