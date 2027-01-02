import AppToolbar from '~/src/components/client/utilities/appToolBar';

interface MainLayoutProps {
  children: React.ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  const centerContent = (
    <span className=' font-bold text-primary-600 text-2xl'>
      Rationes Charitatis - Welcome
    </span>
  );

  return (
    <main>
      <AppToolbar title='Rationes Charitatis - Charity Accounting' />
      {children}
    </main>
  );
}
