'use client'
import { useUserData } from "@/hooks/context/userContext"

export const DescriptionProfile = () => {
  const { user } = useUserData();
  if (!user) return 'loading';
  return (
    <div>
      <p className="py-7">
        {user!.description ?? 'not content'}
      </p>
    </div>
  )
}
