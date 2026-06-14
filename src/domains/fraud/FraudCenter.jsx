import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { AlertTriangle, ShieldAlert, ShieldX } from 'lucide-react';
import { useGetFraudAlertsQuery } from '../../store/api';
import { formatDistanceToNow } from 'date-fns';
import { fr } from 'date-fns/locale';

const FraudCenter = () => {
  const { data: alerts, isLoading } = useGetFraudAlertsQuery();
  const alertList = Array.isArray(alerts) ? alerts : (alerts?.results || []);

  if (isLoading) return <div className="p-8 text-center">Analyse des fraudes en cours...</div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Fraud Center</h1>
        <p className="text-muted-foreground text-sm">Monitoring en temps réel des tentatives de fraude cryptographique et anomalies.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="bg-destructive/10 border-destructive">
            <CardHeader className="pb-2">
                <CardTitle className="text-destructive flex items-center gap-2"><ShieldAlert className="w-5 h-5"/> Alertes de Fraude</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-3xl font-bold text-destructive">{alertList.length}</p>
                <p className="text-sm text-destructive/80">Tentatives de fraude détectées</p>
            </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Journal des Alertes</CardTitle>
          <CardDescription>Flux d'alertes générées par le moteur de fraude SITP.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="space-y-4">
                {alertList.map((alert, idx) => (
                    <div key={alert.ticket_id || idx} className="flex items-start justify-between p-4 border rounded-lg bg-card">
                        <div className="flex gap-4">
                            <div className="p-2 rounded-full bg-destructive/20 text-destructive">
                                <ShieldX className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="font-semibold text-sm">Passager ID: {alert.passenger_id}</h4>
                                <p className="text-muted-foreground text-sm mt-1">{alert.reason}</p>
                                <p className="text-xs text-muted-foreground mt-1">Ticket: {alert.ticket_id}</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <Badge variant="destructive">FRAUDE</Badge>
                            <p className="text-xs text-muted-foreground mt-2">
                                {alert.created_at ? formatDistanceToNow(new Date(alert.created_at), { addSuffix: true, locale: fr }) : ''}
                            </p>
                        </div>
                    </div>
                ))}
                {alertList.length === 0 && (
                    <div className="p-8 text-center text-muted-foreground">Aucune alerte de fraude détectée.</div>
                )}
            </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default FraudCenter;
