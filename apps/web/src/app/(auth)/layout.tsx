import { Toolbar } from '@primereact/ui/toolbar';
import AppToolbar from '~/src/components/client/utilities/appToolBar';

interface AuthLayoutProps {
  children: React.ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  const centerContent = (
    <span className=' font-bold text-primary-600 text-2xl'>
      Rationes Charitatis - Authentication{' '}
    </span>
  );

  return (
    <main>
      <AppToolbar title='Rationes Charitatis - Authentication' />
      <div className='flex flex-col items-center justify-center w-full '>
        {children}
      </div>
    </main>
  );
}
