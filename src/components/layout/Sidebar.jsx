import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Map, FileText, Wallet, Users, Home, AlertTriangle, Bell, Settings, Truck, GitBranch, Calendar, Clock, DollarSign, FileSpreadsheet, ShieldAlert } from 'lucide-react';
import { cn } from '../../core/utils';

const navItems = [
  { name: 'Dashboard BI', path: '/dashboard', icon: LayoutDashboard },
  { name: 'Live Fleet Map', path: '/dashboard/map', icon: Map },
  { name: 'Gestion Trajets', path: '/dashboard/trips', icon: GitBranch },
  { name: 'Véhicules', path: '/dashboard/vehicles', icon: Truck },
  { name: 'Stations & Routes', path: '/dashboard/stations', icon: Home },
  { name: 'Horaires', path: '/dashboard/schedules', icon: Clock },
  { name: 'Correspondances', path: '/dashboard/connections', icon: Calendar },
  { name: 'Abonnements', path: '/dashboard/subscriptions', icon: Clock },
  { name: 'Grille Tarifaire', path: '/dashboard/fares', icon: DollarSign },
  { name: 'Infractions', path: '/dashboard/fines', icon: FileText },
  { name: 'Wallets', path: '/dashboard/wallets', icon: Wallet },
  { name: 'Utilisateurs', path: '/dashboard/users', icon: Users },
  { name: 'Incidents', path: '/dashboard/incidents', icon: ShieldAlert },
  { name: 'Fraud Center', path: '/dashboard/fraud', icon: AlertTriangle },
  { name: 'Factures', path: '/dashboard/invoices', icon: FileSpreadsheet },
  { name: 'Notifications', path: '/dashboard/notifications', icon: Bell },
  { name: 'Paramètres', path: '/dashboard/settings', icon: Settings },
];

const Sidebar = () => {
  return (
    <div className="w-64 bg-card border-r border-border h-screen flex flex-col hidden md:flex sticky top-0">
      <div className="h-16 flex items-center px-6 border-b border-border">
        <h2 className="text-xl font-bold bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
          SITP Admin
        </h2>
      </div>

      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/dashboard'}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                )
              }
            >
              <Icon className="w-5 h-5 shrink-0" />
              {item.name}
            </NavLink>
          );
        })}
      </nav>

      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-3 px-3 py-2">
          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm">
            AD
          </div>
          <div>
            <p className="text-sm font-medium">Admin User</p>
            <p className="text-xs text-muted-foreground">Super Admin</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
