import { ReactNode } from 'react';
import { usePullToRefresh } from '@/hooks/usePullToRefresh';

interface Props {
  onRefresh: () => Promise<void>;
  children: ReactNode;
}

const PullToRefresh = ({ onRefresh, children }: Props) => {
  const { containerRef, pullDistance, refreshing } = usePullToRefresh({ onRefresh });
  const active = pullDistance > 0 || refreshing;
  const ready = pullDistance >= 80;
  const indicatorH = Math.max(pullDistance, refreshing ? 48 : 0);

  return (
    <div ref={containerRef} style={{ position: 'relative', overflow: 'auto', height: '100%', WebkitOverflowScrolling: 'touch' }}>
      <div
        className="ptr-indicator"
        style={{
          height: active ? indicatorH : 0,
          opacity: active ? 1 : 0,
          transition: pullDistance === 0 ? 'height .3s ease, opacity .3s ease' : 'none',
        }}
      >
        <div
          className={`ptr-icon ${refreshing ? 'ptr-spin' : ''}`}
          style={{ transform: ready && !refreshing ? 'rotate(180deg)' : undefined }}
        >
          {refreshing ? '⟳' : '↓'}
        </div>
        <span className="ptr-text">
          {refreshing ? 'Atualizando…' : ready ? 'Solte para atualizar' : 'Puxe para atualizar'}
        </span>
      </div>
      <div style={{
        transform: `translateY(${active ? indicatorH : 0}px)`,
        transition: pullDistance === 0 ? 'transform .3s ease' : 'none',
      }}>
        {children}
      </div>
    </div>
  );
};

export default PullToRefresh;
