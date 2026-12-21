'use client';

import * as React from 'react';

type ClientCountContextValue = {
  count: number | null;
  setCount: (count: number | null) => void;
};

const ClientCountContext = React.createContext<ClientCountContextValue | null>(null);

/** Lets the list tell the phone card header how many clients the company has (ZIG-46). */
export const ClientCountProvider = ({ children }: { children: React.ReactNode }) => {
  const [count, setCount] = React.useState<number | null>(null);
  const value = React.useMemo(() => ({ count, setCount }), [count]);
  return <ClientCountContext.Provider value={value}>{children}</ClientCountContext.Provider>;
};

/** Called by the list with the total once loaded; null while the first load runs. */
export const usePublishClientCount = (count: number | null) => {
  const ctx = React.useContext(ClientCountContext);
  const setCount = ctx?.setCount;
  React.useEffect(() => {
    setCount?.(count);
  }, [count, setCount]);
};

/** «· 23» beside the phone title; the desktop title draws its own count. */
export const ClientCountBadge = () => {
  const ctx = React.useContext(ClientCountContext);
  if (!ctx || ctx.count == null) return null;
  return (
    <span className="font-normal text-muted-foreground" data-testid="clients-phone-count">
      {' · '}
      <span className="tabular-nums">{ctx.count}</span>
    </span>
  );
};
