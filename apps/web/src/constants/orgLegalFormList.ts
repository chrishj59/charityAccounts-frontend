import { OrgLegalForm } from '@rationes/db/models';

type OrgLegalFormType = {
  label: string;
  value: string;
};

export const orgLegalFormList: OrgLegalFormType[] = Object.keys(
  OrgLegalForm,
).map((key) => ({ label: key, value: key }));
