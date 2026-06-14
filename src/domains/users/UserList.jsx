import React, { useState } from 'react';
import { useGetUsersQuery, useCreateUserMutation, useUpdateUserMutation, useDeleteUserMutation } from '../../store/api';
import { Card, CardContent, CardHeader } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { Search, Plus, Shield, UserX, UserCheck, Edit, Trash2 } from 'lucide-react';

const UserList = () => {
  const { data: users, isLoading } = useGetUsersQuery();
  const [createUser] = useCreateUserMutation();
  const [updateUser] = useUpdateUserMutation();
  const [deleteUser] = useDeleteUserMutation();

  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({ phone_number: '', role: 'PASSENGER', password: '' });

  const handleOpenModal = (user = null) => {
    if (user) {
      setEditingUser(user);
      setFormData({ phone_number: user.phone_number, role: user.role, password: '' });
    } else {
      setEditingUser(null);
      setFormData({ phone_number: '', role: 'PASSENGER', password: '' });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => setIsModalOpen(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingUser) {
        const payload = { id: editingUser.id, phone_number: formData.phone_number, role: formData.role };
        if (formData.password) payload.password = formData.password;
        await updateUser(payload).unwrap();
      } else {
        await createUser(formData).unwrap();
      }
      handleCloseModal();
    } catch (error) {
      console.error('Erreur lors de la sauvegarde:', error);
      alert('Erreur lors de la sauvegarde de l\'utilisateur.');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer cet utilisateur ?")) {
      try {
        await deleteUser(id).unwrap();
      } catch (error) {
        console.error('Erreur de suppression:', error);
      }
    }
  };

  const handleToggleStatus = async (user) => {
    try {
      await updateUser({ id: user.id, is_active: !user.is_active }).unwrap();
    } catch (error) {
      console.error('Erreur modification statut:', error);
    }
  };

  const userList = Array.isArray(users) ? users : (users?.results || []);
  const filteredUsers = userList.filter(u => u.phone_number.includes(searchTerm));

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Utilisateurs (RBAC)</h1>
          <p className="text-muted-foreground text-sm">Gestion des passagers, chauffeurs et administrateurs.</p>
        </div>
        <Button onClick={() => handleOpenModal()}><Plus className="w-4 h-4 mr-2" /> Nouvel Utilisateur</Button>
      </div>

      <Card>
        <CardHeader className="py-4">
          <div className="relative max-w-sm w-full">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Rechercher par téléphone..." className="pl-9" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            {isLoading ? (
              <div className="p-8 text-center text-muted-foreground">Chargement...</div>
            ) : (
              <table className="w-full text-sm text-left">
                <thead className="bg-muted/50 text-muted-foreground">
                  <tr>
                    <th className="px-6 py-3 font-medium">Téléphone</th>
                    <th className="px-6 py-3 font-medium">Rôle</th>
                    <th className="px-6 py-3 font-medium">Statut</th>
                    <th className="px-6 py-3 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filteredUsers.map((u) => (
                    <tr key={u.id} className="hover:bg-muted/50 transition-colors">
                      <td className="px-6 py-4 font-medium">{u.phone_number}</td>
                      <td className="px-6 py-4">
                        {u.role === 'SUPER_ADMIN' && <Badge variant="secondary"><Shield className="w-3 h-3 mr-1 inline"/> Admin</Badge>}
                        {u.role !== 'SUPER_ADMIN' && <Badge variant="outline">{u.role}</Badge>}
                      </td>
                      <td className="px-6 py-4">
                        {u.is_active ? <Badge variant="success">Actif</Badge> : <Badge variant="destructive">Suspendu</Badge>}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="icon" onClick={() => handleToggleStatus(u)}>
                            {u.is_active ? <UserX className="w-4 h-4 text-red-500" /> : <UserCheck className="w-4 h-4 text-green-500" />}
                          </Button>
                          <Button variant="ghost" size="icon" onClick={() => handleOpenModal(u)}><Edit className="w-4 h-4 text-blue-500" /></Button>
                          <Button variant="ghost" size="icon" onClick={() => handleDelete(u.id)}><Trash2 className="w-4 h-4 text-red-500" /></Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Modal / Dialog ultra simple (Sans utiliser de Radix/HeadlessUI lourd) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <Card className="w-full max-w-md bg-background shadow-2xl">
            <form onSubmit={handleSubmit}>
              <CardHeader>
                <h2 className="text-xl font-bold">{editingUser ? 'Modifier Utilisateur' : 'Créer Utilisateur'}</h2>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Numéro de téléphone</label>
                  <Input 
                    required 
                    value={formData.phone_number} 
                    onChange={e => setFormData({...formData, phone_number: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Rôle</label>
                  <select 
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                    value={formData.role}
                    onChange={e => setFormData({...formData, role: e.target.value})}
                  >
                    <option value="PASSENGER">Passager</option>
                    <option value="DRIVER">Chauffeur</option>
                    <option value="CONTROLLER">Contrôleur</option>
                    <option value="ADMIN">Administrateur</option>
                    <option value="SUPER_ADMIN">Super Admin</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Mot de passe {editingUser && '(Laisser vide pour ne pas modifier)'}</label>
                  <Input 
                    type="password" 
                    required={!editingUser} 
                    value={formData.password} 
                    onChange={e => setFormData({...formData, password: e.target.value})}
                  />
                </div>
                <div className="flex justify-end gap-3 pt-4">
                  <Button type="button" variant="outline" onClick={handleCloseModal}>Annuler</Button>
                  <Button type="submit">Sauvegarder</Button>
                </div>
              </CardContent>
            </form>
          </Card>
        </div>
      )}
    </div>
  );
};

export default UserList;
