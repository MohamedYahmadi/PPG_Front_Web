import React, { useState } from 'react';
import { useGetInvoicesQuery } from '../../store/api';
import { Card, CardContent, CardHeader } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { Search, FileText, Download, ExternalLink } from 'lucide-react';
import { formatCurrency, formatDate } from '../../core/utils';

const InvoiceList = () => {
  const { data: invoices, isLoading } = useGetInvoicesQuery();
  const [searchTerm, setSearchTerm] = useState('');

  const list = Array.isArray(invoices) ? invoices : (invoices?.results || []);
  const filtered = list.filter(inv =>
    inv.invoice_number?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    inv.invoice_type?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const TYPE_LABELS = { TICKET: 'Ticket', SUBSCRIPTION: 'Abonnement', RECHARGE: 'Recharge' };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Factures</h1>
          <p className="text-muted-foreground text-sm">Historique des factures générées.</p>
        </div>
      </div>

      <Card>
        <CardHeader className="py-4">
          <div className="relative max-w-sm w-full">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Rechercher une facture..." className="pl-9" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {isLoading ? <div className="p-8 text-center">Chargement...</div> : (
            <table className="w-full text-sm text-left">
              <thead className="bg-muted/50 text-muted-foreground">
                <tr>
                  <th className="px-6 py-3 font-medium">N° Facture</th>
                  <th className="px-6 py-3 font-medium">Type</th>
                  <th className="px-6 py-3 font-medium">Montant HT</th>
                  <th className="px-6 py-3 font-medium">TVA</th>
                  <th className="px-6 py-3 font-medium">Total TTC</th>
                  <th className="px-6 py-3 font-medium">Date</th>
                  <th className="px-6 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map(inv => (
                  <tr key={inv.id} className="hover:bg-muted/50">
                    <td className="px-6 py-4 font-mono text-xs font-medium">{inv.invoice_number}</td>
                    <td className="px-6 py-4"><Badge variant="outline">{TYPE_LABELS[inv.invoice_type] || inv.invoice_type}</Badge></td>
                    <td className="px-6 py-4">{formatCurrency(inv.amount)}</td>
                    <td className="px-6 py-4">{formatCurrency(inv.tax_amount)}</td>
                    <td className="px-6 py-4 font-bold">{formatCurrency(inv.total_amount)}</td>
                    <td className="px-6 py-4">{formatDate(inv.created_at)}</td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon" title="Télécharger">
                          <Download className="w-4 h-4 text-blue-500" />
                        </Button>
                        {inv.pdf_url && (
                          <a href={inv.pdf_url} target="_blank" rel="noreferrer">
                            <Button variant="ghost" size="icon" title="Voir PDF">
                              <ExternalLink className="w-4 h-4" />
                            </Button>
                          </a>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default InvoiceList;
