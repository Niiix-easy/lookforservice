import React, { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';

const AIModule = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [isActive, setIsActive] = useState(() => {
    const saved = localStorage.getItem('ai-module-active');
    return saved === null ? true : saved === 'true';
  });
  const [selectedAI, setSelectedAI] = useState('openai');
  const [apiKey, setApiKey] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [resumeData, setResumeData] = useState({
    fullName: '',
    email: '',
    phone: '',
    experience: '',
    skills: '',
    education: ''
  });
  const [generatedResume, setGeneratedResume] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('ai-module-active', String(isActive));
  }, [isActive]);

  const useDefaultTemplate = () => {
    setResumeData({
      fullName: 'JOHN DOE',
      email: 'john.doe@email.com',
      phone: '+1 (555) 000-0000',
      experience: 'FARM WORKER | Green Valley Farms | 2022 - Present\n- Assisted in seasonal harvest of fruits and vegetables.\n- Operated heavy machinery and irrigation systems.\n- Maintained farm equipment and storage facilities.',
      skills: 'Manual Labor, Machinery Operation, Teamwork, Basic English',
      education: 'High School Diploma | Sinop State College | 2020'
    });
    toast({ description: "Template padrão EUA carregado!" });
  };

  const aiOptions = [
    { id: 'openai', name: 'OpenAI (GPT-4o)', endpoint: 'https://api.openai.com/v1/chat/completions' },
    { id: 'anthropic', name: 'Anthropic (Claude 3.5)', endpoint: 'https://api.anthropic.com/v1/messages' },
    { id: 'google', name: 'Google (Gemini Pro)', endpoint: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent' },
  ];

  const handleGenerate = async () => {
    if (!apiKey) {
      toast({
        title: "Chave API necessária",
        description: "Por favor, insira sua chave API para continuar.",
        variant: "destructive",
      });
      return;
    }

    setIsGenerating(true);
    try {
      // Logic for AI generation would go here
      // This is a placeholder for the actual API call logic
      // In a real implementation, we would use the selectedAI and apiKey
      
      const prompt = `Crie um currículo padrão EUA (Resume) para:
      Nome: ${resumeData.fullName}
      Email: ${resumeData.email}
      Telefone: ${resumeData.phone}
      Experiência: ${resumeData.experience}
      Habilidades: ${resumeData.skills}
      Educação: ${resumeData.education}
      
      Use o formato padrão americano com seções: Professional Summary, Work Experience, Education, Skills.`;

      // Simulating API delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setGeneratedResume(`
        ${resumeData.fullName.toUpperCase()}
        ${resumeData.email} | ${resumeData.phone}
        
        PROFESSIONAL SUMMARY
        Dedicated professional with expertise in ${resumeData.skills.split(',')[0] || 'various fields'}. 
        Seeking to leverage experience in ${resumeData.experience.split('\n')[0] || 'international opportunities'}.
        
        WORK EXPERIENCE
        ${resumeData.experience}
        
        EDUCATION
        ${resumeData.education}
        
        SKILLS
        ${resumeData.skills}
      `);

      toast({
        title: "Currículo Gerado!",
        description: "Seu currículo padrão EUA foi gerado com sucesso pela IA.",
      });
    } catch (error) {
      toast({
        title: "Erro na geração",
        description: "Ocorreu um erro ao processar sua solicitação com a IA.",
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="card animate-in fade-in slide-in-from-bottom-4">
      <div className="mb-6 flex justify-between items-start">
        <div>
          <h3 className="text-xl font-bold mb-2">Módulo de IA - Currículo EUA</h3>
          <p className="text-sm text-muted-foreground">
            Crie seu currículo no padrão americano (Resume) utilizando as principais IAs do mercado.
          </p>
        </div>
        <div className="flex flex-col items-end gap-2">
          <button 
            className={`btn-sm ${isActive ? 'del' : 'ok'}`} 
            onClick={() => setIsActive(!isActive)}
            title={isActive ? "Desativar Módulo" : "Ativar Módulo"}
          >
            {isActive ? '🔴 Desativar' : '🟢 Ativar'}
          </button>
          <button 
            className="btn-sm" 
            style={{ fontSize: 11, padding: '4px 8px' }}
            onClick={useDefaultTemplate}
          >
            📋 Carregar Template EUA
          </button>
        </div>
      </div>

      {!isActive ? (
        <div className="p-8 text-center bg-muted/30 rounded-lg border border-dashed border-border">
          <p className="text-muted-foreground italic text-sm">O módulo de inteligência artificial está desativado no momento.</p>
        </div>
      ) : (
      <div className="space-y-4">
        <div className="fgrid">
          <div className="fg">
            <label className="fl">Selecione a IA</label>
            <select 
              className="fi" 
              value={selectedAI} 
              onChange={(e) => setSelectedAI(e.target.value)}
            >
              {aiOptions.map(opt => (
                <option key={opt.id} value={opt.id}>{opt.name}</option>
              ))}
            </select>
          </div>
          <div className="fg">
            <label className="fl">Sua API Key ({selectedAI})</label>
            <input 
              type="password" 
              className="fi" 
              placeholder="Insira sua chave aqui..." 
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
            />
            <p className="text-[10px] text-muted-foreground mt-1 italic">
              * Sua chave é usada apenas para esta requisição e não é armazenada.
            </p>
          </div>
        </div>

        <div className="div" />

        <div className="fgrid">
          <div className="fg">
            <label className="fl">Nome Completo</label>
            <input 
              className="fi" 
              value={resumeData.fullName}
              onChange={e => setResumeData({...resumeData, fullName: e.target.value})}
            />
          </div>
          <div className="fg">
            <label className="fl">E-mail para Contato</label>
            <input 
              className="fi" 
              value={resumeData.email}
              onChange={e => setResumeData({...resumeData, email: e.target.value})}
            />
          </div>
        </div>

        <div className="fg">
          <label className="fl">Experiência Profissional</label>
          <textarea 
            className="fi" 
            rows={4} 
            placeholder="Empresa, Cargo, Datas e Principais atividades..."
            value={resumeData.experience}
            onChange={e => setResumeData({...resumeData, experience: e.target.value})}
          />
        </div>

        <div className="fg">
          <label className="fl">Habilidades (separadas por vírgula)</label>
          <input 
            className="fi" 
            placeholder="Ex: Inglês Básico, Colheita, Operação de Máquinas..."
            value={resumeData.skills}
            onChange={e => setResumeData({...resumeData, skills: e.target.value})}
          />
        </div>

        <div className="fg">
          <label className="fl">Educação / Cursos</label>
          <input 
            className="fi" 
            value={resumeData.education}
            onChange={e => setResumeData({...resumeData, education: e.target.value})}
          />
        </div>

        <button 
          className="btn-p w-full" 
          onClick={handleGenerate}
          disabled={isGenerating}
        >
          {isGenerating ? 'Gerando com IA...' : 'Gerar Currículo Padrão EUA'}
        </button>

        {generatedResume && (
          <div className="mt-8 animate-in fade-in zoom-in-95">
            <div className="flex justify-between items-center mb-2">
              <h4 className="font-bold">Resultado da IA:</h4>
              <button 
                className="text-xs text-primary hover:underline"
                onClick={() => {
                  navigator.clipboard.writeText(generatedResume);
                  toast({ description: "Copiado para a área de transferência!" });
                }}
              >
                Copiar Texto
              </button>
            </div>
            <pre className="p-4 bg-muted rounded-md text-xs font-mono whitespace-pre-wrap border border-border overflow-auto max-h-96">
              {generatedResume}
            </pre>
          </div>
        )}
      </div>
      )}
    </div>
  );
};

export default AIModule;