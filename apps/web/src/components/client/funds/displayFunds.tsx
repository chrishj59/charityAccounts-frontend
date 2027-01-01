'use client';
import { useSetPageTitle } from '~/src/lib/helper/useSetPageTitle';
import { FundRow } from '~/src/lib/helper/funds';
import ExpandMoreOutlinedIcon from '@mui/icons-material/ExpandMoreOutlined';
import ArrowForwardIosOutlinedIcon from '@mui/icons-material/ArrowForwardIosOutlined';
import type { DataTableExpansionEvent } from '@primereact/ui/datatable';
import React, { Fragment, useState } from 'react';
import { DataTable } from '@primereact/ui/datatable';
import { fundNewIF } from '~/src/dto/fundNew.dto';
import id from 'zod/v4/locales/id.cjs';

interface props {
  userId: string;
  orgId: string;
  funds: FundRow[];
}

export default function DisplayFundUI({ userId, orgId, funds }: props) {
  useSetPageTitle('Display Funds');

  const [fundList, setFundList] = useState<FundRow[]>(funds);
  const [expandedKeys, setExpandedKeys] = useState<Record<string, boolean>>({});

  const asFund = (item: unknown) => item as FundRow;
  return (
    <div className='w-full'>
      <DataTable.Root
        data={fundList}
        dataKey='id'
        expandedKeys={expandedKeys}
        onExpandedChange={(e: DataTableExpansionEvent) =>
          setExpandedKeys(e.value)
        }
      >
        <DataTable.TableContainer>
          <DataTable.Table style={{ minWidth: '50rem' }}>
            <DataTable.THead>
              <DataTable.THeadRow>
                <DataTable.THeadCell style={{ width: '3rem' }} />
                <DataTable.THeadCell>
                  <DataTable.THeadTitle>Name</DataTable.THeadTitle>
                </DataTable.THeadCell>
                <DataTable.THeadCell>
                  <DataTable.THeadTitle>Donor</DataTable.THeadTitle>
                </DataTable.THeadCell>
                <DataTable.THeadCell>
                  <DataTable.THeadTitle>Type</DataTable.THeadTitle>
                </DataTable.THeadCell>
                <DataTable.THeadCell>
                  <DataTable.THeadTitle>Currency</DataTable.THeadTitle>
                </DataTable.THeadCell>
                <DataTable.THeadCell>
                  <DataTable.THeadTitle>Managed by</DataTable.THeadTitle>
                </DataTable.THeadCell>
              </DataTable.THeadRow>
            </DataTable.THead>
            <DataTable.TBody>
              {({ item }) => {
                const fund = asFund(item);
                return (
                  <Fragment key={fund.id}>
                    <DataTable.Row>
                      <DataTable.Cell>
                        <DataTable.RowToggle>
                          <DataTable.RowToggleIndicator match='expanded'>
                            <ExpandMoreOutlinedIcon />
                          </DataTable.RowToggleIndicator>
                          <DataTable.RowToggleIndicator match='collapsed'>
                            <ArrowForwardIosOutlinedIcon />
                          </DataTable.RowToggleIndicator>
                        </DataTable.RowToggle>
                      </DataTable.Cell>
                      <DataTable.Cell>{fund.fundName}</DataTable.Cell>
                      <DataTable.Cell>{fund.fundType}</DataTable.Cell>
                    </DataTable.Row>
                  </Fragment>
                );
              }}
            </DataTable.TBody>
          </DataTable.Table>
        </DataTable.TableContainer>
      </DataTable.Root>
    </div>
  );
}
