import { motion } from 'motion/react';

const T = {
  instagram: ['M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4z', 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z', 'M17 7h.01'],
  mapa: ['M12 21.5c4.5-4.6 7-8.2 7-11.500a7 7 0 1 0-14 0c0 3.3 2.5 6.9 7 11.500z', 'M12 7.500a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z'],
  catalogo: ['M12 6.500C10 5 7 4.5 3 4.500v14c4 0 7 .5 9 2 2-1.5 5-2 9-2v-14c-4 0-7 .5-9 2z', 'M12 6.500v14'],
  telefone: ['M21 16.500v2.600a2 2 0 0 1-2.2 2A17.5 17.5 0 0 1 2.9 5.2 2 2 0 0 1 4.9 3h2.600a1.5 1.5 0 0 1 1.5 1.300c.2 1 .4 1.8.7 2.600a1.5 1.5 0 0 1-.3 1.600L8.3 9.600a14 14 0 0 0 6.1 6.100l1.1-1.100a1.5 1.5 0 0 1 1.6-.3c.8.3 1.7.5 2.6.7a1.5 1.5 0 0 1 1.3 1.500z'],
  email: ['M4.5 5h15A1.5 1.5 0 0 1 21 6.500v11a1.5 1.5 0 0 1-1.5 1.500h-15A1.5 1.5 0 0 1 3 17.500v-11A1.5 1.5 0 0 1 4.5 5z', 'M3.5 6.5 12 13l8.5-6.5'],
  contato: ['M10 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8z', 'M3 20.500c0-3.3 3-5.5 7-5.5 1.2 0 2.3.2 3.3.6', 'M18 14.500v6M15 17.500h6'],
  whatsapp: ['M3.2 20.8 4.5 16.200A8.8 8.8 0 1 1 7.9 19.500z', 'M8.6 8.200c-.3 3.6 3.6 7.5 7.2 7.2.6-.1 1-.8.9-1.400l-1.9-1.1-1.1 1c-1.2-.5-2.1-1.4-2.6-2.600l1-1.100L11 8.300c-.6-.4-2-.6-2.4-.1z'],
};

// Os ícones se desenham quando o botão entra na tela
export default function Icone({ nome, espera = 0 }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {T[nome].map((d, i) => (
        <motion.path key={i} d={d} initial={{ pathLength: 0, opacity: 0 }} whileInView={{ pathLength: 1, opacity: 1 }} viewport={{ once: true }}
          transition={{ pathLength: { duration: 0.8, delay: espera + i * 0.18, ease: 'easeInOut' }, opacity: { duration: 0.01, delay: espera + i * 0.18 } }} />
      ))}
    </svg>
  );
}

export const Seta = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
