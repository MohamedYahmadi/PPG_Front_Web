import React, { useState } from 'react';
import { useGetNotificationsQuery, useSendBroadcastNotificationMutation, useMarkAllNotificationsReadMutation } from '../../store/api';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Bell, Send, CheckCircle2, AlertCircle, CheckCheck } from 'lucide-react';

const NotificationsPage = () => {
  const { data: notificationsData, isLoading } = useGetNotificationsQuery();
  const [sendBroadcast] = useSendBroadcastNotificationMutation();
  const [markAllRead] = useMarkAllNotificationsReadMutation();

  const notifications = Array.isArray(notificationsData) ? notificationsData : (notificationsData?.results || []);
  const [formData, setFormData] = useState({ title: '', body: '' });
  const [status, setStatus] = useState(null);

  const handleSend = async (e) => {
    e.preventDefault();
    try {
      await sendBroadcast({ title: formData.title, body: formData.body, notification_type: 'BROADCAST' }).unwrap();
      setFormData({ title: '', body: '' });
      setStatus({ type: 'success', message: 'Notification envoyée avec succès !' });
      setTimeout(() => setStatus(null), 3000);
    } catch (error) {
      setStatus({ type: 'error', message: "Erreur lors de l'envoi." });
    }
  };

  const handleMarkAllRead = async () => {
    try {
      await markAllRead().unwrap();
    } catch (error) {
      console.error('Erreur marquage lecture:', error);
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Centre de Notifications</h1>
          <p className="text-muted-foreground text-sm">Gérez les communications avec les utilisateurs.</p>
        </div>
        <Button variant="outline" onClick={handleMarkAllRead} className="flex items-center gap-2">
          <CheckCheck className="w-4 h-4" /> Tout marquer lu
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1 h-fit">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Send className="w-5 h-5 text-primary" /> Envoyer un message
            </CardTitle>
            <CardDescription>Envoyez une notification push à tous les utilisateurs.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSend} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Titre</label>
                <Input 
                  placeholder="Ex: Maintenance prévue" 
                  required 
                  value={formData.title}
                  onChange={e => setFormData({...formData, title: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Message</label>
                <textarea 
                  className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  placeholder="Contenu du message..."
                  required
                  value={formData.body}
                  onChange={e => setFormData({...formData, body: e.target.value})}
                />
              </div>
              {status && (
                <div className={`p-3 rounded-lg text-sm flex items-center gap-2 ${status.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                  {status.type === 'success' ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                  {status.message}
                </div>
              )}
              <Button type="submit" className="w-full">Diffuser le message</Button>
            </form>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="w-5 h-5 text-primary" /> Historique des notifications
            </CardTitle>
            <CardDescription>Messages envoyés précédemment via la plateforme.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {isLoading ? (
                <p className="text-center py-8 text-muted-foreground">Chargement...</p>
              ) : (
                notifications.map(notif => (
                  <div key={notif.id} className="p-4 border border-border rounded-lg hover:bg-muted/30 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-semibold text-primary">{notif.title}</h4>
                      <Badge variant={notif.is_read ? 'outline' : 'default'}>
                        {notif.notification_type}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{notif.body || notif.message}</p>
                    <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                      <CheckCircle2 className="w-3 h-3 text-green-500" /> 
                      {new Date(notif.created_at).toLocaleString('fr-FR')}
                    </div>
                  </div>
                ))
              )}
              {notifications.length === 0 && (
                <p className="text-center py-8 text-muted-foreground">Aucune notification envoyée.</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default NotificationsPage;
