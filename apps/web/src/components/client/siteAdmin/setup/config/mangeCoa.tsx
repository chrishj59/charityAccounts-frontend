'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useClientQueries } from '@zenstackhq/tanstack-query/react';
import { useForm } from 'react-hook-form';
import { ChartOfAccountsDto, coaListIF } from '~/src/dto/chartOfAccounts.dto';
import { useSetPageTitle } from '~/src/lib/helper/useSetPageTitle';
import { schema } from '@rationes/db/schema-lite';
import {
  coaFormValues,
  coaNewSchema,
} from '~/src/zodSchema/coa/coa.new.schema';

interface ManageCoaProps {
  userId: string;
  orgId: string;
  coaList: ChartOfAccountsDto[];
}

export default function ManageCoaUI({
  userId,
  orgId,
  coaList,
}: ManageCoaProps) {
  useSetPageTitle('Create Chart of Accounts');

  const TOAST_GROUP = 'manageTeamRole';
  const client = useClientQueries(schema);
  const createCoa = client.chartOfAccounts.useCreate({
    optimisticUpdate: true,
  });

  const emptyCoa: coaFormValues = {
    name: '',
    GlAccountLength: 10,
    PartnerLength: 10,
  };

  const {
    control,
    trigger,
    formState: { errors },
    handleSubmit,
    reset,
    setValues,
  } = useForm<coaFormValues>({
    resolver: zodResolver(coaNewSchema),

    defaultValues: emptyCoa,
    mode: 'onChange',
    reValidateMode: 'onChange',
  });

  const getFormErrorMessage = (name: string) => {
    return (
      errors[name as keyof coaFormValues] && (
        <small className='p-error'>
          {errors[name as keyof coaFormValues]?.message}
        </small>
      )
    );
  };

  const onSubmitNewCOA = async (coaData: coaFormValues) => {
    console.log('onSubmitNewCOA called with: ', coaData);
  };
  return <div>Create Chart of accounts UI called</div>;
}
