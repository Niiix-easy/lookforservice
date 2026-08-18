import { useState } from 'react';
import { PlayCircle, CheckCircle, Lock, BookOpen } from 'lucide-react';

const CourseModules = () => {
  const [activeModule, setActiveModule] = useState<number | null>(null);

  const modules = [
    {
      id: 1,
      title: 'Introdução ao Visto H-2A/H-2B',
      desc: 'Entenda a diferença entre os vistos e os requisitos básicos.',
      duration: '15 min',
      locked: false,
    },
    {
      id: 2,
      title: 'Documentação Necessária',
      desc: 'Lista completa de documentos para o DS-160 e entrevista.',
      duration: '25 min',
      locked: false,
    },
    {
      id: 3,
      title: 'Simulado de Entrevista no Consulado',
      desc: 'Perguntas comuns e como responder com confiança.',
      duration: '40 min',
      locked: true,
    },
    {
      id: 4,
      title: 'Vida nos EUA: O que esperar',
      desc: 'Cultura, moradia e direitos do trabalhador temporário.',
      duration: '20 min',
      locked: true,
    }
  ];

  return (
    <div className="space-y-4">
      <div className="card">
        <h2 className="card-t">Curso Preparatório H-2</h2>
        <p className="pd mb-4">Aumente suas chances de aprovação com nosso treinamento exclusivo.</p>
        
        <div className="space-y-3">
          {modules.map((m) => (
            <div 
              key={m.id} 
              className={`li cursor-pointer hover:bg-muted/30 transition-colors ${activeModule === m.id ? 'ring-2 ring-primary' : ''}`}
              onClick={() => !m.locked && setActiveModule(m.id)}
            >
              <div className="flex items-start gap-3 flex-1">
                <div className={`mt-1 ${m.locked ? 'text-muted-foreground' : 'text-primary'}`}>
                  {m.locked ? <Lock size={20} /> : <BookOpen size={20} />}
                </div>
                <div>
                  <div className="font-bold flex items-center gap-2">
                    {m.title}
                    {m.id === 1 && <span className="badge b-green text-[10px]">Concluído</span>}
                  </div>
                  <div className="text-xs text-muted-foreground">{m.desc}</div>
                  <div className="text-[10px] uppercase tracking-wider font-semibold mt-1 opacity-60">Duração: {m.duration}</div>
                </div>
              </div>
              {!m.locked && (
                <button className="btn-sm pri">Assistir</button>
              )}
            </div>
          ))}
        </div>
      </div>

      {activeModule === 2 && (
        <div className="card animate-in zoom-in-95 duration-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold">Módulo 2: Documentação</h3>
            <button className="text-muted-foreground" onClick={() => setActiveModule(null)}>×</button>
          </div>
          <div className="aspect-video bg-ink rounded-lg flex items-center justify-center text-white flex-col gap-2">
            <PlayCircle size={48} className="text-primary" />
            <span className="text-sm font-medium">Carregando vídeo...</span>
          </div>
          <div className="mt-4 p-3 bg-muted/50 rounded text-xs leading-relaxed">
            <strong>Dica do Instrutor:</strong> Tenha sempre os originais em mãos. Não plastifique documentos importantes como passaporte ou certidão de nascimento.
          </div>
        </div>
      )}
    </div>
  );
};

export default CourseModules;