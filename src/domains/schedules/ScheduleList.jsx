import React, { useState } from 'react';
import { useGetSchedulesQuery, useGetRoutesQuery, useCreateScheduleMutation, useUpdateScheduleMutation, useDeleteScheduleMutation } from '../../store/api';
import { Card, CardContent, CardHeader } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { Search, Plus, Clock, Edit, Trash2 } from 'lucide-react';

const DAY_LABELS = { MONDAY: 'Lun', TUESDAY: 'Mar', WEDNESDAY: 'Mer', THURSDAY: 'Jeu', FRIDAY: 'Ven', SATURDAY: 'Sam', SUNDAY: 'Dim', WEEKDAY: 'Semaine', WEEKEND: 'Week-end', ALL: 'Tous' };

const ScheduleList = () => {
  const { data: schedules, isLoading } = useGetSchedulesQuery();
  const { data: routes } = useGetRoutesQuery();
  const [create] = useCreateScheduleMutation();
  const [update] = useUpdateScheduleMutation();
  const [remove] = useDeleteScheduleMutation();

  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ route_id: '', day_type: 'ALL', departure_time: '', arrival_time: '', frequency_minutes: '' });

  const list = Array.isArray(schedules) ? schedules : (schedules?.results || []);
  const routeList = Array.isArray(routes) ? routes : [];

  const filtered = list.filter(s => s.route?.name?.toLowerCase().includes(searchTerm.toLowerCase()));

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...form, frequency_minutes: form.frequency_minutes ? parseInt(form.frequency_minutes) : null };
      if (editing) await update({ id: editing.id, ...payload }).unwrap();
      else await create(payload).unwrap();
      setIsModalOpen(false);
    } catch (error) {
      console.error('Erreur:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Supprimer cet horaire ?')) await remove(id).unwrap();
  };

  const openEdit = (item) => {
    setEditing(item);
    setForm({ route_id: item.route?.id || '', day_type: item.day_type, departure_time: item.departure_time, arrival_time: item.arrival_time, frequency_minutes: item.frequency_minutes || '' });
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Horaires & Fréquences</h1>
          <p className="text-muted-foreground text-sm">Gestion des horaires théoriques par ligne.</p>
        </div>
        <Button onClick={() => { setEditing(null); setForm({ route_id: '', day_type: 'ALL', departure_time: '', arrival_time: '', frequency_minutes: '' }); setIsModalOpen(true); }}>
          <Plus className="w-4 h-4 mr-2" /> Nouvel Horaire
        </Button>
      </div>

      <Card>
        <CardHeader className="py-4">
          <div className="relative max-w-sm w-full">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Rechercher par route..." className="pl-9" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {isLoading ? <div className="p-8 text-center">Chargement...</div> : (
            <table className="w-full text-sm text-left">
              <thead className="bg-muted/50 text-muted-foreground">
                <tr>
                  <th className="px-6 py-3 font-medium">Route</th>
                  <th className="px-6 py-3 font-medium">Jour</th>
                  <th className="px-6 py-3 font-medium">Départ</th>
                  <th className="px-6 py-3 font-medium">Arrivée</th>
                  <th className="px-6 py-3 font-medium">Fréquence</th>
                  <th className="px-6 py-3 font-medium">Statut</th>
                  <th className="px-6 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map(s => (
                  <tr key={s.id} className="hover:bg-muted/50">
                    <td className="px-6 py-4 font-medium">{s.route?.name}</td>
                    <td className="px-6 py-4"><Badge variant="outline">{DAY_LABELS[s.day_type] || s.day_type}</Badge></td>
                    <td className="px-6 py-4">{s.departure_time}</td>
                    <td className="px-6 py-4">{s.arrival_time}</td>
                    <td className="px-6 py-4">{s.frequency_minutes ? `Toutes les ${s.frequency_minutes}min` : '-'}</td>
                    <td className="px-6 py-4">{s.is_active ? <Badge variant="success">Actif</Badge> : <Badge variant="destructive">Inactif</Badge>}</td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon" onClick={() => openEdit(s)}><Edit className="w-4 h-4 text-blue-500" /></Button>
                        <Button variant="ghost" size="icon" onClick={() => handleDelete(s.id)}><Trash2 className="w-4 h-4 text-red-500" /></Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </CardContent>
      </Card>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <Card className="w-full max-w-md bg-background shadow-2xl">
            <form onSubmit={handleSubmit}>
              <CardHeader><h2 className="text-xl font-bold">{editing ? 'Modifier Horaire' : 'Nouvel Horaire'}</h2></CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Route</label>
                  <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" required value={form.route_id} onChange={e => setForm({...form, route_id: e.target.value})}>
                    <option value="">Sélectionner...</option>
                    {routeList.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium">Jour</label>
                  <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={form.day_type} onChange={e => setForm({...form, day_type: e.target.value})}>
                    {Object.entries(DAY_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Départ</label>
                    <Input type="time" required value={form.departure_time} onChange={e => setForm({...form, departure_time: e.target.value})} />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Arrivée</label>
                    <Input type="time" required value={form.arrival_time} onChange={e => setForm({...form, arrival_time: e.target.value})} />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium">Fréquence (minutes, optionnel)</label>
                  <Input type="number" placeholder="Ex: 15" value={form.frequency_minutes} onChange={e => setForm({...form, frequency_minutes: e.target.value})} />
                </div>
                <div className="flex justify-end gap-3 pt-4">
                  <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>Annuler</Button>
                  <Button type="submit">Sauvegarder</Button>
                </div>
              </CardContent>
            </form>
          </Card>
        </div>
      )}
    </div>
  );
};

export default ScheduleList;
