'use client';

import { Toast } from '@primereact/ui/toast';
import {
  Toaster,
  ToasterRegionInstance,
  ToastType,
} from '@primereact/ui/toaster';
import CheckOutlinedIcon from '@mui/icons-material/CheckOutlined';
import ClearOutlinedIcon from '@mui/icons-material/ClearOutlined';
import WarningAmberOutlinedIcon from '@mui/icons-material/WarningAmberOutlined';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import CloseIcon from '@mui/icons-material/Close';

interface AppToasterProps {
  group: string;
}

export function AppToaster({ group }: AppToasterProps) {
  return (
    <Toaster.Root group={group}>
      <Toaster.Portal>
        <Toaster.Region>
          {({ toaster }: ToasterRegionInstance) =>
            toaster?.toasts.map((t: ToastType) => (
              <Toast.Root key={t.id} toast={t}>
                <Toast.Content>
                  <Toast.Icon match='success'>
                    <CheckOutlinedIcon />
                  </Toast.Icon>
                  <Toast.Icon match='error'>
                    <ClearOutlinedIcon />
                  </Toast.Icon>
                  <Toast.Icon match='warn'>
                    <WarningAmberOutlinedIcon />
                  </Toast.Icon>
                  <Toast.Icon match='info'>
                    <InfoOutlinedIcon />
                  </Toast.Icon>
                  <Toast.Message>
                    <Toast.Title />
                    <Toast.Description />
                  </Toast.Message>
                  <Toast.Close>
                    <CloseIcon />
                  </Toast.Close>
                </Toast.Content>
              </Toast.Root>
            ))
          }
        </Toaster.Region>
      </Toaster.Portal>
    </Toaster.Root>
  );
}
