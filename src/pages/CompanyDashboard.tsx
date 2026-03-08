import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '@/contexts/AppContext';
import { MT_CITIES, CATS, catN, payL, brl, sBadgeData } from '@/lib/constants';
import SidebarAd from '@/components/SidebarAd';
import MobileTabs from '@/components/MobileTabs';

const CompanyDashboard = () => {
  const {
    user, coProfile, setCoProfile, coContacts, setCoContacts,
    coJobs, setCoJobs, coRefs, setCoRefs, coAudit, setCoAudit, logout
  } = useApp();
  const [tab, setTab] = useState('dash');
  const [alert, setAlert] = useState<{ type: string; msg: string } | null>(null);
  const [jfOpen, setJfOpen] = useState(false);
  const [editJobId, setEditJobId] = useState<string | null>(null);
  const navigate = useNavigate();

  // Job form state
  const [jfTitle, setJfTitle] = useState('');
  const [jfCat, setJfCat] = useState(CATS[0].id);
  const [jfCity, setJfCity] = useState(MT_CITIES[0]);
  const [jfType, setJfType] = useState('monthly');
  const [jfVal, setJfVal] = useState('');
  const [jfDesc, setJfDesc] = useState('');
  const [jfAlert, setJfAlert] = useState('');

  // Profile state
  const [coName, setCoName] = useState(coProfile?.name || '');
  const [coWa, setCoWa] = useState(coProfile?.wa || '');
  const [coCity, setCoCity] = useState(coProfile?.city || MT_CITIES[0]);

  // Contacts state
  const [pName, setPName] = useState(coContacts.p?.name || '');
  const [pWa, setPWa] = useState(coContacts.p?.wa || '');
  const [sName, setSName] = useState(coContacts.s?.name || '');
  const [sWa, setSWa] = useState(coContacts.s?.wa || '');
  const [coAlert, setCoAlert] = useState<{ type: string; msg: string } | null>(null);

  if (!user || user.role !== 'company') { navigate('/login'); return null; }

  const activeJobs = coJobs.filter(j => j.status === 'active').length;
  const pausedJobs = coJobs.filter(j => j.status === 'paused').length;
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Cuiaba' });
  const todayRefs = coRefs.filter(r => new Date(r.at).toLocaleDateString('en-CA', { timeZone: 'America/Cuiaba' }) === today).length;

  const openJobForm = (jid: string | null) => {
    const j = jid ? coJobs.find(x => x.id === jid) : null;
    setEditJobId(jid);
    setJfTitle(j ? j.title : '');
    setJfCat(j ? j.cat : CATS[0].id);
    setJfCity(j ? j.city : MT_CITIES[0]);
    setJfType(j ? j.pt : 'monthly');
    setJfVal(j ? String(j.pv) : '');
    setJfDesc(j ? j.desc || '' : '');
    setJfAlert('');
    setJfOpen(true);
  };

  const saveJob = () => {
    if (!jfTitle.trim() || !jfCat || !jfCity || isNaN(parseFloat(jfVal))) { setJfAlert('Preencha título, categoria, cidade e valor.'); return; }
    if (!coContacts.p) { setJfAlert('Configure o RH principal antes de publicar vagas.'); return; }
    if (editJobId) {
      setCoJobs(coJobs.map(j => j.id === editJobId ? { ...j, title: jfTitle.trim(), cat: jfCat, city: jfCity, pt: jfType, pv: parseFloat(jfVal), desc: jfDesc.trim() || '' } : j));
    } else {
      setCoJobs([...coJobs, { id: 'j_' + Date.now(), uid: user.id, title: jfTitle.trim(), cat: jfCat, city: jfCity, pt: jfType, pv: parseFloat(jfVal), desc: jfDesc.trim() || '', status: 'active', co: coProfile?.name || 'Empresa' }]);
    }
    setJfOpen(false);
  };

  const toggleJob = (jid: string) => {
    setCoJobs(coJobs.map(j => j.id === jid ? { ...j, status: j.status === 'active' ? 'paused' : 'active' } : j));
  };

  const delJob = (jid: string) => {
    if (!confirm('Excluir esta vaga permanentemente?')) return;
    setCoJobs(coJobs.filter(j => j.id !== jid));
  };

  const updRef = (rid: string, status: string) => {
    const r = coRefs.find(x => x.id === rid);
    if (!r) return;
    const old = r.status;
    setCoRefs(coRefs.map(x => x.id === rid ? { ...x, status } : x));
    setCoAudit([...coAudit, { id: 'a_' + Date.now(), rid, old, nw: status, at: new Date().toISOString() }]);
  };

  const saveCoProfile = () => {
    if (!coName.trim() || !coCity) { setAlert({ type: 'a-err', msg: 'Preencha nome e cidade.' }); return; }
    setCoProfile({ name: coName.trim(), city: coCity, wa: coWa.replace(/\D/g, '') });
    setAlert({ type: 'a-ok', msg: '✅ Perfil salvo!' });
    setTimeout(() => setAlert(null), 4000);
  };

  const savePrimary = () => {
    const cleanWa = pWa.replace(/\D/g, '');
    if (!pName.trim() || !cleanWa) { setCoAlert({ type: 'a-err', msg: 'Nome e WhatsApp são obrigatórios.' }); return; }
    if (cleanWa.length < 10) { setCoAlert({ type: 'a-err', msg: 'WhatsApp inválido.' }); return; }
    setCoContacts({ ...coContacts, p: { id: 'cp_' + Date.now(), name: pName.trim(), wa: cleanWa } });
    setCoAlert({ type: 'a-ok', msg: '✅ RH principal salvo!' });
    setTimeout(() => setCoAlert(null), 4000);
  };

  const saveSecondary = () => {
    const cleanWa = sWa.replace(/\D/g, '');
    if (!sName.trim() && !cleanWa) { setCoContacts({ ...coContacts, s: null }); setCoAlert({ type: 'a-ok', msg: 'RH alternativo removido.' }); return; }
    if (cleanWa.length < 10) { setCoAlert({ type: 'a-err', msg: 'WhatsApp inválido.' }); return; }
    setCoContacts({ ...coContacts, s: { id: 'cs_' + Date.now(), name: sName.trim(), wa: cleanWa } });
    setCoAlert({ type: 'a-ok', msg: '✅ RH alternativo salvo!' });
    setTimeout(() => setCoAlert(null), 4000);
  };

  // Top jobs by referrals
  const cnt: Record<string, number> = {};
  coRefs.forEach(r => { cnt[r.jid] = (cnt[r.jid] || 0) + 1; });

  return (
    <div className="wrap">
      <div className="dash">
        <aside className="sidebar">
          <div className="sb-lbl">Empresa</div>
          <div className="sb-nav">
            {['dash', 'profile', 'contacts', 'jobs', 'referrals', 'audit'].map(t => {
              const icons: Record<string, string> = { dash: '📊', profile: '🏢', contacts: '👥', jobs: '📋', referrals: '📨', audit: '🔍' };
              const labels: Record<string, string> = { dash: 'Dashboard', profile: 'Perfil', contacts: 'Contatos RH', jobs: 'Minhas Vagas', referrals: 'Encaminhamentos', audit: 'Auditoria' };
              return <button key={t} className={`sb-item ${tab === t ? 'on' : ''}`} onClick={() => setTab(t)}><span className="sb-icon">{icons[t]}</span>{labels[t]}</button>;
            })}
            <div className="sb-div" />
            <Link to="/anunciar" className="sb-item"><span className="sb-icon">📣</span>Anunciar</Link>
            <button className="sb-item" onClick={() => { logout(); navigate('/'); }}><span className="sb-icon">🚪</span>Sair</button>
          </div>
          <SidebarAd />
        </aside>
        <main className="main">
          <MobileTabs
            tabs={[
              { id: 'dash', icon: '📊', label: 'Dashboard' },
              { id: 'profile', icon: '🏢', label: 'Perfil' },
              { id: 'contacts', icon: '👥', label: 'RH' },
              { id: 'jobs', icon: '📋', label: 'Vagas' },
              { id: 'referrals', icon: '📨', label: 'Encam.' },
              { id: 'audit', icon: '🔍', label: 'Auditoria' },
            ]}
            active={tab}
            onChange={setTab}
          />
          {tab === 'dash' && (
            <>
              <div className="stats">
                <div className="stat blue"><div className="stat-n">{activeJobs}</div><div className="stat-l">Vagas ativas</div></div>
                <div className="stat"><div className="stat-n">{pausedJobs}</div><div className="stat-l">Pausadas</div></div>
                <div className="stat"><div className="stat-n">{coRefs.length}</div><div className="stat-l">Encaminhamentos</div></div>
                <div className="stat green"><div className="stat-n">{todayRefs}</div><div className="stat-l">Hoje</div></div>
              </div>
              <div className="card">
                <div className="card-t">Top vagas por encaminhamentos</div>
                {!Object.keys(cnt).length ? <p style={{ fontSize: 13, color: 'hsl(var(--ink3))' }}>Sem dados ainda.</p> :
                  Object.entries(cnt).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([jid, n]) => {
                    const j = coJobs.find(x => x.id === jid);
                    return <div key={jid} className="li"><div className="li-t">{j ? j.title : jid}</div><span className="badge b-blue">{n} enc.</span></div>;
                  })}
              </div>
              <div className="card">
                <div className="card-t">Atividade recente</div>
                {!coRefs.length ? <p style={{ fontSize: 13, color: 'hsl(var(--ink3))' }}>Sem atividade.</p> :
                  [...coRefs].reverse().slice(0, 5).map(r => {
                    const j = coJobs.find(x => x.id === r.jid);
                    const [bc, bl] = sBadgeData(r.status);
                    return <div key={r.id} className="li"><div><div className="li-t">{j ? j.title : 'Vaga'}</div><div className="li-s">Protocolo {r.prot} · {new Date(r.at).toLocaleDateString('pt-BR')}</div></div><span className={`badge ${bc}`}>{bl}</span></div>;
                  })}
              </div>
            </>
          )}
          {tab === 'profile' && (
            <div className="card">
              <div className="card-t">Perfil da empresa</div>
              {alert && <div className={`alert ${alert.type}`}>{alert.msg}</div>}
              <div className="fgrid">
                <div className="fg fc"><label className="fl">Nome da empresa *</label><input className="fi" value={coName} onChange={e => setCoName(e.target.value)} placeholder="Empresa Ltda." /></div>
                <div className="fg"><label className="fl">WhatsApp</label><input className="fi" value={coWa} onChange={e => setCoWa(e.target.value)} placeholder="66999999999" /></div>
                <div className="fg"><label className="fl">Cidade (MT)</label>
                  <select className="fi" value={coCity} onChange={e => setCoCity(e.target.value)}>
                    {MT_CITIES.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
              </div>
              <button className="btn-p" onClick={saveCoProfile}>Salvar perfil</button>
            </div>
          )}
          {tab === 'contacts' && (
            <>
              <div className="card">
                <div className="card-t">RH Principal <span className="badge b-blue" style={{ verticalAlign: 'middle' }}>Obrigatório</span></div>
                {coAlert && <div className={`alert ${coAlert.type}`}>{coAlert.msg}</div>}
                <div className="fgrid">
                  <div className="fg"><label className="fl">Nome</label><input className="fi" value={pName} onChange={e => setPName(e.target.value)} placeholder="Maria RH" /></div>
                  <div className="fg"><label className="fl">WhatsApp</label><input className="fi" value={pWa} onChange={e => setPWa(e.target.value)} placeholder="66999999999" /></div>
                </div>
                <button className="btn-p" onClick={savePrimary}>Salvar RH principal</button>
              </div>
              <div className="card">
                <div className="card-t">RH Alternativo <span className="badge b-gray" style={{ verticalAlign: 'middle' }}>Opcional</span></div>
                <div className="fgrid">
                  <div className="fg"><label className="fl">Nome</label><input className="fi" value={sName} onChange={e => setSName(e.target.value)} placeholder="João RH" /></div>
                  <div className="fg"><label className="fl">WhatsApp</label><input className="fi" value={sWa} onChange={e => setSWa(e.target.value)} placeholder="66999999999" /></div>
                </div>
                <button className="btn-sm" onClick={saveSecondary}>Salvar alternativo</button>
              </div>
            </>
          )}
          {tab === 'jobs' && (
            <>
              <div className="card-h">
                <div className="card-t" style={{ margin: 0 }}>Minhas vagas</div>
                <button className="btn-p" style={{ fontSize: 14, padding: '9px 16px' }} onClick={() => openJobForm(null)}>+ Nova vaga</button>
              </div>
              {!coJobs.length ? <div className="card"><p style={{ fontSize: 13, color: 'hsl(var(--ink3))' }}>Nenhuma vaga cadastrada.</p></div> :
                coJobs.map(j => (
                  <div key={j.id} className="li">
                    <div>
                      <div className="li-t">{j.title}</div>
                      <div className="li-s">{j.city} · {catN(j.cat)} · {payL(j.pt)} {brl(j.pv)}</div>
                      <div style={{ marginTop: 5 }}>{j.status === 'active' ? <span className="badge b-green">● Ativa</span> : <span className="badge b-amber">● Pausada</span>}</div>
                    </div>
                    <div className="li-acts">
                      <button className="btn-sm" onClick={() => openJobForm(j.id)}>✏️ Editar</button>
                      <button className="btn-sm" onClick={() => toggleJob(j.id)}>{j.status === 'active' ? '⏸ Pausar' : '▶ Ativar'}</button>
                      <button className="btn-sm del" onClick={() => delJob(j.id)}>🗑 Excluir</button>
                    </div>
                  </div>
                ))}
            </>
          )}
          {tab === 'referrals' && (
            <>
              <div className="card-h"><div className="card-t" style={{ margin: 0 }}>Encaminhamentos recebidos</div></div>
              {!coRefs.length ? <div className="card"><p style={{ fontSize: 13, color: 'hsl(var(--ink3))' }}>Nenhum encaminhamento recebido.</p></div> :
                [...coRefs].reverse().map(r => {
                  const j = coJobs.find(x => x.id === r.jid);
                  const [bc, bl] = sBadgeData(r.status);
                  return (
                    <div key={r.id} className="li">
                      <div>
                        <div className="li-t">Protocolo {r.prot}</div>
                        <div className="li-s">Vaga: {j ? j.title : r.jid} · RH: {r.rh}</div>
                        <div className="li-s">{new Date(r.at).toLocaleString('pt-BR')}</div>
                        <div style={{ marginTop: 5 }}><span className={`badge ${bc}`}>{bl}</span></div>
                      </div>
                      <div className="li-acts" style={{ flexDirection: 'column', alignItems: 'flex-end' }}>
                        <button className="btn-sm" onClick={() => updRef(r.id, 'sent')}>Enviado</button>
                        <button className="btn-sm ok" onClick={() => updRef(r.id, 'attended')}>Atendido</button>
                        <button className="btn-sm" onClick={() => updRef(r.id, 'closed')}>Encerrado</button>
                      </div>
                    </div>
                  );
                })}
            </>
          )}
          {tab === 'audit' && (
            <div className="card">
              <div className="card-t">Auditoria de alterações de status</div>
              {!coAudit.length ? <p style={{ fontSize: 13, color: 'hsl(var(--ink3))' }}>Sem registros de auditoria.</p> :
                [...coAudit].reverse().slice(0, 50).map(a => {
                  const [oc, ol] = sBadgeData(a.old);
                  const [nc, nl] = sBadgeData(a.nw);
                  return (
                    <div key={a.id} className="li">
                      <div><div className="li-t" style={{ fontFamily: 'monospace', fontSize: 12 }}>{a.rid}</div><div className="li-s">{new Date(a.at).toLocaleString('pt-BR')}</div></div>
                      <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}><span className={`badge ${oc}`}>{ol}</span> <span style={{ color: 'hsl(var(--ink4))' }}>→</span> <span className={`badge ${nc}`}>{nl}</span></div>
                    </div>
                  );
                })}
            </div>
          )}
        </main>
      </div>

      {/* Job Form Modal */}
      {jfOpen && (
        <div className="ov open" onClick={e => { if (e.target === e.currentTarget) setJfOpen(false); }}>
          <div className="modal">
            <button className="modal-x" onClick={() => setJfOpen(false)}>×</button>
            <h3 style={{ fontFamily: 'var(--fd)', fontSize: 20, fontWeight: 800, marginBottom: 14 }}>{editJobId ? 'Editar vaga' : 'Nova vaga'}</h3>
            {jfAlert && <div className="alert a-err">{jfAlert}</div>}
            <div className="fg"><label className="fl">Título *</label><input className="fi" value={jfTitle} onChange={e => setJfTitle(e.target.value)} placeholder="Ex.: Auxiliar de Produção" /></div>
            <div className="fgrid">
              <div className="fg"><label className="fl">Categoria</label><select className="fi" value={jfCat} onChange={e => setJfCat(e.target.value)}>{CATS.map(c => <option key={c.id} value={c.id}>{c.n}</option>)}</select></div>
              <div className="fg"><label className="fl">Cidade</label><select className="fi" value={jfCity} onChange={e => setJfCity(e.target.value)}>{MT_CITIES.map(c => <option key={c}>{c}</option>)}</select></div>
              <div className="fg"><label className="fl">Modalidade</label>
                <select className="fi" value={jfType} onChange={e => setJfType(e.target.value)}>
                  <option value="monthly">Mensal</option><option value="daily">Diária</option><option value="hourly">Por hora</option>
                </select>
              </div>
              <div className="fg"><label className="fl">Valor (R$) *</label><input className="fi" value={jfVal} onChange={e => setJfVal(e.target.value)} type="number" step="0.01" /></div>
              <div className="fg fc"><label className="fl">Descrição</label><textarea className="fi" value={jfDesc} onChange={e => setJfDesc(e.target.value)} rows={3} placeholder="Descreva a vaga…" /></div>
            </div>
            <button className="btn-block" onClick={saveJob}>Salvar vaga</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CompanyDashboard;
