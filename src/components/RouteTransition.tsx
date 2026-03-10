import { useLocation } from 'react-router-dom';
import { useRef, useEffect, useState } from 'react';

/** Wraps route content with a fade-in animation on route change */
const RouteTransition = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  const [animKey, setAnimKey] = useState(location.key);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setAnimKey(location.key);
  }, [location.key]);

  return (
    <div key={animKey} className="route-fade-enter" ref={ref}>
      {children}
    </div>
  );
};

export default RouteTransition;
