'use client';
import { FileUpload } from '@primereact/ui/fileupload';
import type {
  FileUploadHandlerEvent,
  FileUploadRootInstance,
} from '@primereact/ui/fileupload';
import { Button } from '@primereact/ui/button';
import Papa from 'papaparse';
import FileUploadOutlinedIcon from '@mui/icons-material/FileUploadOutlined';
import { useRef, useState } from 'react';
import { useClientQueries } from '@zenstackhq/tanstack-query/react';
import { schema } from '~/src/zenstack/schema';
import { countryCSVRowIF } from '~/src/interface/country3166.interface';
import { ISO3166Country } from '~/src/zenstack/models';
import { ISO3166CountryUI } from '~/src/types/ui-types/country';
import { AppToaster } from '~/src/components/client/utilities/AppToaster';
import {
  toast,
  Toaster,
  ToasterRegionInstance,
  ToastType,
} from '@primereact/ui/toaster';
import { InputGroup } from '@primereact/ui/inputgroup';
import { usePageTitle } from '~/src/lib/page-title-context';
import { useSetPageTitle } from '~/src/lib/helper/useSetPageTitle';

interface LoadCounutriesProps {
  userId: string;
}

export default function LoadCountriesUI({ userId }: LoadCounutriesProps) {
  // const { setTitle } = usePageTitle();
  // setTitle('Upload Countries');
  useSetPageTitle('Upload Countries');
  const TOAST_GROUP = 'signup';
  const client = useClientQueries(schema);
  const createCountries = client.iSO3166Country.useCreateManyAndReturn({
    // optimisticUpdate: true,
  });

  const [loading, setLoading] = useState(false);

  const handleUpload = async (event: FileUploadHandlerEvent) => {
    const file = event.files?.[0];

    if (!file) return;
    console.log(`file is ${JSON.stringify(file, null, 2)}`);
    setLoading(true);
    Papa.parse<countryCSVRowIF>(file, {
      header: true,
      skipEmptyLines: true,
      transformHeader: (header) => header.trim(),
      complete: async (results) => {
        try {
          const rows = results.data;
          // console.log(`rows ${JSON.stringify(rows, null, 2)}`);

          // Basic validation example
          const cleaned = rows.map((row) => ({
            name: row.name.trim(),
            alpha2: row.alpha2.trim(),
            alpha3: row.alpha3.trim(),
            countryCode: row.countryCode.trim(),
            iso3166: row.iso3166.trim(),
            region: row.region.trim(),
            subRegion: row.subRegion.trim(),
            intermediateRegion: row.intermediateRegion.trim(),
            intermediateRegionCode: row.intermediateRegionCode.trim(),
            createdById: userId, // omit if using Option A
          }));
          console.log(`records read ${cleaned.length}`);
          const created = await createCountries.mutateAsync({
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
          console.error(err);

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
