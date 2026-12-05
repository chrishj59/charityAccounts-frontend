'use client';

import {
  BookOpen,
  ChevronDown,
  Landmark,
  PanelLeft,
  Settings,
  Wallet,
  type LucideIcon,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSyncExternalStore } from 'react';
import { Avatar } from '@primereact/ui/avatar';
import { Button } from '@primereact/ui/button';
import { Sidebar } from '@primereact/ui/sidebar';
import { client, useSession } from '~/src/lib/auth-client';

type MenuItem = {
  label: string;
  icon?: LucideIcon;
  href?: string;
  children?: MenuItem[];
};

type MenuGroup = {
  label: string;
  items: MenuItem[];
  siteAdmin?: boolean;
  roles?: string[];
};

const menuGroups: MenuGroup[] = [
  {
    label: 'Accounting',
    items: [
      {
        label: 'Funds',
        icon: Wallet,
        children: [
          {
            label: 'Master Data',
            children: [
              { label: 'Create Fund', href: '/secure/funds/masterdata/create' },
              { label: 'Edit Fund', href: '/secure/funds/masterdata/edit' },
              { label: 'List Funds', href: '/secure/funds/masterdata/list' },
            ],
          },
        ],
      },
      {
        label: 'Receivable',
        icon: Landmark,
        children: [
          { label: 'Create Account', href: '/secure/ar/account/create' },
          { label: 'Invoice', href: '/secure/invoice' },
        ],
      },
    ],
  },
  {
    label: 'Set up',
    items: [
      {
        label: 'Company',
        icon: Settings,
        children: [
          {
            label: 'Create',
            href: '/secure/set-up/basic/company/company-create',
          },
          {
            label: 'Update',
            href: '/secure/set-up/basic/company/company-update',
          },
          {
            label: 'Company Group',
            children: [
              {
                label: 'Create',
                href: '/secure/set-up/basic/company/company-group/comp-group-create',
              },
              {
                label: 'Manage',
                href: '/secure/set-up/basic/company/company-group/comp-group-manage',
              },
            ],
          },
        ],
      },
      {
        label: 'Chart of Accounts',
        icon: BookOpen,
        children: [
          { label: 'Create', href: '/secure/set-up/basic/coa/coa-create' },
          { label: 'Manage', href: '/secure/set-up/basic/coa/coa-manage' },
        ],
      },
    ],
  },
  {
    label: 'System Setup',
    siteAdmin: true,
    items: [
      {
        label: 'Global',
        children: [
          {
            label: 'Fiscal Period Rule',
            href: '/secure/set-up/basic/fiscalPeriodRule',
          },
          {
            label: 'Load currencies',
            href: '/secure/set-up/basic/common/uploadCurrency',
          },
          {
            label: 'Load countries',
            href: '/secure/set-up/basic/common/uploadCountryIso3166',
          },
        ],
      },
    ],
  },
];

function useIsMobile(breakpoint = 1024) {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(`(max-width: ${breakpoint - 1}px)`);
      mq.addEventListener('change', cb);
      return () => mq.removeEventListener('change', cb);
    },
    () => window.matchMedia(`(max-width: ${breakpoint - 1}px)`).matches,
    () => false,
  );
}

function hasActiveChild(item: MenuItem, pathname: string): boolean {
  if (item.href === pathname) return true;
  return item.children?.some((c) => hasActiveChild(c, pathname)) ?? false;
}

function renderMenuItems(items: MenuItem[], pathname: string) {
  return items.map((item) =>
    item.children ? (
      <Sidebar.MenuItem
        key={item.label}
        collapsible
        defaultOpen={hasActiveChild(item, pathname)}
      >
        <Sidebar.MenuButton title={item.label}>
          {item.icon && <item.icon className='size-4' />}
          <span>{item.label}</span>
          <ChevronDown className='ml-auto size-4 transition-transform duration-200 [[data-open]>&]:rotate-180' />
        </Sidebar.MenuButton>
        <Sidebar.MenuSub>
          {renderMenuItems(item.children, pathname)}
        </Sidebar.MenuSub>
      </Sidebar.MenuItem>
    ) : (
      <Sidebar.MenuSubItem key={item.label}>
        <Sidebar.MenuSubButton
          as={Link}
          href={item.href ?? '#'}
          isActive={item.href === pathname}
        >
          <span>{item.label}</span>
        </Sidebar.MenuSubButton>
      </Sidebar.MenuSubItem>
    ),
  );
}

