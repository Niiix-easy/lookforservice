const SkeletonCard = ({ type = 'job' }: { type?: 'job' | 'list' | 'stat' }) => {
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

export const SkeletonGrid = ({ count = 4, type = 'job' }: { count?: number; type?: 'job' | 'list' | 'stat' }) => (
  <div className={type === 'stat' ? 'stats' : type === 'list' ? '' : 'jgrid'} style={{ marginTop: 8 }}>
    {Array.from({ length: count }).map((_, i) => (
      <SkeletonCard key={i} type={type} />
    ))}
  </div>
);

export default SkeletonCard;
