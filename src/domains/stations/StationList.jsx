import React, { useState } from 'react';
import { 
    useGetStationsQuery, useCreateStationMutation, useUpdateStationMutation, useDeleteStationMutation,
    useGetLinesQuery, useCreateLineMutation, useUpdateLineMutation, useDeleteLineMutation,
    useGetTrajetsQuery, useCreateTrajetMutation, useUpdateTrajetMutation, useDeleteTrajetMutation 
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
  const { data: trajetsData, isLoading: loadingTrajets } = useGetTrajetsQuery();

  const stations = Array.isArray(stationsData) ? stationsData : (stationsData?.results || []);
  const lines = Array.isArray(linesData) ? linesData : (linesData?.results || []);
  const trajets = Array.isArray(trajetsData) ? trajetsData : (trajetsData?.results || []);

  // Mutations
  const [createStation] = useCreateStationMutation();
  const [updateStation] = useUpdateStationMutation();
  const [deleteStation] = useDeleteStationMutation();

  const [createLine] = useCreateLineMutation();
  const [updateLine] = useUpdateLineMutation();
  const [deleteLine] = useDeleteLineMutation();

  const [createTrajet] = useCreateTrajetMutation();
  const [updateTrajet] = useUpdateTrajetMutation();
  const [deleteTrajet] = useDeleteTrajetMutation();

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
      setFormData(item ? { name: item.name, line_id: item.line, start_station: item.start_station?.id || '', end_station: item.end_station?.id || '', path_coordinates: item.path_coordinates || '', is_active: item.is_active } : { name: '', line_id: '', start_station: '', end_station: '', path_coordinates: '', is_active: true });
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
        editingItem ? await updateTrajet({ id: editingItem.id, ...formData }).unwrap() : await createTrajet(formData).unwrap();
      }
      setIsModalOpen(false);
    } catch (error) {
      console.error('Save error:', error);
      alert('Error during save.');
    }
  };

  const handleDelete = async (type, id) => {
    if (!window.confirm("Delete this item?")) return;
    try {
        if (type === 'station') await deleteStation(id).unwrap();
        if (type === 'line') await deleteLine(id).unwrap();
        if (type === 'route') await deleteTrajet(id).unwrap();
    } catch (error) { console.error('Delete error:', error); }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Network Infrastructure</h1>
          <p className="text-muted-foreground text-sm">Manage stations, lines, and transport routes.</p>
        </div>
        <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => handleOpenModal('line')}><Plus className="w-4 h-4 mr-1"/> Line</Button>
            <Button variant="outline" size="sm" onClick={() => handleOpenModal('route')}><Plus className="w-4 h-4 mr-1"/> Route</Button>
            <Button size="sm" onClick={() => handleOpenModal('station')}><Plus className="w-4 h-4 mr-1"/> Station</Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-border">
        {[
            { id: 'stations', label: 'Stations', icon: MapPin },
            { id: 'lines', label: 'Lines', icon: Layers },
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
                {loadingStations ? <p>Loading...</p> : stations?.map(s => (
                    <Card key={s.id} className="group relative">
                        <div className="absolute top-2 right-2 hidden group-hover:flex gap-1 z-10">
                            <Button variant="secondary" size="icon" className="h-7 w-7" onClick={() => handleOpenModal('station', s)}><Edit className="w-4 h-4"/></Button>
                            <Button variant="destructive" size="icon" className="h-7 w-7" onClick={() => handleDelete('station', s.id)}><Trash2 className="w-4 h-4"/></Button>
                        </div>
                        <CardHeader className="pb-2"><CardTitle className="text-base flex items-center gap-2"><MapPin className="w-4 h-4 text-primary"/> {s.name}</CardTitle></CardHeader>
                        <CardContent className="text-xs text-muted-foreground">
                            <p>Coord: {s.latitude?.toFixed(4)}, {s.longitude?.toFixed(4)}</p>
                            {s.has_kiosk && <Badge variant="secondary" className="mt-2">Kiosk</Badge>}
                        </CardContent>
                    </Card>
                ))}
            </div>
        )}

        {activeTab === 'lines' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {loadingLines ? <p>Loading...</p> : lines?.map(l => (
                    <Card key={l.id} className="group relative border-l-4" style={{ borderLeftColor: l.color_code }}>
                        <div className="absolute top-2 right-2 hidden group-hover:flex gap-1 z-10">
                            <Button variant="secondary" size="icon" className="h-7 w-7" onClick={() => handleOpenModal('line', l)}><Edit className="w-4 h-4"/></Button>
                            <Button variant="destructive" size="icon" className="h-7 w-7" onClick={() => handleDelete('line', l.id)}><Trash2 className="w-4 h-4"/></Button>
                        </div>
                        <CardHeader className="pb-2"><CardTitle className="text-base">{l.name}</CardTitle></CardHeader>
                        <CardContent className="flex justify-between items-center">
                            <code className="text-xs">{l.color_code}</code>
                            {l.is_active ? <Badge variant="success">Active</Badge> : <Badge variant="outline">Inactive</Badge>}
                        </CardContent>
                    </Card>
                ))}
            </div>
        )}

        {activeTab === 'routes' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {loadingTrajets ? <p>Loading...</p> : trajets?.map(r => (
                    <Card key={r.id} className="group relative">
                        <div className="absolute top-2 right-2 hidden group-hover:flex gap-1 z-10">
                            <Button variant="secondary" size="icon" className="h-7 w-7" onClick={() => handleOpenModal('route', r)}><Edit className="w-4 h-4"/></Button>
                            <Button variant="destructive" size="icon" className="h-7 w-7" onClick={() => handleDelete('route', r.id)}><Trash2 className="w-4 h-4"/></Button>
                        </div>
                        <CardHeader className="pb-2"><CardTitle className="text-base flex items-center gap-2"><GitBranch className="w-4 h-4 text-primary"/> {r.name}</CardTitle></CardHeader>
                        <CardContent className="space-y-2">
                            <div className="flex justify-between text-xs text-muted-foreground">
                                <span>Ligne ID: {r.line}</span>
                                {r.is_active ? <Badge variant="success">Active</Badge> : <Badge variant="outline">Inactive</Badge>}
                            </div>
                            <div className="text-xs text-muted-foreground">
                                <span>Departure: {r.start_station?.name || '-'} → Arrival: {r.end_station?.name || '-'}</span>
                            </div>
                            {r.path_coordinates && <div className="bg-muted p-2 rounded text-[10px] truncate font-mono">{r.path_coordinates}</div>}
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
                <CardTitle>{editingItem ? 'Edit' : 'Add'} {modalType}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Name</label>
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
                    <div className="flex items-center gap-2">                    <input type="checkbox" checked={formData.has_kiosk} onChange={e => setFormData({...formData, has_kiosk: e.target.checked})} /> <label className="text-sm">Kiosk available</label></div>
                  </>
                )}

                {modalType === 'line' && (
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Hex Color</label>
                    <div className="flex gap-2">
                        <Input type="color" className="w-12 p-1" value={formData.color_code || '#000000'} onChange={e => setFormData({...formData, color_code: e.target.value})} />
                        <Input value={formData.color_code || ''} onChange={e => setFormData({...formData, color_code: e.target.value})} />
                    </div>
                  </div>
                )}

                {modalType === 'route' && (
                  <>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Line</label>
                        <select className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm" value={formData.line_id || ''} onChange={e => setFormData({...formData, line_id: e.target.value})}>
                            <option value="">Select a line</option>
                            {lines?.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}
                        </select>
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Start Station</label>
                        <select className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm" value={formData.start_station || ''} onChange={e => setFormData({...formData, start_station: e.target.value})}>
                            <option value="">Select a station</option>
                            {stations?.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                        </select>
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">End Station</label>
                        <select className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm" value={formData.end_station || ''} onChange={e => setFormData({...formData, end_station: e.target.value})}>
                            <option value="">Select a station</option>
                            {stations?.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                        </select>
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">GPS Coordinates (lat,lng;lat,lng;...)</label>
                        <Input value={formData.path_coordinates || ''} onChange={e => setFormData({...formData, path_coordinates: e.target.value})} placeholder="36.8065,10.1815;36.8833,10.3293" />
                    </div>
                  </>
                )}

                <div className="flex justify-end gap-3 pt-4">
                  <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                  <Button type="submit">Save</Button>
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
