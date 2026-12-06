import { useEffect } from 'react';
import { usePageTitle } from '../page-title-context';

export function useSetPageTitle(title: string) {
  const { setTitle } = usePageTitle();
  useEffect(() => {
    setTitle(title);
  }, [setTitle, title]);
}
