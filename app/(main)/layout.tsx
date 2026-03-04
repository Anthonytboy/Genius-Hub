import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';

export const metadata: Metadata = {
  icons: {
    icon: '/favicon.ico',
  },
};

const MainLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <Navbar />
      <div className="flex">
        {' '}
        <div className="hidden md:block h-[100vh] w-[300px] ">
          {' '}
          <Sidebar />
        </div>
        <div className="p-5 w-full md:max-w-[1140px]"> {children}</div>
      </div>
    </>
  );
};

export default MainLayout;
