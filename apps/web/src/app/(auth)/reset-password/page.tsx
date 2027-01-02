'use client';

import { Button } from '@primereact/ui/button';
import { Card } from '@primereact/ui/card';
import { InputPassword } from '@primereact/ui/inputpassword';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { passwordRequirements } from '~/src/constants/passordtests';
import { client } from '~/src/lib/auth-client';

export default function ResetPassword() {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('The passwords do not match.');
      return;
    }

    const failed = passwordRequirements.filter((r) => !r.test(password));
    if (failed.length > 0) {
      setError(
        `Password needs: ${failed.map((r) => r.label.toLowerCase()).join('; ')}.`,
      );
      return;
    }

    // Better-auth redirects here with ?token=... (or ?error=INVALID_TOKEN).
    const token = new URLSearchParams(window.location.search).get('token');
    if (!token) {
      setError(
        'This reset link is invalid or has expired. Please request a new one.',
      );
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await client.resetPassword({ newPassword: password, token });
      if (res.error) {
        setError(res.error.message ?? 'Unable to reset your password.');
        return;
      }
      router.push('/sign-in');
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className='flex flex-col items-center justify-center min-h-[calc(100vh-10rem)]'>
      <Card.Root className='w-87.5'>
        <Card.Body className='space-y-4'>
          <Card.Caption>
            <Card.Title>Reset password</Card.Title>
            <Card.Subtitle>
              Enter new password and confirm it to reset your password
            </Card.Subtitle>
          </Card.Caption>

          <Card.Content>
            <form onSubmit={handleSubmit}>
              <div className='grid w-full items-center gap-2'>
                <div className='flex flex-col space-y-1.5'>
                  <label htmlFor='passwordNew'>New password</label>
                  <InputPassword
                    id='passwordNew'
                    value={password}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setPassword(e.target.value)
                    }
                    autoComplete='new-password'
                    placeholder='Password'
                  />
                  <ul
                    className='text-sm space-y-0.5'
                    aria-label='Password requirements'
                  >
                    {passwordRequirements.map((req) => {
                      const ok = req.test(password);
                      return (
                        <li
                          key={req.id}
                          className={ok ? 'text-green-600' : 'text-gray-500'}
                        >
                          <i className={`pi ${ok ? 'pi-check' : 'pi-circle'} mr-2`} />
                          {req.label}
                        </li>
                      );
                    })}
                  </ul>
                </div>
                <div className='flex flex-col space-y-1.5'>
                  <label htmlFor='passwordConfirm'>Confirm password</label>
                  <InputPassword
                    id='passwordConfirm'
                    value={confirmPassword}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setConfirmPassword(e.target.value)
                    }
                    autoComplete='new-password'
                    placeholder='Confirm password'
                  />
                </div>
              </div>
              {error && (
                <div className='mt-4 text-red-600' role='alert'>
                  <i className='pi pi-exclamation-circle mr-2' />
                  {error}
                </div>
              )}
              <Button
                className='w-full mt-4'
                type='submit'
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Resetting...' : 'Reset password'}
              </Button>
            </form>
          </Card.Content>
        </Card.Body>
      </Card.Root>
    </div>
  );
}
