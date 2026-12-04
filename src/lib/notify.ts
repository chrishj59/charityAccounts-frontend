import { toast } from '@primereact/ui/toaster';

type Severity = 'success' | 'error' | 'warn' | 'info';

interface NotifyOptions {
  title: string;
  description?: string;
  severity?: Severity;
}

export function notify({
  title,
  description,
  severity = 'info',
}: NotifyOptions) {
  return toast[severity]({ title, description });
}
