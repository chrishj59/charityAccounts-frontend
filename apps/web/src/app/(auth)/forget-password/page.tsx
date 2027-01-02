'use client';

import { Button } from '@primereact/ui/button';
import { Card } from '@primereact/ui/card';
import { InputText } from '@primereact/ui/inputtext';
import { client } from '~/src/lib/auth-client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function Component() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      await client.requestPasswordReset({
        email,
        redirectTo: '/reset-password',
      });
      setIsSubmitted(true);
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <main className='flex flex-col items-center justify-center min-h-[calc(100vh-10rem)]'>
        <Card.Root className='w-[350px]'>
          <Card.Header>
            <Card.Title>Check your email</Card.Title>
            <Card.Subtitle>
              We&apos;ve sent a password reset link to your email
            </Card.Subtitle>
          </Card.Header>
          <Card.Content>
            <div>
              <span className='pi pi-check-circle' /> If you don&apos;t see the
              email, check your spam folder.
            </div>
          </Card.Content>
          <Card.Footer>
            <Button
              variant='outlined'
              className='w-full'
              onClick={() => setIsSubmitted(false)}
            >
              <span className='pi pi-arrow-left mr-2' />
              Back to reset password
            </Button>
          </Card.Footer>
        </Card.Root>
      </main>
    );
  }

  return (
    <main className='flex flex-col items-center justify-center min-h-[calc(100vh-10rem)]'>
      <Card.Root className='w-[350px]'>
        <Card.Header>
          <Card.Title>Forgot password</Card.Title>
          <Card.Subtitle>Enter your email to reset your password</Card.Subtitle>
        </Card.Header>
        <Card.Content>
          <form onSubmit={handleSubmit}>
            <div className='flex flex-col space-y-1.5'>
              <label htmlFor='email'>Email</label>
              <InputText
                id='email'
                type='email'
                placeholder='Enter your email'
                value={email}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setEmail(e.target.value)
                }
                required
              />
            </div>
            {error && (
              <div className='mt-4'>
                <span className='pi pi-check-circle' /> {error}
              </div>
            )}
            <Button
              className='w-full mt-4'
              type='submit'
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Sending...' : 'Send reset link'}
            </Button>
          </form>
        </Card.Content>
        <Card.Footer>
          <Button
            variant='link'
            className='w-full'
            onClick={() => router.push('/sign-in')}
          >
            Back to sign in
          </Button>
        </Card.Footer>
      </Card.Root>
    </main>
  );
}
