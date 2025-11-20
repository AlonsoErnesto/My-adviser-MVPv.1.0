'use client'
import { useUserData } from "@/hooks/context/userContext"
import { Briefcase, Heart, Star } from "lucide-react"

export const ThreeDescription = () => {
  const { user } = useUserData()
  if (!user) return 'loading'
  return (
    <ul className="flex flex-col gap-2 py-7">
      <li className="flex items-center gap-2">
        <Star size={15} /> {user!.three_sentences[0]}
      </li>
      <li className="flex items-center gap-2">
        <Briefcase size={15} />  {user!.three_sentences[1]}
      </li>
      <li className="flex items-center gap-2">
        <Heart size={15} />  {user!.three_sentences[2]}
      </li>
    </ul>

  )
}
