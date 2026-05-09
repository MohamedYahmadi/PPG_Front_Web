import React from 'react';
import { Search, Bell, Menu, User } from 'lucide-react';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';

const Topbar = () => {
  return (
    <header className="h-16 bg-background/80 backdrop-blur-md border-b border-border flex items-center justify-between px-4 sticky top-0 z-10">
      <div className="flex items-center gap-4 flex-1">
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="w-5 h-5" />
        </Button>
        <div className="max-w-md w-full hidden sm:flex items-center relative">
          <Search className="w-4 h-4 text-muted-foreground absolute left-3" />
          <Input 
            type="text" 
            placeholder="Rechercher (Ctrl+K)..." 
            className="pl-9 bg-secondary/50 border-none focus-visible:ring-1"
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="w-5 h-5 text-muted-foreground" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full border border-background"></span>
        </Button>
        <div className="h-8 w-px bg-border mx-2"></div>
        <Button variant="ghost" className="flex items-center gap-2 pl-2 pr-3" onClick={() => window.location.href = '/dashboard/profile'}>
          <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
            <User className="w-4 h-4 text-primary" />
          </div>
          <span className="text-sm font-medium hidden sm:block">Mon Compte</span>
        </Button>
      </div>
    </header>
  );
};

export default Topbar;
