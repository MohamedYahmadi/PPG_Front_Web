import React, { useState } from 'react';
import { useGetTripsQuery, useGetVehiclesQuery, useGetRoutesQuery, useCreateTripMutation, useStartTripMutation, useEndTripMutation } from '../../store/api';
import { Card, CardContent, CardHeader } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Plus, Play, Square, GitBranch, Truck, Clock } from 'lucide-react';
import { formatDate } from '../../core/utils';

const TripList = () => {
  const { data: trips, isLoading } = useGetTripsQuery();
  const { data: vehicles } = useGetVehiclesQuery();
  const { data: routes } = useGetRoutesQuery();
  const [createTrip] = useCreateTripMutation();
  const [startTrip] = useStartTripMutation();
  const [endTrip] = useEndTripMutation();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ route_id: '', vehicle_id: '', driver_id: '', scheduled_start: '' });

  const list = Array.isArray(trips) ? trips : (trips?.results || []);
  const vehicleList = Array.isArray(vehicles) ? vehicles : [];
  const routeList = Array.isArray(routes) ? routes : [];

  const getStatusBadge = (status) => {
    const map = { SCHEDULED: 'outline', IN_PROGRESS: 'success', COMPLETED: 'secondary', CANCELLED: 'destructive' };
    const labels = { SCHEDULED: 'Planifié', IN_PROGRESS: 'En cours', COMPLETED: 'Terminé', CANCELLED: 'Annulé' };
    return <Badge variant={map[status] || 'outline'}>{labels[status] || status}</Badge>;
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await createTrip({ ...formData, scheduled_start: new Date(formData.scheduled_start).toISOString() }).unwrap();
      setIsModalOpen(false);
    } catch (error) {
      console.error('Erreur création trajet:', error);
    }
  };

  const handleAction = async (tripId, action) => {
    try {
      if (action === 'start') await startTrip(tripId).unwrap();
      else await endTrip(tripId).unwrap();
    } catch (error) {
      console.error('Erreur action trajet:', error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Gestion des Trajets</h1>
          <p className="text-muted-foreground text-sm">Planification et suivi des trajets.</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}><Plus className="w-4 h-4 mr-2" /> Nouveau Trajet</Button>
      </div>

      <Card>
        <CardContent className="p-0">
          {isLoading ? <div className="p-8 text-center">Chargement...</div> : (
            <div className="divide-y divide-border">
              {list.map(trip => (
                <div key={trip.id} className="p-4 flex items-center justify-between hover:bg-muted/30">
                  <div className="flex items-center gap-4">
                    <GitBranch className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <p className="font-semibold">{trip.route?.name || 'N/A'}</p>
                      <p className="text-xs text-muted-foreground flex items-center gap-2 mt-1">
                        <Truck className="w-3 h-3" /> {trip.vehicle?.plate_number || 'N/A'}
                        <Clock className="w-3 h-3 ml-2" /> {trip.scheduled_start ? formatDate(trip.scheduled_start) : '-'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {getStatusBadge(trip.status)}
                    {trip.status === 'SCHEDULED' && (
                      <Button size="sm" variant="outline" className="text-green-600" onClick={() => handleAction(trip.id, 'start')}>
                        <Play className="w-3 h-3 mr-1" /> Démarrer
                      </Button>
                    )}
                    {trip.status === 'IN_PROGRESS' && (
                      <Button size="sm" variant="outline" className="text-red-600" onClick={() => handleAction(trip.id, 'end')}>
                        <Square className="w-3 h-3 mr-1" /> Terminer
                      </Button>
                    )}
                  </div>
                </div>
              ))}
              {list.length === 0 && <div className="p-8 text-center text-muted-foreground">Aucun trajet.</div>}
            </div>
          )}
        </CardContent>
      </Card>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <Card className="w-full max-w-md bg-background shadow-2xl">
            <form onSubmit={handleCreate}>
              <CardHeader><h2 className="text-xl font-bold">Nouveau Trajet</h2></CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Route</label>
                  <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" required value={formData.route_id} onChange={e => setFormData({...formData, route_id: e.target.value})}>
                    <option value="">Sélectionner...</option>
                    {routeList.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium">Véhicule</label>
                  <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" required value={formData.vehicle_id} onChange={e => setFormData({...formData, vehicle_id: e.target.value})}>
                    <option value="">Sélectionner...</option>
                    {vehicleList.map(v => <option key={v.id} value={v.id}>{v.plate_number} - {v.fleet_id}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium">ID Conducteur</label>
                  <Input required value={formData.driver_id} onChange={e => setFormData({...formData, driver_id: e.target.value})} placeholder="UUID du conducteur" />
                </div>
                <div>
                  <label className="text-sm font-medium">Départ prévu</label>
                  <Input type="datetime-local" required value={formData.scheduled_start} onChange={e => setFormData({...formData, scheduled_start: e.target.value})} />
                </div>
                <div className="flex justify-end gap-3 pt-4">
                  <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>Annuler</Button>
                  <Button type="submit">Créer</Button>
                </div>
              </CardContent>
            </form>
          </Card>
        </div>
      )}
    </div>
  );
};

export default TripList;
