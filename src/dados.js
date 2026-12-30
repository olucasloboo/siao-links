// Tudo o que muda com o tempo fica aqui: textos, links e horário.
export const SITE = 'https://www.graficasiao.com';
export const WHATSAPP = 'https://wa.me/5575981963281?text=' + encodeURIComponent('Olá! Quero fazer um orçamento.');

export const LINKS = [
  { icone: 'instagram', nome: 'Instagram', detalhe: '@graficasiao', url: 'https://www.instagram.com/graficasiao/' },
  { icone: 'mapa', nome: 'Como chegar', detalhe: 'Rua Visconde do Rio Branco, 906', url: 'https://www.google.com/maps/place/Gr%C3%A1fica+Si%C3%A3o/@-12.2471244,-38.965346,18z/data=!4m9!1m2!2m1!1smapa!3m5!1s0x714378b81dc0f59:0x49fbe820798aecdd!8m2!3d-12.2471242!4d-38.9635725!16s%2Fg%2F1tf248f6?entry=ttu' },
  { icone: 'catalogo', nome: 'Catálogo 2027', detalhe: 'Abrir em PDF', url: './catalogo-2027.pdf' },
  { icone: 'telefone', nome: 'Ligar', detalhe: '(75) 3223-2364', url: 'tel:+557532232364' },
  { icone: 'email', nome: 'E-mail', detalhe: 'atendimento@graficasiao.com', url: 'mailto:atendimento@graficasiao.com' },
  { icone: 'contato', nome: 'Salvar contato', detalhe: 'Direto na sua agenda', url: './grafica-siao.vcf', baixar: 'Gráfica Sião.vcf' },
];

export const HORARIO = [
  ['Segunda a quinta', '8h às 12h e 14h às 18h'],
  ['Sexta', '8h às 12h e 14h às 17h'],
];

export const SERVICOS = ['Cartões de visita', 'Folders', 'Sacolas', 'Calendários', 'Embalagens', 'Adesivos', 'Agendas', 'Banners', 'Livros', 'Crachás'];
