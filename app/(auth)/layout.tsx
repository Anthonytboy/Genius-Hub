import type { Metadata } from 'next';
import ThemeModeToggler from '@/components/ThemeToggler';

export const metadata: Metadata = {
  icons: {
    icon: '/favicon.ico',
  },
};

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="h-[100vh] flex items-center justify-center relative">
      <div className="absolute bottom-4 right-4 text-white">
        <ThemeModeToggler />
      </div>
      {children}{' '}
    </div>
  );
};

export default AuthLayout;
