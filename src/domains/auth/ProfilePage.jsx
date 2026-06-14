import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useGetMeQuery, useUpdateMeMutation } from '../../store/api';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { User, ShieldCheck, LogOut, Mail, Phone, Loader2 } from 'lucide-react';
import { logout } from '../../store/authSlice';

const ProfilePage = () => {
  const { data: user, isLoading } = useGetMeQuery();
  const [updateMe, { isLoading: isUpdating }] = useUpdateMeMutation();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ phone_number: '', role: '' });

  useEffect(() => {
    if (user) {
      setFormData({ phone_number: user.phone_number, role: user.role });
    }
  }, [user]);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await updateMe(formData).unwrap();
      alert('Profil mis à jour avec succès.');
    } catch (error) {
      alert('Erreur lors de la mise à jour.');
    }
  };

  if (isLoading) return <div className="flex justify-center p-12"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>;

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Mon Profil</h1>
          <p className="text-muted-foreground text-sm">Informations de votre compte administrateur.</p>
        </div>
        <Button variant="destructive" onClick={handleLogout} className="flex items-center gap-2">
            <LogOut className="w-4 h-4" /> Déconnexion
        </Button>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center gap-4">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center text-primary border-2 border-primary/20 text-2xl font-bold">
                {user?.phone_number?.slice(-2)}
            </div>
            <div>
                <CardTitle className="text-2xl">{user?.phone_number}</CardTitle>
                <CardDescription className="flex items-center gap-1 mt-1 text-primary font-semibold">
                    <ShieldCheck className="w-4 h-4" /> {user?.role}
                </CardDescription>
                <p className="text-xs text-muted-foreground mt-1">Membre depuis le {new Date(user?.created_at).toLocaleDateString()}</p>
            </div>
        </CardHeader>
        <CardContent className="space-y-6 pt-6 border-t border-border mt-4">
            <form onSubmit={handleUpdate} className="space-y-4">
                <div className="space-y-2">
                    <label className="text-sm font-medium">Numéro de téléphone</label>
                    <div className="relative">
                        <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input 
                            type="text" 
                            className="pl-9"
                            value={formData.phone_number} 
                            onChange={e => setFormData({...formData, phone_number: e.target.value})}
                        />
                    </div>
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium">Rôle (Lecture seule)</label>
                    <div className="relative">
                        <ShieldCheck className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input type="text" className="pl-9 bg-muted" value={formData.role} disabled />
                    </div>
                </div>
                
                <div className="pt-2">
                    <Button type="submit" disabled={isUpdating} className="w-full sm:w-auto">
                        {isUpdating && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                        Sauvegarder les modifications
                    </Button>
                </div>
            </form>
        </CardContent>
      </Card>

      <Card className="border-red-100 bg-red-50/30">
        <CardHeader>
            <CardTitle className="text-base text-red-800">Sécurité</CardTitle>
            <CardDescription>Actions liées à la sécurité de votre compte.</CardDescription>
        </CardHeader>
        <CardContent>
            <Button variant="outline" className="text-xs border-red-200 text-red-700 hover:bg-red-50">Changer mon mot de passe</Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProfilePage;
