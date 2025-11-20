'use client'
import { useUser } from "@clerk/nextjs"


export const HeaderProfile = () => {
  const { user } = useUser();
  if (!user) return <div>Loading</div>

  return (
    <>
      <span className="text-xl font-light italic">Prensetado por</span>
      <h1 className="text-4xl font-semibold">
        {user!.firstName} {' '} {user!.lastName}
      </h1>
    </>
  )
}
