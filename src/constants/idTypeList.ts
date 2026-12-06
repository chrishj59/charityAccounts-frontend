import { OrgIdentificationType } from '~/src/zenstack/models';

type orgIdenticationCategoryType = {
  id: number;
  name: string;
  description: string;
};

export const orgIdentificationCategoryList: orgIdenticationCategoryType[] =
  Object.keys(OrgIdentificationType).map((key, index) => ({
    id: index,
    name: key,
    description: key.split('_').join(' '),
  }));
