'use server';

import { ISO4217Currency } from '~/src/zenstack/models';
import { getUserDb } from '../db';
import { ORMError } from '@zenstackhq/orm';

export const getCurrency = async (
  currAlphacode: string,
  userId: string,
  orgId: string,
): Promise<ISO4217Currency> => {
  const userDb = await getUserDb(userId, orgId);
  try {
    const currency = await userDb.iSO4217Currency.findFirst({
      where: { alphabeticCode: currAlphacode },
    });

    if (!currency) {
      throw Error(`no Currency found `);
    }

    return currency;
  } catch (err) {
    if (err instanceof ORMError) {
      console.error(`Permission issue ${err.rejectedByPolicyReason}`);
      console.error(`db error ${err.dbErrorCode} ${err.dbErrorMessage}`);
      console.error(`reason ${err.reason} ${err.cause}`);
      if (err.dbErrorCode) {
        console.error(`sql ${err.sql} params ${err.sqlParams}`);
      }
    }
    throw Error(`No Currency found other error `);
  }
};

export const getCurrencies = async (
  // currAlphacode: string,
  userId: string,
  orgId: string,
): Promise<ISO4217Currency[]> => {
  const userDb = await getUserDb(userId, orgId);
  try {
    const currencies = await userDb.iSO4217Currency.findMany({});

    if (!currencies) {
      throw Error(`no Currencies found `);
    }

    return currencies;
  } catch (err) {
    if (err instanceof ORMError) {
      console.error(`Permission issue ${err.rejectedByPolicyReason}`);
      console.error(`db error ${err.dbErrorCode} ${err.dbErrorMessage}`);
      console.error(`reason ${err.reason} ${err.cause}`);
      if (err.dbErrorCode) {
        console.error(`sql ${err.sql} params ${err.sqlParams}`);
      }
    }
    throw Error(`No Currencies found other error `);
  }
};
