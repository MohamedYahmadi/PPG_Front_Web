import React, { useState } from 'react';
import { useGetVehiclesQuery, useCreateVehicleMutation, useUpdateVehicleMutation, useDeleteVehicleMutation } from '../../store/api';
import { Card, CardContent, CardHeader } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { Search, Plus, Truck, Edit, Trash2 } from 'lucide-react';

const VehicleList = () => {
  const { data: vehicles, isLoading } = useGetVehiclesQuery();
  const [createVehicle] = useCreateVehicleMutation();
  const [updateVehicle] = useUpdateVehicleMutation();
  const [deleteVehicle] = useDeleteVehicleMutation();

  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({ plate_number: '', fleet_id: '', capacity: 50, is_active: true });

  const handleOpenModal = (item = null) => {
    if (item) {
      setEditingItem(item);
      setFormData({ plate_number: item.plate_number, fleet_id: item.fleet_id, capacity: item.capacity, is_active: item.is_active });
    } else {
      setEditingItem(null);
      setFormData({ plate_number: '', fleet_id: '', capacity: 50, is_active: true });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingItem) {
        await updateVehicle({ id: editingItem.id, ...formData }).unwrap();
      } else {
        await createVehicle(formData).unwrap();
      }
      setIsModalOpen(false);
    } catch (error) {
      console.error('Erreur:', error);
      alert('Erreur lors de la sauvegarde.');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Supprimer ce véhicule ?')) {
      try { await deleteVehicle(id).unwrap(); } catch (e) { console.error(e); }
    }
  };

  const list = Array.isArray(vehicles) ? vehicles : (vehicles?.results || []);
  const filtered = list.filter(v =>
    v.plate_number?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    v.fleet_id?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Véhicules</h1>
          <p className="text-muted-foreground text-sm">Gestion de la flotte de véhicules.</p>
        </div>
        <Button onClick={() => handleOpenModal()}><Plus className="w-4 h-4 mr-2" /> Nouveau Véhicule</Button>
      </div>

      <Card>
        <CardHeader className="py-4">
          <div className="relative max-w-sm w-full">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Rechercher par immatriculation..." className="pl-9" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            {isLoading ? <div className="p-8 text-center text-muted-foreground">Chargement...</div> : (
              <table className="w-full text-sm text-left">
                <thead className="bg-muted/50 text-muted-foreground">
                  <tr>
                    <th className="px-6 py-3 font-medium">Immatriculation</th>
                    <th className="px-6 py-3 font-medium">Flotte</th>
                    <th className="px-6 py-3 font-medium">Capacité</th>
                    <th className="px-6 py-3 font-medium">Statut</th>
                    <th className="px-6 py-3 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filtered.map(v => (
                    <tr key={v.id} className="hover:bg-muted/50">
                      <td className="px-6 py-4 font-medium flex items-center gap-2"><Truck className="w-4 h-4 text-blue-500" /> {v.plate_number}</td>
                      <td className="px-6 py-4">{v.fleet_id}</td>
                      <td className="px-6 py-4">{v.capacity} places</td>
                      <td className="px-6 py-4">{v.is_active ? <Badge variant="success">Actif</Badge> : <Badge variant="destructive">Inactif</Badge>}</td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="icon" onClick={() => handleOpenModal(v)}><Edit className="w-4 h-4 text-blue-500" /></Button>
                          <Button variant="ghost" size="icon" onClick={() => handleDelete(v.id)}><Trash2 className="w-4 h-4 text-red-500" /></Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </CardContent>
      </Card>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <Card className="w-full max-w-md bg-background shadow-2xl">
            <form onSubmit={handleSubmit}>
              <CardHeader><h2 className="text-xl font-bold">{editingItem ? 'Modifier Véhicule' : 'Nouveau Véhicule'}</h2></CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Immatriculation</label>
                  <Input required value={formData.plate_number} onChange={e => setFormData({...formData, plate_number: e.target.value})} />
                </div>
                <div>
                  <label className="text-sm font-medium">ID Flotte</label>
                  <Input required value={formData.fleet_id} onChange={e => setFormData({...formData, fleet_id: e.target.value})} />
                </div>
                <div>
                  <label className="text-sm font-medium">Capacité</label>
                  <Input type="number" required value={formData.capacity} onChange={e => setFormData({...formData, capacity: parseInt(e.target.value) || 0})} />
                </div>
                <div className="flex items-center gap-2">
                  <input type="checkbox" id="is_active" checked={formData.is_active} onChange={e => setFormData({...formData, is_active: e.target.checked})} />
                  <label htmlFor="is_active" className="text-sm">Actif</label>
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

export default VehicleList;
