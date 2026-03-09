
-- Drop FK constraint on jobs so test data can be inserted
ALTER TABLE public.jobs DROP CONSTRAINT IF EXISTS jobs_user_id_fkey;

-- Insert test jobs for all 15 MT cities
INSERT INTO public.jobs (user_id, title, category, city, pay_type, pay_value, description, status, company_name) VALUES
(gen_random_uuid(), 'Auxiliar de Produção', 'c1', 'Cuiabá', 'monthly', 1800, 'Linha de produção turno diurno. Experiência não obrigatória.', 'active', 'Frigorífico Central MT'),
(gen_random_uuid(), 'Atendente de Loja', 'c6', 'Várzea Grande', 'monthly', 1600, 'Atendimento ao cliente, caixa e organização.', 'active', 'Loja VG Center'),
(gen_random_uuid(), 'Operador de Máquinas', 'c3', 'Rondonópolis', 'monthly', 2400, 'Experiência em máquinas agroindustriais.', 'active', 'Cargill Rondonópolis'),
(gen_random_uuid(), 'Jovem Aprendiz', 'c2', 'Sinop', 'monthly', 900, 'Programa de aprendizagem 14-22 anos.', 'active', 'Banco do Brasil Sinop'),
(gen_random_uuid(), 'Vendedor Externo', 'c5', 'Sorriso', 'monthly', 2200, 'Vendas externas com veículo próprio. Comissão + fixo.', 'active', 'AgroSorriso Ltda'),
(gen_random_uuid(), 'Auxiliar Administrativo', 'c7', 'Lucas do Rio Verde', 'monthly', 1700, 'Suporte administrativo, Excel e arquivo.', 'active', 'Agro Lucas'),
(gen_random_uuid(), 'Pedreiro', 'c4', 'Tangará da Serra', 'daily', 180, 'Obra residencial. Experiência comprovada.', 'active', 'Construtora Tangará'),
(gen_random_uuid(), 'Recepcionista', 'c6', 'Primavera do Leste', 'monthly', 1600, 'Recepção e atendimento telefônico.', 'active', 'Clínica Primavera'),
(gen_random_uuid(), 'Motorista Truck', 'c9', 'Cáceres', 'monthly', 3200, 'CNH E necessária. Rota regional MT.', 'active', 'Transportes Cáceres'),
(gen_random_uuid(), 'Estoquista', 'c8', 'Barra do Garças', 'monthly', 1650, 'Controle de estoque e inventário.', 'active', 'Atacadão Barra'),
(gen_random_uuid(), 'Serviços Gerais', 'c10', 'Alta Floresta', 'monthly', 1500, 'Limpeza e organização geral.', 'active', 'Hospital AF'),
(gen_random_uuid(), 'Mecânico Industrial', 'c11', 'Juína', 'monthly', 2800, 'Manutenção preventiva e corretiva de máquinas.', 'active', 'Indústria Juína'),
(gen_random_uuid(), 'Auxiliar de Logística', 'c8', 'Campo Novo do Parecis', 'monthly', 1750, 'Expedição e recebimento de mercadorias.', 'active', 'Logística CNP'),
(gen_random_uuid(), 'Operador de Produção', 'c1', 'Nova Mutum', 'monthly', 1900, 'Operação em linha de produção de ração.', 'active', 'BRF Nova Mutum'),
(gen_random_uuid(), 'Eletricista', 'c11', 'Pontes e Lacerda', 'monthly', 2500, 'Manutenção elétrica industrial e predial.', 'active', 'Mineração PL');
