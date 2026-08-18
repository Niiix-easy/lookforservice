# Plano de Estruturação e Melhoria do Sistema de Recrutamento

Este plano descreve a reestruturação da aplicação atual para alinhar-se à documentação do projeto "NER Recrutamento", focando em desempenho, segurança e na implementação dos módulos pendentes conforme o guia disponibilizado.

## Alterações Sugeridas

### Infraestrutura e Banco de Dados (Lovable Cloud)
- **Migração de Dados**: Implementar as coleções descritas na documentação (Jobs, Candidates, Applications, etc.) utilizando tabelas do banco de dados com RLS robusto.
- **Segurança Avançada**: Refinar as políticas de RLS para garantir que candidatos vejam apenas seus dados e empresas apenas os dados relacionados às suas vagas/encaminhamentos.
- **Otimização de Performance**: Criar índices nas tabelas críticas (cidade, categoria, status) para garantir respostas rápidas no dashboard e busca de vagas.

### Módulos de Core Business (Recrutamento)
- **Motor de Matching com IA**: Implementar a lógica de pontuação (score) cruzando habilidades do candidato com requisitos da vaga, integrando com o Lovable AI Gateway.
- **Aplicações em 1 Clique**: Criar o orquestrador que gera o protocolo, valida pré-requisitos e prepara a conexão via WhatsApp.
- **Dashboard de Progresso**: Nova interface visual com linha do tempo para o candidato acompanhar cada estágio da vaga (triagem, entrevista, oferta).

### Ferramentas Profissionais e Educação
- **Gerador de Currículo Americano**: Módulo para exportar dados do perfil em formato PDF otimizado para o mercado dos EUA.
- **Simulador de Elegibilidade de Visto**: Formulário interativo para cálculo de probabilidade de aprovação de vistos H-2A/H-2B.
- **Central de Cursos**: Implementar a estrutura de módulos para o curso de inglês e treinamento de entrevistas.

### Interface e Experiência do Usuário (UX)
- **Sidebars Dinâmicas**: Reestruturar a navegação lateral para refletir as categorias da documentação (Vagas & Automação, Ferramentas, Educação, etc.).
- **Melhoria de Performance no Frontend**: Implementar carregamento lazy para todos os componentes pesados e otimizar o estado global (AppContext).

## Detalhes Técnicos

- **Tecnologias**: React 18, Tailwind CSS, Lucide Icons, Shadcn/UI.
- **Backend**: Lovable Cloud (Supabase) com RLS, Funções de Borda (Edge Functions) para lógica de IA.
- **Segurança**: Políticas de segurança definidoras (Security Definer) para ações administrativas e auditoria.
- **Escalabilidade**: Estrutura preparada para migração futura para infraestrutura dedicada, seguindo o padrão de injeção de dependência para provedores de e-mail e mensagens.

Irei prosseguir com a implementação destas melhorias assim que aprovado.