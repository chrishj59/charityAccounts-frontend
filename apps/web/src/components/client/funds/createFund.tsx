'use client';
import { format } from 'date-fns';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Controller,
  FieldError,
  useForm,
  useWatch,
  type Resolver,
} from 'react-hook-form';
import {
  Stepper,
  StepperPanelInstance,
  StepperRootInstance,
} from '@primereact/ui/stepper';
import { useClientQueries } from '@zenstackhq/tanstack-query/react';
import { schema as zenstackSchema } from '@rationes/db/schema-lite';
import { toast } from '@primereact/ui/toaster';
import { AppToaster } from '../utilities/AppToaster';
import { ChangeEvent, useEffect, useMemo, useRef, useState } from 'react';
import { useMediaQuery } from '~/src/lib/hooks/useMediaQuery';

import {
  DatePicker,
  type DatePickerRootProps,
  type DatePickerRootValueChangeEvent,
} from '@primereact/ui/datepicker';

import { ToggleSwitchRootChangeEvent } from '@primereact/ui/toggleswitch';
import { ToggleSwitch } from '@primereact/ui/toggleswitch';
import {
  Accordion,
  type AccordionRootValueChangeEvent,
} from '@primereact/ui/accordion';
import { RadioButton } from '@primereact/ui/radiobutton';
import {
  RadioButtonGroup,
  type RadioButtonGroupValueChangeEvent,
} from '@primereact/ui/radiobuttongroup';

import { IftaLabel } from '@primereact/ui/iftalabel';
import { InputText } from '@primereact/ui/inputtext';
import { Label } from '@primereact/ui/label';
import { Select, SelectValueChangeEvent } from '@primereact/ui/select';
import { FloatLabel } from '@primereact/ui/floatlabel';
import { Textarea } from '@primereact/ui/textarea';
import { fundTypeList } from '~/src/constants/fundTypeList';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import CloseIcon from '@mui/icons-material/Close';
import ChevronLeftOutlinedIcon from '@mui/icons-material/ChevronLeftOutlined';
import ChevronRightOutlinedIcon from '@mui/icons-material/ChevronRightOutlined';
import SaveOutlinedIcon from '@mui/icons-material/SaveOutlined';
import { UserNameUI } from '~/src/types/ui-types/user';
import { Button } from '@primereact/ui/button';
import { useSetPageTitle } from '~/src/lib/helper/useSetPageTitle';
import ArrowForwardOutlinedIcon from '@mui/icons-material/ArrowForwardOutlined';
import ArrowBackOutlinedIcon from '@mui/icons-material/ArrowBackOutlined';

// import {
//   buildFundSchema,
//   StepKey,
//   stepsForFundType,
//   stepValidators,
// } from '~/src/zodSchema/fundNew/fundNew.schema';
import {
  fundDesignatedNewIF,
  fundExpendableNewIF,
  fundIncomeNewIF,
  fundPermanentNewIF,
  generalFundNewIF,
} from '~/src/dto/fundNew.dto';
import { currSelectDto } from '~/src/dto/currency.dto';

import { logError } from '~/src/lib/helper/logError';
import {
  buildFundSchema,
  fundNewDefaults,
  stepFundNewFields,
  stepsForFundType,
  stepValidators,
  type fundNewFullValues,
  type StepKey,
} from '~/src/zodSchema/fundNew/fundNew.rules';

interface props {
  userId: string;
  orgId: string;
  tomorrow: Date;
  currencies: currSelectDto[];
  userNames: UserNameUI[];
}

type StepDef = {
  value: string;
  title: string;
  content: (instance: StepperPanelInstance) => React.ReactNode;
};

