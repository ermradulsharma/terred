'use client';
import { usePathname } from 'next/navigation';
import Nav from '../nav';
import Footer from '../footer';

export const LayoutProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const pathname = usePathname();

  const isDashboard = pathname?.startsWith('/dashboard');

  return (
    <>
      {!isDashboard && <Nav />}
      {children}
      {!isDashboard && <Footer />}
    </>
  );
};
