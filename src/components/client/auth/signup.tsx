'use client';

import { Card } from '@primereact/ui/card';
import ArrowBackOutlinedIcon from '@mui/icons-material/ArrowBackOutlined';
import ArrowForwardOutlinedIcon from '@mui/icons-material/ArrowForwardOutlined';
import ExpandMoreOutlinedIcon from '@mui/icons-material/ExpandMoreOutlined';
import CheckIcon from '@mui/icons-material/Check';
import ClearOutlinedIcon from '@mui/icons-material/ClearOutlined';
import CheckOutlinedIcon from '@mui/icons-material/CheckOutlined';
import WarningAmberOutlinedIcon from '@mui/icons-material/WarningAmberOutlined';
import CloseIcon from '@mui/icons-material/Close';
import SearchIcon from '@mui/icons-material/Search';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import SaveIcon from '@mui/icons-material/Save';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import get from 'lodash/get';
import { ToggleSwitchRootChangeEvent } from '@primereact/ui/toggleswitch';
import { ToggleSwitch } from '@primereact/ui/toggleswitch';
import { Toast } from '@primereact/ui/toast';

import {
  toast,
  Toaster,
  ToasterRegionInstance,
  ToastType,
} from '@primereact/ui/toaster';
import { Button } from '@primereact/ui/button';
import {
  Stepper,
  StepperPanelInstance,
  StepperRootInstance,
} from '@primereact/ui/stepper';
import { Accordion } from '@primereact/ui/accordion';

import { Label } from '@primereact/ui/label';
import { Popover } from '@primereact/ui/popover';

import { ChangeEvent, useEffect, useMemo, useState } from 'react';

