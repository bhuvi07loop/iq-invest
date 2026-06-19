'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Protected } from '@/components/Protected';
import { apiFetch, endpoints } from '@/lib/api';
import { Portfolio } from '@/lib/types';

const today = () => new Date().toISOString().slice(0, 10);

type FormKind = 'STOCK' | 'US_STOCK' | 'OPTION' | 'MUTUAL_FUND' | 'GOLD' | 'FD' | 'RD' | 'SIP' | 'CASH';

const baseInvestment = {
  portfolio: '',
  asset_type: 'STOCK',
  name: '',
  symbol: '',
  quantity: 0,
  buy_price: 0,
  current_price: 0,
  invested_amount: 0,
  current_value: 0,
  buy_date: today(),
  broker_name: '',
  category: '',
  sector: '',
  notes: '',
};
const baseGold = { portfolio: '', gold_type: 'DIGITAL_GOLD', gram: 0, buy_price: 0, current_price: 0, buy_date: today(), notes: '' };
const baseFd = { portfolio: '', bank_name: '', principal_amount: 0, interest_rate: 0, duration_months: 12, start_date: today(), maturity_amount: 0, notes: '' };
const baseRd = { portfolio: '', bank_name: '', monthly_deposit: 0, interest_rate: 0, duration_months: 12, start_date: today(), maturity_amount: 0, notes: '' };
const baseSip = { portfolio: '', fund_name: '', monthly_sip_amount: 0, expected_return: 12, duration_months: 60, start_date: today(), total_invested: 0, estimated_future_value: 0, notes: '' };

const tabs: { key: FormKind; label: string }[] = [
  { key: 'STOCK', label: 'India Stock' },
  { key: 'US_STOCK', label: 'US Stock' },
  { key: 'OPTION', label: 'Option' },
  { key: 'MUTUAL_FUND', label: 'Mutual Fund' },
  { key: 'GOLD', label: 'Gold' },
  { key: 'FD', label: 'FD' },
  { key: 'RD', label: 'RD' },
  { key: 'SIP', label: 'SIP' },
  { key: 'CASH', label: 'Cash' },
];

