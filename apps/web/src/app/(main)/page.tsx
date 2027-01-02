'use client';
import { Check } from '@primeicons/react/check';
import InfoIcon from '@mui/icons-material/InfoOutlined';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import {
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  ChevronUp,
  Star,
  StarFill,
  Times,
} from '@primeicons/react';
import { Carousel } from '@primereact/ui/carousel';
import { Checkbox } from '@primereact/ui/checkbox';
import { CheckboxGroup } from '@primereact/ui/checkboxgroup';
import { Label } from '@primereact/ui/label';
import { RadioButton } from '@primereact/ui/radiobutton';
import { RadioButtonGroup } from '@primereact/ui/radiobuttongroup';
import { InputText } from '@primereact/ui/inputtext';
import { MeterGroup } from '@primereact/ui/metergroup';
import { Button } from '@primereact/ui/button';
import { ButtonGroup } from '@primereact/ui/buttongroup';
import { ToggleSwitch } from '@primereact/ui/toggleswitch';
import { ToggleButton } from '@primereact/ui/togglebutton';
import { ToggleButtonGroup } from '@primereact/ui/togglebuttongroup';
import { Tag } from '@primereact/ui/tag';
import { Slider } from '@primereact/ui/slider';
import { Rating } from '@primereact/ui/rating';
import { InputNumber } from '@primereact/ui/inputnumber';
import { InputOtp } from '@primereact/ui/inputotp';
import { Accordion } from '@primereact/ui/accordion';
import { Tabs } from '@primereact/ui/tabs';
import { Popover } from '@primereact/ui/popover';
import { Menu } from '@primereact/ui/menu';
import { Panel } from '@primereact/ui/panel';
import ThemeSwitcher from '~/src/components/theme-switcher';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

import { Dialog, DialogRootChangeEvent } from '@primereact/ui/dialog';

