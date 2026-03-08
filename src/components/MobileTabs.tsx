interface Tab {
  id: string;
  icon: string;
  label: string;
  badge?: number;
}

interface MobileTabsProps {
  tabs: Tab[];
  active: string;
  onChange: (id: string) => void;
}

const MobileTabs = ({ tabs, active, onChange }: MobileTabsProps) => (
  <div className="mob-tabs">
    {tabs.map(t => (
      <button
        key={t.id}
        className={`mob-tab ${active === t.id ? 'on' : ''}`}
        onClick={() => onChange(t.id)}
      >
        <span className="mob-tab-ico">{t.icon}</span>
        <span className="mob-tab-lbl">{t.label}</span>
        {t.badge ? <span className="mob-tab-badge">{t.badge}</span> : null}
      </button>
    ))}
  </div>
);

export default MobileTabs;
