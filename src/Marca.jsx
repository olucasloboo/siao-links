import { motion } from 'motion/react';
import { letras, faixa, assinatura } from './logo.js';

const traco = [0.65, 0.05, 0.36, 1];

// Logo que se desenha: contorno, preenchimento e a faixa de cores correndo da esquerda para a direita
export function Logo({ className, espera = 0, aoVer = false }) {
  const gatilho = aoVer ? { initial: 'fora', whileInView: 'dentro', viewport: { once: true, amount: 0.6 } } : { initial: 'fora', animate: 'dentro' };
  return (
    <motion.svg className={className} viewBox="-14 0 4646 1420" role="img" aria-label="Gráfica Sião, Gráfica e Editora" {...gatilho}>
      {letras.map((d, i) => (
        <motion.path key={i} d={d} fill="currentColor" stroke="currentColor" strokeWidth="22"
          variants={{
            fora: { pathLength: 0, fillOpacity: 0, strokeOpacity: 1 },
            dentro: {
              pathLength: 1, fillOpacity: 1, strokeOpacity: 0,
              transition: {
                pathLength: { duration: 0.9, delay: espera + i * 0.07, ease: traco },
                fillOpacity: { duration: 0.5, delay: espera + 0.65 + i * 0.05 },
                strokeOpacity: { duration: 0.3, delay: espera + 1.3 },
              },
            },
          }} />
      ))}
      {faixa.map(([x, w, cor], i) => (
        <motion.rect key={cor} x={x} y="1124.55" width={w} height="56.59" fill={cor} style={{ originX: 0 }}
          variants={{ fora: { scaleX: 0 }, dentro: { scaleX: 1, transition: { duration: 0.22, delay: espera + 0.6 + i * 0.05, ease: 'easeOut' } } }} />
      ))}
      <motion.path d={assinatura} className="logo-assina" variants={{ fora: { opacity: 0 }, dentro: { opacity: 1, transition: { duration: 0.6, delay: espera + 1.1 } } }} />
    </motion.svg>
  );
}

// Logo do topo: já pronta, é onde a logo da abertura pousa
export const LogoFixa = ({ className }) => (
  <svg className={className} viewBox="0 0 4618.36 1414.46" role="img" aria-label="Gráfica Sião, Gráfica e Editora">
    <g fill="currentColor">{letras.map((d, i) => <path key={i} d={d} />)}</g>
    {faixa.map(([x, w, cor]) => <rect key={cor} x={x} y="1124.55" width={w} height="56.59" fill={cor} />)}
    <path d={assinatura} fill="#4B4B4D" />
  </svg>
);

// Borda recortada do selo, calculada uma vez
const borda = (() => {
  const n = 26, p = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, b = ((i + 0.5) / n) * Math.PI * 2, c = ((i + 1) / n) * Math.PI * 2;
    const pt = (ang, r) => `${(100 + Math.cos(ang) * r).toFixed(2)} ${(100 + Math.sin(ang) * r).toFixed(2)}`;
    if (!i) p.push(`M${pt(a, 90)}`);
    p.push(`Q${pt(b, 104)} ${pt(c, 90)}`);
  }
  return p.join('') + 'Z';
})();

export function Selo() {
  return (
    <motion.div className="selo" initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }}
      transition={{ type: 'spring', stiffness: 170, damping: 13, delay: 0.9 }} whileTap={{ scale: 0.9, rotate: 20 }}>
      <svg viewBox="0 0 200 200" role="img" aria-label="Desde 2005 em Feira de Santana, Bahia">
        <defs><path id="anel" d="M100,100 m-70,0 a70,70 0 1,1 140,0 a70,70 0 1,1 -140,0" /></defs>
        <g className="selo-gira">
          <path d={borda} fill="#0077BD" />
          <circle cx="100" cy="100" r="85" fill="none" stroke="rgba(255,255,255,.4)" />
          <text className="selo-anel"><textPath href="#anel" textLength="432" lengthAdjust="spacing">FEIRA DE SANTANA • BAHIA • GRÁFICA SIÃO • </textPath></text>
        </g>
        <circle cx="100" cy="100" r="58" fill="rgba(0,0,0,.12)" stroke="rgba(255,255,255,.6)" strokeWidth="1.2" strokeDasharray="3 4" />
        <text x="100" y="82" className="selo-desde" textAnchor="middle">DESDE</text>
        <text x="100" y="121" className="selo-ano" textAnchor="middle">2005</text>
      </svg>
    </motion.div>
  );
}
