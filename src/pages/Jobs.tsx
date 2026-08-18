import { useState, useMemo } from 'react';
import { useApp } from '@/contexts/AppContext';
import { MT_CITIES, CATS, catN, payL, brl } from '@/lib/constants';
import JobModal from '@/components/JobModal';
import { SkeletonGrid } from '@/components/SkeletonCard';

const Jobs = () => {
  const { allJobs, ads, dataLoading } = useApp();
  const [fCity, setFCity] = useState('');
  const [fCat, setFCat] = useState('');
  const [fType, setFType] = useState('');
  const [fQ, setFQ] = useState('');
  const [selectedJob, setSelectedJob] = useState<string | null>(null);

  const filteredJobs = useMemo(() => {
    let jobs = allJobs.filter(j => j.status === 'active');
    if (fCity) jobs = jobs.filter(j => j.city === fCity);
    if (fCat) jobs = jobs.filter(j => j.cat === fCat);
    if (fType) jobs = jobs.filter(j => j.pt === fType);
    if (fQ) jobs = jobs.filter(j => j.title.toLowerCase().includes(fQ.toLowerCase()) || (j.desc || '').toLowerCase().includes(fQ.toLowerCase()));
    return jobs;
  }, [allJobs, fCity, fCat, fType, fQ]);

  const topBanner = ads.find(a => a.status === 'active' && a.fmt === 'banner');

  return (
    <div>
      <div className="wrap">
        {topBanner && (
          <div style={{ width: '100%', borderRadius: 12, overflow: 'hidden', marginBottom: 22, boxShadow: 'var(--sh)', marginTop: 20 }}>
            {topBanner.logo ? (
              <a href={topBanner.url} target="_blank" rel="noreferrer">
                <img src={topBanner.logo} style={{ width: '100%', height: 90, objectFit: 'cover', display: 'block' }} alt="ad" />
              </a>
            ) : (
              <a href={topBanner.url} target="_blank" rel="noreferrer"
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 90, background: 'hsl(var(--ink))', color: '#fff', fontWeight: 700, textDecoration: 'none', fontSize: 14, borderRadius: 12 }}>
                {topBanner.co} — {topBanner.title}
              </a>
            )}
          </div>
        )}
        <div className="ph">
          <h1 className="pt">Vagas Internacionais & Nacionais</h1>
          <p className="pd">Filtre por país, categoria e modalidade de visto</p>
        </div>
        <div className="filters">
          <div>
            <div className="fl">Localidade / País</div>
            <select className="fi" value={fCity} onChange={e => setFCity(e.target.value)}>
              <option value="">Todas as localidades</option>
              {MT_CITIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <div className="fl">Categoria</div>
            <select className="fi" value={fCat} onChange={e => setFCat(e.target.value)}>
              <option value="">Todas</option>
              {CATS.map(c => <option key={c.id} value={c.id}>{c.n}</option>)}
            </select>
          </div>
          <div>
            <div className="fl">Modalidade</div>
            <select className="fi" value={fType} onChange={e => setFType(e.target.value)}>
              <option value="">Todas</option>
              <option value="hourly">Por hora</option>
              <option value="daily">Diária</option>
              <option value="weekly">Semanal</option>
              <option value="biweekly">Quinzena</option>
              <option value="monthly">Mensal</option>
              <option value="project">Empreitada</option>
            </select>
          </div>
          <div>
            <div className="fl">Busca</div>
            <input className="fi" value={fQ} onChange={e => setFQ(e.target.value)} placeholder="Título…" />
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8 }}>
            <button className="btn-sm" onClick={() => { setFCity(''); setFCat(''); setFType(''); setFQ(''); }}>Limpar</button>
          </div>
        </div>
        {dataLoading ? <SkeletonGrid count={6} type="job" /> : (
          <div className="jgrid">
            {!filteredJobs.length ? (
              <p style={{ color: 'hsl(var(--ink3))', gridColumn: '1/-1', padding: '20px 0' }}>Nenhuma vaga encontrada. Tente outros filtros.</p>
            ) : (
              filteredJobs.map(j => (
                <div key={j.id} className="jcard" onClick={() => setSelectedJob(j.id)}>
                  <div className="jc-t">{j.title}</div>
                  <div className="jc-m">
                    <span className="tag">{j.city}</span>
                    <span className="tag b">{catN(j.cat)}</span>
                    <span className="tag g">{payL(j.pt)}</span>
                  </div>
                  <div className="jc-sal">{brl(j.pv)}</div>
                  <div className="jc-rate">{payL(j.pt)}</div>
                  <div className="jc-ft">
                    <span className="jc-co">{j.co || 'Empresa'}</span>
                    <span className="jc-act">Ver vaga →</span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
      <div className="sup-bar" style={{ marginTop: 36 }}>
        <a href="mailto:neersoftwarebr@gmail.com">Suporte: neersoftwarebr@gmail.com</a>
      </div>
      {selectedJob && <JobModal jobId={selectedJob} onClose={() => setSelectedJob(null)} />}
    </div>
  );
};

export default Jobs;
