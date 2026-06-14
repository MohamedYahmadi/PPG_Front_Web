import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useGetMeQuery, useUpdateMeMutation } from '../../store/api';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { User, ShieldCheck, LogOut, Mail, Phone, Loader2, Globe, Image } from 'lucide-react';

const ProfilePage = () => {
  const { data: user, isLoading } = useGetMeQuery();
  const [updateMe, { isLoading: isUpdating }] = useUpdateMeMutation();

  const [formData, setFormData] = useState({
    phone_number: '', role: '', full_name: '', email: '', language: 'fr'
  });

  useEffect(() => {
    if (user) {
      setFormData({
        phone_number: user.phone_number || '',
        role: user.role || '',
        full_name: user.full_name || '',
        email: user.email || '',
        language: user.language || 'fr',
      });
    }
  }, [user]);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await updateMe({
        full_name: formData.full_name,
        email: formData.email,
        language: formData.language,
      }).unwrap();
      alert('Profil mis à jour avec succès.');
    } catch (error) {
      alert("Erreur lors de la mise à jour.");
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
                {(user?.full_name || user?.phone_number || '??').slice(0, 2).toUpperCase()}
            </div>
            <div>
                <CardTitle className="text-2xl">{user?.full_name || user?.phone_number}</CardTitle>
                <CardDescription className="flex items-center gap-1 mt-1 text-primary font-semibold">
                    <ShieldCheck className="w-4 h-4" /> {user?.role}
                </CardDescription>
                <p className="text-xs text-muted-foreground mt-1">
                    {user?.phone_number} · Membre depuis {user?.created_at ? new Date(user.created_at).toLocaleDateString() : ''}
                </p>
            </div>
        </CardHeader>
        <CardContent className="space-y-6 pt-6 border-t border-border mt-4">
            <form onSubmit={handleUpdate} className="space-y-4">
                <div className="space-y-2">
                    <label className="text-sm font-medium">Nom complet</label>
                    <div className="relative">
                        <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input className="pl-9" value={formData.full_name}
                            onChange={e => setFormData({...formData, full_name: e.target.value})} />
                    </div>
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium">Email</label>
                    <div className="relative">
                        <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input type="email" className="pl-9" value={formData.email}
                            onChange={e => setFormData({...formData, email: e.target.value})} />
                    </div>
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium">Téléphone</label>
                    <div className="relative">
                        <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input className="pl-9 bg-muted" value={formData.phone_number} disabled />
                    </div>
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium">Rôle</label>
                    <div className="relative">
                        <ShieldCheck className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input className="pl-9 bg-muted" value={formData.role} disabled />
                    </div>
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium">Langue</label>
                    <div className="relative">
                        <Globe className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <select className="flex h-10 w-full rounded-md border border-input bg-background pl-9 pr-3 py-2 text-sm"
                            value={formData.language}
                            onChange={e => setFormData({...formData, language: e.target.value})}>
                            <option value="fr">Français</option>
                            <option value="en">English</option>
                            <option value="ar">العربية</option>
                        </select>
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
