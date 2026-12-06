'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Card } from '@primereact/ui/card';
import { Label } from '@primereact/ui/label';

import { FloatLabel } from '@primereact/ui/floatlabel';
import { InputText } from '@primereact/ui/inputtext';
import { Button } from '@primereact/ui/button';
import { Eye } from '@primeicons/react/eye';
import { EyeSlash } from '@primeicons/react/eye-slash';
import { toast } from '@primereact/ui/toaster';
type Severity =
  'success' | 'error' | 'warn' | 'info' | 'secondary' | 'contrast';

import {
  InputPasswordMaskChangeEvent,
  InputPasswordValueChangeEvent,
} from '@primereact/ui/inputpassword';
import { IconField } from '@primereact/ui/iconfield';
import CloseIcon from '@mui/icons-material/Close';
import CheckIcon from '@mui/icons-material/Check';
import { InputPassword } from '@primereact/ui/inputpassword';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { UserLoginUI } from '~/src/types/ui-types/export';
import { signinInputValues, signinSchema } from '~/src/zodSchema/signIn.schema';
import { ChangeEvent, useState } from 'react';
import { passwordRequirements } from '~/src/constants/passordtests';
import { signIn } from '~/src/lib/auth-client';
import { notify } from '~/src/lib/notify';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined';

export default function SignInCharitas() {
  const [mask, setMask] = useState<boolean>(true);
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const emptyLogin: UserLoginUI = {
    email: '',
    password: '',
  };

  const {
    control,
    trigger,
    formState: { errors },
    handleSubmit,
    reset,
    setValues,
  } = useForm<signinInputValues>({
    resolver: zodResolver(signinSchema),

    defaultValues: emptyLogin,
    mode: 'onChange',
    reValidateMode: 'onChange',
  });

  const getFormErrorMessage = (name: string) => {
    return (
      errors[name as keyof signinInputValues] && (
        <small className='p-error'>
          {errors[name as keyof signinInputValues]?.message}
        </small>
      )
    );
  };

  const onSubmitSignin = async (signInData: signinInputValues) => {
    const { data, error } = await signIn.email(
      {
        email: signInData.email,
        password: signInData.password,
        callbackURL: '/secure/home',
        // rememberMe,
      },
      {
        onRequest: () => {
          setLoading(true);
        },
        onResponse: () => {
          setLoading(false);
        },
        onError: (ctx) => {
          alert(
            `signin failed error message ${JSON.stringify(ctx.error, null, 2)}`,
          );
          notify({
            title: 'Sigin failed',
            description: ctx.error.message,
            severity: 'error',
          }); // toast.(ctx.error.message);
        },
        onSuccess: async () => {
          router.push('/secure/home');
        },
      },
    );
  };
  return (
    <Card.Root className='max-w-sm mx-auto'>
      <Card.Body className='space-y-4'>
        <Card.Caption>
          <Card.Title>Sign in</Card.Title>
        </Card.Caption>
        <Card.Content>
          <form
            className='space-y-6'
            onSubmit={handleSubmit(onSubmitSignin, (errors) =>
              console.warn('RHF errors:', errors),
            )}
          >
            <div className='flex flex-col gap-2'>
              <Controller
                name='email'
                control={control}
                render={({ field, fieldState }) => (
                  <>
                    <div className='flex justify-center'>
                      <FloatLabel>
                        <InputText
                          id='email'
                          type='email'
                          value={field.value}
                          onChange={(e: ChangeEvent<HTMLInputElement>) =>
                            field.onChange(e.target.value)
                          }
                          invalid={fieldState.invalid}
                        />
                        <Label htmlFor='email'>Email</Label>
                      </FloatLabel>
                    </div>
                    {getFormErrorMessage(field.name)}
                  </>
                )}
              />
            </div>
            <div className='flex flex-col gap-2'>
              <Controller
                name='password'
                control={control}
                render={({ field, fieldState }) => (
                  <>
                    <div className='flex justify-center'>
                      <IconField.Root>
                        <InputPassword
                          mask={mask}
                          onMaskChange={(e: InputPasswordMaskChangeEvent) =>
                            setMask(e.value)
                          }
                          value={field.value}
                          onValueChange={(e: InputPasswordValueChangeEvent) =>
                            field.onChange(e.value)
                          }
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
                        </IconField.Inset>
                      </IconField.Root>
                    </div>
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
                    {getFormErrorMessage(field.name)}
                  </>
                )}
              />
              <Button
                as={Link}
                href='/forgot-password'
                variant='link'
                className='p-0'
              >
                Forgot password?
              </Button>
            </div>
            <Card.Footer className='flex flex-col gap-4'>
              <Button type='submit' variant='outlined'>
                Login
              </Button>
              <Button type='submit' severity='secondary' variant='outlined'>
                Login with Google
              </Button>
              <Button type='submit' severity='secondary' variant='outlined'>
                Login with Facebook
              </Button>
              <Button type='submit' severity='secondary' variant='outlined'>
                Login with Magic Link
              </Button>
              <div className='mt-2 text-center text-surface-500 text-sm'>
                Don’t have an account?{' '}
                <Button
                  as={Link}
                  href='/sign-up'
                  variant='link'
                  className='p-0'
                >
                  Sign up
                </Button>
              </div>
            </Card.Footer>
          </form>
        </Card.Content>
      </Card.Body>
    </Card.Root>
  );
}
