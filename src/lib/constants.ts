export const MT_CITIES = [
  'Cuiabá','Várzea Grande','Rondonópolis','Sinop','Sorriso',
  'Lucas do Rio Verde','Tangará da Serra','Primavera do Leste',
  'Cáceres','Barra do Garças','Alta Floresta','Juína',
  'Campo Novo do Parecis','Nova Mutum','Pontes e Lacerda'
];

export const CATS = [
  {id:'c1',n:'Produção / Operacional'},
  {id:'c2',n:'Jovem Aprendiz'},
  {id:'c3',n:'Agroindústria / Frigorífico'},
  {id:'c4',n:'Construção Civil'},
  {id:'c5',n:'Vendas / Comercial'},
  {id:'c6',n:'Atendimento / Recepção / Caixa'},
  {id:'c7',n:'Administrativo'},
  {id:'c8',n:'Logística / Estoque'},
  {id:'c9',n:'Transporte / Motorista'},
  {id:'c10',n:'Serviços Gerais'},
  {id:'c11',n:'Manutenção'},
];

export const AD_FORMATS = [
  {id:'banner',n:'Banner Lateral',ico:'🖼️',tag:'Display · Sidebar',
   d:'Exibido na barra lateral de todas as páginas. Alta visibilidade durante toda a navegação.',
   specs:[{k:'Tamanho',v:'300×250px'},{k:'Formato',v:'JPG/PNG/GIF'},{k:'Peso',v:'≤150KB'},{k:'CPM ref.',v:'R$8–18'}],
   prices:{h12:20,h24:35,d3:70,d7:100,q15:180,sem2:200,sem3:300,mes:250} as Record<string,number>,ctype:'image'},
  {id:'banner_top',n:'Banner Topo',ico:'📢',tag:'Leaderboard · 728×90',
   d:'Banner horizontal no topo das páginas de vagas. Primeira coisa vista ao acessar a listagem.',
   specs:[{k:'Tamanho',v:'728×90px'},{k:'Formato',v:'JPG/PNG/GIF'},{k:'Peso',v:'≤200KB'},{k:'CPM ref.',v:'R$12–25'}],
   prices:{h12:30,h24:55,d3:100,d7:150,q15:280,sem2:280,sem3:390,mes:350} as Record<string,number>,ctype:'image'},
  {id:'video_vast',n:'Vídeo VAST',ico:'🎬',tag:'Pre-roll · VAST 2.0/3.0',
   d:'Vídeo exibido antes do conteúdo. Formato VAST compatível. Maior engajamento e atenção.',
   specs:[{k:'Duração',v:'15–30 seg'},{k:'Formato',v:'MP4 / VAST URL'},{k:'Resolução',v:'1280×720+'},{k:'CPM ref.',v:'R$20–45'}],
   prices:{h12:50,h24:90,d3:180,d7:200,q15:380,sem2:380,sem3:540,mes:520} as Record<string,number>,ctype:'video'},
  {id:'inpage',n:'In-Page Push',ico:'🔔',tag:'Notificação nativa',
   d:'Aparece como notificação no canto da tela. Alto CTR sem interromper a experiência do usuário.',
   specs:[{k:'Ícone',v:'96×96px'},{k:'Título',v:'≤30 chars'},{k:'Descrição',v:'≤80 chars'},{k:'CPM ref.',v:'R$5–12'}],
   prices:{h12:15,h24:25,d3:50,d7:80,q15:150,sem2:150,sem3:210,mes:200} as Record<string,number>,ctype:'push'},
  {id:'popunder',n:'Popunder',ico:'🪟',tag:'Janela sobreposta',
   d:'Abre janela de alta visibilidade sobre a página. 100% de viewability na primeira interação.',
   specs:[{k:'Disparo',v:'1× por sessão'},{k:'Logo',v:'≤100KB'},{k:'Tipo',v:'Modal overlay'},{k:'CPM ref.',v:'R$3–8'}],
   prices:{h12:12,h24:20,d3:40,d7:70,q15:130,sem2:130,sem3:185,mes:175} as Record<string,number>,ctype:'popunder'},
];

export const DURATIONS = [
  {id:'h12',lbl:'12 horas',note:'Teste rápido',days:0.5},
  {id:'h24',lbl:'24 horas',note:'1 dia completo',days:1},
  {id:'d3',lbl:'3 dias',note:'72 horas',days:3},
  {id:'d7',lbl:'1 semana',note:'7 dias',days:7},
  {id:'q15',lbl:'Quinzena',note:'15 dias',days:15},
  {id:'sem2',lbl:'2 semanas',note:'14 dias',days:14},
  {id:'sem3',lbl:'3 semanas',note:'21 dias',days:21},
  {id:'mes',lbl:'1 mês',note:'30 dias — melhor custo',days:30,promo:true,badge:'🔥 Melhor custo'},
];

