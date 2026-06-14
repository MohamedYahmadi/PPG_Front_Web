import React, { useState } from 'react';
import { useGetWalletsQuery } from '../../store/api';
import { Card, CardContent, CardHeader } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { Search, Filter, MoreHorizontal, Wallet, Lock, Unlock } from 'lucide-react';
import { formatCurrency } from '../../core/utils';

const WalletList = () => {
  const { data: walletsData, isLoading } = useGetWalletsQuery();
  const [searchTerm, setSearchTerm] = useState('');

  if (isLoading) return <div className="p-8 text-center">Chargement des portefeuilles...</div>;

  const walletsList = Array.isArray(walletsData) ? walletsData : (walletsData?.results || []);
  const wallets = walletsList.filter(w => 
    (w.id || '').toLowerCase().includes(searchTerm.toLowerCase()) || 
    (w.passenger_phone || '').includes(searchTerm)
  );

  const handleToggleLock = (walletId, currentStatus) => {
    alert(`Fonctionnalité de ${currentStatus === 'ACTIVE' ? 'gel' : 'déblocage'} du wallet à implémenter avec l'API backend.`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Gestion des Wallets</h1>
          <p className="text-muted-foreground text-sm">Portefeuilles passagers, recharges et gels.</p>
        </div>
      </div>

      <Card>
        <CardHeader className="py-4">
          <div className="flex justify-between">
            <div className="relative max-w-sm w-full">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Rechercher un wallet..." className="pl-9" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
            </div>
            <Button variant="outline"><Filter className="w-4 h-4 mr-2" /> Filtres</Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-muted/50 text-muted-foreground">
                <tr>
                  <th className="px-6 py-3 font-medium">Wallet ID</th>
                  <th className="px-6 py-3 font-medium">Utilisateur</th>
                  <th className="px-6 py-3 font-medium">Solde</th>
                  <th className="px-6 py-3 font-medium">Statut</th>
                  <th className="px-6 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {wallets.map((wallet) => (
                  <tr key={wallet.id} className="hover:bg-muted/50 transition-colors">
                    <td className="px-6 py-4 font-medium flex items-center gap-2 text-xs">
                        <Wallet className="w-4 h-4 text-blue-500"/> {wallet.id}
                    </td>
                    <td className="px-6 py-4">{wallet.passenger_phone}</td>
                    <td className="px-6 py-4 font-bold">{formatCurrency(wallet.balance)}</td>
                    <td className="px-6 py-4">
                      {wallet.status !== 'FROZEN' ? <Badge variant="success">Actif</Badge> : <Badge variant="destructive">Gelé</Badge>}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        {wallet.status === 'FROZEN' ? (
                            <Button variant="ghost" size="icon" className="text-green-500" onClick={() => handleToggleLock(wallet.id, wallet.status)} title="Débloquer">
                              <Unlock className="w-4 h-4"/>
                            </Button>
                        ) : (
                            <Button variant="ghost" size="icon" className="text-red-500" onClick={() => handleToggleLock(wallet.id, wallet.status)} title="Geler">
                              <Lock className="w-4 h-4"/>
                            </Button>
                        )}
                        <Button variant="ghost" size="icon"><MoreHorizontal className="w-4 h-4" /></Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default WalletList;