export default function CreateFundUI({
  userId,
  orgId,
  tomorrow,
  userNames,
  currencies,
}: props) {
  useSetPageTitle('Create Fund');
  const TOAST_GROUP = 'new_fund';
  const client = useClientQueries(zenstackSchema);

  const isNarrow = useMediaQuery('(max-width: 956px)');
  const [activeStep, setActiveStep] = useState<StepKey>('1');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const fieldWrapperClass = 'flex flex-col md:gap-2 min-w-0 max-w-[55ch]';
  const fieldWrapperClassSpan2 =
    'flex flex-col md:col-span-2 md:col-6 md:gap-2 min-w-0 max-w-[55ch]';
  const [selectedAccordian, setSelectedAccordian] = useState<string>('1');
  const activeStepRef = useRef(activeStep);

  activeStepRef.current = activeStep;
  const resolver = useMemo<Resolver<fundNewFullValues>>(
    () => (values, context, options) => {
      const step = activeStepRef.current as StepKey;
      const schema =
        step === '4' ? buildFundSchema(values.fundType) : stepValidators[step];
      return zodResolver(schema as any)(values, context, options) as any;
    },
    [],
  );

  const fmtDate = (d?: Date | null) => (d ? format(d, 'dd/MM/yyyy') : '');
  const {
    control,
    handleSubmit,
    trigger,
    setValue,
    reset,
    getValues,
    clearErrors,
    setError,
    formState: { errors },
  } = useForm<fundNewFullValues>({
    resolver,
    defaultValues: fundNewDefaults(),
    mode: 'onSubmit',
    reValidateMode: 'onChange',
  });

  const resetWizard = () => {
    reset(fundNewDefaults());
    setActiveStep('1');
  };
  const steps: StepDef[] = [
    {
      value: '1',
      title: 'General',
      content: (instance) => renderGeneralFundContent(instance.stepper),
    },
    {
      value: '2',
      title: 'Restricted',
      content: (instance) => renderRestrictedFundContent(instance.stepper),
    },
    {
      value: '3',
      title: 'Destignated',
      content: (instance) => renderDestignatedFundContent(instance.stepper),
    },
    {
      value: '4',
      title: 'Review',
      content: (instance) => renderFundReviewContent(instance.stepper),
    },
  ];

  const fundType = useWatch({ control, name: 'fundType' });
  const v = useWatch({ control });
  const renderReadOnly = (id: string, label: string, value?: string | null) => (
    <IftaLabel className='w-full'>
      <InputText
        id={id}
        value={value ?? ''}
        pt-root-disabled
        pt-root-aria-disabled
        className='w-full'
      />
      <Label htmlFor={id}>{label}</Label>
    </IftaLabel>
  );

  const visible = useMemo(() => stepsForFundType(fundType), [fundType]);
  const visibleSteps = steps.filter((s) =>
    visible.includes(s.value as StepKey),
  );

  const go = (dir: 1 | -1) => {
    const next = visible[visible.indexOf(activeStep) + dir];
    if (next) setActiveStep(next);
  };

  const errorMsgClass = 'w-full min-w-0 max-w-[55ch] wrap-break-word block';

  const getFormErrorMessage = (error: FieldError | undefined) => {
    if (!error?.message) return null;

    return (
      <small className='p-error w-full min-w-0 max-w-[55ch] wrap-break-word'>
        {error.message}
      </small>
    );
  };

  const createGeneral = client.generalFund.useCreate();
  const createDesignated = client.designatedFund.useCreate();
  const createIncome = client.incomeFund.useCreate();
  const createPermanent = client.endownmentPermanent.useCreate();
  const createExpendable = client.endownmentExpendable.useCreate();

  const handleNext = async () => {
    if (await trigger(stepFundNewFields[activeStep])) go(1);
  };

  const handleBack = () => go(-1);

  const onFinalSubmit = async (fundData: fundNewFullValues): Promise<void> => {
    const formEntries = getValues();

    setIsLoading(true);

    const gbCurr = currencies[0];
    switch (fundData.fundType) {
      case 'General':
        try {
          const payload: generalFundNewIF = {
            fundName: formEntries.fundName,
            organizationId: orgId,
            createdById: userId,
            managedById: userId,
            currencyCode: gbCurr.alphabeticCode,
            currencyId: gbCurr.id,
          };
          const created = await createGeneral.mutateAsync({ data: payload });

          toast.success({
            title: 'General Fund Created',
            description: `Fund name ${created.fundName} `,
            group: TOAST_GROUP,
          });
          resetWizard();
        } catch (err) {
          logError('Error creating General Fund:', err);
          const message = err instanceof Error ? err.message : 'Unknown error';
          toast.error({
            title: 'Could not save Genearal Fund',
            description: message,
            group: TOAST_GROUP,
          });
        } finally {
          setIsLoading(false);
        }
        break;
      case 'Designated':
        try {
          const payload = {
            fundName: formEntries.fundName,
            organizationId: orgId,
            createdById: userId,
            managedById: userId,
            currencyCode: gbCurr.alphabeticCode,
            currencyId: gbCurr.id,
            reviewDate: formEntries.reviewDate,
            designatedDate: formEntries.designatedDate
              ? formEntries.designatedDate
              : new Date(),
            projectEndDate: formEntries.projectEndDate,
            // donorReviewDate: formEntries.donorReviewDate,
            returnSurplus: formEntries.returnSurplus,
            designatedById: formEntries.designatedById,
            designatedMeeting: formEntries.designatedMeeting,
            restrictedType: formEntries.fundType,
          };
          const created = await createDesignated.mutateAsync({ data: payload });

          toast.success({
            title: 'Created Designated Fund ',
            description: `Fund Name: ${created.fundName} `,
            group: TOAST_GROUP,
          });
          resetWizard();
        } catch (err) {
          logError('Error creating Designated Fund:', err);
          const info = (err as any)?.info;
          const detail = info?.error?.message ?? info?.message;
          console.error(
            'create failed',
            (err as any)?.status,
            JSON.stringify(info, null, 2),
          );

          const message = err instanceof Error ? err.message : 'Unknown error';
          toast.error({
            title: 'Could not save designated fund',
            description: message,
            group: TOAST_GROUP,
          });
        } finally {
          setIsLoading(false);
        }
        break;
      case 'Income':
        try {
          const payload = {
            fundName: formEntries.fundName,
            organizationId: orgId,
            createdById: userId,
            managedById: userId,
            reviewDate: formEntries.reviewDate
              ? formEntries.reviewDate
              : new Date(),
            currencyCode: gbCurr.alphabeticCode,
            currencyId: gbCurr.id,
            projectEndDate: formEntries.projectEndDate,
            donorName: formEntries.donorName,
            donorReviewDate: formEntries.donorReviewDate,
            returnSurplus: formEntries.returnSurplus,
            restrictedType: formEntries.fundType,
          };
          const created = await createIncome.mutateAsync({ data: payload });

          toast.success({
            title: 'Created Income Fund ',
            description: `Fund Name: ${created.fundName} `,
            group: TOAST_GROUP,
          });
          resetWizard();
        } catch (err) {
          const message = err instanceof Error ? err.message : 'Unknown error';
          toast.error({
            title: 'Could not save Income Fund',
            description: message,
            group: TOAST_GROUP,
          });
        } finally {
          setIsLoading(false);
        }
        break;
      case 'Expendable':
        try {
          const payload = {
            fundName: formEntries.fundName,
            organizationId: orgId,
            createdById: userId,
            managedById: userId,
            currencyCode: gbCurr.alphabeticCode,
            currencyId: gbCurr.id,
            reviewDate: formEntries.reviewDate
              ? formEntries.reviewDate
              : new Date(),
            projectEndDate: formEntries.projectEndDate,
            donorName: formEntries.donorName,
            donorReviewDate: formEntries.donorReviewDate,
            returnSurplus: formEntries.returnSurplus,
            restrictedType: formEntries.fundType,
          };

          const created = await createExpendable.mutateAsync({ data: payload });
          toast.success({
            title: 'Created Endownment Expendable Fund ',
            description: `Fund Name: ${created.fundName} `,
            group: TOAST_GROUP,
          });
          resetWizard();
        } catch (err) {
          const message = err instanceof Error ? err.message : 'Unknown error';
          toast.error({
            title: 'Could not save Endownment Expendable',
            description: message,
            group: TOAST_GROUP,
          });
        } finally {
          setIsLoading(false);
        }
        break;
      case 'Permanent':
        try {
          const payload = {
            fundName: formEntries.fundName,
            organizationId: orgId,
            createdById: userId,
            managedById: userId,
            currencyCode: gbCurr.alphabeticCode,
            currencyId: gbCurr.id,
            reviewDate: formEntries.reviewDate,
            // ? formEntries.reviewDate
            // : new Date(),
            projectEndDate: formEntries.projectEndDate,
            donorName: formEntries.donorName,
            donorReviewDate: formEntries.donorReviewDate,
            returnSurplus: formEntries.returnSurplus,
            restrictedType: formEntries.fundType,
          };
          const created = await createPermanent.mutateAsync({ data: payload });
          toast.success({
            title: 'Created Endownment Permanent Fund ',
            description: `Fund Name: ${created.fundName} `,
            group: TOAST_GROUP,
          });
          resetWizard();
        } catch (err) {
          const message = err instanceof Error ? err.message : 'Unknown error';
          toast.error({
            title: 'Could not save Endownment Permanent Fund',
            description: message,
            group: TOAST_GROUP,
          });
        } finally {
          setIsLoading(false);
        }
    }
  };

  const renderGeneralFundContent = (
    stepper: StepperRootInstance | null | undefined,
  ) => {
    return (
      <>
        <div className='flex flex-col gap-4 '>
          <div className='border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium '>
            <div className='grid grid-cols-1 md:grid-cols-2 md:gap-4 w-full  mx-auto min-w-0'>
              {/* Row 1: Fund Name, Fund Type */}

              {/* Fund Name */}
              <div className={fieldWrapperClass}>
                <Controller
                  name='fundName'
                  control={control}
                  render={({ field, fieldState }) => (
                    <>
                      <div className='flex '>
                        <IftaLabel className='w-full'>
                          <InputText
                            id='fundName'
                            value={field.value}
                            onChange={(e: ChangeEvent<HTMLInputElement>) => {
                              field.onChange(e.target.value);
                              trigger('fundName');
                            }}
                            invalid={fieldState.invalid}
                            className='w-full'
                          />
                          <Label htmlFor='fundName'>Fund</Label>
                        </IftaLabel>
                      </div>
                      <div className={errorMsgClass}>
                        {getFormErrorMessage(fieldState.error)}
                      </div>
                    </>
                  )}
                />
              </div>

              {/* Fund Type  select */}
              <div className={fieldWrapperClass}>
                <Controller
                  name='fundType'
                  control={control}
                  render={({ field, fieldState }) => (
                    <>
                      <div className='flex flex-col gap-1 '>
                        <IftaLabel className='w-full'>
                          <Select.Root
                            id={field.name}
                            value={field.value}
                            onBlur={field.onBlur}
                            onValueChange={(e: SelectValueChangeEvent) => {
                              field.onChange(e.value);
                              trigger('fundType');
                            }}
                            options={fundTypeList}
                            optionLabel='label'
                            optionValue='value'
                            invalid={fieldState.invalid}
                            className='w-full'
                          >
                            <Select.Trigger
                              type='button'
                              className='w-full min-w-0'
                            >
                              <Select.Value
                                placeholder='Select a Fund type'
                                className='truncate'
                              />
                              <Select.Indicator>
                                <ExpandMoreIcon />
                              </Select.Indicator>
                              <Select.Clear type='button'>
                                <CloseIcon />
                              </Select.Clear>
                            </Select.Trigger>
                            <Select.Portal>
                              <Select.Positioner>
                                <Select.Popup>
                                  <Select.List />
                                </Select.Popup>
                              </Select.Positioner>
                            </Select.Portal>
                          </Select.Root>
                          <Label htmlFor='fundType'>Fund type</Label>
                        </IftaLabel>
                      </div>
                      <div className='w-full min-w-0 max-w-[55ch] wrap-break-word'>
                        {getFormErrorMessage(fieldState.error)}
                      </div>
                    </>
                  )}
                />
              </div>

              {/* Row 2: Donar name only*/}
              <div className={fieldWrapperClassSpan2}>
                <Controller
                  name='donorName'
                  control={control}
                  render={({ field, fieldState }) => (
                    <>
                      <div className='flex '>
                        <IftaLabel className='w-full'>
                          <InputText
                            id='donorName'
                            value={field.value}
                            onChange={(e: ChangeEvent<HTMLInputElement>) => {
                              field.onChange(e.target.value);
                              trigger('donorName');
                            }}
                            invalid={fieldState.invalid}
                            className='w-full'
                          />
                          <Label htmlFor='donorName'>Donor Name</Label>
                        </IftaLabel>
                      </div>
                      <div className={errorMsgClass}>
                        {getFormErrorMessage(fieldState.error)}
                      </div>
                    </>
                  )}
                />
              </div>

              {/* Objective  */}
              <div className={fieldWrapperClassSpan2}>
                <Controller
                  name='objective'
                  control={control}
                  render={({ field, fieldState }) => (
                    <>
                      <div className='flex '>
                        <FloatLabel variant='in'>
                          <Textarea
                            fluid
                            id='objective'
                            rows={5}
                            autoResize
                            style={{ resize: 'none' }}
                            value={field.value ?? ''}
                            onChange={(e: ChangeEvent<HTMLTextAreaElement>) => {
                              field.onChange(e.target.value);
                              trigger('objective');
                            }}
                            invalid={fieldState.invalid}
                          />
                          <Label htmlFor='objective'>Funding Objective</Label>
                        </FloatLabel>
                      </div>
                      <div className={errorMsgClass}>
                        {getFormErrorMessage(fieldState.error)}
                      </div>
                    </>
                  )}
                />
              </div>

              {/* Managed by user id */}
              <div className={fieldWrapperClass}>
                <Controller
                  name='managedById'
                  control={control}
                  render={({ field, fieldState }) => (
                    <>
                      <div className='flex flex-col gap-1 '>
                        <IftaLabel className='w-full'>
                          <Select.Root
                            id={field.name}
                            value={field.value}
                            onBlur={field.onBlur}
                            onValueChange={(e: SelectValueChangeEvent) => {
                              field.onChange(e.value);
                              trigger('managedById');
                            }}
                            options={userNames}
                            optionLabel='name'
                            optionValue='id'
                            invalid={fieldState.invalid}
                            className='w-full'
                          >
                            <Select.Trigger
                              type='button'
                              className='w-full min-w-0'
                            >
                              <Select.Value
                                placeholder='Select user'
                                className='truncate'
                              />
                              <Select.Indicator>
                                <ExpandMoreIcon />
                              </Select.Indicator>
                              <Select.Clear type='button'>
                                <CloseIcon />
                              </Select.Clear>
                            </Select.Trigger>
                            <Select.Portal>
                              <Select.Positioner>
                                <Select.Popup>
                                  <Select.List />
                                </Select.Popup>
                              </Select.Positioner>
                            </Select.Portal>
                          </Select.Root>
                          <Label htmlFor='managedById'>Managed by</Label>
                        </IftaLabel>
                      </div>
                      <div className='w-full min-w-0 max-w-[55ch] wrap-break-word'>
                        {getFormErrorMessage(fieldState.error)}
                      </div>
                    </>
                  )}
                />
              </div>

              {/* Review date*/}
              <div className={fieldWrapperClass}>
                <Controller
                  name='reviewDate'
                  control={control}
                  render={({ field, fieldState }) => (
                    <>
                      <div className='flex '>
                        <IftaLabel className='w-full'>
                          <DatePicker.Root
                            value={field.value}
                            dateFormat='dd/mm/yy'
                            minDate={tomorrow}

                            onValueChange={(
                              event: DatePickerRootValueChangeEvent,
                            ) => {
                              field.onChange(event.value);

                              trigger('reviewDate');
                            }}
                          >
                            <DatePicker.Input as={InputText} />
                            <DatePicker.Portal>
                              <DatePicker.Positioner>
                                <DatePicker.Popup>
                                  <DatePicker.Body>
                                    <DatePicker.Panel>
                                      <DatePicker.Calendar>
                                        <DatePicker.Header>
                                          <DatePicker.Prev
                                            as={Button}
                                            iconOnly
                                            variant='text'
                                            rounded
                                            severity='secondary'
                                            size='small'
                                          >
                                            <ChevronLeftOutlinedIcon />
                                          </DatePicker.Prev>
                                          <DatePicker.Title>
                                            <DatePicker.SelectMonth />
                                            <DatePicker.SelectYear />
                                            <DatePicker.Decade />
                                          </DatePicker.Title>
                                          <DatePicker.Next
                                            as={Button}
                                            iconOnly
                                            variant='text'
                                            rounded
                                            severity='secondary'
                                            size='small'
                                          >
                                            <ChevronRightOutlinedIcon />
                                          </DatePicker.Next>
                                        </DatePicker.Header>
                                        <DatePicker.Table>
                                          <DatePicker.TableHead />
                                          <DatePicker.TableBody />
                                          <DatePicker.TableBody view='month' />
                                          <DatePicker.TableBody view='year' />
                                        </DatePicker.Table>
                                      </DatePicker.Calendar>
                                    </DatePicker.Panel>
                                  </DatePicker.Body>
                                </DatePicker.Popup>
                              </DatePicker.Positioner>
                            </DatePicker.Portal>
                          </DatePicker.Root>

                          <Label htmlFor='reviewDate'>Review date</Label>
                        </IftaLabel>
                      </div>
                      <div className={errorMsgClass}>
                        {getFormErrorMessage(fieldState.error)}
                      </div>
                    </>
                  )}
                />
              </div>
            </div>
          </div>
          <div className='flex pt-6 justify-end'>
            <Button type='button' onClick={() => handleNext()}>
              Next
              <ArrowForwardOutlinedIcon />
            </Button>
          </div>
        </div>
      </>
    );
  };

  const renderRestrictedFundContent = (
    stepper: StepperRootInstance | null | undefined,
  ) => {
    return (
      <>
        <div className='flex flex-col gap-4 '>
          <div className='border-2  border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium '>
            <div className='grid grid-cols-1 md:grid-cols-3 md:gap-4 w-full  mx-auto min-w-0'>
              {/* Row 1 Project end date and Donar review date */}
              {/* Project end date */}

              {/* Project end date*/}
              <div className={fieldWrapperClass}>
                <Controller
                  name='projectEndDate'
                  control={control}
                  render={({ field, fieldState }) => (
                    <>
                      <div className='flex '>
                        <IftaLabel className='w-full'>
                          <DatePicker.Root
                            value={field.value}
                            dateFormat='dd/mm/yy'
                            minDate={tomorrow}
                            onValueChange={(
                              event: DatePickerRootValueChangeEvent,
                            ) => {
                              field.onChange(event.value);
                              trigger('projectEndDate');
                            }}
                          >
                            <DatePicker.Input as={InputText} />
                            <DatePicker.Portal>
                              <DatePicker.Positioner>
                                <DatePicker.Popup>
                                  <DatePicker.Body>
                                    <DatePicker.Panel>
                                      <DatePicker.Calendar>
                                        <DatePicker.Header>
                                          <DatePicker.Prev
                                            as={Button}
                                            iconOnly
                                            variant='text'
                                            rounded
                                            severity='secondary'
                                            size='small'
                                          >
                                            <ChevronLeftOutlinedIcon />
                                          </DatePicker.Prev>
                                          <DatePicker.Title>
                                            <DatePicker.SelectMonth />
                                            <DatePicker.SelectYear />
                                            <DatePicker.Decade />
                                          </DatePicker.Title>
                                          <DatePicker.Next
                                            as={Button}
                                            iconOnly
                                            variant='text'
                                            rounded
                                            severity='secondary'
                                            size='small'
                                          >
                                            <ChevronRightOutlinedIcon />
                                          </DatePicker.Next>
                                        </DatePicker.Header>
                                        <DatePicker.Table>
                                          <DatePicker.TableHead />
                                          <DatePicker.TableBody />
                                          <DatePicker.TableBody view='month' />
                                          <DatePicker.TableBody view='year' />
                                        </DatePicker.Table>
                                      </DatePicker.Calendar>
                                    </DatePicker.Panel>
                                  </DatePicker.Body>
                                </DatePicker.Popup>
                              </DatePicker.Positioner>
                            </DatePicker.Portal>
                          </DatePicker.Root>

                          <Label htmlFor='projectEndDate'>
                            Project End Date
                          </Label>
                        </IftaLabel>
                      </div>
                      <div className={errorMsgClass}>
                        {getFormErrorMessage(fieldState.error)}
                      </div>
                    </>
                  )}
                />
              </div>

              {/* Donar review date*/}
              <div className={fieldWrapperClass}>
                <Controller
                  name='donorReviewDate'
                  control={control}
                  render={({ field, fieldState }) => (
                    <>
                      <div className='flex '>
                        <IftaLabel className='w-full'>
                          <DatePicker.Root
                            value={field.value}
                            dateFormat='dd/mm/yy'
                            minDate={tomorrow}
                            onValueChange={(
                              event: DatePickerRootValueChangeEvent,
                            ) => {
                              field.onChange(event.value);
                              trigger('donorReviewDate');
                            }}
                          >
                            <DatePicker.Input as={InputText} />
                            <DatePicker.Portal>
                              <DatePicker.Positioner>
                                <DatePicker.Popup>
                                  <DatePicker.Body>
                                    <DatePicker.Panel>
                                      <DatePicker.Calendar>
                                        <DatePicker.Header>
                                          <DatePicker.Prev
                                            as={Button}
                                            iconOnly
                                            variant='text'
                                            rounded
                                            severity='secondary'
                                            size='small'
                                          >
                                            <ChevronLeftOutlinedIcon />
                                          </DatePicker.Prev>
                                          <DatePicker.Title>
                                            <DatePicker.SelectMonth />
                                            <DatePicker.SelectYear />
                                            <DatePicker.Decade />
                                          </DatePicker.Title>
                                          <DatePicker.Next
                                            as={Button}
                                            iconOnly
                                            variant='text'
                                            rounded
                                            severity='secondary'
                                            size='small'
                                          >
                                            <ChevronRightOutlinedIcon />
                                          </DatePicker.Next>
                                        </DatePicker.Header>
                                        <DatePicker.Table>
                                          <DatePicker.TableHead />
                                          <DatePicker.TableBody />
                                          <DatePicker.TableBody view='month' />
                                          <DatePicker.TableBody view='year' />
                                        </DatePicker.Table>
                                      </DatePicker.Calendar>
                                    </DatePicker.Panel>
                                  </DatePicker.Body>
                                </DatePicker.Popup>
                              </DatePicker.Positioner>
                            </DatePicker.Portal>
                          </DatePicker.Root>

                          <Label htmlFor='donorReviewDate'>
                            Donar review date
                          </Label>
                        </IftaLabel>
                      </div>
                      <div className={errorMsgClass}>
                        {getFormErrorMessage(fieldState.error)}
                      </div>
                    </>
                  )}
                />
              </div>

              {/* Return Surplus */}
              <div className={fieldWrapperClass}>
                <Controller
                  name='returnSurplus'
                  control={control}
                  render={({ field, fieldState }) => (
                    <>
                      <div className='flex justify-center items-center gap-2'>
                        <ToggleSwitch.Root
                          inputId='returnSurplus'
                          checked={field.value}
                          onCheckedChange={(
                            event: ToggleSwitchRootChangeEvent,
                          ) => {
                            field.onChange(event.checked);
                            trigger('returnSurplus');
                          }}
                        >
                          <ToggleSwitch.Control>
                            <ToggleSwitch.Handle />
                          </ToggleSwitch.Control>
                        </ToggleSwitch.Root>
                        <Label htmlFor='returnSurplus'>Return Surplus</Label>
                      </div>
                      <div className={errorMsgClass}>
                        {getFormErrorMessage(fieldState.error)}
                      </div>
                    </>
                  )}
                />
              </div>
            </div>
          </div>
        </div>
        <div className='flex pt-6 justify-between'>
          <Button
            type='button'
            severity='secondary'
            onClick={() => handleBack()}
          >
            Back
            <ArrowBackOutlinedIcon />
          </Button>
          <Button type='button' onClick={() => handleNext()}>
            Next
            <ArrowForwardOutlinedIcon />
          </Button>
        </div>
      </>
    );
  };

  const renderDestignatedFundContent = (
    stepper: StepperRootInstance | null | undefined,
  ) => {
    return (
      <>
        <div className='flex flex-col gap-4 '>
          <div className='border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium '>
            <div className='grid grid-cols-1 md:grid-cols-2 md:gap-4 w-full  mx-auto min-w-0'>
              {/* Row 1: Designation meeting and designated by*/}
              <div className={fieldWrapperClass}>
                <Controller
                  name='designatedMeeting'
                  control={control}
                  render={({ field, fieldState }) => (
                    <>
                      <div className='flex '>
                        <IftaLabel className='w-full'>
                          <InputText
                            id='designatedMeeting'
                            value={field.value}
                            onChange={(e: ChangeEvent<HTMLInputElement>) => {
                              field.onChange(e.target.value);
                              trigger('designatedMeeting');
                            }}
                            invalid={fieldState.invalid}
                            className='w-full'
                          />
                          <Label htmlFor='designatedMeeting'>
                            Designation Meeting
                          </Label>
                        </IftaLabel>
                      </div>
                      <div className={errorMsgClass}>
                        {getFormErrorMessage(fieldState.error)}
                      </div>
                    </>
                  )}
                />
              </div>
              <div />

              {/* Designated by user id */}
              <div className={fieldWrapperClass}>
                <Controller
                  name='designatedById'
                  control={control}
                  render={({ field, fieldState }) => (
                    <>
                      <div className='flex flex-col gap-1 '>
                        <IftaLabel className='w-full'>
                          <Select.Root
                            id={field.name}
                            value={field.value}
                            onBlur={field.onBlur}
                            onValueChange={(e: SelectValueChangeEvent) => {
                              field.onChange(e.value);
                              trigger('designatedById');
                            }}
                            options={userNames}
                            optionLabel='name'
                            optionValue='id'
                            invalid={fieldState.invalid}
                            className='w-full'
                          >
                            <Select.Trigger
                              type='button'
                              className='w-full min-w-0'
                            >
                              <Select.Value
                                placeholder='Select user'
                                className='truncate'
                              />
                              <Select.Indicator>
                                <ExpandMoreIcon />
                              </Select.Indicator>
                              <Select.Clear type='button'>
                                <CloseIcon />
                              </Select.Clear>
                            </Select.Trigger>
                            <Select.Portal>
                              <Select.Positioner>
                                <Select.Popup>
                                  <Select.List />
                                </Select.Popup>
                              </Select.Positioner>
                            </Select.Portal>
                          </Select.Root>
                          <Label htmlFor='designatedById'>Designated by</Label>
                        </IftaLabel>
                      </div>
                      <div className='w-full min-w-0 max-w-[55ch] wrap-break-word'>
                        {getFormErrorMessage(fieldState.error)}
                      </div>
                    </>
                  )}
                />
              </div>

              {/* Designated date */}
              <div className='flex flex-row col-start-1 gap-2'>
                <div className='flex flex-col  col-start-1 md:gap-2 min-w-0 max-w-[55ch]'>
                  <Controller
                    name='designatedDate'
                    control={control}
                    render={({ field, fieldState }) => (
                      <>
                        <div className='flex '>
                          <IftaLabel className='w-full'>
                            <DatePicker.Root
                              value={field.value}
                              dateFormat='dd/mm/yy'
                              minDate={new Date()}
                              onValueChange={(
                                event: DatePickerRootValueChangeEvent,
                              ) => {
                                field.onChange(event.value);
                                trigger('designatedDate');
                              }}
                            >
                              <DatePicker.Input as={InputText} />
                              <DatePicker.Portal>
                                <DatePicker.Positioner>
                                  <DatePicker.Popup>
                                    <DatePicker.Body>
                                      <DatePicker.Panel>
                                        <DatePicker.Calendar>
                                          <DatePicker.Header>
                                            <DatePicker.Prev
                                              as={Button}
                                              iconOnly
                                              variant='text'
                                              rounded
                                              severity='secondary'
                                              size='small'
                                            >
                                              <ChevronLeftOutlinedIcon />
                                            </DatePicker.Prev>
                                            <DatePicker.Title>
                                              <DatePicker.SelectMonth />
                                              <DatePicker.SelectYear />
                                              <DatePicker.Decade />
                                            </DatePicker.Title>
                                            <DatePicker.Next
                                              as={Button}
                                              iconOnly
                                              variant='text'
                                              rounded
                                              severity='secondary'
                                              size='small'
                                            >
                                              <ChevronRightOutlinedIcon />
                                            </DatePicker.Next>
                                          </DatePicker.Header>
                                          <DatePicker.Table>
                                            <DatePicker.TableHead />
                                            <DatePicker.TableBody />
                                            <DatePicker.TableBody view='month' />
                                            <DatePicker.TableBody view='year' />
                                          </DatePicker.Table>
                                        </DatePicker.Calendar>
                                      </DatePicker.Panel>
                                    </DatePicker.Body>
                                  </DatePicker.Popup>
                                </DatePicker.Positioner>
                              </DatePicker.Portal>
                            </DatePicker.Root>

                            <Label htmlFor='designatedDate'>
                              Designation Date
                            </Label>
                          </IftaLabel>
                        </div>
                        <div className={errorMsgClass}>
                          {getFormErrorMessage(fieldState.error)}
                        </div>
                      </>
                    )}
                  />
                </div>

                {/* Project end date */}
                <div className={fieldWrapperClass}>
                  <Controller
                    name='projectEndDate'
                    control={control}
                    render={({ field, fieldState }) => (
                      <>
                        <div className='flex '>
                          <IftaLabel className='w-full'>
                            <DatePicker.Root
                              value={field.value}
                              dateFormat='dd/mm/yy'
                              minDate={new Date()}
                              onValueChange={(
                                event: DatePickerRootValueChangeEvent,
                              ) => {
                                field.onChange(event.value);
                                trigger('projectEndDate');
                              }}
                            >
                              <DatePicker.Input as={InputText} />
                              <DatePicker.Portal>
                                <DatePicker.Positioner>
                                  <DatePicker.Popup>
                                    <DatePicker.Body>
                                      <DatePicker.Panel>
                                        <DatePicker.Calendar>
                                          <DatePicker.Header>
                                            <DatePicker.Prev
                                              as={Button}
                                              iconOnly
                                              variant='text'
                                              rounded
                                              severity='secondary'
                                              size='small'
                                            >
                                              <ChevronLeftOutlinedIcon />
                                            </DatePicker.Prev>
                                            <DatePicker.Title>
                                              <DatePicker.SelectMonth />
                                              <DatePicker.SelectYear />
                                              <DatePicker.Decade />
                                            </DatePicker.Title>
                                            <DatePicker.Next
                                              as={Button}
                                              iconOnly
                                              variant='text'
                                              rounded
                                              severity='secondary'
                                              size='small'
                                            >
                                              <ChevronRightOutlinedIcon />
                                            </DatePicker.Next>
                                          </DatePicker.Header>
                                          <DatePicker.Table>
                                            <DatePicker.TableHead />
                                            <DatePicker.TableBody />
                                            <DatePicker.TableBody view='month' />
                                            <DatePicker.TableBody view='year' />
                                          </DatePicker.Table>
                                        </DatePicker.Calendar>
                                      </DatePicker.Panel>
                                    </DatePicker.Body>
                                  </DatePicker.Popup>
                                </DatePicker.Positioner>
                              </DatePicker.Portal>
                            </DatePicker.Root>

                            <Label htmlFor='projectEndDate'>
                              Project Expected End Date
                            </Label>
                          </IftaLabel>
                        </div>
                        <div className={errorMsgClass}>
                          {getFormErrorMessage(fieldState.error)}
                        </div>
                      </>
                    )}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className='flex pt-6 justify-between'>
            <Button
              type='button'
              severity='secondary'
              onClick={() => handleBack()}
            >
              Back
              <ArrowBackOutlinedIcon />
            </Button>
            <Button type='button' onClick={() => handleNext()}>
              Next
              <ArrowForwardOutlinedIcon />
            </Button>
          </div>
        </div>
      </>
    );
  };

  const renderFundReviewContent = (
    stepper: StepperRootInstance | null | undefined,
  ) => {
    return (
      <>
        <div className='w-full min-w-0'>
          <div className='border-2  border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 p-2 md:p-4 w-full min-w-0 '>
            <div className='w-full  mx-auto min-w-0'>
              <Accordion.Root className='w-full min-w-0 '>
                <Accordion.Panel value='1'>
                  <Accordion.Header>
                    <Accordion.Trigger className='flex justify-between items-center w-full'>
                      General
                    </Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Content>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-3 w-full min-w-0'>
                      <div className='min-w-0'>
                        {renderReadOnly('r-fund', 'Fund', v.fundName)}
                      </div>
                      <div className='min-w-0'>
                        {renderReadOnly('r-fundType', 'Fund Type', v.fundType)}
                      </div>
                      <div className='min-w-0'>
                        {renderReadOnly(
                          'r-managedBy',
                          'Managed By',
                          userNames.find((u) => u.id === v.managedById)?.name,
                        )}
                      </div>
                      <div className='min-w-0'>
                        {renderReadOnly(
                          'r-reviewdate',
                          'Review Date',
                          fmtDate(v.reviewDate),
                        )}
                      </div>
                    </div>
                  </Accordion.Content>
                </Accordion.Panel>
                {visible.includes('2') && (
                  <Accordion.Panel value='2'>
                    <Accordion.Header>
                      <Accordion.Trigger className='flex justify-between items-center w-full'>
                        Restricted Fund
                      </Accordion.Trigger>
                    </Accordion.Header>
                    <Accordion.Content>
                      <div className='grid grid-cols-1 md:grid-cols-3 gap-2 w-full min-w-0'>
                        <div className='min-w-0'>
                          {renderReadOnly(
                            'r-projEndDate',
                            'Project End Date',
                            fmtDate(v.projectEndDate),
                          )}
                        </div>
                        <div className='min-w-0'>
                          {renderReadOnly(
                            'r-donorReviewDate',
                            'Donor Review Date',
                            fmtDate(v.donorReviewDate),
                          )}
                        </div>
                        <div className='min-w-0'>
                          {renderReadOnly(
                            'r-returnSurplus',
                            'Return Surplud',
                            v.returnSurplus ? 'Yes' : 'No',
                          )}
                        </div>
                      </div>
                    </Accordion.Content>
                  </Accordion.Panel>
                )}
                {visible.includes('3') && (
                  <Accordion.Panel value='3'>
                    <Accordion.Header>
                      <Accordion.Trigger className='flex justify-between items-center w-full'>
                        Designated
                      </Accordion.Trigger>
                    </Accordion.Header>
                    <Accordion.Content>
                      {/* Designated panel */}
                      <div className='grid grid-cols-1 md:grid-cols-2 gap-3 w-full min-w-0'>
                        <div className='min-w-0'>
                          {renderReadOnly(
                            'r-meeting',
                            'Designation Meeting',
                            v.designatedMeeting,
                          )}
                        </div>
                        <div className='min-w-0'>
                          {renderReadOnly(
                            'r-by',
                            'Designated by',
                            userNames.find((u) => u.id === v.designatedById)
                              ?.name,
                          )}
                        </div>
                        <div className='min-w-0'>
                          {renderReadOnly(
                            'r-date',
                            'Designation Date',
                            fmtDate(v.designatedDate),
                          )}
                        </div>
                        <div className='min-w-0'>
                          {renderReadOnly(
                            'r-end',
                            'Project Expected End Date',
                            fmtDate(v.projectEndDate),
                          )}
                        </div>
                      </div>
                    </Accordion.Content>
                  </Accordion.Panel>
                )}
              </Accordion.Root>
              <div className='flex flex-col  justify-center items-center gap-2 min-w-0  '>
                <Controller
                  name='confirmCorrect'
                  control={control}
                  render={({ field, fieldState }) => (
                    <>
                      <div className='flex flex-wrap justify-center items-center gap-2'>
                        <label
                          htmlFor='confirmCorrect'
                          className={
                            fieldState.invalid ? 'text-red-500' : undefined
                          }
                        >
                          Are all the entries are correct?
                        </label>
                        <ToggleSwitch.Root
                          id='confirmCorrect'

                          checked={field.value}
                          onCheckedChange={(e: ToggleSwitchRootChangeEvent) => {
                            field.onChange(e.checked);
                            trigger('confirmCorrect');
                          }}
                          invalid={fieldState.invalid}
                          className='w-full'
                        >
                          <ToggleSwitch.Control>
                            <ToggleSwitch.Handle />
                          </ToggleSwitch.Control>
                        </ToggleSwitch.Root>

                        {getFormErrorMessage(fieldState.error)}
                      </div>
                    </>
                  )}
                />
              </div>
            </div>
            <div className='flex flex-wrap justify-center gap-2 pt-4'>
              <Button
                severity='success'
                type='submit'
                onClick={handleSubmit(onFinalSubmit, (errs) => {
                  const bad = visible.find((k) =>
                    stepFundNewFields[k].some((f) => f in errs),
                  );
                  if (bad && bad !== '4') setActiveStep(bad);
                })}
              >
                Save Fund
                <SaveOutlinedIcon />
              </Button>
            </div>
          </div>
        </div>

        <div>
          <Button type='button' onClick={() => handleBack()}>
            Back
            <ArrowBackOutlinedIcon />
          </Button>
        </div>
      </>
    );
  };

  if (isNarrow) {
    const current = steps.find((s) => s.value === activeStep)!;
    return (
      <>
        <AppToaster group={TOAST_GROUP} />
        <form className='w-full min-w-0' onSubmit={(e) => e.preventDefault()}>
          <p className='mb-3 font-semibold'>
            Step {visible.indexOf(activeStep) + 1} of {visible.length}:{' '}
            {current.title}
          </p>
          {current.content({
            stepper: null,
          } as unknown as StepperPanelInstance)}
        </form>
      </>
    );
  } else {
    return (
      <>
        <AppToaster group={TOAST_GROUP} />
        <form onSubmit={(e) => e.preventDefault()}>
          <Stepper.Root
            value={activeStep}
            onValueChange={(e: any) =>
              setActiveStep(String(e.value) as StepKey)
            }
            linear
            className='min-w-0'
          >
            <Stepper.List>
              {visibleSteps.map((s, i) => (
                <Stepper.Step key={s.value} value={s.value}>
                  <Stepper.Header>
                    <Stepper.Number>{i + 1}</Stepper.Number>
                    <Stepper.Title>{s.title}</Stepper.Title>
                  </Stepper.Header>
                </Stepper.Step>
              ))}
            </Stepper.List>
            <Stepper.Panels>
              {visibleSteps.map((s) => (
                <Stepper.Panel key={s.value} asChild value={s.value}>
                  {(instance: StepperPanelInstance) => (
                    <>{s.content(instance)}</>
                  )}
                </Stepper.Panel>
              ))}
            </Stepper.Panels>
          </Stepper.Root>
        </form>
      </>
    );
  }
}
