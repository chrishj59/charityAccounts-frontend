'use client';

import { useState, type ChangeEvent, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, LoaderCircle } from 'lucide-react';

import { Button } from '@primereact/ui/button';
import { Card } from '@primereact/ui/card';
import { IconField } from '@primereact/ui/iconfield';
import {
  InputPassword,
  type InputPasswordMaskChangeEvent,
  type InputPasswordValueChangeEvent,
} from '@primereact/ui/inputpassword';
import { InputText } from '@primereact/ui/inputtext';
import { Label } from '@primereact/ui/label';
import {
  ToggleSwitch,
  type ToggleSwitchRootChangeEvent,
} from '@primereact/ui/toggleswitch';

import { signIn } from '~/src/lib/auth-client';
import { notify } from '~/src/lib/notify';

export default function SignIn() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mask, setMask] = useState(true);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await signIn.email(
      {
        email,
        password,
        callbackURL: '/secure',
        rememberMe,
      },
      {
        onRequest: () => setLoading(true),
        onResponse: () => setLoading(false),
        onError: (ctx) => {
          notify({
            title: 'Sign in failed',
            description: ctx.error.message,
            severity: 'error',
          });
        },
        onSuccess: () => {
          router.push('/secure');
        },
      },
    );
  };

  return (
    <Card.Root className='w-full max-w-md mx-auto'>
      <Card.Body>
        <Card.Caption>
          <Card.Title>Sign In</Card.Title>
          <Card.Subtitle>
            Enter your email below to login to your account
          </Card.Subtitle>
        </Card.Caption>
        <Card.Content>
          <form onSubmit={handleSubmit} className='flex flex-col gap-4'>
            <div className='flex flex-col gap-1'>
              <Label htmlFor='email'>Email</Label>
              <InputText
                id='email'
                type='email'
                placeholder='m@example.com'
                autoComplete='email'
                required
                fluid
                value={email}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  setEmail(e.target.value)
                }
              />
            </div>

            <div className='flex flex-col gap-1'>
              <Label htmlFor='password'>Password</Label>
              <IconField.Root>
                <InputPassword
                  className='w-full'
                  id='password'
                  placeholder='Password'
                  autoComplete='current-password'
                  mask={mask}
                  onMaskChange={(e: InputPasswordMaskChangeEvent) =>
                    setMask(e.value)
                  }
                  value={password}
                  onValueChange={(e: InputPasswordValueChangeEvent) =>
                    setPassword(e.value ?? '')
                  }
                />
                <IconField.Inset>
                  <button
                    type='button'
                    aria-label={mask ? 'Show password' : 'Hide password'}
                    onClick={() => setMask((m) => !m)}
                  >
                    {mask ? <Eye size={18} /> : <EyeOff size={18} />}
                  </button>
                </IconField.Inset>
              </IconField.Root>
            </div>

            <div className='flex items-center gap-2'>
              <ToggleSwitch.Root
                id='rememberMe'
                value={rememberMe}
                onCheckedChange={(e: ToggleSwitchRootChangeEvent) =>
                  setRememberMe(e.checked)
                }
              >
                <ToggleSwitch.Control>
                  <ToggleSwitch.Handle />
                </ToggleSwitch.Control>
              </ToggleSwitch.Root>
              <Label htmlFor='rememberMe'>Remember me</Label>
            </div>

            <Button type='submit' disabled={loading} className='w-full'>
              {loading ? (
                <LoaderCircle size={16} className='animate-spin' />
              ) : (
                'Login'
              )}
            </Button>

            <div className='flex justify-between text-sm'>
              <Button
                as={Link}
                href='/forget-password'
                variant='link'
                className='p-0'
              >
                Forgot password?
              </Button>
            </div>

            <p className='text-center text-xs text-neutral-500'>
              Secured by <span className='text-orange-400'>better-auth.</span>
            </p>
          </form>
        </Card.Content>
      </Card.Body>
    </Card.Root>
  );
}
