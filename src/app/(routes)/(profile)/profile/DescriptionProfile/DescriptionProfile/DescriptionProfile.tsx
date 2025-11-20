'use client'
import { useUserData } from "@/hooks/context/userContext"

export const DescriptionProfile = () => {
  const { user } = useUserData();
  console.log('user', user)
  if (!user) return 'loading';
  return (
    <div>
      <p className="py-7">
        {user!.description ?? 'not content'}
      </p>
    </div>
  )
}
