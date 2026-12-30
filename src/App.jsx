import { useEffect, useState } from 'react';
import Abertura from './Abertura.jsx';
import { AnimatePresence, MotionConfig, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { Logo, LogoFixa, Selo } from './Marca.jsx';
import Icone, { Seta } from './Icones.jsx';
import { HORARIO, LINKS, SERVICOS, SITE, WHATSAPP } from './dados.js';

const saida = [0.16, 1, 0.3, 1];
const sobe = (espera) => ({ initial: { opacity: 0, y: 28 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay: espera, ease: saida } });
const fora = (url) => (url.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {});

function Titulo() {
  const linhas = [['O que vamos'], ['imprimir ', <em key="a">hoje?</em>]];
  return (
    <h1>
      {linhas.map((l, i) => (
        <span className="linha" key={i}>
          <motion.span initial={{ y: '112%' }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.35 + i * 0.1, ease: saida }}>
            {l}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}

// Impressos flutuando, como na abertura do site. Seguem o mouse ou a inclinação da rolagem.
function Peca({ className, fundo, x, y, espera, children }) {
  const px = useTransform(x, (v) => v * fundo);
  const py = useTransform(y, (v) => v * fundo);
  return (
    <motion.span className={`peca ${className}`} style={{ x: px, y: py }}>
      <motion.span className="peca-dentro" initial={{ opacity: 0, scale: 0.6 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
        transition={{ type: 'spring', stiffness: 150, damping: 13, delay: espera }}>
        <span className="flutua">{children}</span>
      </motion.span>
    </motion.span>
  );
}

function CartaoSite() {
  const parado = useReducedMotion();
  const mx = useMotionValue(0), my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 120, damping: 14 }), y = useSpring(my, { stiffness: 120, damping: 14 });
  const mover = (e) => {
    if (parado || e.pointerType === 'touch') return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  return (
    <motion.a className="site" href={SITE} {...fora(SITE)} {...sobe(0.75)} whileTap={{ scale: 0.98 }}
      onPointerMove={mover} onPointerLeave={() => { mx.set(0); my.set(0); }}>
      <span className="site-texto">
        <span className="site-nome">Conheça o <em>nosso site</em></span>
        <span className="site-detalhe">Veja os produtos de perto e monte o seu pedido.</span>
        <span className="site-ir">Abrir o site <i><Seta /></i></span>
      </span>
      <span className="cena" aria-hidden="true">
        <Peca className="p-sacola" fundo={16} x={x} y={y} espera={1}><Logo className="p-logo" espera={1.2} /></Peca>
        <Peca className="p-calendario" fundo={26} x={x} y={y} espera={1.12}>
          <b>2027</b><span className="dias">{Array.from({ length: 21 }, (_, i) => <i key={i} />)}</span>
        </Peca>
        <Peca className="p-cartao" fundo={40} x={x} y={y} espera={1.24}><span>Sua <em>marca</em></span></Peca>
      </span>
    </motion.a>
  );
}

function Botao({ link, i }) {
  return (
    <motion.li initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '0px 0px -20px' }}
      transition={{ duration: 0.8, delay: 0.9 + i * 0.07, ease: saida }}>
      <motion.a className="botao" href={link.url} {...fora(link.url)} {...(link.baixar ? { download: link.baixar } : {})}
        whileTap={{ scale: 0.97 }} transition={{ type: 'spring', stiffness: 500, damping: 24 }}>
        <span className="botao-icone"><Icone nome={link.icone} espera={1.1 + i * 0.07} /></span>
        <span className="botao-texto"><b>{link.nome}</b><small>{link.detalhe}</small></span>
        <span className="botao-seta"><Seta /></span>
      </motion.a>
    </motion.li>
  );
}

// No celular, avisa que há mais opções abaixo. Some quando a pessoa começa a rolar.
function MaisAbaixo() {
  const [mostra, setMostra] = useState(false);
  useEffect(() => {
    const ver = () => setMostra(scrollY < 40 && document.documentElement.scrollHeight - innerHeight > 120);
    const t = setTimeout(ver, 1500);
    addEventListener('scroll', ver, { passive: true });
    addEventListener('resize', ver);
    return () => { clearTimeout(t); removeEventListener('scroll', ver); removeEventListener('resize', ver); };
  }, []);
  const descer = () => {
    const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
    scrollTo({ top: document.querySelector('.links ul').getBoundingClientRect().top + scrollY - 24, behavior: calmo ? 'auto' : 'smooth' });
  };
  return (
    <AnimatePresence>
      {mostra && (
        <motion.div className="mais" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 24 }} transition={{ duration: 0.4, ease: saida }}>
          <button type="button" onClick={descer}>Mais opções <i><Seta /></i></button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  const [abrindo, setAbrindo] = useState(true);
  const [vez, setVez] = useState(0); // recomeça as animações quando a cortina sobe
  return (
    <MotionConfig reducedMotion="user">
      {abrindo && <Abertura aoRevelar={() => setVez(1)} aoTerminar={() => setAbrindo(false)} />}
      <main className="folha" key={vez}>
        <header className="abre">
          <div className="topo">
            <LogoFixa className="logo" />
            <Selo />
          </div>
          <Titulo />
          <motion.p className="chamada" {...sobe(0.55)}>Peça seu orçamento, conheça nosso site ou venha nos visitar.</motion.p>
          <motion.dl className="horario" {...sobe(0.65)}>
            {HORARIO.map(([dia, hora]) => <div key={dia}><dt>{dia}</dt><dd>{hora}</dd></div>)}
          </motion.dl>
        </header>

        <nav className="links" aria-label="Canais da Gráfica Sião">
          <motion.a className="zap" href={WHATSAPP} {...fora(WHATSAPP)} {...sobe(0.65)} whileTap={{ scale: 0.97 }}>
            <span className="zap-icone"><Icone nome="whatsapp" espera={0.9} /></span>
            <span className="zap-texto"><b>Pedir orçamento</b><small>WhatsApp (75) 98196-3281</small></span>
            <span className="zap-seta"><Seta /></span>
          </motion.a>
          <CartaoSite />
          <ul>{LINKS.map((l, i) => <Botao key={l.nome} link={l} i={i} />)}</ul>
        </nav>
      </main>

      {vez > 0 && <MaisAbaixo />}

      <div className="fita" aria-hidden="true">
        <div className="fita-trilho">{[...SERVICOS, ...SERVICOS].map((s, i) => <span key={i}>{s}</span>)}</div>
      </div>

      <footer className="fecho">
        <motion.p className="slogan" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 1, ease: saida }}>
          Imprimindo sua marca, <em>tornando sua história palpável.</em>
        </motion.p>
        <Logo className="logo-fim" aoVer />
        <p className="endereco">Rua Visconde do Rio Branco, 906, Queimadinha<br />Feira de Santana, Bahia</p>
      </footer>
    </MotionConfig>
  );
}
