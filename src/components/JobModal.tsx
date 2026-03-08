import { useApp } from '@/contexts/AppContext';
import { useAuth } from '@/contexts/AuthContext';
import { catN, payL, brl } from '@/lib/constants';
import { Link, useNavigate } from 'react-router-dom';

interface Props { jobId: string; onClose: () => void; }

const JobModal = ({ jobId, onClose }: Props) => {
  const { user } = useAuth();
  const { allJobs, coJobs, coContacts, cRefs, setCRefs, coRefs, setCoRefs, cRefToday, setCRefToday, cfg, createReferralInDB } = useApp();
  const navigate = useNavigate();
  const jobs = allJobs.length ? allJobs : coJobs;
  const job = jobs.find(j => j.id === jobId);
  if (!job) return null;

  const isC = user !== null;
  const alr = cRefs.some(r => r.jid === jobId && r.cid === user?.id);
  const rem = Math.max(0, cfg.dailyLimit - cRefToday);

  const doRef = async () => {
    if (!user) { onClose(); navigate('/login'); return; }
    if (cRefToday >= cfg.dailyLimit) return;
    const rh = coContacts?.p || { name: 'RH', wa: '66999990001' };
    const prot = 'LFS-MT-' + new Date().toISOString().slice(0, 10).replace(/-/g, '') + '-' + String(Math.floor(Math.random() * 9000) + 1000);
    const msg = encodeURIComponent(`Olá, ${rh.name}. Tenho interesse na vaga "${job.title}" (${payL(job.pt)} ${brl(job.pv)}) em ${job.city}. Protocolo: ${prot}.`);
    const ref = { id: 'r_' + Date.now(), cid: user.id, jid: jobId, rh: rh.name, wa: rh.wa, prot, status: 'sent', at: new Date().toISOString() };
    setCRefs([...cRefs, ref]);
    setCoRefs([...coRefs, ref]);
    setCRefToday(cRefToday + 1);

    // Save to DB
    await createReferralInDB({ jid: jobId, rh: rh.name, wa: rh.wa, prot });

    window.open(`https://wa.me/55${rh.wa}?text=${msg}`, '_blank');
    onClose();
    navigate('/candidato');
  };

  return (
    <div className="ov open" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal">
        <button className="modal-x" onClick={onClose}>×</button>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', color: 'hsl(var(--blue))', marginBottom: 8 }}>
          {job.city} · {catN(job.cat)}
        </div>
        <h3 style={{ fontFamily: 'var(--fd)', fontSize: 20, fontWeight: 800, marginBottom: 5 }}>{job.title}</h3>
        <div style={{ fontSize: 13, color: 'hsl(var(--ink3))', marginBottom: 16 }}>{job.co || 'Empresa'}</div>
        <div style={{ fontFamily: 'var(--fd)', fontSize: 26, fontWeight: 800, marginBottom: 3 }}>{brl(job.pv)}</div>
        <div style={{ fontSize: 12, color: 'hsl(var(--ink4))', marginBottom: 16 }}>{payL(job.pt)}</div>
        {job.desc && <p style={{ fontSize: 14, color: 'hsl(var(--ink2))', lineHeight: 1.6, marginBottom: 18 }}>{job.desc}</p>}

        {isC ? (
          <>
            <div className="ref-bar">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 13, fontWeight: 600 }}>Encaminhamentos hoje</span>
                <span className={`badge ${rem > 0 ? 'b-green' : 'b-red'}`}>{cRefToday}/{cfg.dailyLimit}</span>
              </div>
              <div className="ref-track"><div className="ref-fill" style={{ width: `${(cRefToday / cfg.dailyLimit) * 100}%` }} /></div>
            </div>
            {alr && <div className="alert a-info">✅ Você já se encaminhou para esta vaga.</div>}
            {!alr && rem > 0 && <button className="btn-p" style={{ width: '100%' }} onClick={doRef}>💬 Encaminhar via WhatsApp</button>}
            {!alr && rem === 0 && <div className="alert a-warn">⚠️ Limite diário de encaminhamentos atingido.</div>}
          </>
        ) : (
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <Link to="/login" className="btn-p" onClick={onClose}>Entrar para se candidatar →</Link>
            <Link to="/cadastro" className="btn-s" onClick={onClose}>Criar conta</Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default JobModal;
