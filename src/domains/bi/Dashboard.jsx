import React from 'react';
import { useGetMetricsQuery } from '../../store/api';
import { AreaChart, Area, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/Card';
import { formatCurrency } from '../../core/utils';
import { Activity, CreditCard, AlertTriangle, TrendingUp, Users } from 'lucide-react';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

const DashboardPage = () => {
    const { data, error, isLoading } = useGetMetricsQuery();

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-96">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-destructive/10 border border-destructive text-destructive p-4 rounded-xl">
                <h3 className="font-bold flex items-center gap-2"><AlertTriangle className="w-5 h-5"/> Erreur de connexion</h3>
                <p>Impossible de récupérer les métriques depuis le backend.</p>
            </div>
        );
    }

    const m = data?.metrics || {};
    const revenueHistory = (data?.revenue_history || []).map(d => ({
        name: d.date ? d.date.slice(5, 10) : '',
        value: d.amount || 0
    }));
    const fraudByLine = data?.fraud_by_line || [];

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Overview</h1>
                    <p className="text-muted-foreground mt-1">Analyse des performances et de l'état du réseau SITP.</p>
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Revenu Total</CardTitle>
                        <CreditCard className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{formatCurrency(m.total_recharge_revenue_tnd || 0)}</div>
                        <p className="text-xs text-muted-foreground mt-1">Recharges wallet cumulées</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Tickets Vendus</CardTitle>
                        <Activity className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">+{m.total_tickets_sold || 0}</div>
                        <p className="text-xs text-muted-foreground mt-1">{m.tickets_today || 0} aujourd'hui</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Alertes Fraude</CardTitle>
                        <AlertTriangle className="h-4 w-4 text-destructive" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-destructive">{m.active_fraud_alerts || 0}</div>
                        <p className="text-xs text-muted-foreground mt-1 text-destructive">{m.fraud_this_week || 0} cette semaine</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Passagers Actifs</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{m.active_passengers || 0}</div>
                        <p className="text-xs text-muted-foreground mt-1">{m.active_subscriptions || 0} abonnements actifs</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-4 md:grid-cols-7">
                <Card className="col-span-4">
                    <CardHeader>
                        <CardTitle>Évolution des Revenus</CardTitle>
                        <CardDescription>Revenus des recharges wallet (30 jours)</CardDescription>
                    </CardHeader>
                    <CardContent className="pl-2">
                        <ResponsiveContainer width="100%" height={350}>
                            <AreaChart data={revenueHistory}>
                                <defs>
                                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3}/>
                                        <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `${v}TND`} />
                                <Tooltip />
                                <Area type="monotone" dataKey="value" stroke="#4f46e5" strokeWidth={2} fillOpacity={1} fill="url(#colorRevenue)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                <Card className="col-span-3">
                    <CardHeader>
                        <CardTitle>Vue d'ensemble</CardTitle>
                        <CardDescription>Indicateurs clés du réseau</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {[
                            { label: 'Véhicules actifs', value: m.active_vehicles || 0 },
                            { label: 'Lignes actives', value: m.active_lines || 0 },
                            { label: 'Conducteurs en ligne', value: m.active_drivers || 0 },
                            { label: 'Infractions impayées', value: m.unpaid_fines || 0, danger: true },
                            { label: 'Incidents non résolus', value: m.active_incidents || 0, danger: true },
                            { label: 'Revenus tickets', value: formatCurrency(m.ticket_revenue_tnd || 0) },
                            { label: 'Revenus du mois (factures)', value: formatCurrency(m.invoices_this_month_tnd || 0) },
                        ].map((item) => (
                            <div key={item.label} className="flex justify-between items-center py-2 border-b border-border last:border-0">
                                <span className="text-sm text-muted-foreground">{item.label}</span>
                                <span className={`font-semibold ${item.danger ? 'text-destructive' : ''}`}>{item.value}</span>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default DashboardPage;