export default function SidebarMenu({
  children,
}: {
  children: React.ReactNode;
}) {
  const isMobile = useIsMobile(1024);
  const pathname = usePathname();
  const { data: session, isPending } = useSession();
  const { data: member } = client.useActiveMember();

  const orgRoles = new Set(member?.role?.split(',') ?? []);
  const globalRoles = new Set(session?.user?.role?.split(',') ?? []);
  const isSiteAdmin = globalRoles.has('admin');

  const canSee = (g: MenuGroup) => {
    if (isSiteAdmin) return true;
    if (g.siteAdmin) return false;
    return !g.roles || g.roles.some((r) => orgRoles.has(r));
  };

  const firstName = session?.user?.firstName ?? '';
  const familyName = session?.user?.familyName ?? '';
  const displayName = isPending
    ? '...'
    : `${firstName} ${familyName}`.trim() || session?.user?.name || 'Guest';
  const initials =
    `${firstName.charAt(0)}${familyName.charAt(0)}`.toUpperCase() ||
    displayName.charAt(0).toUpperCase();

  return (
    <div className='mx-3 mt-3 overflow-hidden rounded-lg border border-surface-200 dark:border-surface-700'>
      <Sidebar.Layout className='relative! h-[calc(100vh-11rem)]'>
        {isMobile && <Sidebar.Backdrop className='absolute!' />}
        <Sidebar.Root
          id='main-nav'
          collapsible={isMobile ? 'offcanvas' : 'icon'}
          overlay={isMobile}
          defaultOpen={!isMobile}
        >
          <Sidebar.Spacer />
          <Sidebar.Aside className='h-full!'>
            <Sidebar.Panel className='h-full!'>
              <Sidebar.Header>
                <Sidebar.Menu>
                  <Sidebar.MenuItem>
                    <Sidebar.MenuButton
                      as={Link}
                      href='/secure'
                      className='p-1!'
                    >
                      <span className='font-semibold text-sm'>
                        Charitatis Accounting
                      </span>
                    </Sidebar.MenuButton>
                  </Sidebar.MenuItem>
                </Sidebar.Menu>
              </Sidebar.Header>
              <Sidebar.Content>
                {menuGroups.filter(canSee).map((group) => (
                  <Sidebar.Group key={group.label}>
                    <Sidebar.GroupLabel>{group.label}</Sidebar.GroupLabel>
                    <Sidebar.GroupContent>
                      <Sidebar.Menu>
                        {renderMenuItems(group.items, pathname)}
                      </Sidebar.Menu>
                    </Sidebar.GroupContent>
                  </Sidebar.Group>
                ))}
              </Sidebar.Content>
              <Sidebar.Footer>
                <Sidebar.Menu>
                  <Sidebar.MenuItem>
                    <Sidebar.MenuButton title={displayName} className='p-1!'>
                      <Avatar.Root
                        className='size-6! shrink-0! text-xs!'
                        shape='circle'
                      >
                        <Avatar.Fallback>{initials}</Avatar.Fallback>
                      </Avatar.Root>
                      <span>{displayName}</span>
                    </Sidebar.MenuButton>
                  </Sidebar.MenuItem>
                </Sidebar.Menu>
              </Sidebar.Footer>
              <Sidebar.Rail />
            </Sidebar.Panel>
          </Sidebar.Aside>
        </Sidebar.Root>
        <Sidebar.Main className='h-full overflow-y-auto'>
          <header className='flex h-12 items-center gap-2 border-b border-surface-200 px-4 dark:border-surface-700'>
            <Sidebar.Trigger
              as={Button}
              target='main-nav'
              severity='secondary'
              variant='text'
              size='small'
              iconOnly
            >
              <PanelLeft className='size-4' />
            </Sidebar.Trigger>
          </header>
          <div className='flex-1 p-6'>{children}</div>
        </Sidebar.Main>
      </Sidebar.Layout>
    </div>
  );
}
