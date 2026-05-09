import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { AlertTriangle, ShieldAlert, ShieldX } from 'lucide-react';

const FraudCenter = () => {
  const alerts = [
    { id: 'AL-001', type: 'ED25519_REPLAY', details: 'Tentative de rejeu de signature sur le bus B04', severity: 'HIGH', time: 'Il y a 5 min' },
    { id: 'AL-002', type: 'RAPID_SCAN', details: 'Scans multiples (< 1s) avec la même carte Wallet-102', severity: 'MEDIUM', time: 'Il y a 12 min' },
  ];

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
                <p className="text-3xl font-bold text-destructive">12</p>
                <p className="text-sm text-destructive/80">Replay attacks aujourd'hui</p>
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
                {alerts.map(alert => (
                    <div key={alert.id} className="flex items-start justify-between p-4 border rounded-lg bg-card">
                        <div className="flex gap-4">
                            <div className={`p-2 rounded-full ${alert.severity === 'HIGH' ? 'bg-destructive/20 text-destructive' : 'bg-orange-500/20 text-orange-500'}`}>
                                {alert.severity === 'HIGH' ? <ShieldX className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
                            </div>
                            <div>
                                <h4 className="font-semibold text-sm">{alert.type}</h4>
                                <p className="text-muted-foreground text-sm mt-1">{alert.details}</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <Badge variant={alert.severity === 'HIGH' ? 'destructive' : 'warning'}>{alert.severity}</Badge>
                            <p className="text-xs text-muted-foreground mt-2">{alert.time}</p>
                        </div>
                    </div>
                ))}
            </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default FraudCenter;
