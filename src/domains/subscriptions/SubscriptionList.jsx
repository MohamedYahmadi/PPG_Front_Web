import React, { useState } from 'react';
import { useGetSubscriptionTypesQuery, useGetSubscriptionHistoryQuery } from '../../store/api';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Calendar, Clock, Plus, TrendingUp } from 'lucide-react';
import { formatCurrency, formatDate } from '../../core/utils';

const SubscriptionList = () => {
  const { data: types } = useGetSubscriptionTypesQuery();
  const { data: history } = useGetSubscriptionHistoryQuery();

  const typeList = Array.isArray(types) ? types : (types?.results || []);
  const historyList = Array.isArray(history) ? history : (history?.results || []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Abonnements</h1>
        <p className="text-muted-foreground text-sm">Types d'abonnements et historique.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {typeList.map(t => (
          <Card key={t.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary" />
                {t.name}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Durée</span>
                <Badge variant="outline">{t.duration}</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Validité</span>
                <span className="font-medium">{t.duration_days} jours</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Zone</span>
                <span className="font-medium">{t.zone_validity}</span>
              </div>
              <div className="pt-3 border-t border-border">
                <div className="text-2xl font-bold text-primary">{formatCurrency(t.price)}</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-primary" /> Historique des abonnements
          </CardTitle>
        </CardHeader>
        <CardContent>
          {historyList.length === 0 ? (
            <p className="text-center py-8 text-muted-foreground">Aucun abonnement souscrit.</p>
          ) : (
            <div className="space-y-3">
              {historyList.map(h => (
                <div key={h.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <div>
                    <p className="font-semibold">{h.subscription_type?.name || 'Abonnement'}</p>
                    <p className="text-xs text-muted-foreground">
                      Du {formatDate(h.valid_from)} au {formatDate(h.valid_until)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">{formatCurrency(h.price_paid)}</p>
                    {h.is_active ? <Badge variant="success">Actif</Badge> : <Badge variant="outline">Expiré</Badge>}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default SubscriptionList;
