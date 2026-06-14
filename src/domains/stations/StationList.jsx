import React, { useState } from 'react';
import { 
    useGetStationsQuery, useCreateStationMutation, useUpdateStationMutation, useDeleteStationMutation,
    useGetLinesQuery, useCreateLineMutation, useUpdateLineMutation, useDeleteLineMutation,
    useGetRoutesQuery, useCreateRouteMutation, useUpdateRouteMutation, useDeleteRouteMutation 
} from '../../store/api';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { MapPin, Plus, Trash2, Edit, GitBranch, Map as MapIcon, Layers } from 'lucide-react';
import { cn } from '../../core/utils';

const StationList = () => {
  const [activeTab, setActiveTab] = useState('stations'); // 'stations', 'lines', 'routes'
  
  // Queries
  const { data: stationsData, isLoading: loadingStations } = useGetStationsQuery();
  const { data: linesData, isLoading: loadingLines } = useGetLinesQuery();
  const { data: routesData, isLoading: loadingRoutes } = useGetRoutesQuery();

  const stations = Array.isArray(stationsData) ? stationsData : (stationsData?.results || []);
  const lines = Array.isArray(linesData) ? linesData : (linesData?.results || []);
  const routes = Array.isArray(routesData) ? routesData : (routesData?.results || []);

  // Mutations
  const [createStation] = useCreateStationMutation();
  const [updateStation] = useUpdateStationMutation();
  const [deleteStation] = useDeleteStationMutation();

  const [createLine] = useCreateLineMutation();
  const [updateLine] = useUpdateLineMutation();
  const [deleteLine] = useDeleteLineMutation();

  const [createRoute] = useCreateRouteMutation();
  const [updateRoute] = useUpdateRouteMutation();
  const [deleteRoute] = useDeleteRouteMutation();

  // Modals state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState(null); // 'station', 'line', 'route'
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({});

  const handleOpenModal = (type, item = null) => {
    setModalType(type);
    setEditingItem(item);
    if (type === 'station') {
      setFormData(item ? { name: item.name, lat: item.latitude, lng: item.longitude, has_kiosk: item.has_kiosk } : { name: '', lat: '', lng: '', has_kiosk: false });
    } else if (type === 'line') {
      setFormData(item ? { name: item.name, color_code: item.color_code, is_active: item.is_active } : { name: '', color_code: '#3b82f6', is_active: true });
    } else if (type === 'route') {
      setFormData(item ? { name: item.name, line: item.line, path_geom: item.path_geom, is_active: item.is_active } : { name: '', line: '', path_geom: 'LINESTRING(0 0, 1 1)', is_active: true });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (modalType === 'station') {
        const payload = { ...formData, lat: parseFloat(formData.lat), lng: parseFloat(formData.lng) };
        editingItem ? await updateStation({ id: editingItem.id, ...payload }).unwrap() : await createStation(payload).unwrap();
      } else if (modalType === 'line') {
        editingItem ? await updateLine({ id: editingItem.id, ...formData }).unwrap() : await createLine(formData).unwrap();
      } else if (modalType === 'route') {
        editingItem ? await updateRoute({ id: editingItem.id, ...formData }).unwrap() : await createRoute(formData).unwrap();
      }
      setIsModalOpen(false);
    } catch (error) {
      console.error('Save error:', error);
      alert('Erreur lors de la sauvegarde.');
    }
  };

  const handleDelete = async (type, id) => {
    if (!window.confirm("Supprimer cet élément ?")) return;
    try {
        if (type === 'station') await deleteStation(id).unwrap();
        if (type === 'line') await deleteLine(id).unwrap();
        if (type === 'route') await deleteRoute(id).unwrap();
    } catch (error) { console.error('Delete error:', error); }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Infrastructure Réseau</h1>
          <p className="text-muted-foreground text-sm">Gérez les stations, lignes et routes de transport.</p>
        </div>
        <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => handleOpenModal('line')}><Plus className="w-4 h-4 mr-1"/> Ligne</Button>
            <Button variant="outline" size="sm" onClick={() => handleOpenModal('route')}><Plus className="w-4 h-4 mr-1"/> Route</Button>
            <Button size="sm" onClick={() => handleOpenModal('station')}><Plus className="w-4 h-4 mr-1"/> Station</Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-border">
        {[
            { id: 'stations', label: 'Stations', icon: MapPin },
            { id: 'lines', label: 'Lignes', icon: Layers },
            { id: 'routes', label: 'Routes', icon: GitBranch },
        ].map(tab => (
            <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                    "flex items-center gap-2 px-6 py-3 text-sm font-medium transition-colors border-b-2",
                    activeTab === tab.id ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
                )}
            >
                <tab.icon className="w-4 h-4" />
                {tab.label}
            </button>
        ))}
      </div>

      {/* Content */}
      <div className="pt-4">
        {activeTab === 'stations' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {loadingStations ? <p>Chargement...</p> : stations?.map(s => (
                    <Card key={s.id} className="group relative">
                        <div className="absolute top-2 right-2 hidden group-hover:flex gap-1 z-10">
                            <Button variant="secondary" size="icon" className="h-7 w-7" onClick={() => handleOpenModal('station', s)}><Edit className="w-4 h-4"/></Button>
                            <Button variant="destructive" size="icon" className="h-7 w-7" onClick={() => handleDelete('station', s.id)}><Trash2 className="w-4 h-4"/></Button>
                        </div>
                        <CardHeader className="pb-2"><CardTitle className="text-base flex items-center gap-2"><MapPin className="w-4 h-4 text-primary"/> {s.name}</CardTitle></CardHeader>
                        <CardContent className="text-xs text-muted-foreground">
                            <p>Coord: {s.latitude?.toFixed(4)}, {s.longitude?.toFixed(4)}</p>
                            {s.has_kiosk && <Badge variant="secondary" className="mt-2">Kiosque</Badge>}
                        </CardContent>
                    </Card>
                ))}
            </div>
        )}

        {activeTab === 'lines' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {loadingLines ? <p>Chargement...</p> : lines?.map(l => (
                    <Card key={l.id} className="group relative border-l-4" style={{ borderLeftColor: l.color_code }}>
                        <div className="absolute top-2 right-2 hidden group-hover:flex gap-1 z-10">
                            <Button variant="secondary" size="icon" className="h-7 w-7" onClick={() => handleOpenModal('line', l)}><Edit className="w-4 h-4"/></Button>
                            <Button variant="destructive" size="icon" className="h-7 w-7" onClick={() => handleDelete('line', l.id)}><Trash2 className="w-4 h-4"/></Button>
                        </div>
                        <CardHeader className="pb-2"><CardTitle className="text-base">{l.name}</CardTitle></CardHeader>
                        <CardContent className="flex justify-between items-center">
                            <code className="text-xs">{l.color_code}</code>
                            {l.is_active ? <Badge variant="success">Actif</Badge> : <Badge variant="outline">Inactif</Badge>}
                        </CardContent>
                    </Card>
                ))}
            </div>
        )}

        {activeTab === 'routes' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {loadingRoutes ? <p>Chargement...</p> : routes?.map(r => (
                    <Card key={r.id} className="group relative">
                        <div className="absolute top-2 right-2 hidden group-hover:flex gap-1 z-10">
                            <Button variant="secondary" size="icon" className="h-7 w-7" onClick={() => handleOpenModal('route', r)}><Edit className="w-4 h-4"/></Button>
                            <Button variant="destructive" size="icon" className="h-7 w-7" onClick={() => handleDelete('route', r.id)}><Trash2 className="w-4 h-4"/></Button>
                        </div>
                        <CardHeader className="pb-2"><CardTitle className="text-base flex items-center gap-2"><GitBranch className="w-4 h-4 text-primary"/> {r.name}</CardTitle></CardHeader>
                        <CardContent className="space-y-2">
                            <div className="flex justify-between text-xs text-muted-foreground">
                                <span>Ligne ID: {r.line}</span>
                                {r.is_active ? <Badge variant="success">Actif</Badge> : <Badge variant="outline">Inactif</Badge>}
                            </div>
                            <div className="bg-muted p-2 rounded text-[10px] truncate font-mono">{r.path_geom}</div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        )}
      </div>

      {/* Unified Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <Card className="w-full max-w-md bg-background shadow-2xl">
            <form onSubmit={handleSubmit}>
              <CardHeader>
                <CardTitle>{editingItem ? 'Modifier' : 'Ajouter'} {modalType}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Nom</label>
                  <Input required value={formData.name || ''} onChange={e => setFormData({...formData, name: e.target.value})} />
                </div>

                {modalType === 'station' && (
                  <>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Latitude</label>
                        <Input type="number" step="any" required value={formData.lat || ''} onChange={e => setFormData({...formData, lat: e.target.value})} />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Longitude</label>
                        <Input type="number" step="any" required value={formData.lng || ''} onChange={e => setFormData({...formData, lng: e.target.value})} />
                      </div>
                    </div>
                    <div className="flex items-center gap-2"><input type="checkbox" checked={formData.has_kiosk} onChange={e => setFormData({...formData, has_kiosk: e.target.checked})} /> <label className="text-sm">Kiosque disponible</label></div>
                  </>
                )}

                {modalType === 'line' && (
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Couleur Hex</label>
                    <div className="flex gap-2">
                        <Input type="color" className="w-12 p-1" value={formData.color_code || '#000000'} onChange={e => setFormData({...formData, color_code: e.target.value})} />
                        <Input value={formData.color_code || ''} onChange={e => setFormData({...formData, color_code: e.target.value})} />
                    </div>
                  </div>
                )}

                {modalType === 'route' && (
                  <>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Ligne</label>
                        <select className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm" value={formData.line || ''} onChange={e => setFormData({...formData, line: e.target.value})}>
                            <option value="">Sélectionnez une ligne</option>
                            {lines?.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}
                        </select>
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Géométrie (WKT LineString)</label>
                        <Input value={formData.path_geom || ''} onChange={e => setFormData({...formData, path_geom: e.target.value})} />
                    </div>
                  </>
                )}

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

export default StationList;
