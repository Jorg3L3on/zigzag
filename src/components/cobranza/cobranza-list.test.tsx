import { render, screen, waitFor } from '@testing-library/react';
import { CobranzaList } from '@/components/cobranza/cobranza-list';
import { buildCobranzaRows } from '@/lib/cobranza';

const mockGetCobranzaList = jest.fn();
let mockSearch = '';

jest.mock('@/actions/cobranza', () => ({
  getCobranzaList: (...args: unknown[]) => mockGetCobranzaList(...args),
}));
jest.mock('@/actions/tickets', () => ({ applyTicketPayment: jest.fn() }));
jest.mock('sonner', () => ({ toast: { success: jest.fn(), error: jest.fn() } }));
jest.mock('@/hooks/use-permissions', () => ({
  usePermissions: () => ({ can: () => true, isSystem: false, loading: false }),
}));
jest.mock('@/hooks/use-mobile', () => ({ useIsMobile: () => true }));
jest.mock('@/hooks/use-company-payment-info', () => ({ useCompanyPaymentInfo: () => null }));
jest.mock('@/contexts/company-context', () => ({
  useCompany: () => ({ selectedCompany: { id: 4, name: 'Demo' } }),
}));
jest.mock('next/navigation', () => ({
  useRouter: () => ({ push: jest.fn(), replace: jest.fn() }),
  usePathname: () => '/cobranza',
  useSearchParams: () => new URLSearchParams(mockSearch),
}));

const NOW = new Date('2026-02-01T12:00:00Z');
const ticket = (id: number, total: number, paid: number, daysAgo: number) => ({
  id,
  client_id: id,
  client_name: `Cliente ${id}`,
  client_tel: '5551234567',
  ticket_date: new Date(NOW.getTime() - daysAgo * 86_400_000),
  created_at: new Date(NOW.getTime() - daysAgo * 86_400_000),
  total,
  paid,
  finished: true,
  company_id: 4,
  document_kind: 'ticket',
  folio_number: id,
  folio_prefix: 'R',
  last_payment_at: null,
  services_summary: null,
  services_count: 0,
});

const rows = buildCobranzaRows(
  [ticket(1, 1000, 0, 5), ticket(2, 800, 300, 10), ticket(3, 5000, 0, 150)],
  NOW,
);

describe('CobranzaList «Por cobrar»', () => {
  beforeEach(() => {
    mockGetCobranzaList.mockResolvedValue({ success: true, data: { rows, summary: { count: 3, balanceSum: 6500 } } });
  });

  it.each([['', '3'], ['aging=0-30', '3'], ['status=partial', '3']])(
    'sums every ticket with saldo whatever the filter (%s)',
    async (search) => {
      mockSearch = search;
      render(<CobranzaList />);
      const summary = await screen.findByTestId('cobranza-summary');
      await waitFor(() => expect(summary).toHaveTextContent('3 tickets con saldo'));
      expect(summary).toHaveTextContent(/Por cobrar:\s*\$\s*6,500/);
    },
  );
});
