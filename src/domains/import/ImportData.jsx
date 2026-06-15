import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Input } from '../../components/ui/Input';
import { Upload, Database, MapPin, GitBranch, RefreshCw, CheckCircle, XCircle, Loader2 } from 'lucide-react';
import {
  useImportGTFSMutation, useFetchStationsOSMMutation,
  usePromoteStationsMutation, usePromoteRoutesMutation,
  useGetImportedStationsQuery, useGetImportedRoutesQuery, useGetImportSummaryQuery
} from '../../store/api';

const ImportData = () => {
  const [gtfsFile, setGtfsFile] = useState(null);
  const [importGTFS, { isLoading: importing }] = useImportGTFSMutation();
  const [fetchStationsOSM, { isLoading: fetching }] = useFetchStationsOSMMutation();
  const [promoteStations] = usePromoteStationsMutation();
  const [promoteRoutes] = usePromoteRoutesMutation();
  const { data: summary, refetch: refetchSummary } = useGetImportSummaryQuery();
  const { data: importedStations } = useGetImportedStationsQuery();
  const { data: importedRoutes } = useGetImportedRoutesQuery();
  const [importResult, setImportResult] = useState(null);
  const [osmForm, setOsmForm] = useState({ city: 'Tunis', station_type: 'BUS' });

  const handleGTFSImport = async () => {
    if (!gtfsFile) return;
    const formData = new FormData();
    formData.append('file', gtfsFile);
    try {
      const result = await importGTFS(formData).unwrap();
      setImportResult(result);
      refetchSummary();
    } catch (e) {
      alert('GTFS import error: ' + (e.data?.error || e.message));
    }
  };

  const handleFetchOSM = async () => {
    try {
      await fetchStationsOSM(osmForm).unwrap();
      refetchSummary();
    } catch (e) {
      alert('OSM search error: ' + (e.data?.error || e.message));
    }
  };

  const handlePromoteStations = async () => {
    const ids = importedStations?.filter(s => !s.is_approved).map(s => s.id) || [];
    if (ids.length === 0) { alert('No stations to promote.'); return; }
    await promoteStations({ imported_station_ids: ids }).unwrap();
    refetchSummary();
  };

  const handlePromoteRoutes = async () => {
    const ids = importedRoutes?.filter(r => !r.is_approved).map(r => r.id) || [];
    if (ids.length === 0) { alert('No routes to promote.'); return; }
    await promoteRoutes({ imported_route_ids: ids }).unwrap();
    refetchSummary();
  };

  const sum = summary || {};

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Data Import</h1>
        <p className="text-muted-foreground text-sm">GTFS, OpenStreetMap, and promotion to production database.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm font-medium"><Database className="w-4 h-4 inline mr-1"/> Imported Stations</CardTitle></CardHeader><CardContent><p className="text-2xl font-bold">{sum.stations || 0}</p></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm font-medium"><GitBranch className="w-4 h-4 inline mr-1"/> Imported Routes</CardTitle></CardHeader><CardContent><p className="text-2xl font-bold">{sum.routes || 0}</p></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm font-medium"><MapPin className="w-4 h-4 inline mr-1"/> Pending (Stations)</CardTitle></CardHeader><CardContent><p className="text-2xl font-bold text-amber-500">{sum.pending_stations || 0}</p></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm font-medium"><GitBranch className="w-4 h-4 inline mr-1"/> Pending (Routes)</CardTitle></CardHeader><CardContent><p className="text-2xl font-bold text-amber-500">{sum.pending_routes || 0}</p></CardContent></Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>          <CardTitle>Import GTFS</CardTitle><CardDescription>GTFS .zip file containing stops.txt, routes.txt, trips.txt, stop_times.txt.</CardDescription></CardHeader>
          <CardContent className="space-y-4">
            <Input type="file" accept=".zip" onChange={e => setGtfsFile(e.target.files[0])} />
            <Button onClick={handleGTFSImport} disabled={!gtfsFile || importing}>
              {importing ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Upload className="w-4 h-4 mr-2" />}
              Import GTFS
            </Button>
            {importResult && (
              <div className="text-sm space-y-1 p-3 bg-muted rounded">
                <p>Stations: {importResult.stations} created</p>
                <p>Routes: {importResult.routes} created</p>
                <p>Route stations: {importResult.route_stations} created</p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>          <CardTitle>OpenStreetMap Search</CardTitle><CardDescription>Import stations from Nominatim (OSM).</CardDescription></CardHeader>
          <CardContent className="space-y-4">
            <Input placeholder="City" value={osmForm.city} onChange={e => setOsmForm({...osmForm, city: e.target.value})} />
            <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              value={osmForm.station_type} onChange={e => setOsmForm({...osmForm, station_type: e.target.value})}>
              <option value="BUS">Bus</option>
              <option value="METRO">Metro</option>
              <option value="TRAIN">Train</option>
            </select>
            <Button onClick={handleFetchOSM} disabled={fetching}>
              {fetching ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <MapPin className="w-4 h-4 mr-2" />}
              Search
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>        <CardTitle>Promote to Production</CardTitle><CardDescription>Validate and promote imported data to production tables.</CardDescription></CardHeader>
        <CardContent className="flex gap-4">
          <Button variant="outline" onClick={handlePromoteStations} className="text-green-600 border-green-300">
            <CheckCircle className="w-4 h-4 mr-2" /> Promote Stations ({sum.pending_stations || 0})
          </Button>
          <Button variant="outline" onClick={handlePromoteRoutes} className="text-blue-600 border-blue-300">
            <CheckCircle className="w-4 h-4 mr-2" /> Promote Routes ({sum.pending_routes || 0})
          </Button>
          <Button variant="outline" onClick={refetchSummary}><RefreshCw className="w-4 h-4 mr-2" /> Refresh</Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default ImportData;
