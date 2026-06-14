import React, { useState } from 'react';
import { useGetConnectionsQuery, useGetLinesQuery, useGetStationsQuery, useCreateConnectionMutation, useUpdateConnectionMutation, useDeleteConnectionMutation } from '../../store/api';
import { Card, CardContent, CardHeader } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Plus, GitBranch, ArrowRight, Edit, Trash2 } from 'lucide-react';

const ConnectionList = () => {
  const { data: connections, isLoading } = useGetConnectionsQuery();
  const { data: lines } = useGetLinesQuery();
  const { data: stations } = useGetStationsQuery();
  const [create] = useCreateConnectionMutation();
  const [update] = useUpdateConnectionMutation();
  const [remove] = useDeleteConnectionMutation();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ from_line_id: '', to_line_id: '', from_station_id: '', to_station_id: '', transfer_time_minutes: 5 });

  const list = Array.isArray(connections) ? connections : (connections?.results || []);
  const lineList = Array.isArray(lines) ? lines : [];
  const stationList = Array.isArray(stations) ? stations : [];

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) await update({ id: editing.id, ...form }).unwrap();
      else await create(form).unwrap();
      setIsModalOpen(false);
    } catch (error) { console.error('Erreur:', error); }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Supprimer cette correspondance ?')) await remove(id).unwrap();
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Correspondances</h1>
          <p className="text-muted-foreground text-sm">Gestion des correspondances entre lignes.</p>
        </div>
        <Button onClick={() => { setEditing(null); setForm({ from_line_id: '', to_line_id: '', from_station_id: '', to_station_id: '', transfer_time_minutes: 5 }); setIsModalOpen(true); }}>
          <Plus className="w-4 h-4 mr-2" /> Nouvelle Correspondance
        </Button>
      </div>

      <Card>
        <CardContent className="p-0">
          {isLoading ? <div className="p-8 text-center">Chargement...</div> : (
            <div className="divide-y divide-border">
              {list.map(c => (
                <div key={c.id} className="p-4 flex items-center justify-between hover:bg-muted/30">
                  <div className="flex items-center gap-3">
                    <GitBranch className="w-5 h-5 text-blue-500" />
                    <div>
                      <p className="font-semibold flex items-center gap-2">
                        <span style={{ color: c.from_line?.color_code }}>{c.from_line?.name}</span>
                        <ArrowRight className="w-4 h-4" />
                        <span style={{ color: c.to_line?.color_code }}>{c.to_line?.name}</span>
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {c.from_station?.name} → {c.to_station?.name} · {c.transfer_time_minutes} min
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {c.is_active ? <Badge variant="success">Actif</Badge> : <Badge variant="destructive">Inactif</Badge>}
                    <Button variant="ghost" size="icon" onClick={() => { setEditing(c); setForm({ from_line_id: c.from_line_id || '', to_line_id: c.to_line_id || '', from_station_id: c.from_station_id || '', to_station_id: c.to_station_id || '', transfer_time_minutes: c.transfer_time_minutes }); setIsModalOpen(true); }}>
                      <Edit className="w-4 h-4 text-blue-500" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => handleDelete(c.id)}><Trash2 className="w-4 h-4 text-red-500" /></Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <Card className="w-full max-w-md bg-background shadow-2xl">
            <form onSubmit={handleSubmit}>
              <CardHeader><h2 className="text-xl font-bold">{editing ? 'Modifier' : 'Nouvelle'} Correspondance</h2></CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">De la ligne</label>
                    <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" required value={form.from_line_id} onChange={e => setForm({...form, from_line_id: e.target.value})}>
                      <option value="">...</option>
                      {lineList.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Vers la ligne</label>
                    <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" required value={form.to_line_id} onChange={e => setForm({...form, to_line_id: e.target.value})}>
                      <option value="">...</option>
                      {lineList.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Station départ</label>
                    <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" required value={form.from_station_id} onChange={e => setForm({...form, from_station_id: e.target.value})}>
                      <option value="">...</option>
                      {stationList.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Station arrivée</label>
                    <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" required value={form.to_station_id} onChange={e => setForm({...form, to_station_id: e.target.value})}>
                      <option value="">...</option>
                      {stationList.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium">Temps de transfert (minutes)</label>
                  <Input type="number" min={1} required value={form.transfer_time_minutes} onChange={e => setForm({...form, transfer_time_minutes: parseInt(e.target.value) || 5})} />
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

export default ConnectionList;
