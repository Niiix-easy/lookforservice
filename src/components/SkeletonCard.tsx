const SkeletonCard = ({ type = 'job' }: { type?: 'job' | 'list' | 'stat' | 'profile' | 'form' }) => {
  if (type === 'stat') {
    return (
      <div className="skel skel-stat">
        <div className="skel-line skel-w40" />
        <div className="skel-line skel-w60 skel-h24" />
      </div>
    );
  }
  if (type === 'list') {
    return (
      <div className="skel skel-list">
        <div>
          <div className="skel-line skel-w60" />
          <div className="skel-line skel-w80 skel-mt" />
        </div>
        <div className="skel-line skel-w20 skel-h28" />
      </div>
    );
  }
  if (type === 'profile') {
    return (
      <div className="skel skel-profile">
        <div className="skel-avatar" />
        <div style={{ flex: 1 }}>
          <div className="skel-line skel-w60 skel-h18" />
          <div className="skel-line skel-w40 skel-mt" />
        </div>
      </div>
    );
  }
  if (type === 'form') {
    return (
      <div className="skel skel-form">
        <div className="skel-line skel-w30" style={{ height: 12, marginBottom: 6 }} />
        <div className="skel-line skel-w100 skel-h38" />
        <div className="skel-line skel-w30 skel-mt" style={{ height: 12, marginBottom: 6 }} />
        <div className="skel-line skel-w100 skel-h38" />
        <div className="skel-line skel-w30 skel-mt" style={{ height: 12, marginBottom: 6 }} />
        <div className="skel-line skel-w100 skel-h38" />
        <div className="skel-line skel-w30 skel-h38 skel-mt" style={{ borderRadius: 8 }} />
      </div>
    );
  }
  return (
    <div className="skel skel-job">
      <div className="skel-line skel-w70 skel-h18" />
      <div className="skel-tags">
        <div className="skel-tag" />
        <div className="skel-tag skel-tag-w" />
      </div>
      <div className="skel-line skel-w40 skel-mt" />
      <div className="skel-line skel-w30 skel-mt-sm" />
      <div className="skel-foot">
        <div className="skel-line skel-w30" />
        <div className="skel-line skel-w20" />
      </div>
    </div>
  );
};

export const SkeletonGrid = ({ count = 4, type = 'job' }: { count?: number; type?: 'job' | 'list' | 'stat' | 'profile' | 'form' }) => (
  <div className={type === 'stat' ? 'stats' : type === 'list' ? '' : type === 'form' ? '' : 'jgrid'} style={{ marginTop: 8 }}>
    {Array.from({ length: count }).map((_, i) => (
      <SkeletonCard key={i} type={type} />
    ))}
  </div>
);

/** Full-page skeleton used as Suspense fallback */
export const SkeletonPage = () => (
  <div className="wrap" style={{ paddingTop: 32 }}>
    <div className="skel-page-header">
      <div className="skel-line skel-w40 skel-h24" />
      <div className="skel-line skel-w60 skel-mt" />
    </div>
    <SkeletonGrid count={3} type="job" />
  </div>
);

/** Dashboard skeleton with sidebar hint + content */
export const SkeletonDashboard = () => (
  <div className="wrap">
    <div className="dash">
      <aside className="sidebar" style={{ opacity: 0.4 }}>
        <div className="skel-line skel-w60 skel-h18" style={{ margin: '16px auto' }} />
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="skel-line skel-w80 skel-mt" style={{ height: 32, borderRadius: 8, margin: '8px auto' }} />
        ))}
      </aside>
      <main className="main">
        <SkeletonGrid count={4} type="stat" />
        <div style={{ marginTop: 16 }}>
          <SkeletonGrid count={3} type="list" />
        </div>
      </main>
    </div>
  </div>
);

export default SkeletonCard;
