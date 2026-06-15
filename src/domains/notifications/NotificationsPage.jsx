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
      setStatus({ type: 'success', message: 'Notification sent successfully!' });
      setTimeout(() => setStatus(null), 3000);
    } catch (error) {
      setStatus({ type: 'error', message: "Error sending notification." });
    }
  };

  const handleMarkAllRead = async () => {
    try {
      await markAllRead().unwrap();
    } catch (error) {
      console.error('Error marking as read:', error);
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Notification Center</h1>
          <p className="text-muted-foreground text-sm">Manage communications with users.</p>
        </div>
        <Button variant="outline" onClick={handleMarkAllRead} className="flex items-center gap-2">
          <CheckCheck className="w-4 h-4" /> Mark All Read
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1 h-fit">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Send className="w-5 h-5 text-primary" /> Send a Message
            </CardTitle>
            <CardDescription>Send a push notification to all users.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSend} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Title</label>
                <Input 
                  placeholder="e.g.: Scheduled Maintenance" 
                  required 
                  value={formData.title}
                  onChange={e => setFormData({...formData, title: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Message</label>
                <textarea 
                  className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  placeholder="Message content..."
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
              <Button type="submit" className="w-full">Broadcast Message</Button>
            </form>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="w-5 h-5 text-primary" /> Notification History
            </CardTitle>
            <CardDescription>Previously sent messages via the platform.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {isLoading ? (
                <p className="text-center py-8 text-muted-foreground">Loading...</p>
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
                      {new Date(notif.created_at).toLocaleString('en-US')}
                    </div>
                  </div>
                ))
              )}
              {notifications.length === 0 && (
                <p className="text-center py-8 text-muted-foreground">No notifications sent.</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default NotificationsPage;
