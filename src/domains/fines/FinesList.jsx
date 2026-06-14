import React, { useState } from 'react';
import { useGetFinesQuery, useResolveDisputeMutation } from '../../store/api';
import { Card, CardContent, CardHeader } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { Search, Filter, MoreHorizontal, FileText, CheckCircle, XCircle } from 'lucide-react';
import { formatDate, formatCurrency } from '../../core/utils';

const FinesList = () => {
  const { data: fines, isLoading } = useGetFinesQuery();
  const [resolveDispute] = useResolveDisputeMutation();
  const [searchTerm, setSearchTerm] = useState('');

  const getStatusBadge = (status) => {
    switch(status) {
      case 'PAID': return <Badge variant="success">Payée</Badge>;
      case 'UNPAID': return <Badge variant="destructive">Impayée</Badge>;
      case 'DISPUTED': return <Badge variant="warning">En litige</Badge>;
      case 'CANCELLED': return <Badge variant="outline">Annulée</Badge>;
      default: return <Badge>{status}</Badge>;
    }
  };

  const handleResolve = async (fineId, action) => {
    try {
      await resolveDispute({ disputeId: fineId, action }).unwrap();
    } catch (error) {
      console.error('Erreur résolution litige:', error);
    }
  };

  if (isLoading) return <div className="p-8 text-center">Chargement des infractions...</div>;

  const finesList = Array.isArray(fines) ? fines : (fines?.results || []);
  const filteredFines = finesList.filter(f => 
    (f.id?.toLowerCase() || '').includes(searchTerm.toLowerCase()) || 
    (f.passenger_name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (f.passenger_cin || '').includes(searchTerm)
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Gestion des Infractions</h1>
          <p className="text-muted-foreground text-sm">Liste des amendes et gestion des litiges passagers.</p>
        </div>
        <Button className="flex items-center gap-2"><FileText className="w-4 h-4" /> Exporter CSV</Button>
      </div>

      <Card>
        <CardHeader className="py-4">
          <div className="flex flex-col sm:flex-row justify-between gap-4">
            <div className="relative max-w-sm w-full">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Rechercher par ID ou passager..."
                className="pl-9"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Button variant="outline" className="flex items-center gap-2">
              <Filter className="w-4 h-4" /> Filtres
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-muted/50 text-muted-foreground">
                <tr>
                  <th className="px-6 py-3 font-medium">Référence</th>
                  <th className="px-6 py-3 font-medium">Passager</th>
                  <th className="px-6 py-3 font-medium">Motif</th>
                  <th className="px-6 py-3 font-medium">Date</th>
                  <th className="px-6 py-3 font-medium">Montant</th>
                  <th className="px-6 py-3 font-medium">Statut</th>
                  <th className="px-6 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredFines.map((fine) => (
                  <tr key={fine.id} className="hover:bg-muted/50 transition-colors">
                    <td className="px-6 py-4 font-medium text-xs">{fine.id}</td>
                    <td className="px-6 py-4">
                        <div className="font-medium">{fine.passenger_name || 'Inconnu'}</div>
                        <div className="text-xs text-muted-foreground">CIN: {fine.passenger_cin}</div>
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">{fine.reason}</td>
                    <td className="px-6 py-4">{formatDate(fine.issued_at)}</td>
                    <td className="px-6 py-4 font-medium">{formatCurrency(fine.amount)}</td>
                    <td className="px-6 py-4">{getStatusBadge(fine.status)}</td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {fine.status === 'DISPUTED' && (
                          <>
                            <Button variant="ghost" size="icon" className="text-green-600 hover:text-green-700 hover:bg-green-50" title="Approuver"
                              onClick={() => handleResolve(fine.id, 'accept')}>
                              <CheckCircle className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="icon" className="text-red-600 hover:text-red-700 hover:bg-red-50" title="Rejeter"
                              onClick={() => handleResolve(fine.id, 'reject')}>
                              <XCircle className="w-4 h-4" />
                            </Button>
                          </>
                        )}
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredFines.length === 0 && (
              <div className="p-8 text-center text-muted-foreground">
                Aucune infraction trouvée.
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default FinesList;