function useResponsiveSlidesPerPage() {
  const [slidesPerPage, setSlidesPerPage] = useState(1);

  useEffect(() => {
    const calc = () => {
      const w = window.innerWidth;
      if (w < 678) return 1; // iPhone SE (375px) and small phones
      if (w < 1021) return 2; // large phones / small tablets
      if (w < 1415) return 3; // tablets / small laptops
      return 4; // desktop / large monitors
    };
    const update = () => setSlidesPerPage(calc());
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return slidesPerPage;
}

function Slide({ children }: { children: React.ReactNode }) {
  return (
    <Carousel.Item>
      <div className='select-none size-80 shrink-0 relative flex flex-col items-center justify-center gap-5 rounded-lg border border-surface-200 dark:border-surface-800 bg-surface-50/75 dark:bg-surface-900/75 p-6'>
        {children}
      </div>
    </Carousel.Item>
  );
}

export default function Home() {
  console.log(`home src/app/(main)/page`);
  const router = useRouter();
  type DialogKey =
    | 'payables'
    | 'receivables'
    | 'grants'
    | 'vat'
    | 'multiOrg'
    | 'security'
    | 'settings';

  const [activeDialog, setActiveDialog] = useState<DialogKey | null>(null);

  const [payablesDialog, setPayablesDialog] = useState<boolean>(false);
  const [receivablesDialog, setReceivablesDialog] = useState<boolean>(false);
  const [grantsDialog, setGrantsDialog] = useState<boolean>(false);
  const [vatDialog, setVatDialog] = useState<boolean>(false);
  const [otherDialog, setOtherDialog] = useState<boolean>(false);
  const [accountsDialog, setAccountsDialog] = useState<boolean>(false);

  const openDialog = (key: DialogKey) => setActiveDialog(key);
  const closeDialog = () => setActiveDialog(null);

  interface InfoDialogProps {
    dialogKey: DialogKey;
    activeDialog: DialogKey | null;
    onClose: () => void;
    title: string;
    children: (title: string) => React.ReactNode;
  }

  interface InfoIconTriggerProps {
    dialogKey: DialogKey;
    onOpen: (key: DialogKey) => void;
    label: string;
    className?: string;
    title: string;
  }

  function InfoIconTrigger({
    dialogKey,
    onOpen,
    label,
    className,
  }: InfoIconTriggerProps) {
    const handleOpen = () => onOpen(dialogKey);

    return (
      <InfoIcon
        className={className}
        onClick={handleOpen}
        style={{ fontSize: '1.5rem', cursor: 'pointer' }}
        role='button'
        tabIndex={0}
        aria-label={`${label} info`}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleOpen()}
      />
    );
  }
  function InfoDialog({
    dialogKey,
    activeDialog,
    onClose,
    title,
    children,
  }: InfoDialogProps) {
    return (
      <Dialog.Root
        open={activeDialog === dialogKey}
        onOpenChange={(event: DialogRootChangeEvent) =>
          !event.value && onClose()
        }
      >
        <Dialog.Portal>
          <Dialog.Backdrop />
          <Dialog.Positioner>
            <Dialog.Popup style={{ width: '24rem' }}>
              <Dialog.Header>
                <Dialog.Title>{title}</Dialog.Title>
                <Dialog.HeaderActions>
                  <Dialog.Close
                    as={Button}
                    iconOnly
                    variant='text'
                    rounded
                    severity='secondary'
                  >
                    <Times />
                  </Dialog.Close>
                </Dialog.HeaderActions>
              </Dialog.Header>
              <Dialog.Content>{children(title)}</Dialog.Content>
              <Dialog.Footer>
                <Dialog.Close as={Button}>Close</Dialog.Close>
              </Dialog.Footer>
            </Dialog.Popup>
          </Dialog.Positioner>
        </Dialog.Portal>
      </Dialog.Root>
    );
  }

  const onPayablesClick = () => {
    setPayablesDialog(!payablesDialog);
  };
  const slidesPerPage = useResponsiveSlidesPerPage();
  return (
    <div className='flex items-center justify-center min-h-screen py-6 '>
      <main className='flex flex-col gap-6 w-full'>
        <div className='flex items-center justify-between px-6 max-w-md  mx-auto w-full'>
          {/* <Image
            className="dark:filter-[brightness(0)_invert(1)]"
            src="https://fqjltiegiezfetthbags.supabase.co/storage/v1/object/public/common.images/logo/primereact-logo.svg"
            alt="PrimeReact Logo"
            width={150}
            height={50}
          />
          <ThemeSwitcher /> */}
        </div>

        <div className='flex flex-col gap-2 px-6  max-w-md mx-auto w-full'>
          <h1 className='text-2xl font-semibold text-surface-900 dark:text-surface-0 text-balance'>
            {/* Rationem - Get started with PrimeReact */}
            Rationes Charitatis charity accounting Features
          </h1>
          {/* <p className="text-surface-500 dark:text-surface-400 text-pretty">
            A Next.js starter with Tailwind and dark mode. Edit{" "}
            <code className="text-surface-700 dark:text-surface-200">
              app/page.tsx
            </code>{" "}
            to begin.
          </p> */}
        </div>

        <Carousel.Root
          align='center'
          loop={true}
          slidesPerPage={slidesPerPage}
          autoPlay={{ delay: 3000 }}
          // autoSize
          className='relative w-full'
        >
          <Carousel.Content>
            {/* className="px-24" */}
            <Slide>
              <span className='text-primary-500'>
                Manage suppliers and staff expenses
                <InfoIconTrigger
                  dialogKey='payables'
                  onOpen={openDialog}
                  label='Payables'
                  className='ml-2'
                  title='Vendor Accounting highlights'
                />
              </span>
            </Slide>
            <Slide>
              <span className='text-primary-500'>
                Manage customers and their transactions
                <InfoIconTrigger
                  dialogKey='receivables'
                  onOpen={openDialog}
                  label='Payables'
                  className='ml-2'
                  title='Payables title'
                />
              </span>
            </Slide>
            <Slide>
              <span className='text-primary-500'>
                Manage Grants and restricted funds
                <InfoIconTrigger
                  dialogKey='grants'
                  onOpen={openDialog}
                  label='Grants and Restricted funds'
                  className='ml-2'
                  title='Grants title'
                />
              </span>
            </Slide>
            <Slide>
              <span className='text-primary-500'>
                VAT MTD - VAT returns and reporting
                <InfoIconTrigger
                  dialogKey='vat'
                  onOpen={openDialog}
                  label='VAT accounting'
                  className='ml-2'
                  title='VAT '
                />
              </span>
            </Slide>
            <Slide>
              <span className='text-primary-500'>
                Multiple organisations
                <InfoIconTrigger
                  dialogKey='multiOrg'
                  onOpen={openDialog}
                  label='Other'
                  className='ml-2'
                  title='Other'
                />
              </span>
            </Slide>
            <Slide>
              <span className='text-primary-500'>
                Security
                <InfoIconTrigger
                  dialogKey='security'
                  onOpen={openDialog}
                  label='Security'
                  className='ml-2'
                  title='Other'
                />
              </span>
            </Slide>
          </Carousel.Content>
          <div className='flex mt-4 gap-4'>
            <Carousel.Indicators />
            <div className='flex items-center justify-end gap-2 flex-1'>
              <Carousel.Prev className='w-9 h-9 flex items-center justify-center rounded-full border border-surface bg-surface-0 dark:bg-surface-800 text-surface-500 dark:text-surface-400 hover:opacity-75 cursor-pointer transition-opacity'>
                <ChevronLeftIcon className='text-lg'></ChevronLeftIcon>
              </Carousel.Prev>
              <Carousel.Next className='w-9 h-9 flex items-center justify-center rounded-full border border-surface bg-surface-0 dark:bg-surface-800 text-surface-500 dark:text-surface-400 hover:opacity-75 cursor-pointer transition-opacity'>
                <ChevronRightIcon className='text-lg'></ChevronRightIcon>
              </Carousel.Next>
            </div>
          </div>
        </Carousel.Root>

        {/* Payable dialog content */}
        <InfoDialog
          dialogKey='payables'
          activeDialog={activeDialog}
          onClose={closeDialog}
          title='Vendor Accounting highlights'
        >
          {(title) => (
            <Panel.Root className='max-w-xs mx-auto'>
              <Panel.Header>
                <Panel.Title>{title}</Panel.Title>
              </Panel.Header>
              <Panel.Content>
                <ul className='list-disc'>
                  <li>Manage supplier master records</li>
                  <li>List and sort supplier master records</li>
                  <li>Manage supplier invoices, credit notes, and payments</li>
                  <li>
                    Upload PDF of the supplier purchase order to the accounting
                    document
                  </li>
                  <li>Report on supplier balances</li>
                  <li>Paid and unpaid invoices</li>
                  <li>Payment history</li>
                  <li>Paying supplier</li>
                  <li>Upload staff expense claims</li>
                  <li>Paid Expense claims</li>
                  <li>Unpaid Expense claims </li>
                  <li>Expenses by staff member</li>
                </ul>
              </Panel.Content>
            </Panel.Root>
          )}
        </InfoDialog>

        {/* Receivable dialog content */}
        <InfoDialog
          dialogKey='receivables'
          activeDialog={activeDialog}
          onClose={closeDialog}
          title='Main Customer accounting features'
        >
          {(title) => (
            <Panel.Root className='max-w-xs mx-auto'>
              <Panel.Header>
                <Panel.Title>{title}</Panel.Title>
              </Panel.Header>
              <Panel.Content>
                <ul className='list-disc'>
                  <li>Manage customer master records</li>
                  <li>
                    Reporting on customer master records - includes listing and
                    sorting
                  </li>
                  <li>Manage customer invoices, credit notes, and payments</li>
                  <li>
                    Upload PDF copy of customer invoice and attach to the
                    accounting transaction
                  </li>
                  <li>
                    Upload and attach customer purchase order to their invoice
                  </li>
                  <li>Report on customer balances.</li>
                  <li>Paid and Unpaid invoice reports</li>
                  <li>Billing by fund</li>
                </ul>
              </Panel.Content>
            </Panel.Root>
          )}
        </InfoDialog>

        {/* Grant and Restricted Funds dialog content */}
        <InfoDialog
          dialogKey='grants'
          activeDialog={activeDialog}
          onClose={closeDialog}
          title='Grants and fund accounting'
        >
          {(title) => (
            <Panel.Root className='max-w-xs mx-auto'>
              <Panel.Header>
                <Panel.Title>{title}</Panel.Title>
              </Panel.Header>
              <Panel.Content>
                <ul className='list-disc'>
                  <li>Manage fund master records</li>
                  <li>
                    Categorise funds into unrestriced income, Restricted Income
                    Funds, Permanent Endowment, and Expendable Endowment
                  </li>
                  <li>Charity SORP accounting support</li>
                  <li>Reporting Income & Expenditure and balance by fund</li>
                  <li>
                    Generate fund performance reports including funds flow
                    statement
                  </li>
                </ul>
              </Panel.Content>
            </Panel.Root>
          )}
        </InfoDialog>

        {/* VAT MTD  dialog content */}
        <InfoDialog
          dialogKey='vat'
          activeDialog={activeDialog}
          onClose={closeDialog}
          title='VAT MTD - HMRC VAT returns and reporting'
        >
          {(title) => (
            <Panel.Root className='max-w-xs mx-auto'>
              <Panel.Header>
                <Panel.Title>{title}</Panel.Title>
              </Panel.Header>
              <Panel.Content>
                <ul className='list-disc'>
                  <li>VAT accounting</li>
                  <li>
                    HMRC MTD - Submit VAT reports online real-time updates
                  </li>
                  <li>VAT only transactions</li>
                  <li>VAT return history</li>
                  <li>Documents included in each return and category</li>
                </ul>
              </Panel.Content>
            </Panel.Root>
          )}
        </InfoDialog>

        {/* Multiple Organisations */}
        <InfoDialog
          dialogKey='multiOrg'
          activeDialog={activeDialog}
          onClose={closeDialog}
          title='Organisation features'
        >
          {(title) => (
            <Panel.Root className='max-w-xs mx-auto'>
              <Panel.Header>
                <Panel.Title>{title}</Panel.Title>
              </Panel.Header>
              <Panel.Content>
                <ul className='list-disc'>
                  <li>
                    Sole trader (natural person) or limited company
                    organisations
                  </li>
                  <li>
                    The free and basic tiers are restricted to a single
                    organistion
                  </li>
                  <li>Premium tiers support many organisations</li>
                </ul>
              </Panel.Content>
            </Panel.Root>
          )}
        </InfoDialog>

        {/* Security */}
        <InfoDialog
          dialogKey='security'
          activeDialog={activeDialog}
          onClose={closeDialog}
          title='Securing your data'
        >
          {(title) => (
            <Panel.Root className='max-w-xs mx-auto'>
              <Panel.Header>
                <Panel.Title>{title}</Panel.Title>
              </Panel.Header>
              <Panel.Content>
                <ul className='list-disc'>
                  <li>
                    Follows best security practices using modern authentication
                    methods:
                  </li>
                  <ul className='list-decimal '>
                    <li className='ml-5'> Email and password</li>
                    <li className='ml-5'>Magic Link</li>
                    <li className='ml-5'>
                      Other Oauth providers such as google
                    </li>
                    <li className='ml-5'> Passkey</li>
                    <li className='ml-5'>2 Factor authentication</li>
                  </ul>
                  <li>Credentials are not held on this site</li>
                  <li>
                    Role based authorisation so users only have access to the
                    features they need
                  </li>
                </ul>
              </Panel.Content>
            </Panel.Root>
          )}
        </InfoDialog>

        <div className='flex flex-wrap items-center gap-4 px-6 max-w-md  mx-auto w-full'>
          <Button
            as='a'
            href='/sign-in'
            target='_self'
            rounded
            className='flex-1 min-w-40'
            size='large'
          >
            Sign in or Sign up
          </Button>
        </div>
      </main>
    </div>
  );
}
