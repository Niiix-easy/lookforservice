export const MT_CITIES = [
  'Estados Unidos (H-2A/H-2B)', 'Brasil', 'Canadá', 'Portugal', 'Alemanha',
  'Cuiabá','Várzea Grande','Rondonópolis','Sinop','Sorriso'
];

export const CATS = [
  {id:'c1',n:'Agricultura / H-2A'},
  {id:'c2',n:'Construção / H-2B'},
  {id:'c3',n:'Hotelaria / Eventos'},
  {id:'c4',n:'Paisagismo / Jardinagem'},
  {id:'c5',n:'Processamento de Alimentos'},
  {id:'c6',n:'Manutenção / Mecânica'},
  {id:'c7',n:'Limpeza / Housekeeping'},
  {id:'c8',n:'Motorista Profissional'},
  {id:'c9',n:'Administrativo / TI'},
  {id:'c10',n:'Saúde / Cuidados'},
  {id:'c11',n:'Outros Setores Internacionais'},
];

// 4 formatos de anúncio com preços diferenciados por formato e duração
export const AD_FORMATS = [
  {id:'banner',n:'Banner',ico:'🖼️',tag:'Display · Sidebar + Topo',
   d:'Banners exibidos na barra lateral (300×250) e topo das páginas de vagas (728×90). Máxima visibilidade durante toda a navegação.',
   specs:[
     {k:'Sidebar',v:'300×250px'},{k:'Topo',v:'728×90px'},
     {k:'Formato',v:'JPG / PNG / GIF'},{k:'Peso máx.',v:'150KB'},
     {k:'CTR médio',v:'0.35–0.80%'},{k:'Viewability',v:'~70%'}
   ],
   prices:{sem1:100,sem2:200,sem3:300,sem4:400,mes:250} as Record<string,number>,
   ctype:'image'},
  {id:'video_vast',n:'Vídeo VAST',ico:'🎬',tag:'Pre-roll · VAST 2.0/3.0',
   d:'Vídeo exibido antes do conteúdo principal. Formato VAST compatível com qualquer ad server. Maior engajamento e retenção de marca.',
   specs:[
     {k:'Duração',v:'15–30 segundos'},{k:'Formato',v:'MP4 / VAST URL'},
     {k:'Resolução mín.',v:'1280×720 (HD)'},{k:'Peso máx.',v:'10MB'},
     {k:'CTR médio',v:'1.5–3.0%'},{k:'Completion rate',v:'~65%'}
   ],
   prices:{sem1:180,sem2:340,sem3:480,sem4:600,mes:420} as Record<string,number>,
   ctype:'video'},
  {id:'inpage',n:'In-Page Push',ico:'🔔',tag:'Notificação nativa · Alto CTR',
   d:'Aparece como notificação no canto inferior da tela. Não requer permissão do navegador. Alto CTR sem interromper a experiência do usuário.',
   specs:[
     {k:'Ícone',v:'96×96px'},{k:'Título',v:'≤30 caracteres'},
     {k:'Descrição',v:'≤80 caracteres'},{k:'Frequência',v:'1× por sessão'},
     {k:'CTR médio',v:'2.0–6.0%'},{k:'Viewability',v:'~95%'}
   ],
   prices:{sem1:80,sem2:150,sem3:220,sem4:280,mes:200} as Record<string,number>,
   ctype:'push'},
  {id:'popunder',n:'Popunder',ico:'🪟',tag:'Modal overlay · 100% viewability',
   d:'Abre janela de alta visibilidade sobre a página na primeira interação do usuário. 100% de viewability garantida.',
   specs:[
     {k:'Disparo',v:'1× por sessão'},{k:'Logo',v:'200×200px ≤100KB'},
     {k:'Tipo',v:'Modal overlay full'},{k:'Viewability',v:'100%'},
     {k:'CTR médio',v:'0.5–1.5%'},{k:'Conversão',v:'Alta'}
   ],
   prices:{sem1:70,sem2:130,sem3:190,sem4:240,mes:175} as Record<string,number>,
   ctype:'popunder'},
];

// Durações simplificadas conforme solicitado
export const DURATIONS = [
  {id:'sem1',lbl:'1 semana',note:'7 dias',days:7},
  {id:'sem2',lbl:'2 semanas',note:'14 dias',days:14},
  {id:'sem3',lbl:'3 semanas',note:'21 dias',days:21},
  {id:'sem4',lbl:'4 semanas',note:'28 dias',days:28},
  {id:'mes',lbl:'Mês fechado',note:'30 dias — melhor custo',days:30,promo:true,badge:'🔥 Melhor custo-benefício'},
];