import { useForm, useFieldArray, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { FieldErrors, FieldError } from 'react-hook-form';
import { useRef } from 'react';
import type { Resolver } from 'react-hook-form';
import {
  fullSignupSchema,
  type FullSignupValues,
} from '~/src/zodSchema/signup-full-schema';
import { statusEnum } from '~/src/types/helper';

import { stepFields } from '~/src/zodSchema/sigupUserOrg-schema';

import { InputText } from '@primereact/ui/inputtext';

import { Select, type SelectValueChangeEvent } from '@primereact/ui/select';

import { passwordRequirements } from '~/src/constants/passordtests';
import { IconField } from '@primereact/ui/iconfield';
import {
  InputPassword,
  InputPasswordMaskChangeEvent,
  InputPasswordValueChangeEvent,
} from '@primereact/ui/inputpassword';
import { IftaLabel } from '@primereact/ui/iftalabel';
import { AddressFormValues } from '~/src/zodSchema/address-schema';

import {
  InputNumber,
  InputNumberRootValueChangeEvent,
} from '@primereact/ui/inputnumber';
import { ISO3166CountrySelectOption } from '~/src/types/ui-types/country';

import { orgLegalFormList } from '~/src/constants/orgLegalFormList';
import { orgPlanList } from '~/src/constants/orgPlanList';

import { useMediaQuery } from '~/src/lib/hooks/useMediaQuery';

import { orgIdentificationCategoryList } from '~/src/constants/idTypeList';

import {
  signUpSiteAdminAction,
  signUpUserOrgAction,
} from '~/src/actions/auth/signup-organisation';
// import { signupSteps } from '~/src/zodSchema/signup/signup-steps';

import { userStepDefaults } from '~/src/zodSchema/signup/steps/step-1-user-schema';
import { addressStepDefaults } from '~/src/zodSchema/signup/steps/step-2-address-schema';
import { orgStepDefaults } from '~/src/zodSchema/signup/steps/step-3-org-schema';
import { confirmStepDefaults } from '~/src/zodSchema/signup/steps/step-4-confirm-schema';
import { saluationEnum } from '~/src/app/constants/constants';
import { honorificList } from '~/src/constants/honorificList';
import { Honorific, User } from '~/src/zenstack/models';
import { AppToaster } from '../utilities/AppToaster';
import {
  userEmailExist,
  userEmailIsSiteAdmin,
} from '~/src/lib/helper/signupUserOrgHelper';

import { userInputValues } from '~/src/zodSchema/signupUser-schema';
import { auth } from '~/src/lib/auth';
import { allDb } from '~/src/lib/db';
import { APIError } from 'better-auth';
import { ro } from 'zod/v4/locales/index.js';
import { useRouter } from 'next/navigation';

interface signupProps {
  countries: ISO3166CountrySelectOption[];
}

type StepDef = {
  value: string;
  title: string;
  content: (instance: StepperPanelInstance) => React.ReactNode;
};

export default function SignUpCharitatas({ countries }: signupProps) {
  // iPhone SE viewport is 375px wide — pick a breakpoint that covers it and similar phones
  const router = useRouter();
  const TOAST_GROUP = 'signup';

  const isNarrow = useMediaQuery('(max-width: 956px)');

  const fieldWrapperClass = 'flex flex-col md:gap-2 min-w-0 max-w-[55ch]';
  const fieldWrapperClassSpan2 =
    'flex flex-col md:col-span-2 md:col-6 md:gap-2 min-w-0 max-w-[55ch]';

  const errorMsgClass = 'w-full min-w-0 max-w-[55ch] wrap-break-word block';
  const defaultCountry: ISO3166CountrySelectOption = {
    id: Number(process.env.NEXT_PUBLIC_SITE_COUNTRY_ID),
    value: '826',
    name: 'United Kingdom of Great Britain and Northern Ireland',
  };
  const [activeStep, setActiveStep] = useState('1');
  const [mask, setMask] = useState<boolean>(true);
  const [confirmedMask, setConfirmedmask] = useState<boolean>(true);

  const [selectCountryFilterValue, setSelectCountryFilterValue] =
    useState<string>('');

  const activeStepRef = useRef(activeStep);
  activeStepRef.current = activeStep;

  // const resolver = useMemo<Resolver<FullSignupValues>>(
  //   () => (values, context, options) => {
  //     const step = signupSteps.find((s) => s.key === activeStepRef.current);
  //     const schema = step ? step.schema : fullSignupSchema;
  //     return zodResolver(schema as any)(values, context, options) as any;
  //   },
  //   [],
  // );
  const filteredCountries = useMemo(
    () =>
      countries.filter((country: ISO3166CountrySelectOption) =>
        country.name
          .toLowerCase()
          .startsWith(selectCountryFilterValue.toLocaleUpperCase()),
      ),
    [selectCountryFilterValue],
  );

  const defaultAddressValues: AddressFormValues = {
    houseNumber: null,
    houseName: '',
    street: '',
    street2: '',
    street3: '',
    county: '',
    town: '',
    postCode: '',
    countryCode: '',
  };

  const defaultOrgValues = {
    tradingName: '',
    legalForm: '',
    legalName: '',
    idType: '',
    identification: '',
    accountType: 'Free',
  };
  const userOrgDefaultValues = {
    displayName: '',
    honorific: Honorific.Mr,
    firstName: '',
    familyName: '',
    email: '',
    password: '',
    confirmedPassword: '',
    address: defaultAddressValues,
    organisation: defaultOrgValues,
  };

  const {
    control,
    handleSubmit,
    trigger,
    setValue,
    getValues,
    clearErrors,
    setError,
    formState: { errors },
  } = useForm<FullSignupValues>({
    // resolver,
    defaultValues: {
      ...userStepDefaults,
      address: addressStepDefaults,
      ...orgStepDefaults,
      ...confirmStepDefaults,
    } as FullSignupValues,
    mode: 'onSubmit',
    reValidateMode: 'onChange',
  });

  useEffect(() => {
    if (countries.length) {
      const selectedOpt = countries.find((c) => c.value === '826');
      if (selectedOpt) {
        setValue('address.countryCode', selectedOpt.value, {});
      }
    }
  }, [countries, setValue]);

  const renderToast = (groupName: string) => (
    <Toaster.Root group={groupName}>
      <Toaster.Portal>
        <Toaster.Region>
          {({ toaster }: ToasterRegionInstance) =>
            toaster?.toasts.map((toast: ToastType) => (
              <Toast.Root key={toast.id} toast={toast}>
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

  const getFormErrorMessage = (error: FieldError | undefined) => {
    if (!error?.message) return null;

    return (
      <small className='p-error w-full min-w-0 max-w-[55ch] wrap-break-word'>
        {error.message}
      </small>
    );
  };

  const handleNext = async (
    stepper: StepperRootInstance | null | undefined,
    nextStep: string,
  ) => {
    const isStepValid = await trigger(stepFields[activeStep]);

    if (!isStepValid) return;

    if (activeStep === '1') {
      const email = getValues('email');
      const isSiteAdmin = await userEmailIsSiteAdmin(email);

      if (isSiteAdmin) {
        const alreadyExists = !(await userEmailExist(email)); // confirm polarity — see note below
        if (alreadyExists) {
          setError('email', {
            type: 'manual',
            message: 'This admin account already exists.',
          });
          return;
        }
        try {
          const adminUser: userInputValues = {
            email: getValues('email'),
            password: getValues('password'),
            confirmedPassword: getValues('confirmedPassword'),
            displayName: getValues('displayName'),
            firstName: getValues('firstName'),
            familyName: getValues('familyName'),
          };
          const createResponse = await signUpSiteAdminAction(adminUser);
          // if (createResponse.status === statusEnum.SUCCESS) {
          //   toast.success({
          //     title: 'Saved',
          //     description: 'Site admin user created',
          //     group: TOAST_GROUP,
          //   });
          // }
          // Redirect or otherwise end the flow here — e.g.:
          // router.push('/sign-in');
          router.push('/sign-in');
          return;
        } catch (error) {
          if (error instanceof APIError) {
            setError('email', {
              type: 'manual',
              message: error.body?.message ?? 'Could not create account.',
            });
            return;
          }
          throw error;
        }
      } else {
        setActiveStep(nextStep);
      }
    } else {
      setActiveStep(nextStep);
    }
  };

  const handleBack = (
    stepper: StepperRootInstance | null | undefined,
    prevStep: string,
  ) => {
    setActiveStep(prevStep);
  };

  const onFinalSubmit = async (signUpData: FullSignupValues): Promise<void> => {
    const formEntries = getValues();

    const result = await fullSignupSchema.safeParseAsync(formEntries);

    if (!result.success) {
      result.error.issues.forEach((issue) => {
        setError(issue.path.join('.') as any, {
          type: 'manual',
          message: issue.message,
        });
      });
      return;
    }

    const createResponse = await signUpUserOrgAction(result.data);

    if (createResponse.status === statusEnum.ERROR) {
      const message = createResponse.message.replace(
        'USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL',
        'User already exists. Please correct your entry',
      );

      toast.error({
        title: 'Could not save',
        description: message,
        group: TOAST_GROUP,
      });
    } else if (createResponse.status === statusEnum.SUCCESS) {
      // toast.success({
      //   title: 'Saved',
      //   description: 'User and organisation created',
      //   group: TOAST_GROUP,
      // });
      router.push('/sign-in');
    }
  };

  const renderUserContent = (
    stepper: StepperRootInstance | null | undefined,
  ) => {
    return (
      <>
        <div className='flex flex-col gap-4 max-w-[55ch]'>
          <div className='border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium max-w-[55ch]'>
            <div className='grid grid-cols-1 md:grid-cols-3 md:gap-4 w-full max-w-[55ch] mx-auto min-w-0'>
              {/* Row 1: Salutation, First Name, Family Name */}

              {/* Honorific select */}
              <div className={fieldWrapperClass}>
                <Controller
                  name='honorific'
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
                              trigger('honorific');
                            }}
                            options={honorificList}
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
                                placeholder='Select a salutation'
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
                          <Label htmlFor='honorific'>Salutation</Label>
                        </IftaLabel>
                      </div>
                      <div className='w-full min-w-0 max-w-[55ch] wrap-break-word'>
                        {/* {getFormErrorMessage(field.name)} */}
                        {getFormErrorMessage(fieldState.error)}
                      </div>
                    </>
                  )}
                />
              </div>

              {/* First name field */}
              <div className={fieldWrapperClass}>
                <Controller
                  name='firstName'
                  control={control}
                  render={({ field, fieldState }) => (
                    <>
                      <div className='flex '>
                        <IftaLabel className='w-full'>
                          <InputText
                            id='firstName'
                            value={field.value}
                            onChange={(e: ChangeEvent<HTMLInputElement>) => {
                              field.onChange(e.target.value);
                              trigger('firstName');
                            }}
                            invalid={fieldState.invalid}
                            className='w-full'
                          />
                          <Label htmlFor='firstName'>First Name</Label>
                        </IftaLabel>
                      </div>
                      <div className={errorMsgClass}>
                        {/* {getFormErrorMessage(field.name)} */}
                        {getFormErrorMessage(fieldState.error)}
                      </div>
                    </>
                  )}
                />
              </div>

              {/* Family name field */}
              <div className={fieldWrapperClass}>
                <Controller
                  name='familyName'
                  control={control}
                  render={({ field, fieldState }) => (
                    <>
                      <div className='flex'>
                        <IftaLabel className='w-full'>
                          <InputText
                            id='familyName'
                            value={field.value}
                            onChange={(e: ChangeEvent<HTMLInputElement>) => {
                              field.onChange(e.target.value);
                              trigger('familyName');
                            }}
                            invalid={fieldState.invalid}
                            className='w-full'
                          />
                          <Label htmlFor='familyName'>Family Name</Label>
                        </IftaLabel>
                      </div>
                      <div className={errorMsgClass}>
                        {/* {getFormErrorMessage(field.name)} */}
                        {getFormErrorMessage(fieldState.error)}
                      </div>
                    </>
                  )}
                />
              </div>
              {/* Row 2 only display name}
                                {/* Display Name*/}
              <div className={fieldWrapperClassSpan2}>
                <Controller
                  name='displayName'
                  control={control}
                  render={({ field, fieldState }) => (
                    <>
                      <div className='flex'>
                        <IftaLabel className='w-full'>
                          <InputText
                            id='displayName'
                            value={field.value}
                            onChange={(e: ChangeEvent<HTMLInputElement>) => {
                              field.onChange(e.target.value);
                              trigger('displayName');
                            }}
                            invalid={fieldState.invalid}
                            className='w-full'
                          />
                          <Label htmlFor='displayName'>Display Name</Label>
                        </IftaLabel>
                      </div>
                      <div className={errorMsgClass}>
                        {/* {getFormErrorMessage(field.name)} */}
                        {getFormErrorMessage(fieldState.error)}
                      </div>
                    </>
                  )}
                />
              </div>

              {/* Email field */}
              <div className={fieldWrapperClass}>
                <Controller
                  name='email'
                  control={control}
                  render={({ field, fieldState }) => (
                    <>
                      <div className='flex '>
                        <IftaLabel className='w-full'>
                          <InputText
                            id='email'
                            type='email'
                            value={field.value}
                            onChange={(e: ChangeEvent<HTMLInputElement>) => {
                              field.onChange(e.target.value);
                              trigger('email');
                            }}
                            invalid={fieldState.invalid}
                            className='w-full'
                          />
                          <Label htmlFor='email'>Email</Label>
                        </IftaLabel>
                      </div>
                      <div className={errorMsgClass}>
                        {/* {getFormErrorMessage(field.name)} */}
                        {getFormErrorMessage(fieldState.error)}
                      </div>
                    </>
                  )}
                />
              </div>

              {/* Row 3:  Password and confirmed password */}
              {/* Password Field */}
              <div className={fieldWrapperClass}>
                <Controller
                  name='password'
                  control={control}
                  render={({ field, fieldState }) => (
                    <>
                      <div className='flex'>
                        <IftaLabel className='w-full'>
                          <IconField.Root>
                            <InputPassword
                              mask={mask}
                              onMaskChange={(e: InputPasswordMaskChangeEvent) =>
                                setMask(e.value)
                              }
                              onValueChange={(
                                e: InputPasswordValueChangeEvent,
                              ) => {
                                field.onChange(e.value);
                                trigger('password');
                              }}

                              value={field.value}
                              invalid={fieldState.invalid}
                              className='w-full'
                            />
                            <IconField.Inset>
                              {mask ? (
                                <VisibilityOutlinedIcon
                                  onClick={() => setMask(false)}
                                />
                              ) : (
                                <VisibilityOffOutlinedIcon
                                  onClick={() => setMask(true)}
                                />
                              )}
                              <Popover.Root>
                                <Popover.Trigger as={InfoOutlinedIcon} />
                                <Popover.Portal>
                                  <Popover.Positioner
                                    sideOffset={12}
                                    side='right'
                                    align='center'
                                  >
                                    <Popover.Popup className='max-w-72 w-full'>
                                      <Popover.Arrow />
                                      <Popover.Header>
                                        <Popover.Title>
                                          Password Requirements
                                        </Popover.Title>
                                        <Popover.Close
                                          as={Button}
                                          severity='secondary'
                                          variant='text'
                                          size='small'
                                          iconOnly
                                        >
                                          <CloseIcon />
                                        </Popover.Close>
                                      </Popover.Header>
                                      <Popover.Content>
                                        <ul className='flex flex-col gap-2 list-none ms-1 my-1'>
                                          {passwordRequirements.map((req) => {
                                            const match = req.test(field.value);
                                            return (
                                              <li
                                                key={req.id}
                                                className='flex items-center gap-2 text-sm transition-all duration-300'
                                              >
                                                {match ? (
                                                  <CheckIcon className='transition-all duration-300 ease-out text-green-500 scale-110 opacity-100' />
                                                ) : (
                                                  <CloseIcon className='transition-all duration-300 ease-out text-surface-400 scale-90 opacity-70' />
                                                )}
                                                <span
                                                  className={[
                                                    'transition-all duration-300 ease-out',
                                                    match
                                                      ? 'text-green-700 dark:text-green-400 line-through decoration-2 decoration-green-500/70'
                                                      : 'text-surface-700 dark:text-surface-300 opacity-70',
                                                  ].join(' ')}
                                                >
                                                  {req.label}
                                                </span>
                                              </li>
                                            );
                                          })}
                                        </ul>
                                      </Popover.Content>
                                    </Popover.Popup>
                                  </Popover.Positioner>
                                </Popover.Portal>
                              </Popover.Root>
                            </IconField.Inset>
                          </IconField.Root>
                          <Label htmlFor='password'>Password</Label>
                        </IftaLabel>
                      </div>
                      <div className='w-full min-w-0 max-w-[55ch] wrap-break-word'>
                        {/* {getFormErrorMessage(field.name)} */}
                        {getFormErrorMessage(fieldState.error)}
                      </div>
                    </>
                  )}
                />
              </div>

              {/* Confirm Password */}
              <div className='flex flex-col md:gap-2 '>
                <Controller
                  name='confirmedPassword'
                  control={control}
                  render={({ field, fieldState }) => (
                    <>
                      <div className='flex'>
                        <IftaLabel className='w-full'>
                          <IconField.Root>
                            <InputPassword
                              mask={confirmedMask}
                              onMaskChange={(e: InputPasswordMaskChangeEvent) =>
                                setConfirmedmask(e.value)
                              }
                              onValueChange={(
                                e: InputPasswordValueChangeEvent,
                              ) => {
                                field.onChange(e.value);
                                trigger('confirmedPassword');
                              }}
                              value={field.value}
                              invalid={fieldState.invalid}
                              className='w-full'
                            />
                            <IconField.Inset>
                              {mask ? (
                                <VisibilityOutlinedIcon
                                  onClick={() => setConfirmedmask(false)}
                                />
                              ) : (
                                <VisibilityOffOutlinedIcon
                                  onClick={() => setConfirmedmask(true)}
                                />
                              )}
                            </IconField.Inset>
                          </IconField.Root>
                          <Label htmlFor='confirmedPassword'>
                            Confirm Password
                          </Label>
                        </IftaLabel>
                      </div>
                      <div className='w-full min-w-0 max-w-[55ch] wrap-break-word'>
                        {/* {getFormErrorMessage(field.name)} */}
                        {getFormErrorMessage(fieldState.error)}
                      </div>
                    </>
                  )}
                />
              </div>
            </div>
          </div>
        </div>

        <div className='flex pt-6 justify-end'>
          <Button type='button' onClick={() => handleNext(stepper, '2')}>
            Next
            <ArrowForwardOutlinedIcon />
          </Button>
        </div>
      </>
    );
  };

  const renderAddressContent = (
    stepper: StepperRootInstance | null | undefined,
  ) => {
    return (
      <>
        <div className='flex flex-col gap-4 w-full'>
          <div className='border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 p-4 w-full'>
            <div className='grid gap-4 w-full grid-cols-1 md:grid-cols-[auto_1fr]'>
              {/* style={{ gridTemplateColumns: 'auto 1fr' }} */}

              {/* Row 1 House number, house name, street */}

              <div className='flex items-start gap-2 min-w-0 flex-wrap'>
                <Controller
                  name='address.houseNumber'
                  control={control}
                  render={({ field, fieldState }) => {
                    const showError = fieldState.invalid;
                    return (
                      <div className='w-28 min-w-0 shrink-0 relative flex flex-col gap-1'>
                        <IftaLabel className='w-full'>
                          <InputNumber.Root
                            id='address.houseNumber'
                            value={field.value}
                            onValueChange={(
                              e: InputNumberRootValueChangeEvent,
                            ) => {
                              field.onChange(e.value);
                              trigger([
                                'address.houseNumber',
                                'address.houseName',
                              ]);
                            }}
                            invalid={showError}
                            className='w-28'
                            allowEmpty={true}
                          >
                            <InputNumber.Input className='w-full' />
                          </InputNumber.Root>
                          <Label htmlFor='address.houseNumber'>
                            House Number
                          </Label>
                        </IftaLabel>
                        <div className='w-28 min-w-0 wrap-break-word'>
                          {/* {showError && getFormErrorMessage(field.name)} */}

                          {getFormErrorMessage(fieldState.error)}
                        </div>
                      </div>
                    );
                  }}
                />

                <span className='shrink-0 pt-3 text-lg text-surface-600 dark:text-surface-300'>
                  /
                </span>

                <Controller
                  name='address.houseName'
                  control={control}
                  render={({ field, fieldState }) => {
                    const showError = fieldState.invalid;
                    return (
                      <div className='flex-1 min-w-0 flex flex-col gap-1'>
                        <IftaLabel className='w-full'>
                          <InputText
                            id='address.houseName'
                            value={field.value}
                            onChange={(e: ChangeEvent<HTMLInputElement>) => {
                              field.onChange(e.target.value);
                              trigger([
                                'address.houseNumber',
                                'address.houseName',
                              ]);
                            }}
                            invalid={showError}
                            className='w-full'
                          />
                          <Label htmlFor='address.houseName'>House Name</Label>
                        </IftaLabel>
                        <div className='w-full min-w-0 wrap-break-word'>
                          {/* {getFormErrorMessage(field.name)} */}
                          {getFormErrorMessage(fieldState.error)}
                        </div>
                      </div>
                    );
                  }}
                />
              </div>
              {/* Row 1  Column 2: Street */}
              <div className='flex flex-col gap-2 min-w-0'>
                <Controller
                  name='address.street'
                  control={control}
                  render={({ field, fieldState }) => (
                    <>
                      <div className='flex'>
                        <IftaLabel className='w-full'>
                          <InputText
                            id='address.street'

                            value={field.value}
                            onChange={(e: ChangeEvent<HTMLInputElement>) => {
                              field.onChange(e.target.value);
                              trigger('address.street');
                            }}
                            invalid={fieldState.invalid}
                            className='w-full'
                          />
                          <Label htmlFor='address.street'>Street</Label>
                        </IftaLabel>
                      </div>
                      {/* {getFormErrorMessage(field.name)} */}
                      {/* {getFormErrorMessage(field.name)} */}
                      {getFormErrorMessage(fieldState.error)}
                    </>
                  )}
                />
              </div>

              {/* Row 2 street 2 , street 3   */}
              {/* Row 2 Column 1 Street 2 */}
              <div className='flex flex-col gap-2 min-w-0 '>
                <Controller
                  name='address.street2'
                  control={control}
                  render={({ field, fieldState }) => (
                    <>
                      <div className='flex'>
                        <IftaLabel className='w-full'>
                          <InputText
                            id='address.street2'

                            value={field.value}
                            onChange={(e: ChangeEvent<HTMLInputElement>) => {
                              field.onChange(e.target.value);
                              trigger('address.street2');
                            }}
                            invalid={fieldState.invalid}
                            className='w-full'
                          />
                          <Label htmlFor='address.stree2'>
                            Additional Street 2
                          </Label>
                        </IftaLabel>
                      </div>
                      {/* {getFormErrorMessage(field.name)} */}
                      {/* {getFormErrorMessage(field.name)} */}
                      {getFormErrorMessage(fieldState.error)}
                    </>
                  )}
                />
              </div>
              {/* Row 2 Column 2 Street 2  */}
              <div className='flex flex-col gap-2 min-w-0 '>
                <Controller
                  name='address.street3'
                  control={control}
                  render={({ field, fieldState }) => (
                    <>
                      <div className='flex'>
                        <IftaLabel className='w-full'>
                          <InputText
                            id='address.street3'

                            value={field.value}
                            onChange={(e: ChangeEvent<HTMLInputElement>) => {
                              field.onChange(e.target.value);
                              trigger('address.street3');
                            }}
                            invalid={fieldState.invalid}
                            className='w-full'
                          />
                          <Label htmlFor='address.stree3'>
                            Additional Street 3
                          </Label>
                        </IftaLabel>
                      </div>
                      {/* {getFormErrorMessage(field.name)} */}
                      {/* {getFormErrorMessage(field.name)} */}
                      {getFormErrorMessage(fieldState.error)}
                    </>
                  )}
                />
              </div>

              {/* Row 3 town   */}
              <div className='flex flex-col gap-2 min-w-0 md:col-span-2'>
                <Controller
                  name='address.town'
                  control={control}
                  render={({ field, fieldState }) => (
                    <>
                      <div className='flex'>
                        <IftaLabel className='w-1/2'>
                          <InputText
                            id='address.town'

                            value={field.value}
                            onChange={(e: ChangeEvent<HTMLInputElement>) => {
                              field.onChange(e.target.value);
                              trigger('address.town');
                            }}
                            invalid={fieldState.invalid}
                            className='w-6/8'
                          />
                          <Label htmlFor='address.town'>Town</Label>
                        </IftaLabel>
                      </div>

                      {/* {getFormErrorMessage(field.name)} */}
                      {getFormErrorMessage(fieldState.error)}
                    </>
                  )}
                />
              </div>
              {/* Row 3 col 1 County */}
              <div className='flex flex-col gap-2 min-w-0 w-full '>
                <Controller
                  name='address.county'
                  control={control}
                  render={({ field, fieldState }) => (
                    <>
                      <div className='flex'>
                        <IftaLabel className='w-full'>
                          <InputText
                            id='address.county'

                            value={field.value}
                            onChange={(e: ChangeEvent<HTMLInputElement>) => {
                              field.onChange(e.target.value);
                              trigger('address.county');
                            }}
                            invalid={fieldState.invalid}
                            className='w-full'
                          />
                          <Label htmlFor='address.town'>County</Label>
                        </IftaLabel>
                      </div>
                      {/* {getFormErrorMessage(field.name)} */}
                      {getFormErrorMessage(fieldState.error)}
                    </>
                  )}
                />
              </div>
              {/* Row 3 col 2 post code */}
              <div className='flex flex-col gap-2 min-w-0 w-full '>
                <Controller
                  name='address.postCode'
                  control={control}
                  render={({ field, fieldState }) => (
                    <>
                      <div className='flex'>
                        <IftaLabel className='w-full'>
                          <InputText
                            id='address.postCode'

                            value={field.value}
                            onChange={(e: ChangeEvent<HTMLInputElement>) => {
                              field.onChange(e.target.value);
                              trigger('address.postCode');
                            }}
                            invalid={fieldState.invalid}
                            className='w-full'
                          />
                          <Label htmlFor='address.town'>Postal Code</Label>
                        </IftaLabel>
                      </div>
                      {/* {getFormErrorMessage(field.name)} */}
                      {getFormErrorMessage(fieldState.error)}
                    </>
                  )}
                />
              </div>
              {/* Row 3  Country dropdown  */}
              <div className='flex flex-col gap-2 min-w-0 w-full md:col-span-2'>
                <Controller
                  name='address.countryCode'
                  control={control}
                  render={({ field, fieldState }) => (
                    <>
                      <div className='flex flex-col gap-1 '>
                        <IftaLabel className='w-3/8'>
                          <Select.Root
                            id={field.name}
                            value={field.value}
                            onBlur={field.onBlur}
                            onValueChange={(e: SelectValueChangeEvent) => {
                              field.onChange(e.value);
                              trigger('address.countryCode');
                            }}
                            options={filteredCountries}
                            optionLabel='name'
                            optionValue='value'
                            autoOptionFocus={true}
                            invalid={fieldState.invalid}
                            className='w-full'
                          >
                            <Select.Trigger
                              type='button'
                              className='w-full min-w-0'
                            >
                              <Select.Value
                                placeholder='Select a country'
                                className='truncate'
                              />
                              <Select.Indicator>
                                <ExpandMoreOutlinedIcon />
                              </Select.Indicator>
                              <Select.Clear type='button'>
                                <CloseIcon />
                              </Select.Clear>
                            </Select.Trigger>
                            <Select.Portal>
                              <Select.Positioner>
                                <Select.Popup>
                                  <Select.Header>
                                    <IconField.Root>
                                      <Select.Filter
                                        as={InputText}
                                        value={selectCountryFilterValue}
                                        onChange={(
                                          e: React.ChangeEvent<HTMLInputElement>,
                                        ) => {
                                          setSelectCountryFilterValue(
                                            e.target.value,
                                          );
                                        }}
                                      />
                                      <IconField.Inset>
                                        <SearchIcon />
                                      </IconField.Inset>
                                    </IconField.Root>
                                  </Select.Header>
                                  <Select.List
                                    style={{
                                      maxHeight: '14rem',
                                    }}
                                  >
                                    {filteredCountries.map((country, index) => (
                                      <Select.Option
                                        key={country.value}
                                        index={index}
                                        value={country.value}
                                        uKey={country.value}
                                      >
                                        <div className='flex items-center gap-2'>
                                          <span>{country.name}</span>
                                        </div>
                                      </Select.Option>
                                    ))}
                                  </Select.List>
                                  <Select.Empty className='text-sm'>
                                    No countries found
                                  </Select.Empty>
                                </Select.Popup>
                              </Select.Positioner>
                            </Select.Portal>
                          </Select.Root>
                          <Label htmlFor='address.countryCode'>Country</Label>
                        </IftaLabel>
                      </div>
                      {/* {getFormErrorMessage(field.name)} */}
                      {getFormErrorMessage(fieldState.error)}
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
            onClick={() => handleBack(stepper, '1')}
          >
            User
            <ArrowBackOutlinedIcon />
          </Button>
          <Button type='button' onClick={() => handleNext(stepper, '3')}>
            Organisation
            <ArrowForwardOutlinedIcon />
          </Button>
        </div>
      </>
    );
  };

  const renderOrgContent = (
    stepper: StepperRootInstance | null | undefined,
  ) => {
    return (
      <>
        <div className='flex flex-col gap-4 w-full'>
          <div className='border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 p-4 w-full'>
            <div className='grid gap-4 w-full grid-cols-1 md:grid-cols-2'>
              {/* Row 1 Legal Form account plan */}
              {/* Row 1 col 1 legal form */}
              <div className='flex flex-col  gap-2 min-w-0 '>
                <Controller
                  name='legalForm'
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
                              trigger('legalForm');
                            }}
                            options={orgLegalFormList}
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
                                placeholder='Select legal form'
                                className='truncate'
                              />
                              <Select.Indicator>
                                <ExpandMoreOutlinedIcon />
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
                          <Label htmlFor='legalForm'>Legal Form</Label>
                        </IftaLabel>
                      </div>
                      {/* {getFormErrorMessage(field.name)} */}
                      {getFormErrorMessage(fieldState.error)}
                    </>
                  )}
                />
              </div>

              {/* Row 1 col 2 account Plan*/}
              <div className='flex flex-col  gap-2 min-w-0 '>
                <Controller
                  name='accountType'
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
                              trigger('accountType');
                            }}
                            options={orgPlanList}
                            optionLabel='description'
                            optionValue='name'
                            invalid={fieldState.invalid}
                            className='w-full'
                          >
                            <Select.Trigger
                              type='button'
                              className='w-full min-w-0'
                            >
                              <Select.Value
                                placeholder='Select Account Plan'
                                className='truncate'
                              />
                              <Select.Indicator>
                                <ExpandMoreOutlinedIcon />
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
                          <Label htmlFor='accountPlan'>Account Plan</Label>
                        </IftaLabel>
                      </div>
                    </>
                  )}
                />
              </div>

              {/* row 2 Trading and legal name  */}
              {/* Row 2 col 1 Trading name  */}
              <div className='flex flex-col gap-2 min-w-0 bg-white mb:ml-1.5'>
                <Controller
                  name='tradingName'
                  control={control}
                  render={({ field, fieldState }) => (
                    <>
                      <div className='flex'>
                        <IftaLabel className='w-full'>
                          <InputText
                            id='tradingName'

                            value={field.value}
                            onChange={(e: ChangeEvent<HTMLInputElement>) => {
                              field.onChange(e.target.value);
                              trigger('tradingName');
                            }}
                            invalid={fieldState.invalid}
                            className='w-full'
                          />
                          <Label htmlFor='tradingName'>Trading Name</Label>
                        </IftaLabel>
                      </div>
                      {/* {getFormErrorMessage(field.name)} */}
                      {getFormErrorMessage(fieldState.error)}
                    </>
                  )}
                />
              </div>

              {/* Row 2 Column 2 Legal name */}
              <div className='flex flex-col gap-2 min-w-0 mr-1.5'>
                <Controller
                  name='legalName'
                  control={control}
                  render={({ field, fieldState }) => (
                    <>
                      <div className='flex'>
                        <IftaLabel className='w-full'>
                          <InputText
                            id='legalName'

                            value={field.value}
                            onChange={(e: ChangeEvent<HTMLInputElement>) => {
                              field.onChange(e.target.value);
                              trigger('legalName');
                            }}
                            invalid={fieldState.invalid}
                            className='w-full'
                          />
                          <Label htmlFor='legalName'>Legal Name</Label>
                        </IftaLabel>
                      </div>
                      {/* {getFormErrorMessage(field.name)} */}
                      {getFormErrorMessage(fieldState.error)}
                    </>
                  )}
                />
              </div>

              {/* Row 3 Identification row */}
              {/* Row 3 Column 1 Identification Type */}
              <div className='flex flex-col  gap-2 min-w-0 '>
                <Controller
                  name='idType'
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
                              trigger('idType');
                            }}
                            options={orgIdentificationCategoryList}
                            optionLabel='description'
                            optionValue='id'
                            invalid={fieldState.invalid}
                            className='w-full'
                          >
                            <Select.Trigger
                              type='button'
                              className='w-full min-w-0'
                            >
                              <Select.Value
                                placeholder='Select Identification Type'
                                className='truncate'
                              />
                              <Select.Indicator>
                                <ExpandMoreOutlinedIcon />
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
                          <Label htmlFor='idType'>Identification Type</Label>
                        </IftaLabel>
                      </div>
                      {/* {getFormErrorMessage(field.name)} */}
                      {getFormErrorMessage(fieldState.error)}
                    </>
                  )}
                />
              </div>

              {/* Row 3 Column 2 Identification Value */}
              <div className='flex flex-col  gap-2 min-w-0 '>
                <Controller
                  name='identification'
                  control={control}
                  render={({ field, fieldState }) => (
                    <>
                      <div className='flex'>
                        <IftaLabel className='w-full'>
                          <InputText
                            id='identification'

                            value={field.value}
                            onChange={(e: ChangeEvent<HTMLInputElement>) => {
                              field.onChange(e.target.value);
                              trigger('identification');
                            }}
                            invalid={fieldState.invalid}
                            className='w-full'
                          />
                          <Label htmlFor='identification'>
                            Identification Value
                          </Label>
                        </IftaLabel>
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
            onClick={() => handleBack(stepper, '2')}
          >
            <ArrowBackOutlinedIcon />
          </Button>
          <Button type='button' onClick={() => handleNext(stepper, '4')}>
            Next
            <ArrowForwardOutlinedIcon />
          </Button>
        </div>
      </>
    );
  };

  const renderConfirmContent = (
    stepper: StepperRootInstance | null | undefined,
  ) => {
    return (
      <>
        <div className='flex flex-col gap-4 w-full'>
          <div className='border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 p-4 w-full'>
            <Accordion.Root className=' w-full'>
              <Accordion.Panel value='1'>
                <Accordion.Header>
                  <Accordion.Trigger className='flex justify-between items-center w-full'>
                    User Details
                    <ExpandMoreIcon className='transition-transform duration-200 [[data-content-open]>&]:rotate-180' />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content>
                  {/* User details  block*/}
                  <div className='flex flex-col gap-4 max-w-[55ch]'>
                    <div className='border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium max-w-[55ch]'>
                      <div className='grid grid-cols-1 md:grid-cols-3 md:gap-4 w-full max-w-[55ch] mx-auto min-w-0'>
                        {/* Row 1: Salutation, First Name, Family Name */}
                        <div className='flex flex-col gap-2 min-w-0'>
                          <IftaLabel className='w-full'>
                            <InputText
                              id='honorific'
                              value={getValues('honorific')}
                              disabled
                              className='w-full'
                            />
                            <Label htmlFor='honorific'>Salutation</Label>
                          </IftaLabel>
                        </div>

                        {/* Row 1 Column 2: First Name */}
                        <div className='flex flex-col gap-2 min-w-0'>
                          <IftaLabel className='w-full'>
                            <InputText
                              id='firstName'
                              value={getValues('firstName')}
                              disabled
                              className='w-full'
                            />
                            <Label htmlFor='firstName'>First Name</Label>
                          </IftaLabel>
                        </div>

                        {/* Row 1 Column 3: Family Name */}
                        <div className='flex flex-col gap-2 min-w-0'>
                          <IftaLabel className='w-full'>
                            <InputText
                              id='familyName'
                              value={getValues('familyName')}
                              disabled
                              className='w-full'
                            />
                            <Label htmlFor='familyName'>Family Name</Label>
                          </IftaLabel>
                        </div>

                        {/* Row 2 Display Name, Email */}
                        <div className={fieldWrapperClassSpan2}>
                          <IftaLabel className='w-full'>
                            <InputText
                              id='displayName'
                              value={getValues('displayName')}
                              disabled
                              className='w-full'
                            />
                            <Label htmlFor='displayName'>Display Name</Label>
                          </IftaLabel>
                        </div>

                        {/* Email */}
                        <div className='flex flex-col gap-2 min-w-0'>
                          <IftaLabel className='w-full'>
                            <InputText
                              id='email'
                              value={getValues('email')}
                              disabled
                              className='w-full'
                            />
                            <Label htmlFor='email'>Email</Label>
                          </IftaLabel>
                        </div>
                      </div>
                    </div>
                  </div>
                </Accordion.Content>
              </Accordion.Panel>
              <Accordion.Panel value='2'>
                <Accordion.Header>
                  <Accordion.Trigger className='flex justify-between items-center w-full'>
                    Address Details
                    <ExpandMoreIcon className='transition-transform duration-200 [[data-content-open]>&]:rotate-180' />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content>
                  <div className='flex flex-col gap-4 w-full'>
                    <div className='border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 p-4 w-full'>
                      <div className='grid gap-4 w-full grid-cols-1 md:grid-cols-[auto_1fr]'>
                        {/* Row 1 House number, house name, street */}
                        {/* House Number */}
                        <div className='flex flex-col  gap-2 min-w-0 w-full  md:col-start-1'>
                          <div className='flex items-end  gap-2 min-w-0 '>
                            <div className='gap-2 shrink-0 relative'>
                              <IftaLabel className='w-full'>
                                <InputNumber.Root
                                  id='address.houseNumber'
                                  value={Number(
                                    getValues('address.houseNumber'),
                                  )}
                                  disabled

                                  className='w-28'
                                  allowEmpty={true}
                                >
                                  <InputNumber.Input className='w-full'></InputNumber.Input>
                                </InputNumber.Root>
                                <Label htmlFor='address.houseNumber'>
                                  House Number
                                </Label>
                              </IftaLabel>
                            </div>
                            <span className='shrink-0 pb-3 text-lg text-surface-600 dark:text-surface-300'>
                              /
                            </span>
                            <div className='flex'>
                              <IftaLabel className='w-full'>
                                <InputText
                                  id='address.houseName'

                                  value={getValues('address.houseName') || ''}
                                  disabled
                                  className='w-full'
                                />
                                <Label htmlFor='address.houseName'>
                                  House Name
                                </Label>
                              </IftaLabel>
                            </div>
                          </div>
                        </div>
                        {/* Row 1  Column 2: Street */}
                        <div className='flex flex-col gap-2 min-w-0'>
                          <div className='flex'>
                            <IftaLabel className='w-full'>
                              <InputText
                                id='address.street'

                                value={getValues('address.street') || ''}
                                disabled
                                className='w-full'
                              />
                              <Label htmlFor='address.street'>Street</Label>
                            </IftaLabel>
                          </div>
                        </div>

                        {/* Row 2 Column 1 Street 2 */}
                        <div className='flex flex-col  gap-2 min-w-0 w-full  md:col-start-1'>
                          <div className='flex'>
                            <IftaLabel className='w-full'>
                              <InputText
                                id='address.street2'

                                value={getValues('address.street2') || ''}
                                disabled
                                className='w-full'
                              />
                              <Label htmlFor='address.stree2'>
                                Additional Street 2
                              </Label>
                            </IftaLabel>
                          </div>
                        </div>

                        {/* Row 2 Column 2 Street 2  */}
                        <div className='flex flex-col gap-2 min-w-0 '>
                          <div className='flex'>
                            <IftaLabel className='w-full'>
                              <InputText
                                id='address.street3'

                                value={getValues('address.street3') || ''}
                                disabled
                                className='w-full'
                              />
                              <Label htmlFor='address.stree3'>
                                Additional Street 3
                              </Label>
                            </IftaLabel>
                          </div>
                        </div>

                        {/* Row 3 town   */}
                        <div className='flex flex-col gap-2 min-w-0 md:col-span-2'>
                          <div className='flex'>
                            <IftaLabel className='w-1/2'>
                              <InputText
                                id='address.town'

                                value={getValues('address.town') || ''}
                                disabled
                                className='w-6/8'
                              />
                              <Label htmlFor='address.town'>Town</Label>
                            </IftaLabel>
                          </div>
                        </div>

                        {/* Row 3 col 1 County */}
                        <div className='flex flex-col gap-2 min-w-0 w-full '>
                          <div className='flex'>
                            <IftaLabel className='w-full'>
                              <InputText
                                id='address.county'

                                value={getValues('address.county') || ''}
                                disabled
                                className='w-full'
                              />
                              <Label htmlFor='address.town'>County</Label>
                            </IftaLabel>
                          </div>
                        </div>
                        {/* Row 3 col 2 post code */}
                        <div className='flex flex-col gap-2 min-w-0 w-full '>
                          <div className='flex'>
                            <IftaLabel className='w-full'>
                              <InputText
                                id='address.postCode'

                                value={getValues('address.postCode') || ''}
                                disabled
                                className='w-full'
                              />
                              <Label htmlFor='address.town'>Postal Code</Label>
                            </IftaLabel>
                          </div>
                        </div>

                        {/* Row 3  Country dropdown  */}
                        <div className='flex flex-col gap-2 min-w-0 w-full md:col-span-2'>
                          <div className='flex flex-col gap-1 '>
                            <IftaLabel className='w-3/8'>
                              <Select.Root
                                id='countryCode'
                                value={getValues('address.countryCode') || ''}

                                options={filteredCountries}
                                optionLabel='name'
                                optionValue='value'
                                autoOptionFocus={true}
                                disabled
                                className='w-full'
                              >
                                <Select.Trigger
                                  type='button'
                                  className='w-full min-w-0'
                                >
                                  <Select.Value
                                    placeholder='Select a country'
                                    className='truncate'
                                  />
                                  <Select.Indicator>
                                    <ExpandMoreOutlinedIcon />
                                  </Select.Indicator>
                                  <Select.Clear type='button'>
                                    <CloseIcon />
                                  </Select.Clear>
                                </Select.Trigger>
                                <Select.Portal>
                                  <Select.Positioner>
                                    <Select.Popup>
                                      <Select.Header>
                                        <IconField.Root>
                                          <Select.Filter
                                            as={InputText}
                                            value={selectCountryFilterValue}
                                            onChange={(
                                              e: React.ChangeEvent<HTMLInputElement>,
                                            ) => {
                                              setSelectCountryFilterValue(
                                                e.target.value,
                                              );
                                            }}
                                          />
                                          <IconField.Inset>
                                            <SearchIcon />
                                          </IconField.Inset>
                                        </IconField.Root>
                                      </Select.Header>
                                      <Select.List
                                        style={{
                                          maxHeight: '14rem',
                                        }}
                                      >
                                        {filteredCountries.map(
                                          (country, index) => (
                                            <Select.Option
                                              key={country.value}
                                              index={index}
                                              value={country.value}
                                              uKey={country.value}
                                            >
                                              <div className='flex items-center gap-2'>
                                                <span>{country.name}</span>
                                              </div>
                                            </Select.Option>
                                          ),
                                        )}
                                      </Select.List>
                                      <Select.Empty className='text-sm'>
                                        No countries found
                                      </Select.Empty>
                                    </Select.Popup>
                                  </Select.Positioner>
                                </Select.Portal>
                              </Select.Root>
                              <Label htmlFor='address.countryCode'>
                                Country
                              </Label>
                            </IftaLabel>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Accordion.Content>
              </Accordion.Panel>
              <Accordion.Panel value='3'>
                <Accordion.Header>
                  <Accordion.Trigger className='flex justify-between items-center w-full'>
                    Organisation Details
                    <ExpandMoreIcon className='transition-transform duration-200 [[data-content-open]>&]:rotate-180' />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content>
                  <div className='flex flex-col gap-4 w-full'>
                    <div className='border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 p-4 w-full'>
                      <div className='grid gap-4 w-full grid-cols-1 md:grid-cols-2'>
                        {/* Row 1 col 1 legal form */}
                        <div className='flex flex-col  gap-2 min-w-0 '>
                          <div className='flex flex-col gap-1 '>
                            <IftaLabel className='w-full'>
                              <Select.Root
                                id=''
                                value={getValues('legalForm') || ''}

                                options={orgLegalFormList}
                                optionLabel='label'
                                optionValue='value'
                                disabled
                                className='w-full'
                              >
                                <Select.Trigger
                                  type='button'
                                  className='w-full min-w-0'
                                >
                                  <Select.Value
                                    placeholder='Select legal form'
                                    className='truncate'
                                  />
                                  <Select.Indicator>
                                    <ExpandMoreOutlinedIcon />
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
                              <Label htmlFor='legalForm'>Legal Form</Label>
                            </IftaLabel>
                          </div>
                        </div>

                        {/* Row 1 col 2 account Plan*/}
                        <div className='flex flex-col  gap-2 min-w-0 '>
                          <div className='flex flex-col gap-1 '>
                            <IftaLabel className='w-full'>
                              <Select.Root
                                id='accountType'
                                value={getValues('accountType') || ''}

                                options={orgPlanList}
                                optionLabel='description'
                                optionValue='id'
                                disabled
                                className='w-full'
                              >
                                <Select.Trigger
                                  type='button'
                                  className='w-full min-w-0'
                                >
                                  <Select.Value
                                    placeholder='Select Account Plan'
                                    className='truncate'
                                  />
                                  <Select.Indicator>
                                    <ExpandMoreOutlinedIcon />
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
                              <Label htmlFor='accountPlan'>Account Plan</Label>
                            </IftaLabel>
                          </div>
                        </div>

                        {/* row 2 Trading and legal name  */}
                        {/* Row 2 col 1 Trading name */}
                        <div className='flex flex-col gap-2 min-w-0 bg-white mb:ml-1.5'>
                          <div className='flex'>
                            <IftaLabel className='w-full'>
                              <InputText
                                id='tradingName'

                                value={getValues('tradingName') || ''}
                                disabled
                                className='w-full'
                              />
                              <Label htmlFor='tradingName'>Trading Name</Label>
                            </IftaLabel>
                          </div>
                        </div>

                        {/* Row 2 Column 2 Legal name */}
                        <div className='flex flex-col gap-2 min-w-0 mr-1.5'>
                          <div className='flex'>
                            <IftaLabel className='w-full'>
                              <InputText
                                id='legalName'

                                value={getValues('legalName') || ''}
                                disabled
                                className='w-full'
                              />
                              <Label htmlFor='legalName'>Legal Name</Label>
                            </IftaLabel>
                          </div>
                        </div>

                        {/* Row 3 Column 1 Identification Type */}
                        <div className='flex flex-col  gap-2 min-w-0 '>
                          <div className='flex flex-col gap-1 '>
                            <IftaLabel className='w-full'>
                              <Select.Root
                                id='idType'
                                value={getValues('idType') || ''}

                                options={orgIdentificationCategoryList}
                                optionLabel='description'
                                optionValue='id'
                                disabled
                                className='w-full'
                              >
                                <Select.Trigger
                                  type='button'
                                  className='w-full min-w-0'
                                >
                                  <Select.Value
                                    placeholder='Select Identification Type'
                                    className='truncate'
                                  />
                                  <Select.Indicator>
                                    <ExpandMoreOutlinedIcon />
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
                              <Label htmlFor='idType'>
                                Identification Type
                              </Label>
                            </IftaLabel>
                          </div>
                        </div>

                        {/* Row 3 Column 2 Identification Value */}
                        <div className='flex flex-col  gap-2 min-w-0 '>
                          <div className='flex'>
                            <IftaLabel className='w-full'>
                              <InputText
                                id='identification'

                                value={getValues('identification') || ''}
                                disabled
                                className='w-full'
                              />
                              <Label htmlFor='identification'>
                                Identification
                              </Label>
                            </IftaLabel>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Accordion.Content>
              </Accordion.Panel>
            </Accordion.Root>
            {/* confirm toggle button */}
            <div className='flex flex-col  justify-center items-center gap-2 min-w-0  '>
              <Controller
                name='confirmCorrect'
                control={control}
                render={({ field, fieldState }) => (
                  <>
                    <div className='flex flex-col  gap-2 min-w-0  mt-2.5'>
                      <div className='flex justify-center items-center gap-2'>
                        <label
                          htmlFor='confirmCorrect'
                          className={
                            fieldState.invalid ? 'text-red-500' : undefined
                          }
                        >
                          Confirm the entries are correct?
                        </label>
                        <ToggleSwitch.Root
                          id='confirmCorrect'

                          value={field.value}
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
                      </div>

                      {getFormErrorMessage(fieldState.error)}
                    </div>
                  </>
                )}
              />
            </div>
          </div>
        </div>

        <div className='flex pt-6 justify-between'>
          <Button
            type='button'
            severity='secondary'
            onClick={() => handleBack(stepper, '3')}
          >
            <ArrowBackOutlinedIcon />
          </Button>
          <Button
            type='submit'
            severity='success'
            onClick={handleSubmit(onFinalSubmit, (errors) => {
              console.warn('RHF errors:', errors);
              alert(
                `onSubmitSignUp errors: ${JSON.stringify(errors, null, 2)}`,
              );
            })}
          >
            Save
            <SaveIcon />
          </Button>
        </div>
      </>
    );
  };

  const steps: StepDef[] = [
    {
      value: '1',
      title: 'User',
      content: (instance) => renderUserContent(instance.stepper),
    },
    {
      value: '2',
      title: 'Address',

      content: (instance) => renderAddressContent(instance.stepper),
    },
    {
      value: '3',
      title: 'Organisation',
      content: (instance) => renderOrgContent(instance.stepper),
    },
    {
      value: '4',
      title: 'Review and Save',
      content: (instance) => renderConfirmContent(instance.stepper),
    },
  ];
  {
    renderToast('onfinalSubmit');
  }
  if (isNarrow) {
    return (
      <>
        <AppToaster group={TOAST_GROUP} />
        <Stepper.Root
          value={activeStep}
          onValueChange={(e: any) => setActiveStep(String(e.value))}
          linear
        >
          {steps.map((s) => (
            <Stepper.Item key={s.value} value={s.value}>
              <Stepper.Step>
                <Stepper.Header>
                  <Stepper.Number>{s.value}</Stepper.Number>
                  <Stepper.Title>{s.title}</Stepper.Title>
                </Stepper.Header>
              </Stepper.Step>
              <Stepper.Panel>
                {(instance: StepperPanelInstance) => (
                  <>
                    <Stepper.Separator />
                    <Stepper.Content>{s.content(instance)}</Stepper.Content>
                  </>
                )}
              </Stepper.Panel>
            </Stepper.Item>
          ))}
        </Stepper.Root>
      </>
    );
  } else {
    return (
      <>
        <AppToaster group={TOAST_GROUP} />
        <form className='space-y-6 w-full' onSubmit={(e) => e.preventDefault()}>
          <Card.Root className='max-w-4xl  mx-auto'>
            <Card.Body className='space-y-4'>
              <Card.Caption>
                <Card.Title>Sign up</Card.Title>
              </Card.Caption>
              <Card.Content>
                <Stepper.Root
                  value={activeStep}
                  onValueChange={(e: any) => setActiveStep(String(e.value))}
                  linear
                >
                  <Stepper.List>
                    <Stepper.Step value='1'>
                      <Stepper.Header>
                        <Stepper.Number>1</Stepper.Number>
                        <Stepper.Title>User Details</Stepper.Title>
                      </Stepper.Header>
                      <Stepper.Separator />
                    </Stepper.Step>
                    <Stepper.Step value='2'>
                      <Stepper.Header>
                        <Stepper.Number>2</Stepper.Number>
                        <Stepper.Title>Address details</Stepper.Title>x{' '}
                      </Stepper.Header>
                    </Stepper.Step>
                    <Stepper.Step value='3'>
                      <Stepper.Header>
                        <Stepper.Number>3</Stepper.Number>
                        <Stepper.Title>Organisation Details</Stepper.Title>
                      </Stepper.Header>
                    </Stepper.Step>
                    <Stepper.Step value='4'>
                      <Stepper.Header>
                        <Stepper.Number>4</Stepper.Number>
                        <Stepper.Title>Review and save</Stepper.Title>
                      </Stepper.Header>
                    </Stepper.Step>
                  </Stepper.List>
                  <Stepper.Panels>
                    <Stepper.Panel value='1'>
                      {(instance: StepperPanelInstance) => {
                        const { stepper } = instance;
                        return renderUserContent(stepper);
                      }}
                    </Stepper.Panel>

                    <Stepper.Panel value='2'>
                      {(instance: StepperPanelInstance) => {
                        const { stepper } = instance;
                        return renderAddressContent(stepper);
                      }}
                    </Stepper.Panel>

                    <Stepper.Panel value='3'>
                      {(instance: StepperPanelInstance) => {
                        const { stepper } = instance;
                        return renderOrgContent(stepper);
                      }}
                    </Stepper.Panel>
                    {/* <Stepper.Panel asChild value='4'> */}
                    <Stepper.Panel value='4'>
                      {(instance: StepperPanelInstance) => {
                        const { stepper } = instance;
                        return renderConfirmContent(stepper);
                      }}
                    </Stepper.Panel>
                  </Stepper.Panels>
                </Stepper.Root>
              </Card.Content>
            </Card.Body>
          </Card.Root>
        </form>
      </>
    );
  }
}
