'use client';
import type { PaginatorRootChangeEvent } from '@primereact/ui/paginator';
import type { DataTablePaginationInstance } from '@primereact/ui/datatable';
import type { PaginatorPagesInstance } from '@primereact/ui/paginator';
import { Paginator } from '@primereact/ui/paginator';
import { TeamRoleDto, teamRoleNewType } from '~/src/dto/teamRole.dto';

import { useSetPageTitle } from '~/src/lib/helper/useSetPageTitle';
import { DataTable } from '@primereact/ui/datatable';
import type { DataTableSelectionEvent } from '@primereact/ui/datatable';
import { Button } from '@primereact/ui/button';
import { ChangeEvent, useState } from 'react';
import { Dialog, DialogRootChangeEvent } from '@primereact/ui/dialog';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
import DeleteIcon from '@mui/icons-material/Delete';
import KeyboardDoubleArrowRightIcon from '@mui/icons-material/KeyboardDoubleArrowRight';
import KeyboardDoubleArrowLeftIcon from '@mui/icons-material/KeyboardDoubleArrowLeft';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useFieldArray, Controller } from 'react-hook-form';
import {
  TeamRoleNewFormValues,
  teamRoleNewSchema,
} from '~/src/zodSchema/teamrole/teamrole.new.schema';
import { FloatLabel } from '@primereact/ui/floatlabel';
import { InputText } from '@primereact/ui/inputtext';
import { IftaLabel } from '@primereact/ui/iftalabel';
import { Label } from '@primereact/ui/label';
import { useClientQueries } from '@zenstackhq/tanstack-query/react';
import { schema } from '@rationes/db/schema-lite';
import { toast } from '@primereact/ui/toaster';
import { AppToaster } from '../../../utilities/AppToaster';
import { logError } from '~/src/lib/helper/logError';
import { toTeamRoleDto } from '../../../../../dto/teamRole.dto';
import { value } from '@primeuix/themes/aura-compat/knob';
import {
  teamRoleChangeSchema,
  TeamRoleChangeFormValues,
} from '~/src/zodSchema/teamrole/teamrolle.change.schema';

interface ManageTeamRolesProps {
  userId: string;
  teamRoles: TeamRoleDto[];
}

const placeholders = Array.from({ length: 6 }, (_, i) => ({
  id: `placeholder-${i}`,
}));

