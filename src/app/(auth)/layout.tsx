import LogoSVGEdit from '@/components/ui/logo-theme';
import Image from 'next/image';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="h-screen min-h-screen w-screen overflow-auto">
      <div className="flex h-full flex-row items-center justify-center">
        {/* Panel izquierdo con imagen */}
        <div className="relative m-5 h-[97%] flex-[3.2] overflow-hidden rounded-4xl bg-slate-300 p-7 max-lg:hidden">
          <LogoSVGEdit />
          <Image
            src="/images/auth/pic-1.webp"
            alt="Login background"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-100 transition-opacity duration-700 ease-in"
          />
        </div>

        {/* Panel derecho con contenido */}
        <div className="relative flex h-[95%] flex-[7] items-center justify-center overflow-y-auto">
          <div className="absolute top-6 right-12">
            <p className="font-semibold text-gray-600 dark:text-gray-300">
              Already a member?{' '}
              <span className="cursor-pointer text-blue-600"> Sign in</span>
            </p>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
