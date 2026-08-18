import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { brl } from '@/lib/constants';

const USAJobsSync = () => {
  const [loading, setLoading] = useState(false);
  const [jobs, setJobs] = useState<any[]>([]);
  const [syncEnabled, setSyncEnabled] = useState(false);

  useEffect(() => {
    const loadJobs = async () => {
      // In a real scenario, this would query the 'external_jobs' table
      // For now, we simulate the findings from the government API research
      const { data } = await supabase.from('platform_config').select('value').eq('key', 'usa_jobs_sync_enabled').maybeSingle();
      if (data?.value === 'true') setSyncEnabled(true);
    };
    loadJobs();
  }, []);

  const handleSync = async () => {
    setLoading(true);
    // Simulação da integração com USAJobs API (Data.usajobs.gov)
    // Para produção, exigiria uma API Key (Secret) configurada no backend
    setTimeout(() => {
      setJobs([
        { id: 1, title: 'Agricultural Worker (H-2A)', agency: 'Department of Agriculture', location: 'Georgia, US', salary: '$14.00 - $16.00 / hour' },
        { id: 2, title: 'Construction Laborer (H-2B)', agency: 'FEMA', location: 'Florida, US', salary: '$18.00 - $22.00 / hour' },
      ]);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="card">
      <div className="card-t">🇺🇸 Integração Governo Americano (USAJobs)</div>
      <p className="pd mb-4 text-sm">
        Integração via API USAJobs (data.usajobs.gov). Requer chave de API para sincronização automática.
      </p>
      
      <div className="stats" style={{ gridTemplateColumns: '1fr 1fr', marginBottom: 16 }}>
        <div className="stat dark">
          <div className="stat-n">{syncEnabled ? 'Ativo' : 'Pendente'}</div>
          <div className="stat-l">Status API</div>
        </div>
        <div className="stat blue">
          <div className="stat-n">{jobs.length}</div>
          <div className="stat-l">Vagas Importadas</div>
        </div>
      </div>

      <div className="li-acts" style={{ justifyContent: 'flex-start', gap: 12 }}>
        <button className="btn-p" onClick={handleSync} disabled={loading}>
          {loading ? '⏳ Sincronizando...' : '🔄 Sincronizar Agora'}
        </button>
        <button className="btn-s" onClick={() => window.open('https://developer.usajobs.gov/', '_blank')}>
          🌐 Documentação API
        </button>
      </div>

      {jobs.length > 0 && (
        <div style={{ marginTop: 20 }}>
          <div className="sb-lbl">Últimas Vagas Importadas</div>
          {jobs.map(j => (
            <div key={j.id} className="li" style={{ padding: '10px 0', borderBottom: '1px solid hsl(var(--paper3))' }}>
              <div>
                <div className="li-t" style={{ fontSize: 14 }}>{j.title}</div>
                <div className="li-s">{j.agency} · {j.location}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span className="badge b-blue">{j.salary}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default USAJobsSync;