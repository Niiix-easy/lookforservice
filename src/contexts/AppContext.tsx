import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';


export interface Job {
  id: string; uid: string; title: string; cat: string; city: string;
  pt: string; pv: number; desc: string; status: string; co: string;
}
export interface Ref {
  id: string; cid: string; jid: string; rh: string; wa: string;
  prot: string; status: string; at: string;
}
export interface Ad {
  id: string; fmt: string; co: string; email: string; url: string;
  logo: string | null; title: string; desc: string; cta: string;
  status: string; dur: string; created: string; expires: string | null;
  vastUrl?: string | null; wa?: string | null;
}
export interface CProfile {
  name: string; wa: string; city: string; pt: string; pv: number;
}
export interface CoProfile { name: string; city: string; wa: string; }
export interface Contact { id: string; name: string; wa: string; }
export interface AuditEntry { id: string; rid: string; old: string; nw: string; at: string; }
export interface CandidateInterest {
  id: string; uid: string; cat: string; city: string; desc: string;
  pt: string; pv: number; status: string; created: string; userName?: string;
}
export interface AppConfig {
  support: string; dailyLimit: number; autoApprove: boolean; maxCats: number;
  subscriptionMode: string; pixKey: string; profileVisibility: string;
}

interface AppState {
  dataLoading: boolean;
  cProfile: CProfile | null; setCProfile: (p: CProfile | null) => void;
  cCats: string[]; setCCats: (c: string[]) => void;
  cRefs: Ref[]; setCRefs: (r: Ref[]) => void;
  cRefToday: number; setCRefToday: (n: number) => void;
  coProfile: CoProfile | null; setCoProfile: (p: CoProfile | null) => void;
  coContacts: { p: Contact | null; s: Contact | null };
  setCoContacts: (c: { p: Contact | null; s: Contact | null }) => void;
  coJobs: Job[]; setCoJobs: (j: Job[]) => void;
  coRefs: Ref[]; setCoRefs: (r: Ref[]) => void;
  coAudit: AuditEntry[]; setCoAudit: (a: AuditEntry[]) => void;
  ads: Ad[]; setAds: (a: Ad[]) => void;
  allUsers: any[]; allJobs: Job[]; allRefs: Ref[];
  candidateInterests: CandidateInterest[]; setCandidateInterests: (i: CandidateInterest[]) => void;
  cfg: AppConfig; setCfg: (c: AppConfig) => void;
  selFmt: string | null; setSelFmt: (f: string | null) => void;
  selDur: string | null; setSelDur: (d: string | null) => void;
  wData: any; setWData: (d: any) => void;
  wLogo: string | null; setWLogo: (l: string | null) => void;
  saveProfileToDB: (overrideProfile?: CProfile, overrideCats?: string[]) => Promise<void>;
  saveJobToDB: (job: any) => Promise<string | null>;
  deleteJobFromDB: (id: string) => Promise<void>;
  createReferralInDB: (ref: any) => Promise<void>;
  submitAdToDB: (ad: any) => Promise<void>;
  saveInterestToDB: (interest: any) => Promise<string | null>;
  deleteInterestFromDB: (id: string) => Promise<void>;
  refreshData: () => Promise<void>;
}

