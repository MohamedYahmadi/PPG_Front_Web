import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { AlertTriangle, ShieldAlert, ShieldX } from 'lucide-react';
import { useGetFraudAlertsQuery } from '../../store/api';
import { formatDistanceToNow } from 'date-fns';
import { fr } from 'date-fns/locale';

const FraudCenter = () => {
  const { data: alerts, isLoading } = useGetFraudAlertsQuery();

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
                <CardTitle className="text-destructive flex items-center gap-2"><ShieldAlert className="w-5 h-5"/> Menaces Critiques</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-3xl font-bold text-destructive">
                    {alerts?.filter(a => a.severity === 'HIGH').length || 0}
                </p>
                <p className="text-sm text-destructive/80">Alertes critiques non résolues</p>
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
                {alerts?.map(alert => (
                    <div key={alert.id} className="flex items-start justify-between p-4 border rounded-lg bg-card">
                        <div className="flex gap-4">
                            <div className={`p-2 rounded-full ${alert.severity === 'HIGH' ? 'bg-destructive/20 text-destructive' : 'bg-orange-500/20 text-orange-500'}`}>
                                {alert.severity === 'HIGH' ? <ShieldX className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
                            </div>
                            <div>
                                <h4 className="font-semibold text-sm">Passager: {alert.passenger_phone}</h4>
                                <p className="text-muted-foreground text-sm mt-1">{alert.reason}</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <Badge variant={alert.severity === 'HIGH' ? 'destructive' : 'warning'}>{alert.severity}</Badge>
                            <p className="text-xs text-muted-foreground mt-2">
                                {formatDistanceToNow(new Date(alert.created_at), { addSuffix: true, locale: fr })}
                            </p>
                        </div>
                    </div>
                ))}
                {alerts?.length === 0 && (
                    <div className="p-8 text-center text-muted-foreground">Aucune alerte de fraude détectée.</div>
                )}
            </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default FraudCenter;