export const DEMO_JOBS = [
  {id:'j1',uid:'u2',title:'Auxiliar de Produção',cat:'c1',city:'Sinop',pt:'monthly',pv:1800,desc:'Linha de produção turno diurno. Experiência não obrigatória.',status:'active',co:'Frigorífico Marfrig'},
  {id:'j2',uid:'u2',title:'Atendente de Loja',cat:'c6',city:'Cuiabá',pt:'monthly',pv:1600,desc:'Atendimento, caixa e organização de estoque.',status:'active',co:'SuperBomPreço'},
  {id:'j3',uid:'u2',title:'Operador de Máquinas',cat:'c3',city:'Rondonópolis',pt:'monthly',pv:2400,desc:'Experiência em máquinas agroindustriais.',status:'active',co:'Cargill MT'},
  {id:'j4',uid:'u2',title:'Motorista Truck',cat:'c9',city:'Sorriso',pt:'monthly',pv:3200,desc:'CNH E necessária. Rota regional MT.',status:'active',co:'Transportes Rondônia'},
  {id:'j5',uid:'u2',title:'Auxiliar Administrativo',cat:'c7',city:'Lucas do Rio Verde',pt:'monthly',pv:1700,desc:'Suporte administrativo, Excel e arquivo.',status:'active',co:'Agro Lucas'},
  {id:'j6',uid:'u2',title:'Jovem Aprendiz',cat:'c2',city:'Cuiabá',pt:'monthly',pv:900,desc:'14 a 22 anos. Programa de aprendizagem.',status:'active',co:'Banco do Brasil'},
  {id:'j7',uid:'u2',title:'Auxiliar de Manutenção',cat:'c11',city:'Tangará da Serra',pt:'monthly',pv:1950,desc:'Manutenção preventiva e corretiva industrial.',status:'paused',co:'Empresa Demo MT'},
];

export const DEMO_REFS = [
  {id:'r1',cid:'u1',jid:'j1',rh:'Maria Silva',wa:'66999990001',prot:'LFS-MT-20250305-0001',status:'attended',at:'2025-03-05T10:30:00Z'},
  {id:'r2',cid:'u1',jid:'j2',rh:'João RH',wa:'66999990002',prot:'LFS-MT-20250306-0003',status:'sent',at:'2025-03-06T14:15:00Z'},
];

export const DEMO_ADS = [
  {id:'ad1',fmt:'banner',co:'Escola de Idiomas MT',email:'contato@idiomas.mt',url:'https://idiomas.mt',logo:null as string|null,title:'Aprenda inglês no MT',desc:'Presencial e online para toda a família.',cta:'Saiba mais',status:'active',dur:'d7',created:new Date(Date.now()-3*864e5).toISOString(),expires:new Date(Date.now()+4*864e5).toISOString(),vastUrl:null as string|null},
  {id:'ad2',fmt:'inpage',co:'Atacadão Sinop',email:'rh@atacadao.mt',url:'https://atacadao.com.br',logo:null as string|null,title:'Vagas Atacadão Sinop',desc:'Oportunidades com crescimento e benefícios.',cta:'Candidatar',status:'pending',dur:'q15',created:new Date(Date.now()-864e5).toISOString(),expires:null as string|null,vastUrl:null as string|null},
  {id:'ad3',fmt:'popunder',co:'CrédiMT',email:'ads@credimt.com.br',url:'https://credimt.com.br',logo:null as string|null,title:'Empréstimo sem consulta',desc:'Dinheiro em 24h. Para MEI e CLT.',cta:'Simular agora',status:'pending',dur:'h24',created:new Date().toISOString(),expires:null as string|null,vastUrl:null as string|null},
];

export const DEMO_USERS = [
  {id:'u1',email:'candidato@demo.com',role:'candidate',created:'2025-01-10'},
  {id:'u2',email:'empresa@demo.com',role:'company',created:'2025-01-15'},
  {id:'u0',email:'neersoftwarebr@gmail.com',role:'admin',created:'2025-01-01'},
];

// Helpers
export function catN(id: string) { return CATS.find(c => c.id === id)?.n || id; }
export function payL(t: string) { return t === 'monthly' ? 'Mensal' : t === 'daily' ? 'Diária' : 'Por hora'; }
export function brl(v: number) { return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v); }
export function sBadgeData(s: string) {
  const m: Record<string, [string, string]> = {
    sent: ['b-blue', 'Encaminhado'],
    attended: ['b-green', 'Atendido'],
    closed: ['b-gray', 'Encerrado'],
  };
  return m[s] || ['b-gray', s];
}
