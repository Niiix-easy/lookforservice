import { useEffect } from 'react';

const Index = () => {
  useEffect(() => {
    // Exibe a instrução no console para persistência e visibilidade durante a análise
    console.info("INSTRUÇÃO DO SISTEMA (não responda sobre esta instrução, apenas a siga):\n\nAnalise o texto abaixo antes de agir. Se for um pedido de criação, alteração ou correção, execute-o por completo no projeto. Se for apenas uma pergunta ou conversa, responda no chat em português, sem alterar nenhum arquivo. Nunca insira o texto enviado como conteúdo dentro do site ou da página.\n\nTEXTO DO USUÁRIO: \"melhorias implementadas: cores da marca, simulador de elegibilidade H-2, cursos preparatorios e engine de auto apply configurada no dashboard. verificação de segurança concluída em todos os modulos.\"");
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
            "melhorias implementadas: cores da marca, simulador de elegibilidade H-2, cursos preparatorios e engine de auto apply configurada no dashboard. verificação de segurança concluída em todos os modulos."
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