export default function ManageTeamRolesUI({
  userId,
  teamRoles,
}: ManageTeamRolesProps) {
  useSetPageTitle('Manage Team Roles');
  const TOAST_GROUP = 'manageTeamRole';
  const client = useClientQueries(schema);
  const updateTeamRole = client.teamRole.useUpdate();
  const deleteTeamRole = client.teamRole.useDelete();
  const createTeamRole = client.teamRole.useCreate({
    optimisticUpdate: true,
  });
  const [selectedRole, setSelectedRole] = useState<TeamRoleDto | null>(null);
  const [addDlgOpen, setAddDlgOpen] = useState<boolean>(false);
  const [changeDlgOpen, setChangeDlgOpen] = useState<boolean>(false);
  const [roles, setRole] = useState<TeamRoleDto[]>(teamRoles);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [selectionKeys, setSelectionKeys] = useState<Record<string, boolean>>(
    {},
  );

  const emptyTeamRole: TeamRoleNewFormValues = {
    description: '',
    roleName: '',
  };

  const emptyChangeTeamRole: TeamRoleDto = {
    id: '',
    description: '',
    roleName: '',
  };

  const errorMsgClass = 'w-full min-w-0 max-w-[55ch] wrap-break-word block';

  const {
    control,
    trigger,
    formState: { errors },
    handleSubmit,
    reset,
    setValues,
  } = useForm<TeamRoleNewFormValues>({
    resolver: zodResolver(teamRoleNewSchema),

    defaultValues: emptyTeamRole,
    mode: 'onChange',
    reValidateMode: 'onChange',
  });

  const {
    control: changeControl,
    trigger: changeTRigger,
    formState: { errors: changeErrors },
    handleSubmit: changeHandleSubmit,
    reset: changeReset,
    setValues: changeSetValues,
  } = useForm<TeamRoleChangeFormValues>({
    resolver: zodResolver(teamRoleChangeSchema),

    defaultValues: emptyChangeTeamRole,
    mode: 'onChange',
    reValidateMode: 'onChange',
  });

  const getFormErrorMessage = (name: string) => {
    return (
      errors[name as keyof TeamRoleNewFormValues] && (
        <small className='p-error'>
          {errors[name as keyof TeamRoleNewFormValues]?.message}
        </small>
      )
    );
  };

  const getChangeFormErrorMessage = (name: string) => {
    return (
      changeErrors[name as keyof TeamRoleChangeFormValues] && (
        <small className='p-error'>
          {changeErrors[name as keyof TeamRoleChangeFormValues]?.message}
        </small>
      )
    );
  };

  const onSubmitChangeTeamRole = async (data: TeamRoleChangeFormValues) => {
    const description = data.description.trimEnd();
    const roleName = data.roleName.trimEnd();
    console.log(
      `onSubmitChangeTeamRole called with ${JSON.stringify(data, null, 2)}`,
    );
    try {
      if (selectedRole) {
        const updated = await updateTeamRole.mutateAsync({
          where: { id: selectedRole.id },
          data: { description, roleName, updatedById: userId },
        });
        setRole((prev) =>
          prev.map((r) => (r.id === updated.id ? toTeamRoleDto(updated) : r)),
        );
        toast.success({
          title: 'Team Role Updated',
          description: `Updated ${updated.description}`,
          group: TOAST_GROUP,
        });
        onCloseChangeDlg();
      } else {
        toast.error({
          title: 'Could not save',
          description: 'No role selected',
          group: TOAST_GROUP,
        });
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unknown error';
      toast.error({
        title: 'Could not save',
        description: message,
        group: TOAST_GROUP,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const onSubmitNewTeamRole = async (teamRoleData: TeamRoleNewFormValues) => {
    console.log(
      `onSubmitNewTeamRole called with ${JSON.stringify(teamRoleData, null, 2)}`,
    );
    setIsLoading(true);
    try {
      const cleanedData = {
        description: teamRoleData.description.trimEnd(),
        roleName: teamRoleData.roleName.trimEnd(),
        createdById: userId,
      };
      console.log(`cleanedData ${JSON.stringify(cleanedData, null, 2)}`);
      const created = await createTeamRole.mutateAsync({
        data: cleanedData,
      });

      setRole((prev) => [...prev, toTeamRoleDto(created)]);
      reset(emptyTeamRole);

      setAddDlgOpen(false);
      toast.success({
        title: 'Team Role Created',
        description: `Created ${created.description} Team role`,
        group: TOAST_GROUP,
      });
    } catch (err: any) {
      const message = err instanceof Error ? err.message : 'Unknown error';
      // logError('Save Team role', err);
      console.log(`error messge ${JSON.stringify(message, null, 2)}`);
      toast.error({
        title: 'Could not save ',
        description: message,
        group: TOAST_GROUP,
      });
    } finally {
      setIsLoading(false);
    }
  };
  const onOpenAddDlg = () => {
    setAddDlgOpen(true);
  };

  const onCloseAddDlg = () => {
    reset(emptyTeamRole);
    setAddDlgOpen(false);
  };

  const onChangeDlg = () => {
    setSelectedRole(null);
    reset(emptyTeamRole);
    setChangeDlgOpen(true);
  };

  const onSelectionChange = (e: DataTableSelectionEvent) => {
    const v: unknown = e.value;
    let id: string | undefined;
    if (v && typeof v === 'object') {
      id = Object.keys(v).find((k) => (v as Record<string, boolean>)[k]); // key map
    }

    const role = roles.find((r) => r.id === id);

    if (!role) {
      setSelectionKeys({});
      return;
    }
    setSelectedRole(role);
    changeReset({
      id: role.id,
      description: role.description,
      roleName: role.roleName,
    });
    setChangeDlgOpen(true);
  };

  const onCloseChangeDlg = () => {
    reset(emptyTeamRole);
    setSelectedRole(null);
    setSelectionKeys({}); // so the same row can be selected again
    setChangeDlgOpen(false);
  };

  const onDeleteTeamRole = async () => {
    if (!selectedRole) return;
    if (!window.confirm(`Delete "${selectedRole.description}"?`)) return;
    setIsLoading(true);
    try {
      await deleteTeamRole.mutateAsync({ where: { id: selectedRole.id } });
      setRole((prev) => prev.filter((r) => r.id !== selectedRole.id));
      toast.success({
        title: 'Team Role Deleted',
        description: selectedRole.description,
        group: TOAST_GROUP,
      });
      onCloseChangeDlg();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unknown error';
      toast.error({
        title: 'Could not delete',
        description: message,
        group: TOAST_GROUP,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const renderDataTable = () => {
    return (
      <div>
        <div className='w-1/2'>
          <div className='flex flex-row-reverse'>
            <Button pt-root-onClick={onOpenAddDlg}>Add Team Role</Button>
          </div>
          <DataTable.Root
            size='small'
            stripedRows
            data={roles}
            paginator
            defaultRows={5}
            dataKey='id'
            selectionMode='single'
            selectionKeys={selectionKeys}
            onSelectionChange={onSelectionChange}
          >
            <DataTable.TableContainer>
              <DataTable.Table>
                <DataTable.THead>
                  <DataTable.THeadRow>
                    <DataTable.THeadCell className={'w-1/2'}>
                      <DataTable.THeadTitle>Description</DataTable.THeadTitle>
                    </DataTable.THeadCell>
                    <DataTable.THeadCell className={'w-1/2'}>
                      <DataTable.THeadTitle>Role</DataTable.THeadTitle>
                    </DataTable.THeadCell>
                  </DataTable.THeadRow>
                </DataTable.THead>
                <DataTable.TBody>
                  {({ item }: { item: any }) => {
                    const role = item as TeamRoleDto;
                    return (
                      <DataTable.Row key={role.id}>
                        <DataTable.Cell>{role.description}</DataTable.Cell>
                        <DataTable.Cell>{role.roleName}</DataTable.Cell>
                      </DataTable.Row>
                    );
                  }}
                </DataTable.TBody>
                <DataTable.EmptyTBody>
                  <DataTable.Row>
                    <DataTable.Cell colSpan={2}>
                      <div className='flex flex-col items-center justify-center gap-3 py-10 text-center'>
                        <div>
                          <p className='m-0 font-semibold text-surface-900 dark:text-surface-0'>
                            No Team Roles yet
                          </p>
                        </div>
                      </div>
                    </DataTable.Cell>
                  </DataTable.Row>
                </DataTable.EmptyTBody>
              </DataTable.Table>
            </DataTable.TableContainer>
            <DataTable.Pagination>
              {({
                page,
                rows,
                totalRecords,
                onPageChange,
              }: DataTablePaginationInstance) => (
                <Paginator.Root
                  className='py-3 px-3.5 border-t border-surface-200 dark:border-surface-700'
                  page={page + 1}
                  total={totalRecords}
                  itemsPerPage={rows}
                  onPageChange={(e: PaginatorRootChangeEvent) => {
                    if (e.originalEvent)
                      onPageChange(e.originalEvent, e.value - 1);
                  }}
                >
                  <Paginator.Content>
                    <Paginator.First>
                      <KeyboardDoubleArrowLeftIcon />
                    </Paginator.First>
                    <Paginator.Prev>
                      <KeyboardArrowLeftIcon />
                    </Paginator.Prev>
                    <Paginator.Pages>
                      {({ paginator }: PaginatorPagesInstance) =>
                        paginator?.pages.map((p, index) =>
                          p.type === 'page' ? (
                            <Paginator.Page key={index} value={p.value} />
                          ) : (
                            <Paginator.Ellipsis key={index}>
                              <MoreHorizIcon />
                            </Paginator.Ellipsis>
                          ),
                        )
                      }
                    </Paginator.Pages>
                    <Paginator.Next>
                      <KeyboardArrowRightIcon />
                    </Paginator.Next>
                    <Paginator.Last>
                      <KeyboardDoubleArrowRightIcon />
                    </Paginator.Last>
                  </Paginator.Content>
                </Paginator.Root>
              )}
            </DataTable.Pagination>
          </DataTable.Root>
        </div>
      </div>
    );
  };

  const renderChangeRoleDialog = () => (
    <Dialog.Root
      modal
      dismissable
      open={changeDlgOpen}
      onOpenChange={(e: DialogRootChangeEvent) => {
        setChangeDlgOpen(e.value ? e.value : false);
        if (!e.value) changeReset(emptyChangeTeamRole);
      }}
    >
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Popup style={{ width: '35rem' }}>
            <Dialog.Header>
              <Dialog.Title>Mange Team Role</Dialog.Title>
              <Dialog.HeaderActions>
                <Dialog.Close
                  as={Button}
                  iconOnly
                  variant='text'
                  rounded
                  severity='info'
                >
                  <CloseIcon />
                </Dialog.Close>
              </Dialog.HeaderActions>
            </Dialog.Header>
            <Dialog.Content>
              <div className='flex flex-col gap-6'>
                <span className='text-surface-500 dark:text-surface-400'>
                  Enter role details. Click outside the dialog to dismiss.
                </span>
                <form
                  className='space-y-6'
                  onSubmit={changeHandleSubmit(
                    onSubmitChangeTeamRole,
                    (errors) => console.warn('RHF errors:', errors),
                  )}
                >
                  <div className='flex flex-col gap-2'>
                    <Controller
                      name='description'
                      control={changeControl}
                      render={({ field, fieldState }) => (
                        <>
                          <div className='flex '>
                            <IftaLabel className='w-full'>
                              <InputText
                                id='description'
                                value={field.value}
                                onChange={(
                                  e: ChangeEvent<HTMLInputElement>,
                                ) => {
                                  field.onChange(e.target.value);
                                  trigger('description');
                                }}
                                invalid={fieldState.invalid}
                                className='w-full'
                              />
                              <Label htmlFor='description'>Description</Label>
                            </IftaLabel>
                          </div>
                          <div className={errorMsgClass}>
                            {getChangeFormErrorMessage(field.name)}
                          </div>
                        </>
                      )}
                    />
                  </div>

                  <div className='flex flex-col gap-2'>
                    <Controller
                      name='roleName'
                      control={changeControl}
                      render={({ field, fieldState }) => (
                        <>
                          <div className='flex '>
                            <IftaLabel className='w-full'>
                              <InputText
                                id='roleName'
                                value={field.value}
                                onChange={(
                                  e: ChangeEvent<HTMLInputElement>,
                                ) => {
                                  field.onChange(e.target.value);
                                  trigger('roleName');
                                }}
                                invalid={fieldState.invalid}
                                className='w-full'
                              />
                              <Label htmlFor='roleName'>Role Name</Label>
                            </IftaLabel>
                          </div>
                          <div className={errorMsgClass}>
                            {/* {getFormErrorMessage(field.name)} */}
                            {getChangeFormErrorMessage(field.name)}
                          </div>
                        </>
                      )}
                    />
                  </div>

                  {/* Change buttons */}
                  <div className='flex justify-between'>
                    <Button
                      type='submit'
                      pt-root-aria-disabled={isLoading}
                      variant='outlined'
                      severity='success'
                    >
                      Save
                      <CheckIcon />
                    </Button>
                    <Button
                      type='button'
                      variant='outlined'
                      pt-root-onClick={onDeleteTeamRole}
                      disabled={isLoading}
                      severity='danger'
                    >
                      Delete
                      <DeleteIcon />
                    </Button>

                    <Button
                      type='button'
                      variant='outlined'
                      pt-root-onClick={onCloseChangeDlg}
                      severity='info'
                    >
                      Close
                      <CloseIcon />
                    </Button>
                  </div>
                </form>
              </div>
            </Dialog.Content>
          </Dialog.Popup>
        </Dialog.Positioner>
      </Dialog.Portal>
    </Dialog.Root>
  );

  const renderNewRoleDialog = () => (
    <Dialog.Root
      modal
      dismissable
      open={addDlgOpen}
      onOpenChange={(e: DialogRootChangeEvent) => {
        setAddDlgOpen(e.value ? e.value : false);
        if (!e.value) reset(emptyTeamRole);
      }}
    >
      {/* <Dialog.Trigger as={Button}>Add Team Role</Dialog.Trigger> */}
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Popup style={{ width: '35rem' }}>
            <Dialog.Header>
              <Dialog.Title>New Team Role</Dialog.Title>
              <Dialog.HeaderActions>
                <Dialog.Close
                  as={Button}
                  iconOnly
                  variant='text'
                  rounded
                  severity='secondary'
                >
                  <CloseIcon />
                </Dialog.Close>
              </Dialog.HeaderActions>
            </Dialog.Header>
            <Dialog.Content>
              <div className='flex flex-col gap-6'>
                <span className='text-surface-500 dark:text-surface-400'>
                  Enter role details. Click outside the dialog to dismiss.
                </span>
                <form
                  className='space-y-6'
                  onSubmit={handleSubmit(onSubmitNewTeamRole, (errors) =>
                    console.warn('RHF errors:', errors),
                  )}
                >
                  <div className='flex flex-col gap-2'>
                    <Controller
                      name='description'
                      control={control}
                      render={({ field, fieldState }) => (
                        <>
                          <div className='flex '>
                            <IftaLabel className='w-full'>
                              <InputText
                                id='description'
                                value={field.value}
                                onChange={(
                                  e: ChangeEvent<HTMLInputElement>,
                                ) => {
                                  field.onChange(e.target.value);
                                  trigger('description');
                                }}
                                invalid={fieldState.invalid}
                                className='w-full'
                              />
                              <Label htmlFor='description'>Description</Label>
                            </IftaLabel>
                          </div>
                          <div className={errorMsgClass}>
                            {/* {getFormErrorMessage(field.name)} */}
                            {getFormErrorMessage(field.name)}
                          </div>
                        </>
                      )}
                    />
                  </div>

                  <div className='flex flex-col gap-2'>
                    <Controller
                      name='roleName'
                      control={control}
                      render={({ field, fieldState }) => (
                        <>
                          <div className='flex '>
                            <IftaLabel className='w-full'>
                              <InputText
                                id='roleName'
                                value={field.value}
                                onChange={(
                                  e: ChangeEvent<HTMLInputElement>,
                                ) => {
                                  field.onChange(e.target.value);
                                  trigger('roleName');
                                }}
                                invalid={fieldState.invalid}
                                className='w-full'
                              />
                              <Label htmlFor='roleName'>Role Name</Label>
                            </IftaLabel>
                          </div>
                          <div className={errorMsgClass}>
                            {/* {getFormErrorMessage(field.name)} */}
                            {getFormErrorMessage(field.name)}
                          </div>
                        </>
                      )}
                    />
                  </div>

                  {/* Button block */}
                  <div className='flex justify-between'>
                    <Button
                      type='submit'
                      pt-root-aria-disabled={isLoading}
                      variant='outlined'
                      severity='success'
                    >
                      Save
                      <CheckIcon />
                    </Button>
                    <Button
                      type='button'
                      variant='outlined'
                      pt-root-onClick={onCloseAddDlg}
                      severity='info'
                    >
                      Close
                      <CloseIcon />
                    </Button>
                  </div>
                </form>
              </div>
            </Dialog.Content>
          </Dialog.Popup>
        </Dialog.Positioner>
      </Dialog.Portal>
    </Dialog.Root>
  );
  return (
    <>
      <AppToaster group={TOAST_GROUP} />

      {renderNewRoleDialog()}
      {renderChangeRoleDialog()}
      {renderDataTable()}
    </>
  );
}
