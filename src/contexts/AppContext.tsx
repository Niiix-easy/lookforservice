import React, { createContext, useContext, useState, useCallback } from 'react';
import { DEMO_JOBS, DEMO_REFS, DEMO_ADS, DEMO_USERS } from '@/lib/constants';

export interface User {
  id: string;
  email: string;
  role: 'candidate' | 'company' | 'admin';
}

export interface Job {
  id: string;
  uid: string;
  title: string;
  cat: string;
  city: string;
  pt: string;
  pv: number;
  desc: string;
  status: string;
  co: string;
}

export interface Ref {
  id: string;
  cid: string;
  jid: string;
  rh: string;
  wa: string;
  prot: string;
  status: string;
  at: string;
}

export interface Ad {
  id: string;
  fmt: string;
  co: string;
  email: string;
  url: string;
  logo: string | null;
  title: string;
  desc: string;
  cta: string;
  status: string;
  dur: string;
  created: string;
  expires: string | null;
  vastUrl?: string | null;
  wa?: string | null;
}

export interface CProfile {
  name: string;
  wa: string;
  city: string;
  pt: string;
  pv: number;
}

export interface CoProfile {
  name: string;
  city: string;
  wa: string;
}

export interface Contact {
  id: string;
  name: string;
  wa: string;
}

export interface AuditEntry {
  id: string;
  rid: string;
  old: string;
  nw: string;
  at: string;
}

export interface AppConfig {
  support: string;
  dailyLimit: number;
  autoApprove: boolean;
  maxCats: number;
}

interface AppState {
  user: User | null;
  setUser: (u: User | null) => void;
  cProfile: CProfile | null;
  setCProfile: (p: CProfile | null) => void;
  cCats: string[];
  setCCats: (c: string[]) => void;
  cRefs: Ref[];
  setCRefs: (r: Ref[]) => void;
  cRefToday: number;
  setCRefToday: (n: number) => void;
  coProfile: CoProfile | null;
  setCoProfile: (p: CoProfile | null) => void;
  coContacts: { p: Contact | null; s: Contact | null };
  setCoContacts: (c: { p: Contact | null; s: Contact | null }) => void;
  coJobs: Job[];
  setCoJobs: (j: Job[]) => void;
  coRefs: Ref[];
  setCoRefs: (r: Ref[]) => void;
  coAudit: AuditEntry[];
  setCoAudit: (a: AuditEntry[]) => void;
  ads: Ad[];
  setAds: (a: Ad[]) => void;
  users: typeof DEMO_USERS;
  setUsers: (u: typeof DEMO_USERS) => void;
  cfg: AppConfig;
  setCfg: (c: AppConfig) => void;
  selFmt: string | null;
  setSelFmt: (f: string | null) => void;
  selDur: string | null;
  setSelDur: (d: string | null) => void;
  wData: any;
  setWData: (d: any) => void;
  wLogo: string | null;
  setWLogo: (l: string | null) => void;
  login: (email: string, pass: string) => string | null;
  register: (email: string, pass: string, role: 'candidate' | 'company') => string | null;
  logout: () => void;
}

const AppContext = createContext<AppState>({} as AppState);

export const useApp = () => useContext(AppContext);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [cProfile, setCProfile] = useState<CProfile | null>(null);
  const [cCats, setCCats] = useState<string[]>([]);
  const [cRefs, setCRefs] = useState<Ref[]>([...DEMO_REFS]);
  const [cRefToday, setCRefToday] = useState(0);
  const [coProfile, setCoProfile] = useState<CoProfile | null>(null);
  const [coContacts, setCoContacts] = useState<{ p: Contact | null; s: Contact | null }>({ p: null, s: null });
  const [coJobs, setCoJobs] = useState<Job[]>([...DEMO_JOBS]);
  const [coRefs, setCoRefs] = useState<Ref[]>([...DEMO_REFS]);
  const [coAudit, setCoAudit] = useState<AuditEntry[]>([]);
  const [ads, setAds] = useState<Ad[]>([...DEMO_ADS]);
  const [users, setUsers] = useState([...DEMO_USERS]);
  const [cfg, setCfg] = useState<AppConfig>({ support: 'neersoftwarebr@gmail.com', dailyLimit: 3, autoApprove: false, maxCats: 3 });
  const [selFmt, setSelFmt] = useState<string | null>(null);
  const [selDur, setSelDur] = useState<string | null>(null);
  const [wData, setWData] = useState<any>({});
  const [wLogo, setWLogo] = useState<string | null>(null);

  const login = useCallback((email: string, pass: string): string | null => {
    if (email === 'neersoftwarebr@gmail.com' && pass === '25150605T@p') {
      const u: User = { id: 'u0', email, role: 'admin' };
      setUser(u);
      return 'admin';
    }
    if (email === 'candidato@demo.com' && pass === '123456') {
      const u: User = { id: 'u1', email, role: 'candidate' };
      setUser(u);
      setCProfile({ name: 'Ana Candidata', wa: '66911112222', city: 'Sinop', pt: 'monthly', pv: 2000 });
      setCCats(['c1', 'c5']);
      setCRefs([...DEMO_REFS]);
      return 'candidate';
    }
    if (email === 'empresa@demo.com' && pass === '123456') {
      const u: User = { id: 'u2', email, role: 'company' };
      setUser(u);
      setCoProfile({ name: 'Empresa Demo MT', city: 'Sinop', wa: '66988880000' });
      setCoContacts({
        p: { id: 'cp1', name: 'Maria Silva', wa: '66999990001' },
        s: { id: 'cs1', name: 'João RH', wa: '66999990002' },
      });
      setCoJobs([...DEMO_JOBS]);
      setCoRefs([...DEMO_REFS]);
      setCoAudit([]);
      return 'company';
    }
    return null;
  }, []);

  const register = useCallback((email: string, pass: string, role: 'candidate' | 'company'): string | null => {
    const id = 'u_' + Date.now();
    setUser({ id, email, role });
    setUsers(prev => [...prev, { id, email, role, created: new Date().toISOString().slice(0, 10) }]);
    if (role === 'candidate') {
      setCProfile(null);
      setCCats([]);
      setCRefs([]);
      setCRefToday(0);
    } else {
      setCoProfile(null);
      setCoContacts({ p: null, s: null });
      setCoJobs([]);
      setCoRefs([]);
      setCoAudit([]);
    }
    return role;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  return (
    <AppContext.Provider value={{
      user, setUser,
      cProfile, setCProfile,
      cCats, setCCats,
      cRefs, setCRefs,
      cRefToday, setCRefToday,
      coProfile, setCoProfile,
      coContacts, setCoContacts,
      coJobs, setCoJobs,
      coRefs, setCoRefs,
      coAudit, setCoAudit,
      ads, setAds,
      users, setUsers,
      cfg, setCfg,
      selFmt, setSelFmt,
      selDur, setSelDur,
      wData, setWData,
      wLogo, setWLogo,
      login, register, logout,
    }}>
      {children}
    </AppContext.Provider>
  );
};
