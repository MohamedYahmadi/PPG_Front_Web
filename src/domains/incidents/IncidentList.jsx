import React from 'react';
import { useGetIncidentsQuery, useResolveIncidentMutation } from '../../store/api';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { AlertTriangle, CheckCircle2, Shield, Clock, MapPin } from 'lucide-react';
import { formatDate } from '../../core/utils';

const SEVERITY_COLORS = { LOW: 'outline', MEDIUM: 'warning', HIGH: 'destructive', CRITICAL: 'destructive' };
  const TYPE_LABELS = { TECHNICAL: 'Technical breakdown', ACCIDENT: 'Accident', SECURITY: 'Security incident', DELAY: 'Major delay', OTHER: 'Other' };

const IncidentList = () => {
  const { data: incidents, isLoading } = useGetIncidentsQuery();
  const [resolve] = useResolveIncidentMutation();

  const list = Array.isArray(incidents) ? incidents : (incidents?.results || []);

  const handleResolve = async (id) => {
    try { await resolve(id).unwrap(); } catch (e) {       console.error('Error:', e); }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Incident Reporting</h1>
        <p className="text-muted-foreground text-sm">Incidents reported by drivers and controllers.</p>
      </div>

      <Card>
        <CardContent className="p-0">
          {isLoading ? <div className="p-8 text-center">Loading...</div> : (
            <div className="divide-y divide-border">
              {list.map(inc => (
                <div key={inc.id} className="p-4 hover:bg-muted/30">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <div className={`mt-1 ${inc.severity === 'HIGH' || inc.severity === 'CRITICAL' ? 'text-destructive' : 'text-yellow-500'}`}>
                        <AlertTriangle className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-semibold">{TYPE_LABELS[inc.incident_type] || inc.incident_type}</h4>
                          <Badge variant={SEVERITY_COLORS[inc.severity] || 'outline'}>{inc.severity}</Badge>
                          {inc.is_resolved ? <Badge variant="success">Resolved</Badge> : <Badge variant="destructive">Open</Badge>}
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{inc.description}</p>
                        <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {formatDate(inc.created_at)}</span>
                          {inc.location_lat && inc.location_lng && (
                            <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {inc.location_lat.toFixed(4)}, {inc.location_lng.toFixed(4)}</span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm" className="flex items-center gap-1" onClick={() => handleResolve(inc.id)} disabled={inc.is_resolved}>
                        <CheckCircle2 className="w-4 h-4" /> Resolve
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
              {list.length === 0 && <div className="p-8 text-center text-muted-foreground">No incidents reported.</div>}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default IncidentList;
