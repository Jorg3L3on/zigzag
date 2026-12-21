import { render, screen } from '@testing-library/react';
import { PresupuestosOpenSummaryLine } from '@/components/presupuestos/presupuestos-open-summary';
import { getPresupuestosOpenSummary } from '@/actions/presupuestos';

jest.mock('@/actions/presupuestos', () => ({ getPresupuestosOpenSummary: jest.fn() }));
jest.mock('@/contexts/company-context', () => ({
  useCompany: () => ({ selectedCompany: { id: 7, name: 'Acme' } }),
}));
jest.mock('@/hooks/use-permissions', () => ({
  usePermissions: () => ({ isSystem: false, loading: false }),
}));

const mockSummary = getPresupuestosOpenSummary as jest.MockedFunction<
  typeof getPresupuestosOpenSummary
>;

describe('PresupuestosOpenSummaryLine', () => {
  it('shows «N abiertos · $total» for the company', async () => {
    mockSummary.mockResolvedValue({ success: true, data: { count: 3, total: 4500 } });
    render(<PresupuestosOpenSummaryLine />);
    const line = await screen.findByTestId('presupuestos-open-summary');
    expect(line.textContent).toBe('3 abiertos · $4,500.00');
    expect(mockSummary).toHaveBeenCalledWith(7);
  });

  it('uses the singular for one', async () => {
    mockSummary.mockResolvedValue({ success: true, data: { count: 1, total: 100 } });
    render(<PresupuestosOpenSummaryLine />);
    expect((await screen.findByTestId('presupuestos-open-summary')).textContent).toBe(
      '1 abierto · $100.00',
    );
  });

  it('shows «0 abiertos · $0.00» when none', async () => {
    mockSummary.mockResolvedValue({ success: true, data: { count: 0, total: 0 } });
    render(<PresupuestosOpenSummaryLine />);
    expect((await screen.findByTestId('presupuestos-open-summary')).textContent).toBe(
      '0 abiertos · $0.00',
    );
  });
});