const AppContext = createContext<AppState>({} as AppState);
export const useApp = () => useContext(AppContext);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, profile, userRole } = useAuth();

  const [cProfile, setCProfile] = useState<CProfile | null>(null);
  const [cCats, setCCats] = useState<string[]>([]);
  const [cRefs, setCRefs] = useState<Ref[]>([]);
  const [cRefToday, setCRefToday] = useState(0);
  const [coProfile, setCoProfile] = useState<CoProfile | null>(null);
  const [coContacts, setCoContacts] = useState<{ p: Contact | null; s: Contact | null }>({ p: null, s: null });
  const [coJobs, setCoJobs] = useState<Job[]>([]);
  const [coRefs, setCoRefs] = useState<Ref[]>([]);
  const [coAudit, setCoAudit] = useState<AuditEntry[]>([]);
  const [ads, setAds] = useState<Ad[]>([]);
  const [allUsers, setAllUsers] = useState<any[]>([]);
  const [allJobs, setAllJobs] = useState<Job[]>([]);
  const [allRefs, setAllRefs] = useState<Ref[]>([]);
  const [candidateInterests, setCandidateInterests] = useState<CandidateInterest[]>([]);
  const [cfg, setCfg] = useState<AppConfig>({ support: 'neersoftwarebr@gmail.com', dailyLimit: 3, autoApprove: false, maxCats: 3, subscriptionMode: 'free', pixKey: '', profileVisibility: 'free' });
  const [selFmt, setSelFmt] = useState<string | null>(null);
  const [selDur, setSelDur] = useState<string | null>(null);
  const [wData, setWData] = useState<any>({});
  const [wLogo, setWLogo] = useState<string | null>(null);
  const [dataLoading, setDataLoading] = useState(true);
  // Load platform config
  useEffect(() => {
    const loadConfig = async () => {
      const { data } = await supabase.from('platform_config').select('key, value');
      if (data) {
        const cfgMap: Record<string, string> = {};
        data.forEach(r => { cfgMap[r.key] = r.value; });
        setCfg({
          support: cfgMap['support_email'] || 'neersoftwarebr@gmail.com',
          dailyLimit: parseInt(cfgMap['daily_limit'] || '3'),
          autoApprove: cfgMap['auto_approve'] === 'true',
          maxCats: parseInt(cfgMap['max_categories'] || '3'),
          subscriptionMode: cfgMap['subscription_mode'] || 'free',
          pixKey: cfgMap['pix_key'] || '',
          profileVisibility: cfgMap['profile_visibility'] || 'free',
        });
      }
    };
    loadConfig();
  }, []);

  // Load active jobs for public listing
  useEffect(() => {
    const loadJobs = async () => {
      const { data } = await supabase.from('jobs').select('*').eq('status', 'active');
      if (data) {
        const mapped: Job[] = data.map(j => ({
          id: j.id, uid: j.user_id, title: j.title, cat: j.category,
          city: j.city, pt: j.pay_type, pv: Number(j.pay_value),
          desc: j.description || '', status: j.status, co: j.company_name || 'Empresa',
        }));
        setAllJobs(mapped);
        if (!user) setCoJobs(mapped);
      }
      setDataLoading(false);
    };
    loadJobs();
  }, [user]);

  // Load active ads
  useEffect(() => {
    const loadAds = async () => {
      const { data } = await supabase.from('ads').select('*');
      if (data) {
        const mapped: Ad[] = data.map(a => ({
          id: a.id, fmt: a.format, co: a.company_name, email: a.email,
          url: a.url, logo: a.logo_url, title: a.title, desc: a.description || '',
          cta: a.cta || 'Saiba mais', status: a.status, dur: a.duration,
          created: a.created_at, expires: a.expires_at, vastUrl: a.vast_url, wa: a.whatsapp,
        }));
        setAds(mapped);
      }
    };
    loadAds();
  }, [user]);

  // Load candidate interests for public listing
  useEffect(() => {
    const loadInterests = async () => {
      const { data } = await supabase.from('candidate_interests').select('*').eq('status', 'active');
      if (data) {
        setCandidateInterests((data as any[]).map(i => ({
          id: i.id, uid: i.user_id, cat: i.category, city: i.city,
          desc: i.description || '', pt: i.pay_type, pv: Number(i.pay_value),
          status: i.status, created: i.created_at,
        })));
      }
    };
    loadInterests();
  }, []);

  // Load user-specific data when authenticated
  useEffect(() => {
    if (!user || !profile) return;

    const loadUserData = async () => {
      // Load profile into local state
      setCProfile({
        name: profile.name || '',
        wa: profile.whatsapp || '',
        city: profile.city || '',
        pt: profile.pay_type || 'monthly',
        pv: Number(profile.pay_value) || 0,
      });
      setCCats(profile.categories || []);

      if (profile.profile_type === 'company') {
        setCoProfile({ name: profile.name || '', city: profile.city || '', wa: profile.whatsapp || '' });

        // Load company jobs
        const { data: jobs } = await supabase.from('jobs').select('*').eq('user_id', user.id);
        if (jobs) {
          setCoJobs(jobs.map(j => ({
            id: j.id, uid: j.user_id, title: j.title, cat: j.category,
            city: j.city, pt: j.pay_type, pv: Number(j.pay_value),
            desc: j.description || '', status: j.status, co: j.company_name || 'Empresa',
          })));
        }

        // Load contacts
        const { data: contacts } = await supabase.from('company_contacts').select('*').eq('user_id', user.id);
        if (contacts) {
          const p = contacts.find(c => c.contact_type === 'primary');
          const s = contacts.find(c => c.contact_type === 'secondary');
          setCoContacts({
            p: p ? { id: p.id, name: p.name, wa: p.whatsapp } : null,
            s: s ? { id: s.id, name: s.name, wa: s.whatsapp } : null,
          });
        }

        // Load referrals for company jobs
        const { data: refs } = await supabase.from('referrals').select('*');
        if (refs) {
          setCoRefs(refs.map(r => ({
            id: r.id, cid: r.candidate_id, jid: r.job_id, rh: r.rh_name,
            wa: r.rh_whatsapp, prot: r.protocol, status: r.status, at: r.created_at,
          })));
        }

        // Load audit
        const { data: audit } = await supabase.from('audit_log').select('*');
        if (audit) {
          setCoAudit(audit.map(a => ({
            id: a.id, rid: a.referral_id, old: a.old_status, nw: a.new_status, at: a.created_at,
          })));
        }
      }

      if (profile.profile_type === 'candidate') {
        // Load candidate referrals
        const { data: refs } = await supabase.from('referrals').select('*').eq('candidate_id', user.id);
        if (refs) {
          setCRefs(refs.map(r => ({
            id: r.id, cid: r.candidate_id, jid: r.job_id, rh: r.rh_name,
            wa: r.rh_whatsapp, prot: r.protocol, status: r.status, at: r.created_at,
          })));
          // Count today's referrals
          const today = new Date().toISOString().slice(0, 10);
          setCRefToday(refs.filter(r => r.created_at.slice(0, 10) === today).length);
        }
      }

      // Admin: load all data
      if (userRole === 'admin') {
        const { data: allJ } = await supabase.from('jobs').select('*');
        if (allJ) {
          setCoJobs(allJ.map(j => ({
            id: j.id, uid: j.user_id, title: j.title, cat: j.category,
            city: j.city, pt: j.pay_type, pv: Number(j.pay_value),
            desc: j.description || '', status: j.status, co: j.company_name || 'Empresa',
          })));
          setAllJobs(allJ.map(j => ({
            id: j.id, uid: j.user_id, title: j.title, cat: j.category,
            city: j.city, pt: j.pay_type, pv: Number(j.pay_value),
            desc: j.description || '', status: j.status, co: j.company_name || 'Empresa',
          })));
        }
        const { data: allR } = await supabase.from('referrals').select('*');
        if (allR) {
          const mapped = allR.map(r => ({
            id: r.id, cid: r.candidate_id, jid: r.job_id, rh: r.rh_name,
            wa: r.rh_whatsapp, prot: r.protocol, status: r.status, at: r.created_at,
          }));
          setCoRefs(mapped);
          setAllRefs(mapped);
        }
        const { data: profiles } = await supabase.from('profiles').select('*');
        const { data: roles } = await supabase.from('user_roles').select('*');
        if (profiles) {
          const roleMap: Record<string, string> = {};
          roles?.forEach(r => { roleMap[r.user_id] = r.role; });
          setAllUsers(profiles.map(p => ({
            id: p.id, uid: p.user_id, email: (p as any).email || p.user_id, 
            role: roleMap[p.user_id] || p.profile_type,
            profileType: p.profile_type,
            created: p.created_at.slice(0, 10), name: p.name,
            blocked: (p as any).blocked || false,
          })));
        }
      }
    };

    loadUserData();
  }, [user, profile, userRole]);

  const saveProfileToDB = useCallback(async (overrideProfile?: CProfile, overrideCats?: string[]) => {
    if (!user) return;
    const p = overrideProfile || cProfile;
    const cats = overrideCats || cCats;
    if (!p) return;
    await supabase.from('profiles').update({
      name: p.name, whatsapp: p.wa, city: p.city,
      pay_type: p.pt, pay_value: p.pv, categories: cats,
    }).eq('user_id', user.id);
  }, [user, cProfile, cCats]);

  const saveJobToDB = useCallback(async (job: any) => {
    if (!user) return null;
    if (job.id && !job.id.startsWith('j_')) {
      // Update existing
      await supabase.from('jobs').update({
        title: job.title, category: job.cat, city: job.city,
        pay_type: job.pt, pay_value: job.pv, description: job.desc,
        status: job.status, company_name: job.co,
      }).eq('id', job.id);
      return job.id;
    } else {
      // Insert new
      const { data } = await supabase.from('jobs').insert({
        user_id: user.id, title: job.title, category: job.cat, city: job.city,
        pay_type: job.pt, pay_value: job.pv, description: job.desc,
        status: job.status || 'active', company_name: job.co,
      }).select('id').single();
      
      // Auto-notify matching candidates via push
      if (data?.id && (job.status || 'active') === 'active') {
        supabase.functions.invoke('notify-new-job', { body: { job_id: data.id } }).catch(console.error);
      }
      
      return data?.id || null;
    }
  }, [user]);

  const deleteJobFromDB = useCallback(async (id: string) => {
    await supabase.from('jobs').delete().eq('id', id);
  }, []);

  const createReferralInDB = useCallback(async (ref: any) => {
    if (!user) return;
    await supabase.from('referrals').insert({
      candidate_id: user.id, job_id: ref.jid, rh_name: ref.rh,
      rh_whatsapp: ref.wa, protocol: ref.prot, status: 'sent',
    });
    // Notify the company owner via push + in-app
    supabase.functions.invoke('notify-new-referral', {
      body: {
        job_id: ref.jid,
        candidate_name: cProfile?.name || 'Um candidato',
        protocol: ref.prot,
      },
    }).catch(console.error);
  }, [user, cProfile]);

  const submitAdToDB = useCallback(async (ad: any) => {
    await supabase.from('ads').insert({
      format: ad.fmt, company_name: ad.co, email: ad.email,
      url: ad.url, logo_url: ad.logo, title: ad.title,
      description: ad.desc, cta: ad.cta || 'Saiba mais',
      status: ad.status || 'pending', duration: ad.dur,
      whatsapp: ad.wa || null, vast_url: ad.vastUrl || null,
      user_id: user?.id || null,
      expires_at: ad.expires || null,
    });
  }, [user]);

  const saveInterestToDB = useCallback(async (interest: any) => {
    if (!user) return null;
    if (interest.id) {
      await supabase.from('candidate_interests').update({
        category: interest.cat, city: interest.city, description: interest.desc,
        pay_type: interest.pt, pay_value: interest.pv, status: interest.status || 'active',
      }).eq('id', interest.id);
      return interest.id;
    } else {
      const { data } = await supabase.from('candidate_interests').insert({
        user_id: user.id, category: interest.cat, city: interest.city,
        description: interest.desc || '', pay_type: interest.pt,
        pay_value: interest.pv || 0, status: 'active',
      }).select('id').single();
      return data?.id || null;
    }
  }, [user]);

  const deleteInterestFromDB = useCallback(async (id: string) => {
    await supabase.from('candidate_interests').delete().eq('id', id);
  }, []);

  const refreshData = useCallback(async () => {
    const { data: jobs } = await supabase.from('jobs').select('*').eq('status', 'active');
    if (jobs) setAllJobs(jobs.map(j => ({
      id: j.id, uid: j.user_id, title: j.title, cat: j.category,
      city: j.city, pt: j.pay_type, pv: Number(j.pay_value),
      desc: j.description || '', status: j.status, co: j.company_name || 'Empresa',
    })));
    const { data: profiles } = await supabase.from('profiles').select('*');
    const { data: roles } = await supabase.from('user_roles').select('*');
    if (profiles) {
      const roleMap: Record<string, string> = {};
      roles?.forEach(r => { roleMap[r.user_id] = r.role; });
      setAllUsers(profiles.map(p => ({
        id: p.id, uid: p.user_id, email: (p as any).email || p.user_id,
        role: roleMap[p.user_id] || p.profile_type,
        profileType: p.profile_type,
        created: p.created_at.slice(0, 10), name: p.name,
        blocked: (p as any).blocked || false,
      })));
    }
    // Reload interests
    const { data: ints } = await supabase.from('candidate_interests').select('*').eq('status', 'active');
    if (ints) {
      setCandidateInterests((ints as any[]).map(i => ({
        id: i.id, uid: i.user_id, cat: i.category, city: i.city,
        desc: i.description || '', pt: i.pay_type, pv: Number(i.pay_value),
        status: i.status, created: i.created_at,
      })));
    }
  }, []);

  return (
    <AppContext.Provider value={{
      dataLoading,
      cProfile, setCProfile, cCats, setCCats, cRefs, setCRefs,
      cRefToday, setCRefToday, coProfile, setCoProfile,
      coContacts, setCoContacts, coJobs, setCoJobs, coRefs, setCoRefs,
      coAudit, setCoAudit, ads, setAds, allUsers, allJobs, allRefs,
      candidateInterests, setCandidateInterests,
      cfg, setCfg, selFmt, setSelFmt, selDur, setSelDur,
      wData, setWData, wLogo, setWLogo,
      saveProfileToDB, saveJobToDB, deleteJobFromDB,
      createReferralInDB, submitAdToDB, saveInterestToDB, deleteInterestFromDB,
      refreshData,
    }}>
      {children}
    </AppContext.Provider>
  );
};
