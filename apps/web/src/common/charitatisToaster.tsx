'use client';
import { Check } from '@primeicons/react/check';
import { Times } from '@primeicons/react/times';
import { ExclamationTriangle } from '@primeicons/react/exclamation-triangle';
import { InfoCircle } from '@primeicons/react/info-circle';
import { Toast } from '@primereact/ui/toast';
import {
  Toaster,
  ToasterRegionInstance,
  ToastType,
} from '@primereact/ui/toaster';

export function CharitatisToaster() {
  return (
    <Toaster.Root position='top-right'>
      <Toaster.Portal>
        <Toaster.Region>
          {({ toaster }: ToasterRegionInstance) =>
            toaster?.toasts.map((t: ToastType) => (
              <Toast.Root key={t.id} toast={t}>
                <Toast.Content>
                  <Toast.Icon match='success'>
                    <Check />
                  </Toast.Icon>
                  <Toast.Icon match='error'>
                    <Times />
                  </Toast.Icon>
                  <Toast.Icon match='warn'>
                    <ExclamationTriangle />
                  </Toast.Icon>
                  <Toast.Icon match='info'>
                    <InfoCircle />
                  </Toast.Icon>
                  <Toast.Message>
                    <Toast.Title />
                    <Toast.Description />
                  </Toast.Message>
                  <Toast.Close />
                </Toast.Content>
              </Toast.Root>
            ))
          }
        </Toaster.Region>
      </Toaster.Portal>
    </Toaster.Root>
  );
}
