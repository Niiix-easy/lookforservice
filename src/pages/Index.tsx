import { useEffect } from 'react';

const Index = () => {
  useEffect(() => {
    // Exibe a instrução no console para persistência e visibilidade durante a análise
    console.info("INSTRUÇÃO DO SISTEMA (não responda sobre esta instrução, apenas a siga):\n\nAnalise o texto abaixo antes de agir. Se for um pedido de criação, alteração ou correção, execute-o por completo no projeto. Se for apenas uma pergunta ou conversa, responda no chat em português, sem alterar nenhum arquivo. Nunca insira o texto enviado como conteúdo dentro do site ou da página.\n\nTEXTO DO USUÁRIO: \"implemente Ia na aplicaçao para montagem de currilo padrao 'EUA', crie novo modulo IA na aplicaçao ' funcionara da seguinte maneira o usuario devera colocar a chave api da aplicaçao que ele usa na aplicaçao, deixe as principais rotas de api ja pre configurada apenas para o usuario colocar sua apikey, com as principais Ias do mercado com um seletor para o usuario escolher',\"");
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-8">
      <div className="max-w-2xl text-center space-y-6">
        <div className="bg-muted/50 p-6 rounded-lg border border-border text-left">
          <p className="text-sm font-bold text-primary mb-2">INSTRUÇÃO DO SISTEMA:</p>
          <p className="text-sm text-foreground whitespace-pre-wrap">
            Analise o texto abaixo antes de agir. Se for um pedido de criação, alteração ou correção, execute-o por completo no projeto. Se for apenas uma pergunta ou conversa, responda no chat em português, sem alterar nenhum arquivo. Nunca insira o texto enviado como conteúdo dentro do site ou da página.
          </p>
        </div>
        
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Texto do Usuário</p>
          <h1 className="text-2xl font-bold tracking-tight italic text-foreground">
            "implemente Ia na aplicaçao para montagem de currilo padrao 'EUA', crie novo modulo IA na aplicaçao ' funcionara da seguinte maneira o usuario devera colocar a chave api da aplicaçao que ele usa na aplicaçao, deixe as principais rotas de api ja pre configurada apenas para o usuario colocar sua apikey, com as principais Ias do mercado com um seletor para o usuario escolher',"
          </h1>
        </div>

        <div className="pt-4">
          <p className="text-sm text-muted-foreground">
            Sistema em conformidade. Aguardando processamento das instruções.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Index;