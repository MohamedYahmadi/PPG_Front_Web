import React from 'react';
import { Navigate, useLocation, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';

const ProtectedRoute = ({ allowedRoles = [] }) => {
  const { token, user } = useSelector((state) => state.auth);
  const location = useLocation();

  if (!token) {
    // Redirige vers le login en sauvegardant l'URL d'origine
    return <Navigate to="/" state={{ from: location }} replace />;
  }

  if (allowedRoles.length > 0 && user && !allowedRoles.includes(user.role)) {
    // Si l'utilisateur n'a pas le droit d'accéder à cette page
    return (
      <div className="flex flex-col items-center justify-center h-full text-center p-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">403</h1>
        <h2 className="text-xl text-gray-600 mb-6">Accès Refusé</h2>
        <p className="text-gray-500 max-w-md">
          Vous n'avez pas les permissions nécessaires pour afficher cette page.
        </p>
      </div>
    );
  }

  // Autorisé : rend les enfants
  return <Outlet />;
};

export default ProtectedRoute;
