import React, { useState } from 'react';
import { useGetStationsQuery, useCreateStationMutation, useUpdateStationMutation, useDeleteStationMutation } from '../../store/api';
import { Card, CardContent, CardHeader } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { MapPin, Plus, Trash2, Edit } from 'lucide-react';

const StationList = () => {
  const { data: stations, isLoading } = useGetStationsQuery();
  const [createStation] = useCreateStationMutation();
  const [updateStation] = useUpdateStationMutation();
  const [deleteStation] = useDeleteStationMutation();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStation, setEditingStation] = useState(null);
  const [formData, setFormData] = useState({ name: '', lat: '', lng: '', has_kiosk: false });

  const handleOpenModal = (station = null) => {
    if (station) {
      setEditingStation(station);
      setFormData({ name: station.name, lat: station.latitude || '', lng: station.longitude || '', has_kiosk: station.has_kiosk });
    } else {
      setEditingStation(null);
      setFormData({ name: '', lat: '', lng: '', has_kiosk: false });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => setIsModalOpen(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...formData,
        lat: parseFloat(formData.lat),
        lng: parseFloat(formData.lng)
      };

      if (editingStation) {
        await updateStation({ id: editingStation.id, ...payload }).unwrap();
      } else {
        await createStation(payload).unwrap();
      }
      handleCloseModal();
    } catch (error) {
      console.error('Erreur lors de la sauvegarde:', error);
      alert('Erreur de validation ou de sauvegarde.');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer cette station ?")) {
      try {
        await deleteStation(id).unwrap();
      } catch (error) {
        console.error('Erreur de suppression:', error);
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Stations & Routes</h1>
          <p className="text-muted-foreground text-sm">Configuration de l'infrastructure physique du réseau.</p>
        </div>
        <Button onClick={() => handleOpenModal()}><Plus className="w-4 h-4 mr-2" /> Ajouter Station</Button>
      </div>

      {isLoading ? (
        <div className="p-8 text-center text-muted-foreground">Chargement des stations...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {stations?.map(station => (
              <Card key={station.id} className="relative group">
                  <div className="absolute top-2 right-2 hidden group-hover:flex gap-1 z-10 bg-background/80 backdrop-blur-sm rounded p-1">
                      <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => handleOpenModal(station)}><Edit className="w-4 h-4 text-blue-500" /></Button>
                      <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => handleDelete(station.id)}><Trash2 className="w-4 h-4 text-red-500" /></Button>
                  </div>
                  <CardHeader className="pb-2">
                      <div className="flex justify-between items-start">
                          <div className="flex items-center gap-2">
                              <MapPin className="w-5 h-5 text-primary" />
                              <h3 className="font-semibold text-lg">{station.name}</h3>
                          </div>
                      </div>
                  </CardHeader>
                  <CardContent>
                      <div className="flex flex-col gap-1 text-sm text-muted-foreground mb-4">
                          <span>Lat: {station.latitude?.toFixed(5)}</span>
                          <span>Lng: {station.longitude?.toFixed(5)}</span>
                          {station.has_kiosk && <Badge variant="secondary" className="w-fit mt-1">Kiosque disponible</Badge>}
                      </div>
                  </CardContent>
              </Card>
          ))}
          {stations?.length === 0 && <div className="text-muted-foreground col-span-full">Aucune station configurée.</div>}
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <Card className="w-full max-w-md bg-background shadow-2xl">
            <form onSubmit={handleSubmit}>
              <CardHeader>
                <h2 className="text-xl font-bold">{editingStation ? 'Modifier Station' : 'Créer Station'}</h2>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Nom de la station</label>
                  <Input 
                    required 
                    value={formData.name} 
                    onChange={e => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                    <label className="text-sm font-medium">Latitude</label>
                    <Input 
                        required 
                        type="number"
                        step="any"
                        value={formData.lat} 
                        onChange={e => setFormData({...formData, lat: e.target.value})}
                    />
                    </div>
                    <div className="space-y-2">
                    <label className="text-sm font-medium">Longitude</label>
                    <Input 
                        required 
                        type="number"
                        step="any"
                        value={formData.lng} 
                        onChange={e => setFormData({...formData, lng: e.target.value})}
                    />
                    </div>
                </div>
                <div className="flex items-center gap-2 pt-2">
                  <input 
                    type="checkbox" 
                    id="has_kiosk"
                    checked={formData.has_kiosk}
                    onChange={e => setFormData({...formData, has_kiosk: e.target.checked})}
                    className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                  />
                  <label htmlFor="has_kiosk" className="text-sm font-medium">Présence d'un Kiosque</label>
                </div>
                <div className="flex justify-end gap-3 pt-4">
                  <Button type="button" variant="outline" onClick={handleCloseModal}>Annuler</Button>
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

export default StationList;
