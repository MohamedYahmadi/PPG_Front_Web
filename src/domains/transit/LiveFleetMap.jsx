import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Bus, Navigation, AlertCircle, Clock } from 'lucide-react';
import { useGetLiveFleetQuery } from '../../store/api';

const customIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const alertIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const LiveFleetMap = () => {
  const { data: vehicles, isLoading } = useGetLiveFleetQuery(undefined, {
    pollingInterval: 5000,
  });
  const [selectedVehicle, setSelectedVehicle] = useState(null);

  if (isLoading) return <div className="p-8 text-center">Initialisation du tracking temps réel...</div>;

  const vehicleList = Array.isArray(vehicles) ? vehicles : (vehicles?.results || []);
  const inProgressCount = vehicleList.filter(v => v.status === 'IN_PROGRESS' || v.status === 'ACTIVE').length;

  return (
    <div className="space-y-4 h-[calc(100vh-8rem)] flex flex-col">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Live Fleet Map</h1>
          <p className="text-muted-foreground text-sm">Supervision en temps réel des véhicules (WebSockets + REST)</p>
        </div>
        <div className="flex gap-2">
          <Badge variant="outline" className="bg-white"><span className="w-2 h-2 rounded-full bg-blue-500 mr-2 inline-block"></span>En Route ({inProgressCount})</Badge>
          <Badge variant="outline" className="bg-white"><span className="w-2 h-2 rounded-full bg-yellow-500 mr-2 inline-block"></span>Retard (0)</Badge>
          <Badge variant="outline" className="bg-white"><span className="w-2 h-2 rounded-full bg-red-500 mr-2 inline-block"></span>Incident (0)</Badge>
        </div>
      </div>

      <div className="flex gap-4 flex-1 min-h-0">
        <div className="flex-1 rounded-xl overflow-hidden border shadow-sm relative z-0">
          <MapContainer center={[36.8065, 10.1815]} zoom={13} style={{ height: '100%', width: '100%' }}>
            <TileLayer
              url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
            />
            {vehicleList.filter(v => v.lat && v.lng).map((v) => (
              <Marker 
                key={v.id} 
                position={[v.lat, v.lng]} 
                icon={v.status === 'INCIDENT' ? alertIcon : customIcon}
                eventHandlers={{ click: () => setSelectedVehicle(v) }}
              >
                <Popup>
                  <div className="font-semibold">{v.fleet_id || v.plate_number} - {v.line || ''}</div>
                  <div className="text-sm text-gray-500">{v.speed || 0} km/h</div>
                  <div className="text-xs text-gray-400">Trajet: {v.route_name || ''}</div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>

        {selectedVehicle && (
          <Card className="w-80 flex flex-col overflow-y-auto">
            <CardHeader className="bg-muted/50 border-b">
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Bus className="w-5 h-5 text-primary" />
                    {selectedVehicle.fleet_id || selectedVehicle.plate_number}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground mt-1">{selectedVehicle.line}</p>
                </div>
                <Badge variant={
                  selectedVehicle.status === 'ACTIVE' || selectedVehicle.status === 'IN_PROGRESS' ? 'success' : 
                  selectedVehicle.status === 'INCIDENT' ? 'destructive' : 'warning'
                }>
                  {selectedVehicle.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="p-4 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Vitesse</p>
                  <p className="font-semibold flex items-center gap-1">
                    <Navigation className="w-4 h-4 text-blue-500" /> {selectedVehicle.speed || 0} km/h
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Conducteur</p>
                  <p className="font-semibold">{selectedVehicle.driver || selectedVehicle.driver_id || 'N/A'}</p>
                </div>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Trajet</p>
                <p className="font-semibold">{selectedVehicle.route_name || 'N/A'}</p>
              </div>

              {selectedVehicle.status === 'INCIDENT' && (
                <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-3">
                  <p className="text-sm font-medium text-destructive flex items-center gap-1.5 mb-1">
                    <AlertCircle className="w-4 h-4" /> Alerte Détectée
                  </p>
                  <p className="text-xs text-destructive/80">
                    Incident signalé. Équipe de maintenance notifiée.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default LiveFleetMap;