export default function AddInvestmentPage() {
  const router = useRouter();
  const [portfolios, setPortfolios] = useState<Portfolio[]>([]);
  const [kind, setKind] = useState<FormKind>('STOCK');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [investment, setInvestment] = useState<any>(baseInvestment);
  const [gold, setGold] = useState<any>(baseGold);
  const [fd, setFd] = useState<any>(baseFd);
  const [rd, setRd] = useState<any>(baseRd);
  const [sip, setSip] = useState<any>(baseSip);

  useEffect(() => {
    apiFetch<Portfolio[]>(endpoints.portfolios)
      .then((data) => {
        setPortfolios(data);
        const id = data[0]?.id || '';
        setInvestment((f: any) => ({ ...f, portfolio: id }));
        setGold((f: any) => ({ ...f, portfolio: id }));
        setFd((f: any) => ({ ...f, portfolio: id }));
        setRd((f: any) => ({ ...f, portfolio: id }));
        setSip((f: any) => ({ ...f, portfolio: id }));
      })
      .catch((err: any) => setError(err.message));
  }, []);

  const activeEndpoint = useMemo(() => kind === 'GOLD' ? endpoints.gold : kind === 'FD' ? endpoints.fd : kind === 'RD' ? endpoints.rd : kind === 'SIP' ? endpoints.sips : endpoints.investments, [kind]);
  const activePayload = useMemo(() => {
    const defaultPortfolio = portfolios[0]?.id || '';
    const withPortfolio = (payload: any) => ({ ...payload, portfolio: payload.portfolio || defaultPortfolio });
    if (kind === 'GOLD') return withPortfolio(gold);
    if (kind === 'FD') return withPortfolio(fd);
    if (kind === 'RD') return withPortfolio(rd);
    if (kind === 'SIP') return withPortfolio(sip);
    if (kind === 'CASH') return withPortfolio({ ...investment, asset_type: 'CASH', name: investment.name || 'Cash Balance', current_value: investment.invested_amount });
    return withPortfolio({ ...investment, asset_type: kind });
  }, [kind, investment, gold, fd, rd, sip, portfolios]);

  function setDefaultPortfolio() {
    const portfolio = portfolios[0]?.id;
    if (!portfolio) return false;
    if (!investment.portfolio) setInvestment((f: any) => ({ ...f, portfolio }));
    if (!gold.portfolio) setGold((f: any) => ({ ...f, portfolio }));
    if (!fd.portfolio) setFd((f: any) => ({ ...f, portfolio }));
    if (!rd.portfolio) setRd((f: any) => ({ ...f, portfolio }));
    if (!sip.portfolio) setSip((f: any) => ({ ...f, portfolio }));
    return true;
  }

  function validateBeforeSave() {
    if (!setDefaultPortfolio()) return 'Portfolio is loading. Please wait a second and try again.';
    if ((kind === 'STOCK' || kind === 'US_STOCK' || kind === 'OPTION' || kind === 'MUTUAL_FUND') && !investment.name.trim()) return 'Investment name is required.';
    if (kind === 'FD' && !fd.bank_name.trim()) return 'Bank name is required for FD.';
    if (kind === 'RD' && !rd.bank_name.trim()) return 'Bank name is required for RD.';
    if (kind === 'SIP' && !sip.fund_name.trim()) return 'Fund name is required for SIP.';
    return '';
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const validationError = validateBeforeSave();
    if (validationError) {
      setError(validationError);
      return;
    }
    setSaving(true);
    setError('');
    try {
      await apiFetch(activeEndpoint, { method: 'POST', body: JSON.stringify(activePayload) });
      router.push('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Unable to save investment');
    } finally {
      setSaving(false);
    }
  }

  function clearAndSet<T>(setter: (value: T) => void, value: T) {
    if (error) setError('');
    setter(value);
  }

  function Field({ label, value, onChange, type = 'text', placeholder }: { label: string; value: any; onChange: (value: any) => void; type?: string; placeholder?: string }) {
    return (
      <label className="space-y-2">
        <span className="text-sm font-bold">{label}</span>
        <input
          type={type}
          className="input-ui"
          placeholder={placeholder}
          value={value}
          onChange={(e) => clearAndSet(onChange, type === 'number' ? Number(e.target.value) : e.target.value)}
        />
      </label>
    );
  }

  function SelectField({ label, value, onChange, children }: { label: string; value: any; onChange: (value: any) => void; children: React.ReactNode }) {
    return (
      <label className="space-y-2">
        <span className="text-sm font-bold">{label}</span>
        <select className="select-ui" value={value} onChange={(e) => clearAndSet(onChange, e.target.value)}>{children}</select>
      </label>
    );
  }

  const stockLike = kind === 'STOCK' || kind === 'US_STOCK' || kind === 'OPTION';

  return (
    <Protected>
      <div className="mx-auto max-w-6xl space-y-6">
        <div>
          <p className="text-sm font-bold text-yellow-700 dark:text-yellow-300">Add Investment</p>
          <h1 className="text-3xl font-black">Create a new holding</h1>
          <p className="mt-2 text-zinc-500 dark:text-zinc-400">Add stocks, US stocks, options, mutual funds, gold, FD, RD, SIP, or cash balance with clean tracking fields.</p>
        </div>

        <Card>
          <div className="mb-6 flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => { setKind(tab.key); setError(''); }}
                className={`rounded-2xl border px-4 py-2 text-sm font-black transition ${
                  kind === tab.key
                    ? 'border-yellow-400 bg-yellow-400 text-zinc-950 shadow-lg shadow-yellow-400/20'
                    : 'border-yellow-100 bg-white text-zinc-700 hover:border-yellow-400 hover:bg-yellow-50 dark:border-zinc-800 dark:bg-black dark:text-zinc-300 dark:hover:border-yellow-400 dark:hover:bg-[#070707]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {error && <p className="mb-4 rounded-2xl bg-red-50 p-3 text-sm font-bold text-red-600 dark:bg-red-950/30 dark:text-red-300">{error}</p>}

          <form
            onSubmit={submit}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && (e.target as HTMLElement).tagName !== 'TEXTAREA') e.preventDefault();
            }}
            className="grid gap-4 md:grid-cols-2"
          >
            {(kind === 'STOCK' || kind === 'US_STOCK' || kind === 'OPTION' || kind === 'MUTUAL_FUND' || kind === 'CASH') && (
              <>
                <Field label={kind === 'OPTION' ? 'Option contract name' : 'Investment name'} value={investment.name} placeholder={kind === 'US_STOCK' ? 'Example: Apple Inc' : kind === 'OPTION' ? 'Example: NIFTY 25000 CE' : undefined} onChange={(v) => setInvestment({ ...investment, name: v })} />
                {kind !== 'CASH' && <Field label="Symbol" value={investment.symbol} placeholder={kind === 'US_STOCK' ? 'Example: AAPL' : kind === 'OPTION' ? 'Example: NIFTY24JUN25000CE' : 'Example: RELIANCE'} onChange={(v) => setInvestment({ ...investment, symbol: v })} />}

                {stockLike && (
                  <>
                    <Field label={kind === 'OPTION' ? 'Lots / Quantity' : 'Quantity'} type="number" value={investment.quantity} onChange={(v) => setInvestment({ ...investment, quantity: v })} />
                    <Field label={kind === 'OPTION' ? 'Buy premium' : 'Buy price'} type="number" value={investment.buy_price} onChange={(v) => setInvestment({ ...investment, buy_price: v })} />
                    <Field label={kind === 'OPTION' ? 'Current premium' : 'Current price'} type="number" value={investment.current_price} onChange={(v) => setInvestment({ ...investment, current_price: v })} />
                  </>
                )}

                {kind !== 'STOCK' && kind !== 'US_STOCK' && kind !== 'OPTION' && (
                  <>
                    <Field label="Invested amount" type="number" value={investment.invested_amount} onChange={(v) => setInvestment({ ...investment, invested_amount: v })} />
                    <Field label="Current value" type="number" value={investment.current_value} onChange={(v) => setInvestment({ ...investment, current_value: v })} />
                  </>
                )}

                {kind === 'OPTION' && (
                  <>
                    <SelectField label="Option type" value={investment.category || 'CALL'} onChange={(v) => setInvestment({ ...investment, category: v })}>
                      <option value="CALL">Call</option>
                      <option value="PUT">Put</option>
                    </SelectField>
                    <Field label="Expiry / Segment" value={investment.sector} placeholder="Example: 27-Jun-2026" onChange={(v) => setInvestment({ ...investment, sector: v })} />
                  </>
                )}

                {kind !== 'OPTION' && <Field label="Category" value={investment.category} onChange={(v) => setInvestment({ ...investment, category: v })} />}
                <Field label="Buy date" type="date" value={investment.buy_date} onChange={(v) => setInvestment({ ...investment, buy_date: v })} />
                <Field label="Broker name" value={investment.broker_name} onChange={(v) => setInvestment({ ...investment, broker_name: v })} />
                {kind !== 'OPTION' && <Field label="Sector" value={investment.sector} onChange={(v) => setInvestment({ ...investment, sector: v })} />}
                <label className="space-y-2 md:col-span-2">
                  <span className="text-sm font-bold">Notes</span>
                  <textarea className="textarea-ui" value={investment.notes} onChange={(e) => clearAndSet((v) => setInvestment({ ...investment, notes: v }), e.target.value)} />
                </label>
              </>
            )}

            {kind === 'GOLD' && (
              <>
                <SelectField label="Gold Type" value={gold.gold_type} onChange={(v) => setGold({ ...gold, gold_type: v })}>
                  <option value="DIGITAL_GOLD">Digital Gold</option>
                  <option value="PHYSICAL_GOLD">Physical Gold</option>
                </SelectField>
                <Field label="Gram" type="number" value={gold.gram} onChange={(v) => setGold({ ...gold, gram: v })} />
                <Field label="Buy price per gram" type="number" value={gold.buy_price} onChange={(v) => setGold({ ...gold, buy_price: v })} />
                <Field label="Current price per gram" type="number" value={gold.current_price} onChange={(v) => setGold({ ...gold, current_price: v })} />
                <Field label="Buy date" type="date" value={gold.buy_date} onChange={(v) => setGold({ ...gold, buy_date: v })} />
                <label className="space-y-2 md:col-span-2"><span className="text-sm font-bold">Notes</span><textarea className="textarea-ui" value={gold.notes} onChange={(e) => clearAndSet((v) => setGold({ ...gold, notes: v }), e.target.value)} /></label>
              </>
            )}

            {kind === 'FD' && (
              <>
                <Field label="Bank name" value={fd.bank_name} onChange={(v) => setFd({ ...fd, bank_name: v })} />
                <Field label="Principal amount" type="number" value={fd.principal_amount} onChange={(v) => setFd({ ...fd, principal_amount: v })} />
                <Field label="Interest rate %" type="number" value={fd.interest_rate} onChange={(v) => setFd({ ...fd, interest_rate: v })} />
                <Field label="Duration months" type="number" value={fd.duration_months} onChange={(v) => setFd({ ...fd, duration_months: v })} />
                <Field label="Start date" type="date" value={fd.start_date} onChange={(v) => setFd({ ...fd, start_date: v })} />
                <Field label="Maturity amount override optional" type="number" value={fd.maturity_amount} onChange={(v) => setFd({ ...fd, maturity_amount: v })} />
                <label className="space-y-2 md:col-span-2"><span className="text-sm font-bold">Notes</span><textarea className="textarea-ui" value={fd.notes} onChange={(e) => clearAndSet((v) => setFd({ ...fd, notes: v }), e.target.value)} /></label>
              </>
            )}

            {kind === 'RD' && (
              <>
                <Field label="Bank name" value={rd.bank_name} onChange={(v) => setRd({ ...rd, bank_name: v })} />
                <Field label="Monthly deposit" type="number" value={rd.monthly_deposit} onChange={(v) => setRd({ ...rd, monthly_deposit: v })} />
                <Field label="Interest rate %" type="number" value={rd.interest_rate} onChange={(v) => setRd({ ...rd, interest_rate: v })} />
                <Field label="Duration months" type="number" value={rd.duration_months} onChange={(v) => setRd({ ...rd, duration_months: v })} />
                <Field label="Start date" type="date" value={rd.start_date} onChange={(v) => setRd({ ...rd, start_date: v })} />
                <Field label="Maturity amount override optional" type="number" value={rd.maturity_amount} onChange={(v) => setRd({ ...rd, maturity_amount: v })} />
                <label className="space-y-2 md:col-span-2"><span className="text-sm font-bold">Notes</span><textarea className="textarea-ui" value={rd.notes} onChange={(e) => clearAndSet((v) => setRd({ ...rd, notes: v }), e.target.value)} /></label>
              </>
            )}

            {kind === 'SIP' && (
              <>
                <Field label="Fund name" value={sip.fund_name} onChange={(v) => setSip({ ...sip, fund_name: v })} />
                <Field label="Monthly SIP amount" type="number" value={sip.monthly_sip_amount} onChange={(v) => setSip({ ...sip, monthly_sip_amount: v })} />
                <Field label="Expected return %" type="number" value={sip.expected_return} onChange={(v) => setSip({ ...sip, expected_return: v })} />
                <Field label="Duration months" type="number" value={sip.duration_months} onChange={(v) => setSip({ ...sip, duration_months: v })} />
                <Field label="Start date" type="date" value={sip.start_date} onChange={(v) => setSip({ ...sip, start_date: v })} />
                <Field label="Total invested override optional" type="number" value={sip.total_invested} onChange={(v) => setSip({ ...sip, total_invested: v })} />
                <Field label="Future value override optional" type="number" value={sip.estimated_future_value} onChange={(v) => setSip({ ...sip, estimated_future_value: v })} />
                <label className="space-y-2 md:col-span-2"><span className="text-sm font-bold">Notes</span><textarea className="textarea-ui" value={sip.notes} onChange={(e) => clearAndSet((v) => setSip({ ...sip, notes: v }), e.target.value)} /></label>
              </>
            )}

            <Button className="md:col-span-2" disabled={saving}>{saving ? 'Saving...' : 'Save Investment'}</Button>
          </form>
        </Card>
      </div>
    </Protected>
  );
}
