'use client';
import { FileUpload } from '@primereact/ui/fileupload';
import type {
  FileUploadHandlerEvent,
  FileUploadRootInstance,
} from '@primereact/ui/fileupload';
import { Button } from '@primereact/ui/button';
import Papa from 'papaparse';
import FileUploadOutlinedIcon from '@mui/icons-material/FileUploadOutlined';
import { useState } from 'react';
import { useClientQueries } from '@zenstackhq/tanstack-query/react';
import { schema } from '@rationes/db/schema-lite';
import { useSetPageTitle } from '~/src/lib/helper/useSetPageTitle';
import { toast } from '@primereact/ui/toaster';
import {
  currency4217RowIF,
  currencyCSVRowIF,
} from '~/src/interface/currency4217.interface';
import { InputGroup } from '@primereact/ui/inputgroup';
import { AppToaster } from '~/src/components/client/utilities/AppToaster';
import { logError } from '../../../../../lib/helper/logError';
interface LoadCurrenciesProps {
  userId: string;
}

export default function LoadCurrenciesUI({ userId }: LoadCurrenciesProps) {
  useSetPageTitle('Upload Currencies');
  const TOAST_GROUP = 'currenyLoad';
  const client = useClientQueries(schema);
  const createCurrencies = client.iSO4217Currency.useCreateManyAndReturn({
    // optimisticUpdate: true,
  });

  const [loading, setLoading] = useState(false);

  const handleUpload = async (event: FileUploadHandlerEvent) => {
    const file = event.files?.[0];

    if (!file) return;
    console.log(`file is ${JSON.stringify(file, null, 2)}`);
    setLoading(true);
    Papa.parse<currencyCSVRowIF>(file, {
      header: true,
      skipEmptyLines: true,
      transformHeader: (header) => header.trim(),
      complete: async (results) => {
        try {
          const rows = results.data;

          // Basic validation example
          const cleaned = rows.map((row) => ({
            entity: row.Entity.trim(),
            currency: row.Currency.trim(),
            alphabeticCode: row.AlphabeticCode.trim(),
            numericCode: Number(row.NumericCode) ? Number(row.NumericCode) : 0,
            minorUnit: row.MinorUnit.trim(),
            withdrawalDate: row.WithdrawalDate.trim(),
            createdById: userId,
          }));

          const created = await createCurrencies.mutateAsync({
            data: cleaned,
            skipDuplicates: true,
          });

          toast.success({
            title: 'Countries loaded',
            description: `Created ${created.length} countries`,
            group: TOAST_GROUP,
          });
        } catch (err) {
          const message = err instanceof Error ? err.message : 'Unknown error';
          logError('Load currencies', err);

          toast.error({
            title: 'Could not save',
            description: message,
            group: TOAST_GROUP,
          });
        } finally {
          setLoading(false);
        }
      },
      error: (err) => {
        console.error('Parse error:', err);
        setLoading(false);
      },
    });
  };

  const renderFileUpload = () => {
    return (
      <div className='flex flex-col items-center gap-6'>
        <InputGroup.Root>
          <InputGroup.Addon>Upload Countries</InputGroup.Addon>

          <InputGroup.Addon>
            <FileUpload.Root
              name='countriesUpload'
              url='/api/upload'
              auto
              customUpload
              uploadHandler={handleUpload}
              maxFileSize={1000000}
            >
              {(instance: FileUploadRootInstance) => {
                const { state, hasFiles } = instance;
                return (
                  <FileUpload.Trigger
                    as={Button}
                    severity='secondary'
                    variant='outlined'
                    className='border-transparent!'
                  >
                    <FileUploadOutlinedIcon className='mr-2' />
                    {hasFiles
                      ? state.files.map((file) => file.name).join(', ')
                      : 'Choose file'}
                  </FileUpload.Trigger>
                );
              }}
            </FileUpload.Root>
          </InputGroup.Addon>
        </InputGroup.Root>
      </div>
    );
  };
  return (
    <div>
      <AppToaster group={TOAST_GROUP} />
      {renderFileUpload()}
    </div>
  );
}
