import React, { useState } from 'react';
import { useGetFaresQuery, useCreateFareMutation, useUpdateFareMutation, useDeleteFareMutation } from '../../store/api';
import { Card, CardContent, CardHeader } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { Search, Plus, DollarSign, Edit, Trash2 } from 'lucide-react';

const FareList = () => {
  const { data: fares, isLoading } = useGetFaresQuery();
  const [create] = useCreateFareMutation();
  const [update] = useUpdateFareMutation();
  const [remove] = useDeleteFareMutation();

  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ category: 'STANDARD', zone_from: '', zone_to: '', price: '', discount_percentage: 0 });

  const list = Array.isArray(fares) ? fares : (fares?.results || []);
  const filtered = list.filter(f =>
    f.category?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    f.zone_from?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    f.zone_to?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const CATEGORY_LABELS = { STANDARD: 'Standard', STUDENT: 'Étudiant', PMR: 'PMR', CHILD: 'Enfant', SENIOR: 'Senior' };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...form, price: parseFloat(form.price), discount_percentage: parseFloat(form.discount_percentage || 0) };
      if (editing) await update({ id: editing.id, ...payload }).unwrap();
      else await create(payload).unwrap();
      setIsModalOpen(false);
    } catch (error) { console.error('Erreur:', error); }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Supprimer ce tarif ?')) await remove(id).unwrap();
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Grille Tarifaire</h1>
          <p className="text-muted-foreground text-sm">Tarifs par catégorie et zone.</p>
        </div>
        <Button onClick={() => { setEditing(null); setForm({ category: 'STANDARD', zone_from: '', zone_to: '', price: '', discount_percentage: 0 }); setIsModalOpen(true); }}>
          <Plus className="w-4 h-4 mr-2" /> Nouveau Tarif
        </Button>
      </div>

      <Card>
        <CardHeader className="py-4">
          <div className="relative max-w-sm w-full">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Rechercher par zone ou catégorie..." className="pl-9" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {isLoading ? <div className="p-8 text-center">Chargement...</div> : (
            <table className="w-full text-sm text-left">
              <thead className="bg-muted/50 text-muted-foreground">
                <tr>
                  <th className="px-6 py-3 font-medium">Catégorie</th>
                  <th className="px-6 py-3 font-medium">Zone départ</th>
                  <th className="px-6 py-3 font-medium">Zone arrivée</th>
                  <th className="px-6 py-3 font-medium">Prix</th>
                  <th className="px-6 py-3 font-medium">Réduction</th>
                  <th className="px-6 py-3 font-medium">Statut</th>
                  <th className="px-6 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map(f => (
                  <tr key={f.id} className="hover:bg-muted/50">
                    <td className="px-6 py-4"><Badge variant="outline">{CATEGORY_LABELS[f.category] || f.category}</Badge></td>
                    <td className="px-6 py-4">{f.zone_from}</td>
                    <td className="px-6 py-4">{f.zone_to}</td>
                    <td className="px-6 py-4 font-bold">{parseFloat(f.price).toFixed(3)} TND</td>
                    <td className="px-6 py-4">{parseFloat(f.discount_percentage) > 0 ? `${f.discount_percentage}%` : '-'}</td>
                    <td className="px-6 py-4">{f.is_active ? <Badge variant="success">Actif</Badge> : <Badge variant="destructive">Inactif</Badge>}</td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon" onClick={() => { setEditing(f); setForm({ category: f.category, zone_from: f.zone_from, zone_to: f.zone_to, price: f.price.toString(), discount_percentage: f.discount_percentage || 0 }); setIsModalOpen(true); }}>
                          <Edit className="w-4 h-4 text-blue-500" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => handleDelete(f.id)}><Trash2 className="w-4 h-4 text-red-500" /></Button>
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
              <CardHeader><h2 className="text-xl font-bold">{editing ? 'Modifier' : 'Nouveau'} Tarif</h2></CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Catégorie</label>
                  <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={form.category} onChange={e => setForm({...form, category: e.target.value})}>
                    {Object.entries(CATEGORY_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Zone départ</label>
                    <Input required value={form.zone_from} onChange={e => setForm({...form, zone_from: e.target.value})} />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Zone arrivée</label>
                    <Input required value={form.zone_to} onChange={e => setForm({...form, zone_to: e.target.value})} />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium">Prix (TND)</label>
                  <Input type="number" step="0.001" required value={form.price} onChange={e => setForm({...form, price: e.target.value})} />
                </div>
                <div>
                  <label className="text-sm font-medium">Réduction (%)</label>
                  <Input type="number" min="0" max="100" value={form.discount_percentage} onChange={e => setForm({...form, discount_percentage: e.target.value})} />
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

export default FareList;
