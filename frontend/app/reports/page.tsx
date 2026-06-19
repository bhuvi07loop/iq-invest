'use client';

import { useState } from 'react';
import { Download, FileSpreadsheet, FileText } from 'lucide-react';
import { Protected } from '@/components/Protected';
import { Disclaimer } from '@/components/Disclaimer';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { downloadFile } from '@/lib/api';

export default function ReportsPage() {
  const [loading, setLoading] = useState('');
  const [error, setError] = useState('');

  async function handleDownload(format: 'pdf' | 'csv' | 'xlsx') {
    setLoading(format);
    setError('');
    try {
      await downloadFile(`/reports/export/?format=${format}`, `iqs-invest-report.${format}`);
    } catch (err: any) {
      setError(err.message || 'Export failed');
    } finally {
      setLoading('');
    }
  }

  const items = [
    { format: 'pdf' as const, title: 'PDF Portfolio Report', desc: 'Professional printable report with summary, allocation and disclaimer.', icon: FileText },
    { format: 'csv' as const, title: 'CSV Data Export', desc: 'Simple spreadsheet-friendly portfolio export.', icon: FileSpreadsheet },
    { format: 'xlsx' as const, title: 'Excel Workbook', desc: 'Clean workbook for analysis and project demonstration.', icon: FileSpreadsheet },
  ];

  return <Protected><div className="space-y-6"><div><p className="text-sm font-bold text-emerald-500">Reports</p><h1 className="text-3xl font-black tracking-tight">Export portfolio reports</h1><p className="mt-2 max-w-2xl text-slate-500 dark:text-slate-400">Generate PDF, Excel or CSV reports for your dashboard. This is useful for semester demos, monthly reviews and personal tracking.</p></div>{error && <div className="rounded-2xl bg-red-50 p-4 text-red-600 dark:bg-red-950/30 dark:text-red-300">{error}</div>}<div className="grid gap-5 md:grid-cols-3">{items.map((item)=>{const Icon=item.icon; return <Card key={item.format} className="space-y-5"><div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-300"><Icon size={22}/></div><div><h2 className="text-lg font-black">{item.title}</h2><p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">{item.desc}</p></div><Button onClick={()=>handleDownload(item.format)} disabled={!!loading} className="w-full"><Download size={18}/>{loading===item.format?'Preparing...':'Download'}</Button></Card>})}</div><Card><h2 className="text-xl font-black">Monthly report content</h2><div className="mt-4 grid gap-3 text-sm text-slate-600 dark:text-slate-300 md:grid-cols-2"><p>✓ Total invested and current value</p><p>✓ Profit/loss and percentage</p><p>✓ Asset allocation</p><p>✓ Stock-wise table</p><p>✓ Risk and diversification scores</p><p>✓ Educational disclaimer</p></div></Card><Disclaimer /></div></Protected>;
}
