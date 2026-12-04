'use client';

import { Toolbar } from '@primereact/ui/toolbar';
interface MainToolbarProps {
  title: string;
}
export default function MainToolbar({ title }: MainToolbarProps) {
  return (
    <Toolbar.Root
      className='shadow-2 mr-3 ml-3'
      style={{
        borderRadius: '3rem',
        backgroundImage:
          'linear-gradient(to right, var(--p-teal-50), var(--p-teal-200))',
      }}
    >
      <Toolbar.Center>
        <span className='font-bold text-2xl'>{title}</span>
      </Toolbar.Center>
    </Toolbar.Root>
  );
}
