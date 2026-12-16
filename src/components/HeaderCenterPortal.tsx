import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

interface HeaderCenterPortalProps {
  children: React.ReactNode;
}

export const HeaderCenterPortal: React.FC<HeaderCenterPortalProps> = ({ children }) => {
  const [target, setTarget] = useState<HTMLElement | null>(null);

  useEffect(() => {
    setTarget(document.getElementById('yony-header-center'));
  }, []);

  if (!target) return null;
  return createPortal(children, target);
};
