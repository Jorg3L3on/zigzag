'use client';

import * as React from 'react';
import {
  getPresupuestosOpenSummary,
  type PresupuestosOpenSummary,
} from '@/actions/presupuestos';
import { FormattedCurrency } from '@/components/formatted-currency';
import { useCompany } from '@/contexts/company-context';
import { usePermissions } from '@/hooks/use-permissions';
import { needsSelectedCompanyContext } from '@/lib/system-company-context';

/** «3 abiertos · $4,500.00» above the list, phone and desktop (ZIG-53). */
export const PresupuestosOpenSummaryLine = () => {
  const { selectedCompany } = useCompany();
  const { isSystem, loading: permissionsLoading } = usePermissions();
  const companyId = selectedCompany?.id ?? null;
  const missingCompany = needsSelectedCompanyContext(isSystem, selectedCompany?.id);
  const [summary, setSummary] = React.useState<PresupuestosOpenSummary | null>(null);

  React.useEffect(() => {
    if (permissionsLoading || missingCompany) return;
    let cancelled = false;
    void getPresupuestosOpenSummary(companyId)
      .then((result) => {
        if (!cancelled) setSummary(result.success && result.data ? result.data : null);
      })
      .catch(() => {
        if (!cancelled) setSummary(null);
      });
    return () => {
      cancelled = true;
    };
  }, [companyId, missingCompany, permissionsLoading]);

  if (!summary) return null;

  return (
    <p
      data-testid="presupuestos-open-summary"
      className="text-sm font-medium text-foreground tabular-nums"
    >
      {summary.count} {summary.count === 1 ? 'abierto' : 'abiertos'} ·{' '}
      <FormattedCurrency amount={summary.total} />
    </p>
  );
};
