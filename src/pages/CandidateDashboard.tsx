import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useApp } from '@/contexts/AppContext';
import { MT_CITIES, CATS, catN, payL, brl, sBadgeData } from '@/lib/constants';
import JobModal from '@/components/JobModal';
import SidebarAd from '@/components/SidebarAd';
import MobileTabs from '@/components/MobileTabs';
import AvatarUpload from '@/components/AvatarUpload';

const CandidateDashboard = () => {
  const { user, profile, signOut } = useAuth();
  const { cProfile, setCProfile, cCats, setCCats, cRefs, allJobs, cfg, saveProfileToDB } = useApp();
  const navigate = useNavigate();
  const [tab, setTab] = useState('profile');
  const [alert, setAlert] = useState<{ type: string; msg: string } | null>(null);
  const [name, setName] = useState(cProfile?.name || '');
  const [wa, setWa] = useState(cProfile?.wa || '');
  const [city, setCity] = useState(cProfile?.city || MT_CITIES[0]);
  const [pt, setPt] = useState(cProfile?.pt || 'monthly');
  const [pv, setPv] = useState(cProfile?.pv?.toString() || '');
  const [selectedJob, setSelectedJob] = useState<string | null>(null);
  const [avatarUrl, setAvatarUrl] = useState((profile as any)?.avatar_url || '');

  if (!user) { navigate('/login'); return null; }
  if (profile?.blocked) {
    return (
      <div className="wrap" style={{ textAlign: 'center', padding: '80px 20px' }}>
        <div style={{ fontSize: 64, marginBottom: 16 }}>🚫</div>
        <h2 style={{ fontFamily: 'var(--fd)', fontSize: 22, marginBottom: 8 }}>Conta Bloqueada</h2>
        <p style={{ color: 'hsl(var(--ink3))', maxWidth: 400, margin: '0 auto' }}>
          Sua conta foi bloqueada por falta de pagamento. Entre em contato com o suporte para regularizar sua situação.
        </p>
        <button className="btn-p" style={{ marginTop: 20 }} onClick={async () => { await signOut(); navigate('/'); }}>Sair</button>
      </div>
    );
  }

  const toggleCat = (id: string) => {
    if (cCats.includes(id)) { setCCats(cCats.filter(x => x !== id)); }
    else {
      if (cCats.length >= cfg.maxCats) { setAlert({ type: 'a-err', msg: `Máximo de ${cfg.maxCats} categorias.` }); return; }
      setCCats([...cCats, id]);
    }
    setAlert(null);
  };

  const saveProfile = async () => {
    const waClean = wa.replace(/\D/g, '');
    if (!name.trim() || !waClean || !city || isNaN(parseFloat(pv))) { setAlert({ type: 'a-err', msg: 'Preencha todos os campos obrigatórios.' }); return; }
    if (waClean.length < 10 || waClean.length > 11) { setAlert({ type: 'a-err', msg: 'WhatsApp inválido (DDD + número, 10-11 dígitos).' }); return; }
    if (cCats.length === 0) { setAlert({ type: 'a-err', msg: 'Selecione pelo menos 1 categoria.' }); return; }
    const newProfile = { name: name.trim(), wa: waClean, city, pt, pv: parseFloat(pv) };
    setCProfile(newProfile);
    await saveProfileToDB(newProfile, cCats);
    setAlert({ type: 'a-ok', msg: '✅ Perfil salvo com sucesso!' });
    setTimeout(() => setAlert(null), 4000);
  };

  const candJobs = allJobs.filter(j => j.status === 'active' && (cCats.length === 0 || cCats.includes(j.cat)));
  const candRefs = cRefs.filter(r => r.cid === user.id);

  return (
    <div className="wrap">
      <div className="dash">
        <aside className="sidebar">
          <div className="sb-lbl">Candidato</div>
          <div className="sb-nav">
            <button className={`sb-item ${tab === 'profile' ? 'on' : ''}`} onClick={() => setTab('profile')}><span className="sb-icon">👤</span>Meu Perfil</button>
            <button className={`sb-item ${tab === 'jobs' ? 'on' : ''}`} onClick={() => setTab('jobs')}><span className="sb-icon">🔍</span>Buscar Vagas</button>
            <button className={`sb-item ${tab === 'referrals' ? 'on' : ''}`} onClick={() => setTab('referrals')}><span className="sb-icon">📨</span>Encaminhamentos</button>
            <div className="sb-div" />
            <Link to="/anunciar" className="sb-item"><span className="sb-icon">📣</span>Anunciar</Link>
            <button className="sb-item" onClick={async () => { await signOut(); navigate('/'); }}><span className="sb-icon">🚪</span>Sair</button>
          </div>
          <SidebarAd />
        </aside>
        <main className="main">
          <MobileTabs
            tabs={[
              { id: 'profile', icon: '👤', label: 'Perfil' },
              { id: 'jobs', icon: '🔍', label: 'Vagas' },
              { id: 'referrals', icon: '📨', label: 'Encaminhamentos' },
            ]}
            active={tab}
            onChange={setTab}
          />
          {tab === 'profile' && (
            <div>
              <div className="card-h"><div className="card-t" style={{ margin: 0 }}>Meu perfil</div></div>
              {alert && <div className={`alert ${alert.type}`}>{alert.msg}</div>}
              <div className="card">
                <AvatarUpload userId={user.id} currentUrl={avatarUrl} onUploaded={setAvatarUrl} />
                <div className="fgrid">
                  <div className="fg"><label className="fl">Nome completo *</label><input className="fi" value={name} onChange={e => setName(e.target.value)} placeholder="João da Silva" /></div>
                  <div className="fg"><label className="fl">WhatsApp (DDD+número) *</label><input className="fi" value={wa} onChange={e => setWa(e.target.value)} placeholder="66999999999" /></div>
                  <div className="fg"><label className="fl">Cidade (MT) *</label>
                    <select className="fi" value={city} onChange={e => setCity(e.target.value)}>
                      {MT_CITIES.map(c => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                  <div className="fg"><label className="fl">Modalidade pretensão</label>
                    <select className="fi" value={pt} onChange={e => setPt(e.target.value)}>
                      <option value="monthly">Mensal</option><option value="daily">Diária</option><option value="hourly">Por hora</option>
                    </select>
                  </div>
                  <div className="fg fc"><label className="fl">Valor pretendido (R$)</label><input className="fi" value={pv} onChange={e => setPv(e.target.value)} type="number" step="0.01" placeholder="2000.00" /></div>
                </div>
                <div className="div" />
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                  <span style={{ fontWeight: 600, fontSize: 15 }}>Categorias de interesse</span>
                  <span className="badge b-blue">{cCats.length}/{cfg.maxCats}</span>
                </div>
                <p style={{ fontSize: 12, color: 'hsl(var(--ink3))', marginBottom: 10 }}>Selecione até {cfg.maxCats} categorias.</p>
                <div className="cat-g">
                  {CATS.map(c => (
                    <button key={c.id} className={`cat-btn ${cCats.includes(c.id) ? 'on' : ''}`} onClick={() => toggleCat(c.id)}>{c.n}</button>
                  ))}
                </div>
                <div className="div" />
                <button className="btn-p" onClick={saveProfile}>Salvar perfil</button>
              </div>
            </div>
          )}
          {tab === 'jobs' && (
            <div>
              <div className="card-h"><div className="card-t" style={{ margin: 0 }}>Vagas para você</div></div>
              <div className="jgrid" style={{ marginTop: 8 }}>
                {!candJobs.length ? (
                  <p style={{ color: 'hsl(var(--ink3))', padding: '8px 0' }}>Nenhuma vaga para suas categorias.</p>
                ) : candJobs.map(j => (
                  <div key={j.id} className="jcard" onClick={() => setSelectedJob(j.id)}>
                    <div className="jc-t">{j.title}</div>
                    <div className="jc-m"><span className="tag">{j.city}</span><span className="tag b">{catN(j.cat)}</span></div>
                    <div className="jc-sal">{brl(j.pv)}</div><div className="jc-rate">{payL(j.pt)}</div>
                    <div className="jc-ft"><span className="jc-co">{j.co || 'Empresa'}</span><span className="jc-act">Encaminhar →</span></div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {tab === 'referrals' && (
            <div>
              <div className="card-h"><div className="card-t" style={{ margin: 0 }}>Meus encaminhamentos</div></div>
              {!candRefs.length ? (
                <div className="card"><p style={{ color: 'hsl(var(--ink3))', fontSize: 13 }}>Nenhum encaminhamento ainda.</p></div>
              ) : [...candRefs].reverse().map(r => {
                const job = allJobs.find(j => j.id === r.jid);
                const [bc, bl] = sBadgeData(r.status);
                const msg = encodeURIComponent(`Olá, ${r.rh}. Sobre o protocolo ${r.prot}.`);
                return (
                  <div key={r.id} className="li">
                    <div>
                      <div className="li-t">{job ? job.title : 'Vaga'}</div>
                      <div className="li-s">Protocolo: <strong>{r.prot}</strong> · RH: {r.rh}</div>
                      <div className="li-s">{new Date(r.at).toLocaleString('pt-BR')}</div>
                      <div style={{ marginTop: 6 }}><span className={`badge ${bc}`}>{bl}</span></div>
                    </div>
                    <a className="btn-sm pri" href={`https://wa.me/55${r.wa}?text=${msg}`} target="_blank" rel="noreferrer">💬 WhatsApp</a>
                  </div>
                );
              })}
            </div>
          )}
        </main>
      </div>
      {selectedJob && <JobModal jobId={selectedJob} onClose={() => setSelectedJob(null)} />}
    </div>
  );
};

export default CandidateDashboard;
