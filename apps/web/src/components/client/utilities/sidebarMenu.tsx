'use client';
import { useRouter } from 'next/navigation';

import {
  Bell,
  Cog,
  Home,
  Inbox,
  Search,
  Sidebar as SidebarIcon,
  Users,
} from '@primeicons/react';
import NotificationsOutlinedIcon from '@mui/icons-material/NotificationsOutlined';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import CottageOutlinedIcon from '@mui/icons-material/CottageOutlined';
import MailOutlinedIcon from '@mui/icons-material/MailOutlined';
import AddOutlinedIcon from '@mui/icons-material/AddOutlined';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import ViewSidebarOutlinedIcon from '@mui/icons-material/ViewSidebarOutlined';
import ExitToAppOutlinedIcon from '@mui/icons-material/ExitToAppOutlined';
import GroupOutlinedIcon from '@mui/icons-material/GroupOutlined';
import FolderOutlinedIcon from '@mui/icons-material/FolderOutlined';
import ImageOutlinedIcon from '@mui/icons-material/ImageOutlined';
import VideoCameraBackOutlinedIcon from '@mui/icons-material/VideoCameraBackOutlined';
import LanguageOutlinedIcon from '@mui/icons-material/LanguageOutlined';
import AccountBalanceWalletOutlinedIcon from '@mui/icons-material/AccountBalanceWalletOutlined';
import AccountBalanceOutlinedIcon from '@mui/icons-material/AccountBalanceOutlined';
import ExpandMoreOutlinedIcon from '@mui/icons-material/ExpandMoreOutlined';
import { useIsMobile } from '@primereact/hooks';
import { Avatar } from '@primereact/ui/avatar';
import { Button } from '@primereact/ui/button';
import { Sidebar } from '@primereact/ui/sidebar';
import Link from 'next/link';
import { Icon } from '~/src/common/icon';
import { client, useSession } from '~/src/lib/auth-client';
import { usePageTitle } from '~/src/lib/page-title-context';
import { createAuthClient } from 'better-auth/client';

interface SideBarMenuResponsiveProps {
  children: React.ReactNode;
}

type MenuItem = {
  label: string;
  icon?: React.FC<any>;
  isActive?: boolean;
  href?: string;
  children?: MenuItem[];
};

type MenuGroup = {
  label: string;
  items: MenuItem[];
  siteAdmin?: boolean;
  roles?: string[];
};

// const menuGroups: MenuGroup[] = [
//   // ...other groups
//   {
//     label: 'System Setup',
//     adminOnly: true,
//     items: [ /* ... */ ],
//   },
// ];

