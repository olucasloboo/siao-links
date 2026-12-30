import { useEffect, useRef, useState } from 'react';
import { letras, faixa, assinatura, contornos } from './logo.js';

// Mesma abertura do site: o contorno da logo se desenha, a cor preenche, um brilho passa
// e a logo voa até o topo da página enquanto a cortina de cimento sobe.
const PROPORCAO = 1414.46 / 4618.36;
const espera = (ms) => new Promise((r) => setTimeout(r, ms));

export default function Abertura({ aoRevelar, aoTerminar }) {
  const [fase, setFase] = useState('');
  const logo = useRef(null);

  useEffect(() => {
    let vivo = true;
    const raiz = document.documentElement;
    const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    scrollTo(0, 0);
    raiz.classList.add('abrindo');

    const LW = Math.round(Math.min(460, innerWidth * 0.74));
    const LH = Math.round(LW * PROPORCAO);
    const X = Math.round((innerWidth - LW) / 2), Y = Math.round((innerHeight - LH) / 2);
    Object.assign(logo.current.style, { width: `${LW}px`, height: `${LH}px`, left: `${X}px`, top: `${Y}px` });

    (async () => {
      await espera(120);
      if (!vivo) return;
      setFase('desenha');
      if (calmo) await espera(300);
      else {
        await espera(2550);
        if (!vivo) return;
        setFase('desenha pronto brilha');
        await espera(800);
      }
      await Promise.race([document.fonts.ready, espera(800)]);
      if (!vivo) return;
      const alvo = document.querySelector('.topo .logo').getBoundingClientRect();
      logo.current.style.transition = 'transform 1.1s cubic-bezier(.77,0,.18,1)';
      logo.current.style.transform = `translate(${alvo.left - X}px,${alvo.top - Y}px) scale(${alvo.width / LW})`;
      setFase('desenha pronto brilha revela');
      await espera(350);
      if (!vivo) return;
      aoRevelar();
      await espera(800);
      if (!vivo) return;
      raiz.classList.remove('abrindo');
      aoTerminar();
    })();
    return () => { vivo = false; raiz.classList.remove('abrindo'); };
  }, []);

  return (
    <div className={`abertura ${fase}`} aria-hidden="true">
      <div className="cortina" />
      <div className="voa" ref={logo}>
        <svg viewBox="0 0 4618.36 1414.46">
          <g className="cor cor-letra">{letras.map((d, i) => <path key={i} d={d} />)}</g>
          <g>{faixa.map(([x, w, cor], i) => <rect key={cor} className="barra" style={{ '--i': i }} x={x} y="1124.55" width={w} height="56.59" fill={cor} />)}</g>
          <path className="cor cor-assina" d={assinatura} />
          <g>{contornos.map(([tipo, d, atraso, dura], i) => <path key={i} className={`risco risco-${tipo}`} style={{ '--d': atraso, '--u': dura }} pathLength="1" d={d} />)}</g>
        </svg>
        <span className="brilho" />
      </div>
    </div>
  );
}
