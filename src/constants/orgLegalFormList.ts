import { OrgLegalForm } from '~/src/zenstack/models';

type OrgLegalFormType = {
  label: string;
  value: string;
};

export const orgLegalFormList: OrgLegalFormType[] = Object.keys(
  OrgLegalForm,
).map((key) => ({ label: key, value: key }));