const menuGroups: MenuGroup[] = [
  // {
  //   label: 'Files',
  //   items: [
  //     {
  //       label: 'Documents',
  //       icon: FolderOutlinedIcon,
  //       children: [
  //         {
  //           label: 'Work',
  //           children: [
  //             {
  //               label: 'Projects',
  //               children: [
  //                 { label: 'Q1 Report', isActive: true },
  //                 { label: 'Q2 Report' },
  //                 { label: 'Roadmap' },
  //               ],
  //             },
  //             { label: 'Invoices' },
  //             { label: 'Contracts' },
  //           ],
  //         },
  //         {
  //           label: 'Personal',
  //           children: [{ label: 'Recipes' }, { label: 'Travel' }],
  //         },
  //       ],
  //     },
  //   ],
  // },
  // {
  //   label: 'Media',
  //   items: [
  //     {
  //       label: 'Photos',
  //       icon: ImageOutlinedIcon,
  //       children: [{ label: '2024' }, { label: '2025' }],
  //     },
  //     {
  //       label: 'Videos',
  //       icon: VideoCameraBackOutlinedIcon,
  //       children: [{ label: 'Tutorials' }, { label: 'Recordings' }],
  //     },
  //   ],
  // },
  // {
  //   label: 'Bookmarks',
  //   items: [
  //     {
  //       label: 'Websites',
  //       icon: LanguageOutlinedIcon,
  //       children: [
  //         { label: 'Blog' },
  //         { label: 'Portfolio' },
  //         { label: 'Documentation' },
  //       ],
  //     },
  //   ],
  // },
  {
    label: 'Accounting',

    items: [
      {
        label: 'Funds',
        icon: AccountBalanceWalletOutlinedIcon,
        children: [
          {
            label: 'Master Data',
            children: [
              {
                label: 'New Fund',
                href: '/secure/orgUser/funds/masterdata/new',
              },
              { label: 'Edit Fund' },
              {
                label: 'Display Funds',
                href: '/secure/orgUser/funds/masterdata/display',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    label: 'System Setup',
    siteAdmin: true,
    items: [
      {
        label: 'Basic',
        children: [
          {
            label: 'Load countries',
            href: '/secure/siteAdmin/setup/basic/common/loadcountries',
          },
          {
            label: 'Load currencies',
            href: '/secure/siteAdmin/setup/basic/common/loadCurrencies',
          },
          {
            label: 'Manage Team roles',
            href: '/secure/siteAdmin/setup/basic/common/manageTeamRoles',
          },
        ],
      },
    ],
  },
  {
    label: 'User Management',
    roles: ['tenantAdmin'],
    items: [
      {
        label: 'Manage user',
        children: [
          {
            label: 'Invite User',
            href: '/secure/admin/user/inviteUser',
          },
        ],
      },
    ],
  },
  {
    label: 'Manage Authorisation',
    roles: ['tenantAdmin'],
    items: [
      {
        label: 'Manage Teams',
        href: '/secure/orgAdmin/manageTeams',
      },
    ],
  },
  {
    label: 'Set-up',
    roles: ['tenantAdmin'],
    items: [
      {
        label: 'Accounting',

        children: [
          {
            label: 'Chart of Accounts',
            children: [
              { label: 'New', href: '/secure/orgAdmin/accounting/coa/new' },
              {
                label: 'Update',
                href: '/secure/orgAdmin/accounting/coa/update',
              },
            ],
          },
        ],
      },
    ],
  },
];

// const siteAdminMenuGroup: MenuGroup = {
//   label: 'System Setup',
//   items: [],
// };

function renderMenuItems(items: MenuItem[]) {
  return items.map((item) =>
    item.children ? (
      <Sidebar.MenuItem
        key={item.label}
        collapsible
        defaultOpen={hasActiveChild(item)}
      >
        <Sidebar.MenuButton tooltip={item.label}>
          {item.icon && <item.icon />}
          <span>{item.label}</span>
          <ExpandMoreOutlinedIcon className='ml-auto transition-transform duration-200 [[data-open]>&]:rotate-180' />
        </Sidebar.MenuButton>
        <Sidebar.MenuSub>{renderMenuItems(item.children)}</Sidebar.MenuSub>
      </Sidebar.MenuItem>
    ) : (
      <Sidebar.MenuSubItem key={item.label}>
        <Sidebar.MenuSubButton asChild isActive={item.isActive}>
          <Link href={item.href ?? '#'}>
            <span>{item.label}</span>
          </Link>
        </Sidebar.MenuSubButton>
      </Sidebar.MenuSubItem>
    ),
  );
}

function hasActiveChild(item: MenuItem): boolean {
  if (item.isActive) return true;
  return item.children?.some(hasActiveChild) ?? false;
}

export default function SideBarMenuResponsive({
  children,
}: SideBarMenuResponsiveProps) {
  const isMobile = useIsMobile(1024);
  const { data: member, isPending: memberPending } = client.useActiveMember();
  const orgRoles = new Set(member?.role?.split(',') ?? []);

  const { data: session, isPending, error } = useSession();

  const globalRoles = new Set(session?.user?.role?.split(',') ?? []);

  // const canSee = (roles?: string[]) =>
  //   !roles || roles.some((r) => orgRoles.has(r));
  const isSiteAdmin = globalRoles.has('admin');
  const canSee = (g: MenuGroup) => {
    if (isSiteAdmin) return true; // site admins see everything (optional)
    if (g.siteAdmin) return false; // platform menu: only site admins
    return !g.roles || g.roles.some((r) => orgRoles.has(r));
  };

  const displayName = isPending
    ? '...'
    : session?.user
      ? `${session.user.firstName ?? ''} ${session.user.familyName ?? ''}`.trim() ||
        session.user.name
      : 'Guest';
  const firstName = isPending
    ? '...'
    : session?.user
      ? `${session.user.firstName ?? ''}`
      : 'Guest';
  const familyName = isPending
    ? '...'
    : session?.user
      ? `${session.user.familyName ?? ''}`
      : 'Guest';

  const initials = `${firstName.substring(0, 1)}${familyName.substring(0, 1)}`;

  const { title } = usePageTitle();

  //const visibleGroups = menuGroups.filter((g) => !g.adminOnly || isSiteAdmin);
  // If you later add other roles (e.g. 'accountant'), you can generalise the flag to roles?: string[] and filter with !g.roles || g.roles.includes(session?.user?.role ?? '').
  // const visibleGroups = menuGroups.filter(
  //   (g) => !g.roles || g.roles.includes(session?.user?.role ?? ''),
  // );
  const visibleGroups = menuGroups.filter(canSee);

  return (
    <div className='border border-surface-200 dark:border-surface-700 rounded-lg overflow-hidden'>
      <Sidebar.Layout className='min-h-192! relative!'>
        {isMobile && <Sidebar.Backdrop className='absolute!' />}
        <Sidebar.Root
          id='nested'
          collapsible={isMobile ? 'offcanvas' : 'icon'}
          overlay={isMobile}
          defaultOpen={!isMobile}
        >
          <Sidebar.Spacer />
          <Sidebar.Aside>
            <Sidebar.Panel>
              <Sidebar.Header>
                <Sidebar.Menu>
                  <Sidebar.MenuItem>
                    <Sidebar.MenuButton className='p-1!'>
                      {/* <div className='flex size-6 shrink-0 items-center justify-center rounded-md bg-linear-to-br from-emerald-500 to-teal-600 text-white text-xs font-bold leading-none'> */}
                      <div className='flex size-6 shrink-0 items-center justify-center rounded-md bg-linear-to-br from-primary to-primary-700 text-white text-xs font-bold leading-none'>
                        <Link href={'/'}>
                          <Icon
                            icon={HomeOutlinedIcon}
                            className='text-white'
                          />
                        </Link>
                      </div>
                      <Link href={'/secure/home'}>
                        <span className='font-semibold text-sm'>
                          Charitatis Accounting
                        </span>
                      </Link>
                    </Sidebar.MenuButton>
                  </Sidebar.MenuItem>
                </Sidebar.Menu>
              </Sidebar.Header>
              <Sidebar.Content>
                {visibleGroups.map((group) => (
                  <Sidebar.Group key={group.label}>
                    <Sidebar.GroupLabel>{group.label}</Sidebar.GroupLabel>
                    <Sidebar.GroupContent>
                      <Sidebar.Menu>
                        {renderMenuItems(group.items)}
                      </Sidebar.Menu>
                    </Sidebar.GroupContent>
                  </Sidebar.Group>
                ))}
              </Sidebar.Content>
              <Sidebar.Footer>
                <Sidebar.Menu>
                  <Sidebar.MenuItem>
                    <Sidebar.MenuButton tooltip={displayName} className='p-1!'>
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
        <Sidebar.Main>
          <header className='flex h-12 items-center gap-2 border-b border-surface-200 dark:border-surface-700 px-4'>
            <Sidebar.Trigger
              as={Button}
              severity='secondary'
              variant='text'
              size='small'
              iconOnly
            >
              <ViewSidebarOutlinedIcon />
            </Sidebar.Trigger>
            <span className='text-sm font-medium'>Charitatis Accounting</span>
          </header>
          <div className='flex-1 p-6'>
            <h1 className='text-2xl font-bold mb-4'>{title}</h1>
            <div>{children}</div>
          </div>
        </Sidebar.Main>
      </Sidebar.Layout>
    </div>
  );
}
