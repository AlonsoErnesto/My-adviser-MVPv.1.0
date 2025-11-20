import { Briefcase, Heart, Sprout, Star } from 'lucide-react';
import Image from 'next/image';
import { HeaderProfile } from './HeaderProfile/HeaderProfile/HeaderProfile';
import { ThreeDescription } from './ThreeDescripcion/ThreeDescription/ThreeDescription';
import { DescriptionProfile } from './DescriptionProfile/DescriptionProfile/DescriptionProfile';
import { HobbierProfile } from './HobbiesProfile/HobbiesProfile/HobbiesProfile';
import { ImageList } from './ImagesList/ImagesList/ImagesList';

async function ProfilePage() {
  return (
    <div className="mx-auto flex max-w-6xl gap-10 px-4 sm:px-6 lg:px-8">
      <ImageList />
      <div className="contet-profile flex-[3]">
        <div className="profile-info">
          <HeaderProfile />
          <ThreeDescription />
          <div className="flex gap-3 pb-5">
            <div className="flex flex-1 gap-5 rounded-full bg-amber-300/10">
              <Image
                alt="asd"
                width={80}
                height={80}
                src="/images/profile/image1.png"
                className="h-[80] w-[80] rounded-full border-2 border-black object-cover p-[2px]"
              />
              <div className="grid place-content-center">
                <span className="font-semibold">Our intro video</span>
                <p className="font-serif text-sm font-light text-gray-600">
                  1 min 20 sec
                </p>
              </div>
            </div>
            <div className="flex flex-1 gap-5 rounded-full bg-amber-300/10">
              <Image
                alt="asd"
                width={80}
                height={80}
                src="/images/profile/image1.png"
                className="h-[80] w-[80] rounded-full border-2 border-black object-cover p-[2px]"
              />
              <div className="grid place-content-center">
                <span className="font-semibold">Our intro video</span>
                <p className="font-serif text-sm font-light text-gray-600">
                  1 min 20 sec
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="py-5">
          <h1 className="text-xl font-semibold">About us</h1>
          <DescriptionProfile />
          <HobbierProfile />
        </div>
        <div className="profile-household">
          <h2 className='mb-3'>Post Best</h2>
          <div className="border-2 border-dotted w-full h-32 rounded-xl flex gap-2 p-2">
            <p>Post 1 </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;
