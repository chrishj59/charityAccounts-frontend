'use client';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined';
import WarningAmberOutlinedIcon from '@mui/icons-material/WarningAmberOutlined';
import CloseOutlinedIcon from '@mui/icons-material/CloseOutlined';
import { CircleCheck, Info, TriangleAlert, X } from 'lucide-react';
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
                    <CircleCheck size={18} />
                  </Toast.Icon>
                  <Toast.Icon match='error'>
                    <X size={18} />
                  </Toast.Icon>
                  <Toast.Icon match='warn'>
                    <TriangleAlert size={18} />
                  </Toast.Icon>
                  <Toast.Icon match='info'>
                    <Info size={18} />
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
