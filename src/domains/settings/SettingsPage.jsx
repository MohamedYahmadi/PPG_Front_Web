import React, { useState, useEffect } from 'react';
import { useGetSettingsQuery, useUpdateSettingMutation } from '../../store/api';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { Settings, Save, RefreshCw, Key, CreditCard } from 'lucide-react';

const SettingsPage = () => {
  const { data: settings, isLoading } = useGetSettingsQuery();
  const [updateSetting] = useUpdateSettingMutation();
  const [localSettings, setLocalSettings] = useState([]);

  useEffect(() => {
    if (settings) {
      const settingsList = Array.isArray(settings) ? settings : (settings?.results || []);
      setLocalSettings(settingsList);
    }
  }, [settings]);

  const handleChange = (id, value) => {
    setLocalSettings(prev => prev.map(s => s.id === id ? { ...s, value } : s));
  };

  const handleSave = async (setting) => {
    try {
      await updateSetting({ id: setting.id, value: setting.value }).unwrap();
      alert(`Paramètre "${setting.key}" mis à jour.`);
    } catch (error) {
      alert('Erreur lors de la mise à jour.');
    }
  };

  if (isLoading) return <div className="p-8 text-center">Chargement des paramètres...</div>;

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Paramètres Système</h1>
          <p className="text-muted-foreground text-sm">Configuration globale de la plateforme SITP.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {localSettings?.map(setting => (
          <Card key={setting.id}>
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-lg flex items-center gap-2">
                    {setting.key.includes('KEY') ? <Key className="w-4 h-4 text-primary" /> : <Settings className="w-4 h-4 text-primary" />}
                    {setting.key}
                  </CardTitle>
                  <CardDescription className="mt-1">{setting.description || 'Aucune description fournie.'}</CardDescription>
                </div>
                <Button size="sm" onClick={() => handleSave(setting)} className="gap-2">
                    <Save className="w-4 h-4" /> Enregistrer
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Input 
                type={setting.key.includes('SECRET') || setting.key.includes('KEY') ? "password" : "text"}
                value={setting.value} 
                onChange={(e) => handleChange(setting.id, e.target.value)}
              />
              <p className="text-[10px] text-muted-foreground mt-2 italic">Dernière mise à jour: {new Date(setting.updated_at).toLocaleString()}</p>
            </CardContent>
          </Card>
        ))}

        {localSettings?.length === 0 && (
            <Card className="bg-muted/50 border-dashed">
                <CardContent className="py-12 text-center text-muted-foreground">
                    <Settings className="w-12 h-12 mx-auto mb-4 opacity-20" />
                    <p>Aucun paramètre dynamique trouvé dans la base de données.</p>
                    <p className="text-xs mt-2">Les paramètres par défaut sont utilisés via les variables d'environnement.</p>
                </CardContent>
            </Card>
        )}
      </div>

      <Card className="bg-primary/5 border-primary/20">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <RefreshCw className="w-4 h-4 text-primary" /> Actions Critiques
          </CardTitle>
        </CardHeader>
        <CardContent className="flex gap-4">
            <Button variant="outline" className="text-xs">Vider le cache Redis</Button>
            <Button variant="destructive" className="text-xs">Rotation Clé Ed25519</Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default SettingsPage;
