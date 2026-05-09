import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';

const SettingsPage = () => {
  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Paramètres Système</h1>
        <p className="text-muted-foreground text-sm">Configuration globale de SITP Admin.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Passerelle de Paiement</CardTitle>
          <CardDescription>Configuration ClicToPay / Stripe pour le rechargement des wallets.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Public Key</label>
              <Input type="password" value="pk_test_123456789" readOnly />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Secret Key</label>
              <Input type="password" value="sk_test_123456789" readOnly />
            </div>
          </div>
          <Button>Sauvegarder</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Sécurité Cryptographique</CardTitle>
          <CardDescription>Clé Ed25519 maître pour la validation hors-ligne des tickets.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="space-y-2">
              <label className="text-sm font-medium">Private Key (Ed25519)</label>
              <Input type="password" value="********************************" readOnly />
              <p className="text-xs text-muted-foreground">La rotation de cette clé invalidera tous les tickets émis précédemment.</p>
            </div>
            <Button variant="destructive" className="mt-4">Rotation des clés</Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default SettingsPage;
