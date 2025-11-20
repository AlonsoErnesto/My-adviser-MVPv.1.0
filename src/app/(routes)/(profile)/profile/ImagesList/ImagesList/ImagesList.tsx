'use client'
import { useUserData } from "@/hooks/context/userContext"
import Image from "next/image"

export const ImageList = () => {
  const { user } = useUserData()
  if (!user) return 'loading'
  return (
    <div className="grid flex-[2] grid-cols-2 gap-4 max-md:flex max-md:flex-col">
      <div className="col-span-2 bg-green-300">
        <Image
          alt="profile-image"
          className="h-[500] w-full object-cover"
          width={300}
          height={300}
          src={user.photos[0]}
        />
      </div>
      <div>
        <Image
          alt="profile-image"
          className="h-[200] w-[300] object-cover"
          width={300}
          height={400}
          src={user.photos[1]}
        />
      </div>
      <div>
        <Image
          className="h-[200] w-[300] object-cover"
          alt="profile-image"
          width={300}
          height={400}
          src={user.photos[2]}
        />
      </div>
    </div>

  )
}
