import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Bus, Navigation, AlertCircle } from 'lucide-react';

// Configuration de l'icône personnalisée Leaflet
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

// Données fictives pour la démo
const vehicles = [
  { id: 'BUS-001', line: 'Ligne A', status: 'ACTIVE', lat: 36.8065, lng: 10.1815, speed: 45, driver: 'Ahmed M.' },
  { id: 'BUS-002', line: 'Ligne B', status: 'DELAYED', lat: 36.8165, lng: 10.1915, speed: 12, driver: 'Sami K.' },
  { id: 'BUS-003', line: 'Ligne A', status: 'INCIDENT', lat: 36.7965, lng: 10.1715, speed: 0, driver: 'Mourad F.' },
];

const LiveFleetMap = () => {
  const [selectedVehicle, setSelectedVehicle] = useState(null);

  return (
    <div className="space-y-4 h-[calc(100vh-8rem)] flex flex-col">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Live Fleet Map</h1>
          <p className="text-muted-foreground text-sm">Supervision en temps réel des véhicules (WebSockets)</p>
        </div>
        <div className="flex gap-2">
          <Badge variant="outline" className="bg-white"><span className="w-2 h-2 rounded-full bg-blue-500 mr-2"></span>Actif (12)</Badge>
          <Badge variant="outline" className="bg-white"><span className="w-2 h-2 rounded-full bg-yellow-500 mr-2"></span>Retard (3)</Badge>
          <Badge variant="outline" className="bg-white"><span className="w-2 h-2 rounded-full bg-red-500 mr-2"></span>Incident (1)</Badge>
        </div>
      </div>

      <div className="flex gap-4 flex-1 min-h-0">
        <div className="flex-1 rounded-xl overflow-hidden border shadow-sm relative z-0">
          <MapContainer center={[36.8065, 10.1815]} zoom={13} style={{ height: '100%', width: '100%' }}>
            <TileLayer
              url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
            />
            {vehicles.map((v) => (
              <Marker 
                key={v.id} 
                position={[v.lat, v.lng]} 
                icon={v.status === 'INCIDENT' ? alertIcon : customIcon}
                eventHandlers={{ click: () => setSelectedVehicle(v) }}
              >
                <Popup>
                  <div className="font-semibold">{v.id} - {v.line}</div>
                  <div className="text-sm text-gray-500">{v.speed} km/h</div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>

        {/* Sidebar pour les détails du véhicule (Drawer style) */}
        {selectedVehicle && (
          <Card className="w-80 flex flex-col overflow-y-auto">
            <CardHeader className="bg-muted/50 border-b">
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Bus className="w-5 h-5 text-primary" />
                    {selectedVehicle.id}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground mt-1">{selectedVehicle.line}</p>
                </div>
                <Badge variant={
                  selectedVehicle.status === 'ACTIVE' ? 'success' : 
                  selectedVehicle.status === 'INCIDENT' ? 'destructive' : 'warning'
                }>
                  {selectedVehicle.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="p-4 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Vitesse Actuelle</p>
                  <p className="font-semibold flex items-center gap-1">
                    <Navigation className="w-4 h-4 text-blue-500" /> {selectedVehicle.speed} km/h
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Chauffeur</p>
                  <p className="font-semibold">{selectedVehicle.driver}</p>
                </div>
              </div>

              {selectedVehicle.status === 'INCIDENT' && (
                <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-3">
                  <p className="text-sm font-medium text-destructive flex items-center gap-1.5 mb-1">
                    <AlertCircle className="w-4 h-4" /> Alerte Détectée
                  </p>
                  <p className="text-xs text-destructive/80">
                    Le véhicule a signalé une panne moteur. Équipe de maintenance notifiée.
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
