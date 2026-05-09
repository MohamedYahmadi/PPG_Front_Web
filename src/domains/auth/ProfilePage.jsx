import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { User, ShieldCheck, LogOut } from 'lucide-react';
import { logout } from '../../store/authSlice';

const ProfilePage = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Mon Profil</h1>
          <p className="text-muted-foreground text-sm">Gérez vos informations personnelles et préférences.</p>
        </div>
        <Button variant="destructive" onClick={handleLogout} className="flex items-center gap-2">
            <LogOut className="w-4 h-4" /> Déconnexion
        </Button>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
                <User className="w-8 h-8" />
            </div>
            <div>
                <CardTitle className="text-xl">{user?.phone_number || 'Admin Utilisateur'}</CardTitle>
                <CardDescription className="flex items-center gap-1 mt-1 text-primary font-medium">
                    <ShieldCheck className="w-4 h-4" /> {user?.role || 'SUPER_ADMIN'}
                </CardDescription>
            </div>
        </CardHeader>
        <CardContent className="space-y-4 pt-4 border-t border-border mt-4">
            <div className="space-y-2">
                <label className="text-sm font-medium">Nom complet</label>
                <Input type="text" defaultValue={user?.name || 'Administrateur'} />
            </div>
            <div className="space-y-2">
                <label className="text-sm font-medium">Numéro de téléphone</label>
                <Input type="text" defaultValue={user?.phone_number || '+216 20 000 000'} disabled className="bg-muted" />
            </div>
            <Button className="mt-4">Mettre à jour le profil</Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProfilePage;
