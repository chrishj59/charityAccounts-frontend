'use client';

import { Toolbar } from '@primereact/ui/toolbar';
interface MainToolbarProps {
  title: string;
}
export default function MainToolbar({ title }: MainToolbarProps) {
  return (
    <Toolbar.Root className='shadow-2 mr-3 ml-3 rounded-xl bg-linear-to-r from-teal-50 to-teal-200'>
      <Toolbar.Center>
        <span className='font-bold text-2xl'>{title}</span>
      </Toolbar.Center>
    </Toolbar.Root>
  );
}
