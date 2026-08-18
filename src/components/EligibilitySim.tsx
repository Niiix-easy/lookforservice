import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Card } from '@/components/ui/card';
import { CheckCircle2, XCircle, Clock, ShieldCheck } from 'lucide-react';

const EligibilitySim = () => {
  const [score, setScore] = useState<number | null>(null);
  const [level, setLevel] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    experience: 'none',
    english: 'basic',
    job_offer: false,
    previous_refusal: false,
  });

  const calculate = async () => {
    setLoading(true);
    // Simulação determinística conforme documentação
    let s = 0.3;
    if (formData.experience !== 'none') s += 0.2;
    if (formData.english === 'advanced') s += 0.3;
    if (formData.english === 'intermediate') s += 0.15;
    if (formData.job_offer) s += 0.3;
    if (formData.previous_refusal) s -= 0.2;

    const finalScore = Math.min(Math.max(s, 0.1), 0.95);
    const finalLevel = finalScore > 0.7 ? 'Alta' : finalScore > 0.4 ? 'Média' : 'Baixa';

    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      // Usamos any para evitar erro de tipo enquanto o Supabase sincroniza os tipos
      await (supabase.from('eligibility_results' as any) as any).insert({
        user_id: user.id,
        score: finalScore,
        level: finalLevel.toLowerCase(),
        details: formData
      });
    }

    setScore(finalScore);
    setLevel(finalLevel);
    setLoading(false);
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div className="card">
        <h2 className="card-t">Simulador de Elegibilidade (Visto H-2)</h2>
        <p className="pd mb-6">Avalie suas chances de aprovação baseadas no seu perfil atual.</p>

        <div className="space-y-4">
          <div className="fg">
            <label className="fl">Experiência Profissional</label>
            <select 
              className="fi"
              value={formData.experience}
              onChange={(e) => setFormData({...formData, experience: e.target.value})}
            >
              <option value="none">Nenhuma</option>
              <option value="some">1-2 anos</option>
              <option value="expert">Mais de 3 anos</option>
            </select>
          </div>

          <div className="fg">
            <label className="fl">Nível de Inglês</label>
            <select 
              className="fi"
              value={formData.english}
              onChange={(e) => setFormData({...formData, english: e.target.value})}
            >
              <option value="basic">Básico</option>
              <option value="intermediate">Intermediário</option>
              <option value="advanced">Avançado</option>
            </select>
          </div>

          <div className="flex items-center gap-3 py-2">
            <input 
              type="checkbox"
              id="job_offer"
              checked={formData.job_offer}
              onChange={(e) => setFormData({...formData, job_offer: e.target.checked})}
              className="w-4 h-4 rounded border-gray-300"
            />
            <label htmlFor="job_offer" className="text-sm font-medium">Já possui uma oferta de emprego nos EUA?</label>
          </div>

          <div className="flex items-center gap-3 py-2">
            <input 
              type="checkbox"
              id="refusal"
              checked={formData.previous_refusal}
              onChange={(e) => setFormData({...formData, previous_refusal: e.target.checked})}
              className="w-4 h-4 rounded border-gray-300"
            />
            <label htmlFor="refusal" className="text-sm font-medium">Já teve visto negado anteriormente?</label>
          </div>

          <button 
            className="btn-p w-full justify-center mt-4"
            onClick={calculate}
            disabled={loading}
          >
            {loading ? 'Calculando...' : 'Calcular Probabilidade'}
          </button>
        </div>
      </div>

      {score !== null && (
        <div className={`card animate-in fade-in slide-in-from-bottom-4 border-2 ${
          level === 'Alta' ? 'border-green-500' : level === 'Média' ? 'border-amber-500' : 'border-red-500'
        }`}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-lg">Resultado da Simulação</h3>
            <span className={`badge ${
              level === 'Alta' ? 'b-green' : level === 'Média' ? 'b-amber' : 'b-red'
            }`}>
              Probabilidade {level}
            </span>
          </div>
          
          <div className="space-y-4">
            <div className="h-4 w-full bg-muted rounded-full overflow-hidden">
              <div 
                className={`h-full transition-all duration-1000 ${
                  level === 'Alta' ? 'bg-green-500' : level === 'Média' ? 'bg-amber-500' : 'bg-red-500'
                }`}
                style={{ width: `${score * 100}%` }}
              />
            </div>
            
            <p className="text-sm text-muted-foreground leading-relaxed">
              {level === 'Alta' ? (
                'Seu perfil apresenta uma excelente aderência aos requisitos. Continue preparando sua documentação.'
              ) : level === 'Média' ? (
                'Você tem boas chances, mas melhorar seu nível de inglês ou obter mais experiência específica pode fortalecer seu caso.'
              ) : (
                'Atenção: Seu perfil atual pode enfrentar desafios na imigração. Recomendamos buscar mentoria especializada.'
              )}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default EligibilitySim;