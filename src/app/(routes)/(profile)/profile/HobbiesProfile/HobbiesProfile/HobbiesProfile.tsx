'use client'
import { useUserData } from "@/hooks/context/userContext"
import { Star } from "lucide-react"

export const HobbierProfile = () => {
  const { user } = useUserData()
  if (!user) return 'loading'
  return (
    <div className="flex flex-wrap gap-1 gap-y-1.5">
      {user!.list_likes.map((i: string) => (
        <span key={i} className="flex items-center justify-center gap-2 rounded-full border border-black/10 px-3 py-1 bg-amber-200 dark:bg-gray-300/10  dark:border-white">
          <Star size={18} className="text-green-600 dark:text-green-300" />  {i}
        </span>
      )) ?? 'loading'}
    </div>

  )
}