export const DEMO_JOBS = [
  {id:'j1',uid:'u2',title:'Trabalhador Agrícola (H-2A)',cat:'c1',city:'Estados Unidos (H-2A/H-2B)',pt:'monthly',pv:12000,desc:'Colheita sazonal em fazendas da Geórgia. Visto incluso.',status:'active',co:'Global Farm Recrutamento'},
  {id:'j2',uid:'u2',title:'Auxiliar de Construção (H-2B)',cat:'c2',city:'Estados Unidos (H-2A/H-2B)',pt:'monthly',pv:15500,desc:'Projetos residenciais em Massachusetts. Moradia compartilhada disponível.',status:'active',co:'BuildUSA Services'},
  {id:'j3',uid:'u2',title:'Jardineiro / Paisagista',cat:'c4',city:'Estados Unidos (H-2A/H-2B)',pt:'monthly',pv:14000,desc:'Manutenção de resorts e áreas verdes na Flórida.',status:'active',co:'GreenScape International'},
  {id:'j4',uid:'u2',title:'Operador de Empilhadeira',cat:'c5',city:'Canadá',pt:'monthly',pv:18000,desc:'Logística internacional em Vancouver. Exige inglês básico.',status:'active',co:'Maple Logistics'},
  {id:'j5',uid:'u2',title:'Auxiliar de Cozinha',cat:'c3',city:'Portugal',pt:'monthly',pv:6500,desc:'Restaurantes em Lisboa e Algarve. Alojamento negociável.',status:'active',co:'Lusitana Empregos'},
  {id:'j6',uid:'u2',title:'Mecânico de Máquinas Pesadas',cat:'c6',city:'Brasil',pt:'monthly',pv:8500,desc:'Manutenção de frota agrícola no Mato Grosso.',status:'active',co:'AgroTech MT'},
  {id:'j7',uid:'u2',title:'Motorista Truck (CDL)',cat:'c8',city:'Estados Unidos (H-2A/H-2B)',pt:'monthly',pv:25000,desc:'Rotas interestaduais nos EUA. Necessário visto H-2B.',status:'paused',co:'USA Trucking Corp'},
];

export const DEMO_REFS = [
  {id:'r1',cid:'u1',jid:'j1',rh:'Maria Silva',wa:'66999990001',prot:'LFS-MT-20250305-0001',status:'attended',at:'2025-03-05T10:30:00Z'},
  {id:'r2',cid:'u1',jid:'j2',rh:'João RH',wa:'66999990002',prot:'LFS-MT-20250306-0003',status:'sent',at:'2025-03-06T14:15:00Z'},
];

export const DEMO_ADS = [
  {id:'ad1',fmt:'banner',co:'Escola de Idiomas MT',email:'contato@idiomas.mt',url:'https://idiomas.mt',logo:null as string|null,title:'Aprenda inglês no MT',desc:'Presencial e online para toda a família.',cta:'Saiba mais',status:'active',dur:'sem1',created:new Date(Date.now()-3*864e5).toISOString(),expires:new Date(Date.now()+4*864e5).toISOString(),vastUrl:null as string|null},
  {id:'ad2',fmt:'inpage',co:'Atacadão Sinop',email:'rh@atacadao.mt',url:'https://atacadao.com.br',logo:null as string|null,title:'Vagas Atacadão Sinop',desc:'Oportunidades com crescimento e benefícios.',cta:'Candidatar',status:'pending',dur:'sem2',created:new Date(Date.now()-864e5).toISOString(),expires:null as string|null,vastUrl:null as string|null},
  {id:'ad3',fmt:'popunder',co:'CrédiMT',email:'ads@credimt.com.br',url:'https://credimt.com.br',logo:null as string|null,title:'Empréstimo sem consulta',desc:'Dinheiro em 24h. Para MEI e CLT.',cta:'Simular agora',status:'pending',dur:'sem1',created:new Date().toISOString(),expires:null as string|null,vastUrl:null as string|null},
];

export const DEMO_USERS = [
  {id:'u1',email:'candidato@demo.com',role:'candidate',created:'2025-01-10'},
  {id:'u2',email:'empresa@demo.com',role:'company',created:'2025-01-15'},
  {id:'u0',email:'neersoftwarebr@gmail.com',role:'admin',created:'2025-01-01'},
];

// Helpers
export function catN(id: string) { return CATS.find(c => c.id === id)?.n || id; }
export function payL(t: string) {
  const m: Record<string, string> = {
    hourly: 'Por hora',
    daily: 'Diária',
    weekly: 'Semanal',
    biweekly: 'Quinzena',
    monthly: 'Mensal',
    project: 'Empreitada'
  };
  return m[t] || t;
}
export function brl(v: number) { return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v); }
export function sBadgeData(s: string) {
  const m: Record<string, [string, string]> = {
    sent: ['b-blue', 'Encaminhado'],
    attended: ['b-green', 'Atendido'],
    closed: ['b-gray', 'Encerrado'],
  };
  return m[s] || ['b-gray', s];
}
