export const passwordRequirements = [
  {
    id: 'minLength',
    label: 'At least 10 characters',
    test: (value: string) => value.length >= 10,
  },
  {
    id: 'uppercase',
    label: 'Contains uppercase letter',
    test: (value: string) => /[A-Z]/.test(value),
  },
  {
    id: 'lowercase',
    label: 'Contains lowercase letter',
    test: (value: string) => /[a-z]/.test(value),
  },
  {
    id: 'number',
    label: 'Contains number',
    test: (value: string) => /[0-9]/.test(value),
  },
  {
    id: 'symbol',
    label: 'Contains special character',
    test: (value: string) => /[^a-zA-Z0-9]/.test(value),
  },
];
