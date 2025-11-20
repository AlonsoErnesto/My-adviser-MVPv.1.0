'use client';
import { useUserData } from '@/hooks/context/userContext';

export default function Demo() {
  const { user } = useUserData();
  if (!user) return <p>Cargando...</p>;

  return (
    <div>
      <h1>Bienvenido, {user.email}</h1>
      <p>{user.description}</p>
    </div>
  );
}
