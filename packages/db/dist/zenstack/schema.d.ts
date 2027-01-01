import { type SchemaDef, type AttributeApplication, type FieldDefault } from "@zenstackhq/schema";
export declare class SchemaType implements SchemaDef {
    provider: {
        readonly type: "postgresql";
        readonly defaultSchema: "charitatis";
    };
    models: {
        readonly TodoList: {
            readonly name: "TodoList";
            readonly fields: {
                readonly id: {
                    readonly name: "id";
                    readonly type: "String";
                    readonly id: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly createdAt: {
                    readonly name: "createdAt";
                    readonly type: "DateTime";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly updatedAt: {
                    readonly name: "updatedAt";
                    readonly type: "DateTime";
                    readonly updatedAt: true;
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly name: {
                    readonly name: "name";
                    readonly type: "String";
                };
                readonly owner: {
                    readonly name: "owner";
                    readonly type: "User";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "todoLists";
                        readonly fields: readonly ["ownerId"];
                        readonly references: readonly ["id"];
                        readonly onDelete: "Cascade";
                        readonly hasDefault: true;
                    };
                };
                readonly ownerId: {
                    readonly name: "ownerId";
                    readonly type: "String";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                    readonly foreignKeyFor: readonly string[];
                };
                readonly organization: {
                    readonly name: "organization";
                    readonly type: "Organization";
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "todoLists";
                        readonly fields: readonly ["organizationId"];
                        readonly references: readonly ["id"];
                        readonly onDelete: "Cascade";
                        readonly hasDefault: true;
                    };
                };
                readonly organizationId: {
                    readonly name: "organizationId";
                    readonly type: "String";
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                    readonly foreignKeyFor: readonly string[];
                };
                readonly todos: {
                    readonly name: "todos";
                    readonly type: "Todo";
                    readonly array: true;
                    readonly relation: {
                        readonly opposite: "list";
                    };
                };
            };
            readonly attributes: readonly AttributeApplication[];
            readonly idFields: readonly ["id"];
            readonly uniqueFields: {
                readonly id: {
                    readonly type: "String";
                };
            };
        };
        readonly PostingPeriod: {
            readonly name: "PostingPeriod";
            readonly fields: {
                readonly id: {
                    readonly name: "id";
                    readonly type: "Int";
                    readonly id: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly year: {
                    readonly name: "year";
                    readonly type: "Int";
                };
                readonly period: {
                    readonly name: "period";
                    readonly type: "Int";
                };
                readonly open: {
                    readonly name: "open";
                    readonly type: "Boolean";
                };
                readonly postPeriod: {
                    readonly name: "postPeriod";
                    readonly type: "CompanyPostingPeriod";
                    readonly array: true;
                    readonly relation: {
                        readonly opposite: "postPeriod";
                    };
                };
                readonly organization: {
                    readonly name: "organization";
                    readonly type: "Organization";
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "postingPeriods";
                        readonly fields: readonly ["organizationId"];
                        readonly references: readonly ["id"];
                        readonly onDelete: "Cascade";
                        readonly hasDefault: true;
                    };
                };
                readonly organizationId: {
                    readonly name: "organizationId";
                    readonly type: "String";
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                    readonly foreignKeyFor: readonly string[];
                };
                readonly createdById: {
                    readonly name: "createdById";
                    readonly type: "String";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly createdBy: {
                    readonly name: "createdBy";
                    readonly type: "User";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "postPeriodCreated";
                        readonly name: "postPeriodCreatedBy";
                        readonly fields: readonly ["createdById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly updatedById: {
                    readonly name: "updatedById";
                    readonly type: "String";
                    readonly optional: true;
                    readonly foreignKeyFor: readonly string[];
                };
                readonly updatedBy: {
                    readonly name: "updatedBy";
                    readonly type: "User";
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "postPeriodUpdated";
                        readonly name: "postPeriodUpdatedBy";
                        readonly fields: readonly ["updatedById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly createdAt: {
                    readonly name: "createdAt";
                    readonly type: "DateTime";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly updatedAt: {
                    readonly name: "updatedAt";
                    readonly type: "DateTime";
                    readonly optional: true;
                    readonly updatedAt: true;
                    readonly attributes: readonly AttributeApplication[];
                };
            };
            readonly attributes: readonly AttributeApplication[];
            readonly idFields: readonly ["id"];
            readonly uniqueFields: {
                readonly id: {
                    readonly type: "Int";
                };
            };
        };
        readonly Todo: {
            readonly name: "Todo";
            readonly fields: {
                readonly id: {
                    readonly name: "id";
                    readonly type: "String";
                    readonly id: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly createdAt: {
                    readonly name: "createdAt";
                    readonly type: "DateTime";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly updatedAt: {
                    readonly name: "updatedAt";
                    readonly type: "DateTime";
                    readonly updatedAt: true;
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly title: {
                    readonly name: "title";
                    readonly type: "String";
                };
                readonly done: {
                    readonly name: "done";
                    readonly type: "Boolean";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly listId: {
                    readonly name: "listId";
                    readonly type: "String";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly list: {
                    readonly name: "list";
                    readonly type: "TodoList";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "todos";
                        readonly fields: readonly ["listId"];
                        readonly references: readonly ["id"];
                        readonly onDelete: "Cascade";
                    };
                };
            };
            readonly attributes: readonly AttributeApplication[];
            readonly idFields: readonly ["id"];
            readonly uniqueFields: {
                readonly id: {
                    readonly type: "String";
                };
            };
        };
        readonly User: {
            readonly name: "User";
            readonly fields: {
                readonly id: {
                    readonly name: "id";
                    readonly type: "String";
                    readonly id: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly honorific: {
                    readonly name: "honorific";
                    readonly type: "Honorific";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly name: {
                    readonly name: "name";
                    readonly type: "String";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly displayName: {
                    readonly name: "displayName";
                    readonly type: "String";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly firstName: {
                    readonly name: "firstName";
                    readonly type: "String";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly familyName: {
                    readonly name: "familyName";
                    readonly type: "String";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly email: {
                    readonly name: "email";
                    readonly type: "String";
                    readonly unique: true;
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly emailVerified: {
                    readonly name: "emailVerified";
                    readonly type: "Boolean";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly image: {
                    readonly name: "image";
                    readonly type: "String";
                    readonly optional: true;
                };
                readonly createdAt: {
                    readonly name: "createdAt";
                    readonly type: "DateTime";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly updatedAt: {
                    readonly name: "updatedAt";
                    readonly type: "DateTime";
                    readonly optional: true;
                    readonly updatedAt: true;
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly role: {
                    readonly name: "role";
                    readonly type: "Role";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly banned: {
                    readonly name: "banned";
                    readonly type: "Boolean";
                    readonly optional: true;
                };
                readonly banReason: {
                    readonly name: "banReason";
                    readonly type: "String";
                    readonly optional: true;
                };
                readonly banExpires: {
                    readonly name: "banExpires";
                    readonly type: "DateTime";
                    readonly optional: true;
                };
                readonly sessions: {
                    readonly name: "sessions";
                    readonly type: "Session";
                    readonly array: true;
                    readonly relation: {
                        readonly opposite: "user";
                    };
                };
                readonly accounts: {
                    readonly name: "accounts";
                    readonly type: "Account";
                    readonly array: true;
                    readonly relation: {
                        readonly opposite: "user";
                    };
                };
                readonly members: {
                    readonly name: "members";
                    readonly type: "Member";
                    readonly array: true;
                    readonly relation: {
                        readonly opposite: "user";
                    };
                };
                readonly teamMembers: {
                    readonly name: "teamMembers";
                    readonly type: "TeamMember";
                    readonly array: true;
                    readonly relation: {
                        readonly opposite: "user";
                    };
                };
                readonly invitations: {
                    readonly name: "invitations";
                    readonly type: "Invitation";
                    readonly array: true;
                    readonly relation: {
                        readonly opposite: "user";
                    };
                };
                readonly todoLists: {
                    readonly name: "todoLists";
                    readonly type: "TodoList";
                    readonly array: true;
                    readonly relation: {
                        readonly opposite: "owner";
                    };
                };
                readonly apiKey: {
                    readonly name: "apiKey";
                    readonly type: "Apikey";
                    readonly optional: true;
                    readonly relation: {
                        readonly opposite: "user";
                    };
                };
                readonly glaccountCreated: {
                    readonly name: "glaccountCreated";
                    readonly type: "GlAccount";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "createdBy";
                        readonly name: "glAccountCreatedBy";
                    };
                };
                readonly glaccountUpdate: {
                    readonly name: "glaccountUpdate";
                    readonly type: "GlAccount";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "upDatedById";
                        readonly name: "glAccountUpdatedBy";
                    };
                };
                readonly partnerCreated: {
                    readonly name: "partnerCreated";
                    readonly type: "Partner";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "createdBy";
                        readonly name: "partnerCreatedBy";
                    };
                };
                readonly partnerUpdated: {
                    readonly name: "partnerUpdated";
                    readonly type: "Partner";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "updatedBy";
                        readonly name: "partnerUpdatedBy";
                    };
                };
                readonly fundsCreated: {
                    readonly name: "fundsCreated";
                    readonly type: "Fund";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "createdBy";
                        readonly name: "fundCreatedBy";
                    };
                };
                readonly fundsUpdated: {
                    readonly name: "fundsUpdated";
                    readonly type: "Fund";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "updatedBy";
                        readonly name: "fundUpdatedBy";
                    };
                };
                readonly fundsManaged: {
                    readonly name: "fundsManaged";
                    readonly type: "Fund";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "managedBy";
                        readonly name: "fundManagedBy";
                    };
                };
                readonly designatedFund: {
                    readonly name: "designatedFund";
                    readonly type: "DesignatedFund";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "designatedBy";
                        readonly name: "designatedBy";
                    };
                };
                readonly releasedDesignatedFund: {
                    readonly name: "releasedDesignatedFund";
                    readonly type: "DesignatedFund";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "designationReleasedBy";
                        readonly name: "designationRelease";
                    };
                };
                readonly fundBalanceCreated: {
                    readonly name: "fundBalanceCreated";
                    readonly type: "FundBalance";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "createdBy";
                        readonly name: "fundBalCreatedBy";
                    };
                };
                readonly fundBalanceUpdated: {
                    readonly name: "fundBalanceUpdated";
                    readonly type: "FundBalance";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "updatedBy";
                        readonly name: "fundBalUpdatedBy";
                    };
                };
                readonly fiscPeriodRuleCreated: {
                    readonly name: "fiscPeriodRuleCreated";
                    readonly type: "FiscalPeriodRuleHeader";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "createdBy";
                        readonly name: "fiscPeriodRuleCreated";
                    };
                };
                readonly fiscPeriodRuleUpdated: {
                    readonly name: "fiscPeriodRuleUpdated";
                    readonly type: "FiscalPeriodRuleHeader";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "updatedBy";
                        readonly name: "fiscPeriodRuleUpdated";
                    };
                };
                readonly fiscPeriodRuleLineCreated: {
                    readonly name: "fiscPeriodRuleLineCreated";
                    readonly type: "FiscalPeriodRule";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "createdBy";
                        readonly name: "fiscPeriodRuleLineCreated";
                    };
                };
                readonly fiscPeriodRuleLineUpdated: {
                    readonly name: "fiscPeriodRuleLineUpdated";
                    readonly type: "FiscalPeriodRule";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "updatedBy";
                        readonly name: "fiscPeriodRuleLineUpdated";
                    };
                };
                readonly coaCreated: {
                    readonly name: "coaCreated";
                    readonly type: "ChartOfAccounts";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "createdBy";
                        readonly name: "coa_create";
                    };
                };
                readonly coaUpdate: {
                    readonly name: "coaUpdate";
                    readonly type: "ChartOfAccounts";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "updatedBy";
                        readonly name: "coa_update";
                    };
                };
                readonly companiesCreated: {
                    readonly name: "companiesCreated";
                    readonly type: "Company";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "createdBy";
                        readonly name: "companyCreatedBy";
                    };
                };
                readonly companiesUpdated: {
                    readonly name: "companiesUpdated";
                    readonly type: "Company";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "updatedBy";
                        readonly name: "companyUpdatedBy";
                    };
                };
                readonly companyGroupsCreated: {
                    readonly name: "companyGroupsCreated";
                    readonly type: "CompanyGroup";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "createdBy";
                        readonly name: "companyGroupCreatedBy";
                    };
                };
                readonly companyGroupsUpdated: {
                    readonly name: "companyGroupsUpdated";
                    readonly type: "CompanyGroup";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "updatedBy";
                        readonly name: "companyGroupUpdatedBy";
                    };
                };
                readonly compPostPerCreated: {
                    readonly name: "compPostPerCreated";
                    readonly type: "CompanyPostingPeriod";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "createdBy";
                        readonly name: "compPostPeriodCreatedBy";
                    };
                };
                readonly compPostPerUpdated: {
                    readonly name: "compPostPerUpdated";
                    readonly type: "CompanyPostingPeriod";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "updatedBy";
                        readonly name: "compPostPeriodUpdatedBy";
                    };
                };
                readonly addressCreated: {
                    readonly name: "addressCreated";
                    readonly type: "Address";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "createdBy";
                        readonly name: "addressCreatedBy";
                    };
                };
                readonly addressUpdated: {
                    readonly name: "addressUpdated";
                    readonly type: "Address";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "updatedBy";
                        readonly name: "addressUpdatedBy";
                    };
                };
                readonly lastLoginMethod: {
                    readonly name: "lastLoginMethod";
                    readonly type: "String";
                    readonly optional: true;
                };
                readonly orgsCreated: {
                    readonly name: "orgsCreated";
                    readonly type: "Organization";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "createdBy";
                        readonly name: "orgCreatedBy";
                    };
                };
                readonly orgsUpdated: {
                    readonly name: "orgsUpdated";
                    readonly type: "Organization";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "updatedBy";
                        readonly name: "orgUpdatedBy";
                    };
                };
                readonly teamRoleCreated: {
                    readonly name: "teamRoleCreated";
                    readonly type: "TeamRole";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "createdBy";
                        readonly name: "TeamRoleCreated";
                    };
                };
                readonly teamRoleUpdated: {
                    readonly name: "teamRoleUpdated";
                    readonly type: "TeamRole";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "updatedBy";
                        readonly name: "TeamRoleUpdated";
                    };
                };
                readonly postPeriodCreated: {
                    readonly name: "postPeriodCreated";
                    readonly type: "PostingPeriod";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "createdBy";
                        readonly name: "postPeriodCreatedBy";
                    };
                };
                readonly postPeriodUpdated: {
                    readonly name: "postPeriodUpdated";
                    readonly type: "PostingPeriod";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "updatedBy";
                        readonly name: "postPeriodUpdatedBy";
                    };
                };
                readonly ISO3166Created: {
                    readonly name: "ISO3166Created";
                    readonly type: "ISO3166Country";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "createdBy";
                        readonly name: "ISO3166CountryCreatedBy";
                    };
                };
                readonly ISO3166Updated: {
                    readonly name: "ISO3166Updated";
                    readonly type: "ISO3166Country";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "updatedBy";
                        readonly name: "ISO3166CountryUpdatedBy";
                    };
                };
                readonly ISO4217Created: {
                    readonly name: "ISO4217Created";
                    readonly type: "ISO4217Currency";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "createdBy";
                        readonly name: "currCreatedBy";
                    };
                };
                readonly ISO4217Updated: {
                    readonly name: "ISO4217Updated";
                    readonly type: "ISO4217Currency";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "updatedBy";
                        readonly name: "currUpdatedBy";
                    };
                };
                readonly journalDocsCreated: {
                    readonly name: "journalDocsCreated";
                    readonly type: "JournalDoc";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "createdBy";
                        readonly name: "JournalDocCreatedBy";
                    };
                };
                readonly journalDocsUpdated: {
                    readonly name: "journalDocsUpdated";
                    readonly type: "JournalDoc";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "updatedBy";
                        readonly name: "JournalDocUpdatedBy";
                    };
                };
                readonly vatCodeCreated: {
                    readonly name: "vatCodeCreated";
                    readonly type: "VatCode";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "createdBy";
                        readonly name: "vatCodeCreatedBy";
                    };
                };
                readonly vatCodeUpdated: {
                    readonly name: "vatCodeUpdated";
                    readonly type: "VatCode";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "updatedBy";
                        readonly name: "vatCodeUpdatedBy";
                    };
                };
            };
            readonly attributes: readonly AttributeApplication[];
            readonly idFields: readonly ["id"];
            readonly uniqueFields: {
                readonly id: {
                    readonly type: "String";
                };
                readonly email: {
                    readonly type: "String";
                };
            };
        };
        readonly Account: {
            readonly name: "Account";
            readonly fields: {
                readonly id: {
                    readonly name: "id";
                    readonly type: "String";
                    readonly id: true;
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly accountId: {
                    readonly name: "accountId";
                    readonly type: "String";
                };
                readonly providerId: {
                    readonly name: "providerId";
                    readonly type: "String";
                };
                readonly userId: {
                    readonly name: "userId";
                    readonly type: "String";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly user: {
                    readonly name: "user";
                    readonly type: "User";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "accounts";
                        readonly fields: readonly ["userId"];
                        readonly references: readonly ["id"];
                        readonly onDelete: "Cascade";
                    };
                };
                readonly accessToken: {
                    readonly name: "accessToken";
                    readonly type: "String";
                    readonly optional: true;
                };
                readonly refreshToken: {
                    readonly name: "refreshToken";
                    readonly type: "String";
                    readonly optional: true;
                };
                readonly idToken: {
                    readonly name: "idToken";
                    readonly type: "String";
                    readonly optional: true;
                };
                readonly accessTokenExpiresAt: {
                    readonly name: "accessTokenExpiresAt";
                    readonly type: "DateTime";
                    readonly optional: true;
                };
                readonly refreshTokenExpiresAt: {
                    readonly name: "refreshTokenExpiresAt";
                    readonly type: "DateTime";
                    readonly optional: true;
                };
                readonly scope: {
                    readonly name: "scope";
                    readonly type: "String";
                    readonly optional: true;
                };
                readonly password: {
                    readonly name: "password";
                    readonly type: "String";
                    readonly optional: true;
                };
                readonly createdAt: {
                    readonly name: "createdAt";
                    readonly type: "DateTime";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly updatedAt: {
                    readonly name: "updatedAt";
                    readonly type: "DateTime";
                    readonly optional: true;
                    readonly updatedAt: true;
                    readonly attributes: readonly AttributeApplication[];
                };
            };
            readonly attributes: readonly AttributeApplication[];
            readonly idFields: readonly ["id"];
            readonly uniqueFields: {
                readonly id: {
                    readonly type: "String";
                };
            };
        };
        readonly Verification: {
            readonly name: "Verification";
            readonly fields: {
                readonly id: {
                    readonly name: "id";
                    readonly type: "String";
                    readonly id: true;
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly identifier: {
                    readonly name: "identifier";
                    readonly type: "String";
                };
                readonly value: {
                    readonly name: "value";
                    readonly type: "String";
                };
                readonly expiresAt: {
                    readonly name: "expiresAt";
                    readonly type: "DateTime";
                };
                readonly createdAt: {
                    readonly name: "createdAt";
                    readonly type: "DateTime";
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly updatedAt: {
                    readonly name: "updatedAt";
                    readonly type: "DateTime";
                    readonly optional: true;
                    readonly updatedAt: true;
                    readonly attributes: readonly AttributeApplication[];
                };
            };
            readonly attributes: readonly AttributeApplication[];
            readonly idFields: readonly ["id"];
            readonly uniqueFields: {
                readonly id: {
                    readonly type: "String";
                };
            };
        };
        readonly Organization: {
            readonly name: "Organization";
            readonly fields: {
                readonly id: {
                    readonly name: "id";
                    readonly type: "String";
                    readonly id: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly name: {
                    readonly name: "name";
                    readonly type: "String";
                };
                readonly slug: {
                    readonly name: "slug";
                    readonly type: "String";
                    readonly unique: true;
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly logo: {
                    readonly name: "logo";
                    readonly type: "String";
                    readonly optional: true;
                };
                readonly metadata: {
                    readonly name: "metadata";
                    readonly type: "String";
                    readonly optional: true;
                };
                readonly tradingName: {
                    readonly name: "tradingName";
                    readonly type: "String";
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly legalForm: {
                    readonly name: "legalForm";
                    readonly type: "OrgLegalForm";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly legalName: {
                    readonly name: "legalName";
                    readonly type: "String";
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly charityNumber: {
                    readonly name: "charityNumber";
                    readonly type: "String";
                    readonly optional: true;
                };
                readonly taxRef: {
                    readonly name: "taxRef";
                    readonly type: "String";
                    readonly optional: true;
                };
                readonly companyNumber: {
                    readonly name: "companyNumber";
                    readonly type: "String";
                    readonly optional: true;
                };
                readonly companyName: {
                    readonly name: "companyName";
                    readonly type: "String";
                    readonly optional: true;
                };
                readonly idType: {
                    readonly name: "idType";
                    readonly type: "OrgIdentificationType";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly identification: {
                    readonly name: "identification";
                    readonly type: "String";
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly orgPlan: {
                    readonly name: "orgPlan";
                    readonly type: "OrgPlanEnum";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly members: {
                    readonly name: "members";
                    readonly type: "Member";
                    readonly array: true;
                    readonly relation: {
                        readonly opposite: "organization";
                    };
                };
                readonly postingPeriods: {
                    readonly name: "postingPeriods";
                    readonly type: "PostingPeriod";
                    readonly array: true;
                    readonly relation: {
                        readonly opposite: "organization";
                    };
                };
                readonly invitations: {
                    readonly name: "invitations";
                    readonly type: "Invitation";
                    readonly array: true;
                    readonly relation: {
                        readonly opposite: "organization";
                    };
                };
                readonly todoLists: {
                    readonly name: "todoLists";
                    readonly type: "TodoList";
                    readonly array: true;
                    readonly relation: {
                        readonly opposite: "organization";
                    };
                };
                readonly funds: {
                    readonly name: "funds";
                    readonly type: "Fund";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "organization";
                        readonly name: "fund";
                    };
                };
                readonly companies: {
                    readonly name: "companies";
                    readonly type: "Company";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "organization";
                        readonly name: "companyOrganisation";
                    };
                };
                readonly companyGroups: {
                    readonly name: "companyGroups";
                    readonly type: "CompanyGroup";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "organization";
                        readonly name: "companyGroupOrg";
                    };
                };
                readonly periodRules: {
                    readonly name: "periodRules";
                    readonly type: "FiscalPeriodRuleHeader";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "organization";
                        readonly name: "orgPerionRuleHeader";
                    };
                };
                readonly fiscRulePeriods: {
                    readonly name: "fiscRulePeriods";
                    readonly type: "FiscalPeriodRule";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "organization";
                        readonly name: "orgPerionRule";
                    };
                };
                readonly coaList: {
                    readonly name: "coaList";
                    readonly type: "ChartOfAccounts";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "organization";
                        readonly name: "coaOrganisation";
                    };
                };
                readonly address: {
                    readonly name: "address";
                    readonly type: "Address";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "organization";
                        readonly name: "orgAddress";
                    };
                };
                readonly createdAt: {
                    readonly name: "createdAt";
                    readonly type: "DateTime";
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly updatedAt: {
                    readonly name: "updatedAt";
                    readonly type: "DateTime";
                    readonly optional: true;
                    readonly updatedAt: true;
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly createdById: {
                    readonly name: "createdById";
                    readonly type: "String";
                    readonly optional: true;
                    readonly foreignKeyFor: readonly string[];
                };
                readonly createdBy: {
                    readonly name: "createdBy";
                    readonly type: "User";
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "orgsCreated";
                        readonly name: "orgCreatedBy";
                        readonly fields: readonly ["createdById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly updateById: {
                    readonly name: "updateById";
                    readonly type: "String";
                    readonly optional: true;
                    readonly foreignKeyFor: readonly string[];
                };
                readonly updatedBy: {
                    readonly name: "updatedBy";
                    readonly type: "User";
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "orgsUpdated";
                        readonly name: "orgUpdatedBy";
                        readonly fields: readonly ["updateById"];
                        readonly references: readonly ["id"];
                    };
                };
            };
            readonly attributes: readonly AttributeApplication[];
            readonly idFields: readonly ["id"];
            readonly uniqueFields: {
                readonly id: {
                    readonly type: "String";
                };
                readonly slug: {
                    readonly type: "String";
                };
            };
        };
        readonly Team: {
            readonly name: "Team";
            readonly fields: {
                readonly id: {
                    readonly name: "id";
                    readonly type: "String";
                    readonly id: true;
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly name: {
                    readonly name: "name";
                    readonly type: "String";
                };
                readonly organizationId: {
                    readonly name: "organizationId";
                    readonly type: "String";
                };
                readonly memberCount: {
                    readonly name: "memberCount";
                    readonly type: "Int";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly teamMembers: {
                    readonly name: "teamMembers";
                    readonly type: "TeamMember";
                    readonly array: true;
                    readonly relation: {
                        readonly opposite: "team";
                    };
                };
                readonly createdAt: {
                    readonly name: "createdAt";
                    readonly type: "DateTime";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly updatedAt: {
                    readonly name: "updatedAt";
                    readonly type: "DateTime";
                    readonly optional: true;
                    readonly updatedAt: true;
                    readonly attributes: readonly AttributeApplication[];
                };
            };
            readonly attributes: readonly AttributeApplication[];
            readonly idFields: readonly ["id"];
            readonly uniqueFields: {
                readonly id: {
                    readonly type: "String";
                };
            };
        };
        readonly TeamRole: {
            readonly name: "TeamRole";
            readonly fields: {
                readonly id: {
                    readonly name: "id";
                    readonly type: "String";
                    readonly id: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly description: {
                    readonly name: "description";
                    readonly type: "String";
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly roleName: {
                    readonly name: "roleName";
                    readonly type: "String";
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly createdById: {
                    readonly name: "createdById";
                    readonly type: "String";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly createdBy: {
                    readonly name: "createdBy";
                    readonly type: "User";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "teamRoleCreated";
                        readonly name: "TeamRoleCreated";
                        readonly fields: readonly ["createdById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly updatedById: {
                    readonly name: "updatedById";
                    readonly type: "String";
                    readonly optional: true;
                    readonly foreignKeyFor: readonly string[];
                };
                readonly updatedBy: {
                    readonly name: "updatedBy";
                    readonly type: "User";
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "teamRoleUpdated";
                        readonly name: "TeamRoleUpdated";
                        readonly fields: readonly ["updatedById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly createdAt: {
                    readonly name: "createdAt";
                    readonly type: "DateTime";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly updatedAt: {
                    readonly name: "updatedAt";
                    readonly type: "DateTime";
                    readonly optional: true;
                    readonly updatedAt: true;
                    readonly attributes: readonly AttributeApplication[];
                };
            };
            readonly attributes: readonly AttributeApplication[];
            readonly idFields: readonly ["id"];
            readonly uniqueFields: {
                readonly id: {
                    readonly type: "String";
                };
            };
        };
        readonly Member: {
            readonly name: "Member";
            readonly fields: {
                readonly id: {
                    readonly name: "id";
                    readonly type: "String";
                    readonly id: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly organizationId: {
                    readonly name: "organizationId";
                    readonly type: "String";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly organization: {
                    readonly name: "organization";
                    readonly type: "Organization";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "members";
                        readonly fields: readonly ["organizationId"];
                        readonly references: readonly ["id"];
                        readonly onDelete: "Cascade";
                    };
                };
                readonly userId: {
                    readonly name: "userId";
                    readonly type: "String";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly user: {
                    readonly name: "user";
                    readonly type: "User";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "members";
                        readonly fields: readonly ["userId"];
                        readonly references: readonly ["id"];
                        readonly onDelete: "Cascade";
                    };
                };
                readonly role: {
                    readonly name: "role";
                    readonly type: "String";
                };
                readonly createdAt: {
                    readonly name: "createdAt";
                    readonly type: "DateTime";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly updatedAt: {
                    readonly name: "updatedAt";
                    readonly type: "DateTime";
                    readonly optional: true;
                    readonly updatedAt: true;
                    readonly attributes: readonly AttributeApplication[];
                };
            };
            readonly attributes: readonly AttributeApplication[];
            readonly idFields: readonly ["id"];
            readonly uniqueFields: {
                readonly id: {
                    readonly type: "String";
                };
                readonly organizationId_userId: {
                    readonly organizationId: {
                        readonly type: "String";
                    };
                    readonly userId: {
                        readonly type: "String";
                    };
                };
            };
        };
        readonly TeamMember: {
            readonly name: "TeamMember";
            readonly fields: {
                readonly id: {
                    readonly name: "id";
                    readonly type: "String";
                    readonly id: true;
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly teamId: {
                    readonly name: "teamId";
                    readonly type: "String";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly team: {
                    readonly name: "team";
                    readonly type: "Team";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "teamMembers";
                        readonly fields: readonly ["teamId"];
                        readonly references: readonly ["id"];
                        readonly onDelete: "Cascade";
                    };
                };
                readonly userId: {
                    readonly name: "userId";
                    readonly type: "String";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly user: {
                    readonly name: "user";
                    readonly type: "User";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "teamMembers";
                        readonly fields: readonly ["userId"];
                        readonly references: readonly ["id"];
                        readonly onDelete: "Cascade";
                    };
                };
                readonly createdAt: {
                    readonly name: "createdAt";
                    readonly type: "DateTime";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly updatesAt: {
                    readonly name: "updatesAt";
                    readonly type: "DateTime";
                    readonly optional: true;
                    readonly updatedAt: true;
                    readonly attributes: readonly AttributeApplication[];
                };
            };
            readonly attributes: readonly AttributeApplication[];
            readonly idFields: readonly ["id"];
            readonly uniqueFields: {
                readonly id: {
                    readonly type: "String";
                };
            };
        };
        readonly Invitation: {
            readonly name: "Invitation";
            readonly fields: {
                readonly id: {
                    readonly name: "id";
                    readonly type: "String";
                    readonly id: true;
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly organizationId: {
                    readonly name: "organizationId";
                    readonly type: "String";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly organization: {
                    readonly name: "organization";
                    readonly type: "Organization";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "invitations";
                        readonly fields: readonly ["organizationId"];
                        readonly references: readonly ["id"];
                        readonly onDelete: "Cascade";
                    };
                };
                readonly email: {
                    readonly name: "email";
                    readonly type: "String";
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly role: {
                    readonly name: "role";
                    readonly type: "String";
                    readonly optional: true;
                };
                readonly status: {
                    readonly name: "status";
                    readonly type: "String";
                };
                readonly expiresAt: {
                    readonly name: "expiresAt";
                    readonly type: "DateTime";
                };
                readonly inviterId: {
                    readonly name: "inviterId";
                    readonly type: "String";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly user: {
                    readonly name: "user";
                    readonly type: "User";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "invitations";
                        readonly fields: readonly ["inviterId"];
                        readonly references: readonly ["id"];
                        readonly onDelete: "Cascade";
                    };
                };
            };
            readonly attributes: readonly AttributeApplication[];
            readonly idFields: readonly ["id"];
            readonly uniqueFields: {
                readonly id: {
                    readonly type: "String";
                };
            };
        };
        readonly Session: {
            readonly name: "Session";
            readonly fields: {
                readonly id: {
                    readonly name: "id";
                    readonly type: "String";
                    readonly id: true;
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly expiresAt: {
                    readonly name: "expiresAt";
                    readonly type: "DateTime";
                };
                readonly token: {
                    readonly name: "token";
                    readonly type: "String";
                };
                readonly createdAt: {
                    readonly name: "createdAt";
                    readonly type: "DateTime";
                };
                readonly updatedAt: {
                    readonly name: "updatedAt";
                    readonly type: "DateTime";
                };
                readonly ipAddress: {
                    readonly name: "ipAddress";
                    readonly type: "String";
                    readonly optional: true;
                };
                readonly userAgent: {
                    readonly name: "userAgent";
                    readonly type: "String";
                    readonly optional: true;
                };
                readonly userId: {
                    readonly name: "userId";
                    readonly type: "String";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly user: {
                    readonly name: "user";
                    readonly type: "User";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "sessions";
                        readonly fields: readonly ["userId"];
                        readonly references: readonly ["id"];
                        readonly onDelete: "Cascade";
                    };
                };
                readonly activeOrganizationId: {
                    readonly name: "activeOrganizationId";
                    readonly type: "String";
                    readonly optional: true;
                };
                readonly impersonatedBy: {
                    readonly name: "impersonatedBy";
                    readonly type: "String";
                    readonly optional: true;
                };
            };
            readonly attributes: readonly AttributeApplication[];
            readonly idFields: readonly ["id"];
            readonly uniqueFields: {
                readonly id: {
                    readonly type: "String";
                };
                readonly token: {
                    readonly type: "String";
                };
            };
        };
        readonly ISO3166Country: {
            readonly name: "ISO3166Country";
            readonly fields: {
                readonly id: {
                    readonly name: "id";
                    readonly type: "Int";
                    readonly id: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly name: {
                    readonly name: "name";
                    readonly type: "String";
                };
                readonly alpha2: {
                    readonly name: "alpha2";
                    readonly type: "String";
                    readonly unique: true;
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly alpha3: {
                    readonly name: "alpha3";
                    readonly type: "String";
                    readonly unique: true;
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly countryCode: {
                    readonly name: "countryCode";
                    readonly type: "String";
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly iso3166: {
                    readonly name: "iso3166";
                    readonly type: "String";
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly region: {
                    readonly name: "region";
                    readonly type: "String";
                };
                readonly subRegion: {
                    readonly name: "subRegion";
                    readonly type: "String";
                };
                readonly intermediateRegion: {
                    readonly name: "intermediateRegion";
                    readonly type: "String";
                };
                readonly intermediateRegionCode: {
                    readonly name: "intermediateRegionCode";
                    readonly type: "String";
                };
                readonly addresses: {
                    readonly name: "addresses";
                    readonly type: "Address";
                    readonly array: true;
                    readonly relation: {
                        readonly opposite: "country";
                    };
                };
                readonly regions: {
                    readonly name: "regions";
                    readonly type: "AddressRegion";
                    readonly array: true;
                    readonly relation: {
                        readonly opposite: "country";
                    };
                };
                readonly companies: {
                    readonly name: "companies";
                    readonly type: "Company";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "registeredCountry";
                        readonly name: "compRegCountry";
                    };
                };
                readonly createdById: {
                    readonly name: "createdById";
                    readonly type: "String";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly createdBy: {
                    readonly name: "createdBy";
                    readonly type: "User";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "ISO3166Created";
                        readonly name: "ISO3166CountryCreatedBy";
                        readonly fields: readonly ["createdById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly updatedById: {
                    readonly name: "updatedById";
                    readonly type: "String";
                    readonly optional: true;
                    readonly foreignKeyFor: readonly string[];
                };
                readonly updatedBy: {
                    readonly name: "updatedBy";
                    readonly type: "User";
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "ISO3166Updated";
                        readonly name: "ISO3166CountryUpdatedBy";
                        readonly fields: readonly ["updatedById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly createdAt: {
                    readonly name: "createdAt";
                    readonly type: "DateTime";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly updatedAt: {
                    readonly name: "updatedAt";
                    readonly type: "DateTime";
                    readonly optional: true;
                    readonly updatedAt: true;
                    readonly attributes: readonly AttributeApplication[];
                };
            };
            readonly attributes: readonly AttributeApplication[];
            readonly idFields: readonly ["id"];
            readonly uniqueFields: {
                readonly id: {
                    readonly type: "Int";
                };
                readonly alpha2: {
                    readonly type: "String";
                };
                readonly alpha3: {
                    readonly type: "String";
                };
            };
        };
        readonly ISO4217Currency: {
            readonly name: "ISO4217Currency";
            readonly fields: {
                readonly id: {
                    readonly name: "id";
                    readonly type: "Int";
                    readonly id: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly entity: {
                    readonly name: "entity";
                    readonly type: "String";
                };
                readonly currency: {
                    readonly name: "currency";
                    readonly type: "String";
                };
                readonly alphabeticCode: {
                    readonly name: "alphabeticCode";
                    readonly type: "String";
                };
                readonly numericCode: {
                    readonly name: "numericCode";
                    readonly type: "Int";
                };
                readonly minorUnit: {
                    readonly name: "minorUnit";
                    readonly type: "String";
                };
                readonly withdrawalDate: {
                    readonly name: "withdrawalDate";
                    readonly type: "String";
                    readonly optional: true;
                };
                readonly fund: {
                    readonly name: "fund";
                    readonly type: "Fund";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "currency";
                        readonly name: "fundCurr";
                    };
                };
                readonly fundBalance: {
                    readonly name: "fundBalance";
                    readonly type: "FundBalance";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "currency";
                        readonly name: "fundBalanceCurr";
                    };
                };
                readonly createdById: {
                    readonly name: "createdById";
                    readonly type: "String";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly createdBy: {
                    readonly name: "createdBy";
                    readonly type: "User";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "ISO4217Created";
                        readonly name: "currCreatedBy";
                        readonly fields: readonly ["createdById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly updatedById: {
                    readonly name: "updatedById";
                    readonly type: "String";
                    readonly optional: true;
                    readonly foreignKeyFor: readonly string[];
                };
                readonly updatedBy: {
                    readonly name: "updatedBy";
                    readonly type: "User";
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "ISO4217Updated";
                        readonly name: "currUpdatedBy";
                        readonly fields: readonly ["updatedById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly createdAt: {
                    readonly name: "createdAt";
                    readonly type: "DateTime";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly updatedAt: {
                    readonly name: "updatedAt";
                    readonly type: "DateTime";
                    readonly optional: true;
                    readonly updatedAt: true;
                    readonly attributes: readonly AttributeApplication[];
                };
            };
            readonly attributes: readonly AttributeApplication[];
            readonly idFields: readonly ["id"];
            readonly uniqueFields: {
                readonly id: {
                    readonly type: "Int";
                };
            };
        };
        readonly AddressRegion: {
            readonly name: "AddressRegion";
            readonly fields: {
                readonly regionId: {
                    readonly name: "regionId";
                    readonly type: "Int";
                    readonly id: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly isoCountryId: {
                    readonly name: "isoCountryId";
                    readonly type: "Int";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly country: {
                    readonly name: "country";
                    readonly type: "ISO3166Country";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "regions";
                        readonly fields: readonly ["isoCountryId"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly region: {
                    readonly name: "region";
                    readonly type: "String";
                };
                readonly subRegion: {
                    readonly name: "subRegion";
                    readonly type: "String";
                };
                readonly intermediateRegion: {
                    readonly name: "intermediateRegion";
                    readonly type: "String";
                };
                readonly regionCode: {
                    readonly name: "regionCode";
                    readonly type: "String";
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly subRegionCode: {
                    readonly name: "subRegionCode";
                    readonly type: "String";
                    readonly attributes: readonly AttributeApplication[];
                };
            };
            readonly attributes: readonly AttributeApplication[];
            readonly idFields: readonly ["regionId"];
            readonly uniqueFields: {
                readonly regionId: {
                    readonly type: "Int";
                };
            };
        };
        readonly Address: {
            readonly name: "Address";
            readonly fields: {
                readonly id: {
                    readonly name: "id";
                    readonly type: "Int";
                    readonly id: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly buildingCode: {
                    readonly name: "buildingCode";
                    readonly type: "String";
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly room: {
                    readonly name: "room";
                    readonly type: "String";
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly careOf: {
                    readonly name: "careOf";
                    readonly type: "String";
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly street2: {
                    readonly name: "street2";
                    readonly type: "String";
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly street3: {
                    readonly name: "street3";
                    readonly type: "String";
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly houseName: {
                    readonly name: "houseName";
                    readonly type: "String";
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly houseNumber: {
                    readonly name: "houseNumber";
                    readonly type: "Int";
                    readonly optional: true;
                };
                readonly street: {
                    readonly name: "street";
                    readonly type: "String";
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly town: {
                    readonly name: "town";
                    readonly type: "String";
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly county: {
                    readonly name: "county";
                    readonly type: "String";
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly postCode: {
                    readonly name: "postCode";
                    readonly type: "String";
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly isoCountryId: {
                    readonly name: "isoCountryId";
                    readonly type: "Int";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly country: {
                    readonly name: "country";
                    readonly type: "ISO3166Country";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "addresses";
                        readonly fields: readonly ["isoCountryId"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly partner: {
                    readonly name: "partner";
                    readonly type: "Partner";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "address";
                        readonly name: "partnerAddress";
                    };
                };
                readonly companyRegAddr: {
                    readonly name: "companyRegAddr";
                    readonly type: "Company";
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "registeredAddress";
                        readonly name: "registeredOfficeAddress";
                    };
                };
                readonly createdAt: {
                    readonly name: "createdAt";
                    readonly type: "DateTime";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly updatedAt: {
                    readonly name: "updatedAt";
                    readonly type: "DateTime";
                    readonly optional: true;
                    readonly updatedAt: true;
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly createdById: {
                    readonly name: "createdById";
                    readonly type: "String";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly createdBy: {
                    readonly name: "createdBy";
                    readonly type: "User";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "addressCreated";
                        readonly name: "addressCreatedBy";
                        readonly fields: readonly ["createdById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly updatedById: {
                    readonly name: "updatedById";
                    readonly type: "String";
                    readonly optional: true;
                    readonly foreignKeyFor: readonly string[];
                };
                readonly updatedBy: {
                    readonly name: "updatedBy";
                    readonly type: "User";
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "addressUpdated";
                        readonly name: "addressUpdatedBy";
                        readonly fields: readonly ["updatedById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly organizationId: {
                    readonly name: "organizationId";
                    readonly type: "String";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly organization: {
                    readonly name: "organization";
                    readonly type: "Organization";
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "address";
                        readonly name: "orgAddress";
                        readonly fields: readonly ["organizationId"];
                        readonly references: readonly ["id"];
                    };
                };
            };
            readonly attributes: readonly AttributeApplication[];
            readonly idFields: readonly ["id"];
            readonly uniqueFields: {
                readonly id: {
                    readonly type: "Int";
                };
            };
        };
        readonly Apikey: {
            readonly name: "Apikey";
            readonly fields: {
                readonly id: {
                    readonly name: "id";
                    readonly type: "String";
                    readonly id: true;
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly name: {
                    readonly name: "name";
                    readonly type: "String";
                    readonly optional: true;
                };
                readonly start: {
                    readonly name: "start";
                    readonly type: "String";
                    readonly optional: true;
                };
                readonly prefix: {
                    readonly name: "prefix";
                    readonly type: "String";
                    readonly optional: true;
                };
                readonly key: {
                    readonly name: "key";
                    readonly type: "String";
                };
                readonly userId: {
                    readonly name: "userId";
                    readonly type: "String";
                    readonly unique: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly foreignKeyFor: readonly string[];
                };
                readonly user: {
                    readonly name: "user";
                    readonly type: "User";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "apiKey";
                        readonly fields: readonly ["userId"];
                        readonly references: readonly ["id"];
                        readonly onDelete: "Cascade";
                    };
                };
                readonly refillInterval: {
                    readonly name: "refillInterval";
                    readonly type: "Int";
                    readonly optional: true;
                };
                readonly refillAmount: {
                    readonly name: "refillAmount";
                    readonly type: "Int";
                    readonly optional: true;
                };
                readonly lastRefillAt: {
                    readonly name: "lastRefillAt";
                    readonly type: "DateTime";
                    readonly optional: true;
                };
                readonly enabled: {
                    readonly name: "enabled";
                    readonly type: "Boolean";
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly rateLimitEnabled: {
                    readonly name: "rateLimitEnabled";
                    readonly type: "Boolean";
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly rateLimitTimeWindow: {
                    readonly name: "rateLimitTimeWindow";
                    readonly type: "Int";
                    readonly optional: true;
                };
                readonly rateLimitMax: {
                    readonly name: "rateLimitMax";
                    readonly type: "Int";
                    readonly optional: true;
                };
                readonly requestCount: {
                    readonly name: "requestCount";
                    readonly type: "Int";
                    readonly optional: true;
                };
                readonly remaining: {
                    readonly name: "remaining";
                    readonly type: "Int";
                    readonly optional: true;
                };
                readonly lastRequest: {
                    readonly name: "lastRequest";
                    readonly type: "DateTime";
                    readonly optional: true;
                };
                readonly expiresAt: {
                    readonly name: "expiresAt";
                    readonly type: "DateTime";
                    readonly optional: true;
                };
                readonly createdAt: {
                    readonly name: "createdAt";
                    readonly type: "DateTime";
                };
                readonly updatedAt: {
                    readonly name: "updatedAt";
                    readonly type: "DateTime";
                };
                readonly permissions: {
                    readonly name: "permissions";
                    readonly type: "String";
                    readonly optional: true;
                };
                readonly metadata: {
                    readonly name: "metadata";
                    readonly type: "String";
                    readonly optional: true;
                };
            };
            readonly attributes: readonly AttributeApplication[];
            readonly idFields: readonly ["id"];
            readonly uniqueFields: {
                readonly id: {
                    readonly type: "String";
                };
                readonly userId: {
                    readonly type: "String";
                };
            };
        };
        readonly GlAccount: {
            readonly name: "GlAccount";
            readonly fields: {
                readonly id: {
                    readonly name: "id";
                    readonly type: "String";
                    readonly id: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly name: {
                    readonly name: "name";
                    readonly type: "String";
                };
                readonly balanceSheet: {
                    readonly name: "balanceSheet";
                    readonly type: "Boolean";
                };
                readonly reportCat: {
                    readonly name: "reportCat";
                    readonly type: "String";
                };
                readonly createdAt: {
                    readonly name: "createdAt";
                    readonly type: "DateTime";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly updatedAt: {
                    readonly name: "updatedAt";
                    readonly type: "DateTime";
                    readonly updatedAt: true;
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly createdById: {
                    readonly name: "createdById";
                    readonly type: "String";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly createdBy: {
                    readonly name: "createdBy";
                    readonly type: "User";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "glaccountCreated";
                        readonly name: "glAccountCreatedBy";
                        readonly fields: readonly ["createdById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly updatedById: {
                    readonly name: "updatedById";
                    readonly type: "String";
                    readonly optional: true;
                    readonly foreignKeyFor: readonly string[];
                };
                readonly upDatedById: {
                    readonly name: "upDatedById";
                    readonly type: "User";
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "glaccountUpdate";
                        readonly name: "glAccountUpdatedBy";
                        readonly fields: readonly ["updatedById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly type: {
                    readonly name: "type";
                    readonly type: "String";
                    readonly isDiscriminator: true;
                };
            };
            readonly attributes: readonly AttributeApplication[];
            readonly idFields: readonly ["id"];
            readonly uniqueFields: {
                readonly id: {
                    readonly type: "String";
                };
            };
            readonly isDelegate: true;
            readonly subModels: readonly ["GlPLAccount", "GlBSAccount"];
        };
        readonly GlPLAccount: {
            readonly name: "GlPLAccount";
            readonly baseModel: "GlAccount";
            readonly fields: {
                readonly id: {
                    readonly name: "id";
                    readonly type: "String";
                    readonly id: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly name: {
                    readonly name: "name";
                    readonly type: "String";
                    readonly originModel: "GlAccount";
                };
                readonly balanceSheet: {
                    readonly name: "balanceSheet";
                    readonly type: "Boolean";
                    readonly originModel: "GlAccount";
                };
                readonly reportCat: {
                    readonly name: "reportCat";
                    readonly type: "String";
                    readonly originModel: "GlAccount";
                };
                readonly createdAt: {
                    readonly name: "createdAt";
                    readonly type: "DateTime";
                    readonly originModel: "GlAccount";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly updatedAt: {
                    readonly name: "updatedAt";
                    readonly type: "DateTime";
                    readonly updatedAt: true;
                    readonly originModel: "GlAccount";
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly createdById: {
                    readonly name: "createdById";
                    readonly type: "String";
                    readonly originModel: "GlAccount";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly createdBy: {
                    readonly name: "createdBy";
                    readonly type: "User";
                    readonly originModel: "GlAccount";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "glaccountCreated";
                        readonly name: "glAccountCreatedBy";
                        readonly fields: readonly ["createdById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly updatedById: {
                    readonly name: "updatedById";
                    readonly type: "String";
                    readonly optional: true;
                    readonly originModel: "GlAccount";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly upDatedById: {
                    readonly name: "upDatedById";
                    readonly type: "User";
                    readonly optional: true;
                    readonly originModel: "GlAccount";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "glaccountUpdate";
                        readonly name: "glAccountUpdatedBy";
                        readonly fields: readonly ["updatedById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly type: {
                    readonly name: "type";
                    readonly type: "String";
                    readonly originModel: "GlAccount";
                    readonly isDiscriminator: true;
                };
                readonly irrecoverableVAT: {
                    readonly name: "irrecoverableVAT";
                    readonly type: "VatCode";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "irrecoverableAccount";
                        readonly name: "irrecoverableAccount";
                    };
                };
            };
            readonly attributes: readonly AttributeApplication[];
            readonly idFields: readonly ["id"];
            readonly uniqueFields: {
                readonly id: {
                    readonly type: "String";
                };
            };
        };
        readonly GlBSAccount: {
            readonly name: "GlBSAccount";
            readonly baseModel: "GlAccount";
            readonly fields: {
                readonly id: {
                    readonly name: "id";
                    readonly type: "String";
                    readonly id: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly name: {
                    readonly name: "name";
                    readonly type: "String";
                    readonly originModel: "GlAccount";
                };
                readonly balanceSheet: {
                    readonly name: "balanceSheet";
                    readonly type: "Boolean";
                    readonly originModel: "GlAccount";
                };
                readonly reportCat: {
                    readonly name: "reportCat";
                    readonly type: "String";
                    readonly originModel: "GlAccount";
                };
                readonly createdAt: {
                    readonly name: "createdAt";
                    readonly type: "DateTime";
                    readonly originModel: "GlAccount";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly updatedAt: {
                    readonly name: "updatedAt";
                    readonly type: "DateTime";
                    readonly updatedAt: true;
                    readonly originModel: "GlAccount";
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly createdById: {
                    readonly name: "createdById";
                    readonly type: "String";
                    readonly originModel: "GlAccount";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly createdBy: {
                    readonly name: "createdBy";
                    readonly type: "User";
                    readonly originModel: "GlAccount";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "glaccountCreated";
                        readonly name: "glAccountCreatedBy";
                        readonly fields: readonly ["createdById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly updatedById: {
                    readonly name: "updatedById";
                    readonly type: "String";
                    readonly optional: true;
                    readonly originModel: "GlAccount";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly upDatedById: {
                    readonly name: "upDatedById";
                    readonly type: "User";
                    readonly optional: true;
                    readonly originModel: "GlAccount";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "glaccountUpdate";
                        readonly name: "glAccountUpdatedBy";
                        readonly fields: readonly ["updatedById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly type: {
                    readonly name: "type";
                    readonly type: "String";
                    readonly originModel: "GlAccount";
                    readonly isDiscriminator: true;
                };
                readonly vatIds: {
                    readonly name: "vatIds";
                    readonly type: "VatCode";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "vatAccount";
                        readonly name: "vatAccount";
                    };
                };
                readonly reconcilationAccountfor: {
                    readonly name: "reconcilationAccountfor";
                    readonly type: "ArAPPartner";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "reconAccount";
                        readonly name: "recAccount";
                    };
                };
                readonly retainedEarningsAccount: {
                    readonly name: "retainedEarningsAccount";
                    readonly type: "Boolean";
                };
                readonly openItem: {
                    readonly name: "openItem";
                    readonly type: "Boolean";
                };
            };
            readonly attributes: readonly AttributeApplication[];
            readonly idFields: readonly ["id"];
            readonly uniqueFields: {
                readonly id: {
                    readonly type: "String";
                };
            };
        };
        readonly Partner: {
            readonly name: "Partner";
            readonly fields: {
                readonly id: {
                    readonly name: "id";
                    readonly type: "String";
                    readonly id: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly name: {
                    readonly name: "name";
                    readonly type: "String";
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly personType: {
                    readonly name: "personType";
                    readonly type: "PersonType";
                };
                readonly familyName: {
                    readonly name: "familyName";
                    readonly type: "String";
                    readonly optional: true;
                };
                readonly addressId: {
                    readonly name: "addressId";
                    readonly type: "Int";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly searchTerm: {
                    readonly name: "searchTerm";
                    readonly type: "String";
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly stripeId: {
                    readonly name: "stripeId";
                    readonly type: "String";
                };
                readonly address: {
                    readonly name: "address";
                    readonly type: "Address";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "partner";
                        readonly name: "partnerAddress";
                        readonly fields: readonly ["addressId"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly createdAt: {
                    readonly name: "createdAt";
                    readonly type: "DateTime";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly updatedAt: {
                    readonly name: "updatedAt";
                    readonly type: "DateTime";
                    readonly optional: true;
                    readonly updatedAt: true;
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly createdById: {
                    readonly name: "createdById";
                    readonly type: "String";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly createdBy: {
                    readonly name: "createdBy";
                    readonly type: "User";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "partnerCreated";
                        readonly name: "partnerCreatedBy";
                        readonly fields: readonly ["createdById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly updatedById: {
                    readonly name: "updatedById";
                    readonly type: "String";
                    readonly optional: true;
                    readonly foreignKeyFor: readonly string[];
                };
                readonly updatedBy: {
                    readonly name: "updatedBy";
                    readonly type: "User";
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "partnerUpdated";
                        readonly name: "partnerUpdatedBy";
                        readonly fields: readonly ["updatedById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly type: {
                    readonly name: "type";
                    readonly type: "String";
                    readonly isDiscriminator: true;
                    readonly attributes: readonly AttributeApplication[];
                };
            };
            readonly attributes: readonly AttributeApplication[];
            readonly idFields: readonly ["id"];
            readonly uniqueFields: {
                readonly id: {
                    readonly type: "String";
                };
            };
            readonly isDelegate: true;
            readonly subModels: readonly ["ArAPPartner"];
        };
        readonly ArAPPartner: {
            readonly name: "ArAPPartner";
            readonly baseModel: "Partner";
            readonly fields: {
                readonly id: {
                    readonly name: "id";
                    readonly type: "String";
                    readonly id: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly name: {
                    readonly name: "name";
                    readonly type: "String";
                    readonly originModel: "Partner";
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly personType: {
                    readonly name: "personType";
                    readonly type: "PersonType";
                    readonly originModel: "Partner";
                };
                readonly familyName: {
                    readonly name: "familyName";
                    readonly type: "String";
                    readonly optional: true;
                    readonly originModel: "Partner";
                };
                readonly addressId: {
                    readonly name: "addressId";
                    readonly type: "Int";
                    readonly originModel: "Partner";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly searchTerm: {
                    readonly name: "searchTerm";
                    readonly type: "String";
                    readonly originModel: "Partner";
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly stripeId: {
                    readonly name: "stripeId";
                    readonly type: "String";
                    readonly originModel: "Partner";
                };
                readonly address: {
                    readonly name: "address";
                    readonly type: "Address";
                    readonly originModel: "Partner";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "partner";
                        readonly name: "partnerAddress";
                        readonly fields: readonly ["addressId"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly createdAt: {
                    readonly name: "createdAt";
                    readonly type: "DateTime";
                    readonly originModel: "Partner";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly updatedAt: {
                    readonly name: "updatedAt";
                    readonly type: "DateTime";
                    readonly optional: true;
                    readonly updatedAt: true;
                    readonly originModel: "Partner";
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly createdById: {
                    readonly name: "createdById";
                    readonly type: "String";
                    readonly originModel: "Partner";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly createdBy: {
                    readonly name: "createdBy";
                    readonly type: "User";
                    readonly originModel: "Partner";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "partnerCreated";
                        readonly name: "partnerCreatedBy";
                        readonly fields: readonly ["createdById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly updatedById: {
                    readonly name: "updatedById";
                    readonly type: "String";
                    readonly optional: true;
                    readonly originModel: "Partner";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly updatedBy: {
                    readonly name: "updatedBy";
                    readonly type: "User";
                    readonly optional: true;
                    readonly originModel: "Partner";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "partnerUpdated";
                        readonly name: "partnerUpdatedBy";
                        readonly fields: readonly ["updatedById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly type: {
                    readonly name: "type";
                    readonly type: "String";
                    readonly originModel: "Partner";
                    readonly isDiscriminator: true;
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly reconAccountId: {
                    readonly name: "reconAccountId";
                    readonly type: "String";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly reconAccount: {
                    readonly name: "reconAccount";
                    readonly type: "GlBSAccount";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "reconcilationAccountfor";
                        readonly name: "recAccount";
                        readonly fields: readonly ["reconAccountId"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly companyId: {
                    readonly name: "companyId";
                    readonly type: "String";
                };
            };
            readonly attributes: readonly AttributeApplication[];
            readonly idFields: readonly ["id"];
            readonly uniqueFields: {
                readonly id: {
                    readonly type: "String";
                };
            };
        };
        readonly FiscalPeriodRuleHeader: {
            readonly name: "FiscalPeriodRuleHeader";
            readonly fields: {
                readonly id: {
                    readonly name: "id";
                    readonly type: "String";
                    readonly id: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly title: {
                    readonly name: "title";
                    readonly type: "String";
                };
                readonly calendarBased: {
                    readonly name: "calendarBased";
                    readonly type: "Boolean";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly rulePeriods: {
                    readonly name: "rulePeriods";
                    readonly type: "FiscalPeriodRule";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "header";
                    };
                };
                readonly createdAt: {
                    readonly name: "createdAt";
                    readonly type: "DateTime";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly updatedAt: {
                    readonly name: "updatedAt";
                    readonly type: "DateTime";
                    readonly optional: true;
                    readonly updatedAt: true;
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly createdById: {
                    readonly name: "createdById";
                    readonly type: "String";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly createdBy: {
                    readonly name: "createdBy";
                    readonly type: "User";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "fiscPeriodRuleCreated";
                        readonly name: "fiscPeriodRuleCreated";
                        readonly fields: readonly ["createdById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly updatedById: {
                    readonly name: "updatedById";
                    readonly type: "String";
                    readonly optional: true;
                    readonly foreignKeyFor: readonly string[];
                };
                readonly updatedBy: {
                    readonly name: "updatedBy";
                    readonly type: "User";
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "fiscPeriodRuleUpdated";
                        readonly name: "fiscPeriodRuleUpdated";
                        readonly fields: readonly ["updatedById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly organizationId: {
                    readonly name: "organizationId";
                    readonly type: "String";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly groupCompanies: {
                    readonly name: "groupCompanies";
                    readonly type: "CompanyGroup";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "fiscPeriodRule";
                        readonly name: "fiscPerRuleCompGroup";
                    };
                };
                readonly companies: {
                    readonly name: "companies";
                    readonly type: "Company";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "fiscalPeriodRule";
                        readonly name: "companyPeriodRule";
                    };
                };
                readonly coa: {
                    readonly name: "coa";
                    readonly type: "ChartOfAccounts";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "fiscPeriodRule";
                        readonly name: "fiscPeriodRuleHeader";
                    };
                };
                readonly organization: {
                    readonly name: "organization";
                    readonly type: "Organization";
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "periodRules";
                        readonly name: "orgPerionRuleHeader";
                        readonly fields: readonly ["organizationId"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly deletedAt: {
                    readonly name: "deletedAt";
                    readonly type: "DateTime";
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                };
            };
            readonly attributes: readonly AttributeApplication[];
            readonly idFields: readonly ["id"];
            readonly uniqueFields: {
                readonly id: {
                    readonly type: "String";
                };
            };
        };
        readonly FiscalPeriodRule: {
            readonly name: "FiscalPeriodRule";
            readonly fields: {
                readonly id: {
                    readonly name: "id";
                    readonly type: "Int";
                    readonly id: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly periodName: {
                    readonly name: "periodName";
                    readonly type: "String";
                };
                readonly periodNum: {
                    readonly name: "periodNum";
                    readonly type: "Int";
                };
                readonly day: {
                    readonly name: "day";
                    readonly type: "Int";
                };
                readonly fiscPeriod: {
                    readonly name: "fiscPeriod";
                    readonly type: "Int";
                };
                readonly headerId: {
                    readonly name: "headerId";
                    readonly type: "String";
                    readonly attributes: readonly AttributeApplication[];
                    readonly foreignKeyFor: readonly string[];
                };
                readonly header: {
                    readonly name: "header";
                    readonly type: "FiscalPeriodRuleHeader";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "rulePeriods";
                        readonly fields: readonly ["headerId"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly yearShift: {
                    readonly name: "yearShift";
                    readonly type: "Boolean";
                };
                readonly createdAt: {
                    readonly name: "createdAt";
                    readonly type: "DateTime";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly updatedAt: {
                    readonly name: "updatedAt";
                    readonly type: "DateTime";
                    readonly optional: true;
                    readonly updatedAt: true;
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly createdById: {
                    readonly name: "createdById";
                    readonly type: "String";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly createdBy: {
                    readonly name: "createdBy";
                    readonly type: "User";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "fiscPeriodRuleLineCreated";
                        readonly name: "fiscPeriodRuleLineCreated";
                        readonly fields: readonly ["createdById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly updatedById: {
                    readonly name: "updatedById";
                    readonly type: "String";
                    readonly optional: true;
                    readonly foreignKeyFor: readonly string[];
                };
                readonly updatedBy: {
                    readonly name: "updatedBy";
                    readonly type: "User";
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "fiscPeriodRuleLineUpdated";
                        readonly name: "fiscPeriodRuleLineUpdated";
                        readonly fields: readonly ["updatedById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly deletedAt: {
                    readonly name: "deletedAt";
                    readonly type: "DateTime";
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly organizationId: {
                    readonly name: "organizationId";
                    readonly type: "String";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly organization: {
                    readonly name: "organization";
                    readonly type: "Organization";
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "fiscRulePeriods";
                        readonly name: "orgPerionRule";
                        readonly fields: readonly ["organizationId"];
                        readonly references: readonly ["id"];
                    };
                };
            };
            readonly attributes: readonly AttributeApplication[];
            readonly idFields: readonly ["id"];
            readonly uniqueFields: {
                readonly id: {
                    readonly type: "Int";
                };
            };
        };
        readonly Parameter: {
            readonly name: "Parameter";
            readonly fields: {
                readonly id: {
                    readonly name: "id";
                    readonly type: "Int";
                    readonly id: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly name: {
                    readonly name: "name";
                    readonly type: "String";
                };
                readonly value: {
                    readonly name: "value";
                    readonly type: "String";
                };
            };
            readonly attributes: readonly AttributeApplication[];
            readonly idFields: readonly ["id"];
            readonly uniqueFields: {
                readonly id: {
                    readonly type: "Int";
                };
            };
        };
        readonly ChartOfAccounts: {
            readonly name: "ChartOfAccounts";
            readonly fields: {
                readonly id: {
                    readonly name: "id";
                    readonly type: "Int";
                    readonly id: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly name: {
                    readonly name: "name";
                    readonly type: "String";
                    readonly unique: true;
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly companies: {
                    readonly name: "companies";
                    readonly type: "Company";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "ChartOfAccounts";
                        readonly name: "chartOfAccounts";
                    };
                };
                readonly organizationId: {
                    readonly name: "organizationId";
                    readonly type: "String";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly organization: {
                    readonly name: "organization";
                    readonly type: "Organization";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "coaList";
                        readonly name: "coaOrganisation";
                        readonly fields: readonly ["organizationId"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly fiscalPeriodRuleId: {
                    readonly name: "fiscalPeriodRuleId";
                    readonly type: "String";
                    readonly attributes: readonly AttributeApplication[];
                    readonly foreignKeyFor: readonly string[];
                };
                readonly fiscPeriodRule: {
                    readonly name: "fiscPeriodRule";
                    readonly type: "FiscalPeriodRuleHeader";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "coa";
                        readonly name: "fiscPeriodRuleHeader";
                        readonly fields: readonly ["fiscalPeriodRuleId"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly GlAccountLength: {
                    readonly name: "GlAccountLength";
                    readonly type: "Int";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly PartnerLength: {
                    readonly name: "PartnerLength";
                    readonly type: "Int";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly createdAt: {
                    readonly name: "createdAt";
                    readonly type: "DateTime";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly updatedAt: {
                    readonly name: "updatedAt";
                    readonly type: "DateTime";
                    readonly optional: true;
                    readonly updatedAt: true;
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly createdById: {
                    readonly name: "createdById";
                    readonly type: "String";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly createdBy: {
                    readonly name: "createdBy";
                    readonly type: "User";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "coaCreated";
                        readonly name: "coa_create";
                        readonly fields: readonly ["createdById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly updatedById: {
                    readonly name: "updatedById";
                    readonly type: "String";
                    readonly optional: true;
                    readonly foreignKeyFor: readonly string[];
                };
                readonly updatedBy: {
                    readonly name: "updatedBy";
                    readonly type: "User";
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "coaUpdate";
                        readonly name: "coa_update";
                        readonly fields: readonly ["updatedById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly deleatedAt: {
                    readonly name: "deleatedAt";
                    readonly type: "DateTime";
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                };
            };
            readonly attributes: readonly AttributeApplication[];
            readonly idFields: readonly ["id"];
            readonly uniqueFields: {
                readonly id: {
                    readonly type: "Int";
                };
                readonly name: {
                    readonly type: "String";
                };
            };
        };
        readonly CompanyGroup: {
            readonly name: "CompanyGroup";
            readonly fields: {
                readonly id: {
                    readonly name: "id";
                    readonly type: "Int";
                    readonly id: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly name: {
                    readonly name: "name";
                    readonly type: "String";
                };
                readonly fiscalPeriodRuleId: {
                    readonly name: "fiscalPeriodRuleId";
                    readonly type: "String";
                    readonly attributes: readonly AttributeApplication[];
                    readonly foreignKeyFor: readonly string[];
                };
                readonly fiscPeriodRule: {
                    readonly name: "fiscPeriodRule";
                    readonly type: "FiscalPeriodRuleHeader";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "groupCompanies";
                        readonly name: "fiscPerRuleCompGroup";
                        readonly fields: readonly ["fiscalPeriodRuleId"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly companies: {
                    readonly name: "companies";
                    readonly type: "Company";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "companyGroup";
                        readonly name: "companyGroup";
                    };
                };
                readonly organizationId: {
                    readonly name: "organizationId";
                    readonly type: "String";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly organization: {
                    readonly name: "organization";
                    readonly type: "Organization";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "companyGroups";
                        readonly name: "companyGroupOrg";
                        readonly fields: readonly ["organizationId"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly createdAt: {
                    readonly name: "createdAt";
                    readonly type: "DateTime";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly updatedAt: {
                    readonly name: "updatedAt";
                    readonly type: "DateTime";
                    readonly optional: true;
                    readonly updatedAt: true;
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly createdById: {
                    readonly name: "createdById";
                    readonly type: "String";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly createdBy: {
                    readonly name: "createdBy";
                    readonly type: "User";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "companyGroupsCreated";
                        readonly name: "companyGroupCreatedBy";
                        readonly fields: readonly ["createdById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly updatedById: {
                    readonly name: "updatedById";
                    readonly type: "String";
                    readonly optional: true;
                    readonly foreignKeyFor: readonly string[];
                };
                readonly updatedBy: {
                    readonly name: "updatedBy";
                    readonly type: "User";
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "companyGroupsUpdated";
                        readonly name: "companyGroupUpdatedBy";
                        readonly fields: readonly ["updatedById"];
                        readonly references: readonly ["id"];
                    };
                };
            };
            readonly attributes: readonly AttributeApplication[];
            readonly idFields: readonly ["id"];
            readonly uniqueFields: {
                readonly id: {
                    readonly type: "Int";
                };
            };
        };
        readonly Company: {
            readonly name: "Company";
            readonly fields: {
                readonly id: {
                    readonly name: "id";
                    readonly type: "Int";
                    readonly id: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly companyCode: {
                    readonly name: "companyCode";
                    readonly type: "String";
                };
                readonly companyName: {
                    readonly name: "companyName";
                    readonly type: "String";
                };
                readonly tradingName: {
                    readonly name: "tradingName";
                    readonly type: "String";
                };
                readonly registeredOfficeAddressId: {
                    readonly name: "registeredOfficeAddressId";
                    readonly type: "Int";
                    readonly unique: true;
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly foreignKeyFor: readonly string[];
                };
                readonly registeredAddress: {
                    readonly name: "registeredAddress";
                    readonly type: "Address";
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "companyRegAddr";
                        readonly name: "registeredOfficeAddress";
                        readonly fields: readonly ["registeredOfficeAddressId"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly vatNumber: {
                    readonly name: "vatNumber";
                    readonly type: "String";
                    readonly optional: true;
                };
                readonly postPeriod: {
                    readonly name: "postPeriod";
                    readonly type: "CompanyPostingPeriod";
                    readonly array: true;
                    readonly relation: {
                        readonly opposite: "company";
                    };
                };
                readonly fiscalPeriodRuleId: {
                    readonly name: "fiscalPeriodRuleId";
                    readonly type: "String";
                    readonly attributes: readonly AttributeApplication[];
                    readonly foreignKeyFor: readonly string[];
                };
                readonly fiscalPeriodRule: {
                    readonly name: "fiscalPeriodRule";
                    readonly type: "FiscalPeriodRuleHeader";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "companies";
                        readonly name: "companyPeriodRule";
                        readonly fields: readonly ["fiscalPeriodRuleId"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly organizationId: {
                    readonly name: "organizationId";
                    readonly type: "String";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly organization: {
                    readonly name: "organization";
                    readonly type: "Organization";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "companies";
                        readonly name: "companyOrganisation";
                        readonly fields: readonly ["organizationId"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly chartOfAccountsId: {
                    readonly name: "chartOfAccountsId";
                    readonly type: "Int";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly ChartOfAccounts: {
                    readonly name: "ChartOfAccounts";
                    readonly type: "ChartOfAccounts";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "companies";
                        readonly name: "chartOfAccounts";
                        readonly fields: readonly ["chartOfAccountsId"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly companyGroupId: {
                    readonly name: "companyGroupId";
                    readonly type: "Int";
                    readonly optional: true;
                    readonly foreignKeyFor: readonly string[];
                };
                readonly companyGroup: {
                    readonly name: "companyGroup";
                    readonly type: "CompanyGroup";
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "companies";
                        readonly name: "companyGroup";
                        readonly fields: readonly ["companyGroupId"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly registeredCountryId: {
                    readonly name: "registeredCountryId";
                    readonly type: "Int";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly registeredCountry: {
                    readonly name: "registeredCountry";
                    readonly type: "ISO3166Country";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "companies";
                        readonly name: "compRegCountry";
                        readonly fields: readonly ["registeredCountryId"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly createdAt: {
                    readonly name: "createdAt";
                    readonly type: "DateTime";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly updatedAt: {
                    readonly name: "updatedAt";
                    readonly type: "DateTime";
                    readonly optional: true;
                    readonly updatedAt: true;
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly createdById: {
                    readonly name: "createdById";
                    readonly type: "String";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly createdBy: {
                    readonly name: "createdBy";
                    readonly type: "User";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "companiesCreated";
                        readonly name: "companyCreatedBy";
                        readonly fields: readonly ["createdById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly updatedById: {
                    readonly name: "updatedById";
                    readonly type: "String";
                    readonly optional: true;
                    readonly foreignKeyFor: readonly string[];
                };
                readonly updatedBy: {
                    readonly name: "updatedBy";
                    readonly type: "User";
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "companiesUpdated";
                        readonly name: "companyUpdatedBy";
                        readonly fields: readonly ["updatedById"];
                        readonly references: readonly ["id"];
                    };
                };
            };
            readonly attributes: readonly AttributeApplication[];
            readonly idFields: readonly ["id"];
            readonly uniqueFields: {
                readonly id: {
                    readonly type: "Int";
                };
                readonly registeredOfficeAddressId: {
                    readonly type: "Int";
                };
            };
        };
        readonly CompanyPostingPeriod: {
            readonly name: "CompanyPostingPeriod";
            readonly fields: {
                readonly companyId: {
                    readonly name: "companyId";
                    readonly type: "Int";
                    readonly id: true;
                    readonly foreignKeyFor: readonly string[];
                };
                readonly postingPeriodId: {
                    readonly name: "postingPeriodId";
                    readonly type: "Int";
                    readonly id: true;
                    readonly foreignKeyFor: readonly string[];
                };
                readonly company: {
                    readonly name: "company";
                    readonly type: "Company";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "postPeriod";
                        readonly fields: readonly ["companyId"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly postPeriod: {
                    readonly name: "postPeriod";
                    readonly type: "PostingPeriod";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "postPeriod";
                        readonly fields: readonly ["postingPeriodId"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly createdAt: {
                    readonly name: "createdAt";
                    readonly type: "DateTime";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly updatedAt: {
                    readonly name: "updatedAt";
                    readonly type: "DateTime";
                    readonly optional: true;
                    readonly updatedAt: true;
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly createdById: {
                    readonly name: "createdById";
                    readonly type: "String";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly createdBy: {
                    readonly name: "createdBy";
                    readonly type: "User";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "compPostPerCreated";
                        readonly name: "compPostPeriodCreatedBy";
                        readonly fields: readonly ["createdById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly updatedById: {
                    readonly name: "updatedById";
                    readonly type: "String";
                    readonly optional: true;
                    readonly foreignKeyFor: readonly string[];
                };
                readonly updatedBy: {
                    readonly name: "updatedBy";
                    readonly type: "User";
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "compPostPerUpdated";
                        readonly name: "compPostPeriodUpdatedBy";
                        readonly fields: readonly ["updatedById"];
                        readonly references: readonly ["id"];
                    };
                };
            };
            readonly attributes: readonly AttributeApplication[];
            readonly idFields: readonly ["companyId", "postingPeriodId"];
            readonly uniqueFields: {
                readonly companyId_postingPeriodId: {
                    readonly companyId: {
                        readonly type: "Int";
                    };
                    readonly postingPeriodId: {
                        readonly type: "Int";
                    };
                };
            };
        };
        readonly Fund: {
            readonly name: "Fund";
            readonly fields: {
                readonly id: {
                    readonly name: "id";
                    readonly type: "String";
                    readonly id: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly updatedAt: {
                    readonly name: "updatedAt";
                    readonly type: "DateTime";
                    readonly updatedAt: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly createdAt: {
                    readonly name: "createdAt";
                    readonly type: "DateTime";
                    readonly optional: true;
                    readonly updatedAt: true;
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly fundName: {
                    readonly name: "fundName";
                    readonly type: "String";
                };
                readonly donorName: {
                    readonly name: "donorName";
                    readonly type: "String";
                    readonly optional: true;
                };
                readonly objective: {
                    readonly name: "objective";
                    readonly type: "String";
                    readonly optional: true;
                };
                readonly organizationId: {
                    readonly name: "organizationId";
                    readonly type: "String";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                    readonly foreignKeyFor: readonly string[];
                };
                readonly teamId: {
                    readonly name: "teamId";
                    readonly type: "String";
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly organization: {
                    readonly name: "organization";
                    readonly type: "Organization";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "funds";
                        readonly name: "fund";
                        readonly fields: readonly ["organizationId"];
                        readonly references: readonly ["id"];
                        readonly onDelete: "Cascade";
                        readonly hasDefault: true;
                    };
                };
                readonly createdById: {
                    readonly name: "createdById";
                    readonly type: "String";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly createdBy: {
                    readonly name: "createdBy";
                    readonly type: "User";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "fundsCreated";
                        readonly name: "fundCreatedBy";
                        readonly fields: readonly ["createdById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly updatedById: {
                    readonly name: "updatedById";
                    readonly type: "String";
                    readonly optional: true;
                    readonly foreignKeyFor: readonly string[];
                };
                readonly updatedBy: {
                    readonly name: "updatedBy";
                    readonly type: "User";
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "fundsUpdated";
                        readonly name: "fundUpdatedBy";
                        readonly fields: readonly ["updatedById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly managedById: {
                    readonly name: "managedById";
                    readonly type: "String";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly managedBy: {
                    readonly name: "managedBy";
                    readonly type: "User";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "fundsManaged";
                        readonly name: "fundManagedBy";
                        readonly fields: readonly ["managedById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly fundType: {
                    readonly name: "fundType";
                    readonly type: "FundType";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly currencyCode: {
                    readonly name: "currencyCode";
                    readonly type: "String";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly currencyId: {
                    readonly name: "currencyId";
                    readonly type: "Int";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly currency: {
                    readonly name: "currency";
                    readonly type: "ISO4217Currency";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "fund";
                        readonly name: "fundCurr";
                        readonly fields: readonly ["currencyId"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly type: {
                    readonly name: "type";
                    readonly type: "FundCategory";
                    readonly isDiscriminator: true;
                };
            };
            readonly attributes: readonly AttributeApplication[];
            readonly idFields: readonly ["id"];
            readonly uniqueFields: {
                readonly id: {
                    readonly type: "String";
                };
            };
            readonly isDelegate: true;
            readonly subModels: readonly ["GeneralFund", "RestrictedFund"];
        };
        readonly GeneralFund: {
            readonly name: "GeneralFund";
            readonly baseModel: "Fund";
            readonly fields: {
                readonly id: {
                    readonly name: "id";
                    readonly type: "String";
                    readonly id: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly updatedAt: {
                    readonly name: "updatedAt";
                    readonly type: "DateTime";
                    readonly updatedAt: true;
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly createdAt: {
                    readonly name: "createdAt";
                    readonly type: "DateTime";
                    readonly optional: true;
                    readonly updatedAt: true;
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly fundName: {
                    readonly name: "fundName";
                    readonly type: "String";
                    readonly originModel: "Fund";
                };
                readonly donorName: {
                    readonly name: "donorName";
                    readonly type: "String";
                    readonly optional: true;
                    readonly originModel: "Fund";
                };
                readonly objective: {
                    readonly name: "objective";
                    readonly type: "String";
                    readonly optional: true;
                    readonly originModel: "Fund";
                };
                readonly organizationId: {
                    readonly name: "organizationId";
                    readonly type: "String";
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                    readonly foreignKeyFor: readonly string[];
                };
                readonly teamId: {
                    readonly name: "teamId";
                    readonly type: "String";
                    readonly optional: true;
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly organization: {
                    readonly name: "organization";
                    readonly type: "Organization";
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "funds";
                        readonly name: "fund";
                        readonly fields: readonly ["organizationId"];
                        readonly references: readonly ["id"];
                        readonly onDelete: "Cascade";
                        readonly hasDefault: true;
                    };
                };
                readonly createdById: {
                    readonly name: "createdById";
                    readonly type: "String";
                    readonly originModel: "Fund";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly createdBy: {
                    readonly name: "createdBy";
                    readonly type: "User";
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "fundsCreated";
                        readonly name: "fundCreatedBy";
                        readonly fields: readonly ["createdById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly updatedById: {
                    readonly name: "updatedById";
                    readonly type: "String";
                    readonly optional: true;
                    readonly originModel: "Fund";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly updatedBy: {
                    readonly name: "updatedBy";
                    readonly type: "User";
                    readonly optional: true;
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "fundsUpdated";
                        readonly name: "fundUpdatedBy";
                        readonly fields: readonly ["updatedById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly managedById: {
                    readonly name: "managedById";
                    readonly type: "String";
                    readonly originModel: "Fund";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly managedBy: {
                    readonly name: "managedBy";
                    readonly type: "User";
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "fundsManaged";
                        readonly name: "fundManagedBy";
                        readonly fields: readonly ["managedById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly fundType: {
                    readonly name: "fundType";
                    readonly type: "FundType";
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly currencyCode: {
                    readonly name: "currencyCode";
                    readonly type: "String";
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly currencyId: {
                    readonly name: "currencyId";
                    readonly type: "Int";
                    readonly originModel: "Fund";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly currency: {
                    readonly name: "currency";
                    readonly type: "ISO4217Currency";
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "fund";
                        readonly name: "fundCurr";
                        readonly fields: readonly ["currencyId"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly type: {
                    readonly name: "type";
                    readonly type: "FundCategory";
                    readonly originModel: "Fund";
                    readonly isDiscriminator: true;
                };
                readonly balance: {
                    readonly name: "balance";
                    readonly type: "Int";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly balances: {
                    readonly name: "balances";
                    readonly type: "FundBalance";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "generalFund";
                        readonly name: "genFundBal";
                    };
                };
            };
            readonly attributes: readonly AttributeApplication[];
            readonly idFields: readonly ["id"];
            readonly uniqueFields: {
                readonly id: {
                    readonly type: "String";
                };
            };
        };
        readonly RestrictedFund: {
            readonly name: "RestrictedFund";
            readonly baseModel: "Fund";
            readonly fields: {
                readonly id: {
                    readonly name: "id";
                    readonly type: "String";
                    readonly id: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly updatedAt: {
                    readonly name: "updatedAt";
                    readonly type: "DateTime";
                    readonly updatedAt: true;
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly createdAt: {
                    readonly name: "createdAt";
                    readonly type: "DateTime";
                    readonly optional: true;
                    readonly updatedAt: true;
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly fundName: {
                    readonly name: "fundName";
                    readonly type: "String";
                    readonly originModel: "Fund";
                };
                readonly donorName: {
                    readonly name: "donorName";
                    readonly type: "String";
                    readonly optional: true;
                    readonly originModel: "Fund";
                };
                readonly objective: {
                    readonly name: "objective";
                    readonly type: "String";
                    readonly optional: true;
                    readonly originModel: "Fund";
                };
                readonly organizationId: {
                    readonly name: "organizationId";
                    readonly type: "String";
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                    readonly foreignKeyFor: readonly string[];
                };
                readonly teamId: {
                    readonly name: "teamId";
                    readonly type: "String";
                    readonly optional: true;
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly organization: {
                    readonly name: "organization";
                    readonly type: "Organization";
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "funds";
                        readonly name: "fund";
                        readonly fields: readonly ["organizationId"];
                        readonly references: readonly ["id"];
                        readonly onDelete: "Cascade";
                        readonly hasDefault: true;
                    };
                };
                readonly createdById: {
                    readonly name: "createdById";
                    readonly type: "String";
                    readonly originModel: "Fund";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly createdBy: {
                    readonly name: "createdBy";
                    readonly type: "User";
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "fundsCreated";
                        readonly name: "fundCreatedBy";
                        readonly fields: readonly ["createdById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly updatedById: {
                    readonly name: "updatedById";
                    readonly type: "String";
                    readonly optional: true;
                    readonly originModel: "Fund";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly updatedBy: {
                    readonly name: "updatedBy";
                    readonly type: "User";
                    readonly optional: true;
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "fundsUpdated";
                        readonly name: "fundUpdatedBy";
                        readonly fields: readonly ["updatedById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly managedById: {
                    readonly name: "managedById";
                    readonly type: "String";
                    readonly originModel: "Fund";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly managedBy: {
                    readonly name: "managedBy";
                    readonly type: "User";
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "fundsManaged";
                        readonly name: "fundManagedBy";
                        readonly fields: readonly ["managedById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly fundType: {
                    readonly name: "fundType";
                    readonly type: "FundType";
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly currencyCode: {
                    readonly name: "currencyCode";
                    readonly type: "String";
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly currencyId: {
                    readonly name: "currencyId";
                    readonly type: "Int";
                    readonly originModel: "Fund";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly currency: {
                    readonly name: "currency";
                    readonly type: "ISO4217Currency";
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "fund";
                        readonly name: "fundCurr";
                        readonly fields: readonly ["currencyId"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly type: {
                    readonly name: "type";
                    readonly type: "FundCategory";
                    readonly originModel: "Fund";
                    readonly isDiscriminator: true;
                };
                readonly projectEndDate: {
                    readonly name: "projectEndDate";
                    readonly type: "DateTime";
                    readonly optional: true;
                };
                readonly restrictedType: {
                    readonly name: "restrictedType";
                    readonly type: "String";
                };
                readonly donorReviewDate: {
                    readonly name: "donorReviewDate";
                    readonly type: "DateTime";
                    readonly optional: true;
                };
                readonly returnSurplus: {
                    readonly name: "returnSurplus";
                    readonly type: "Boolean";
                    readonly optional: true;
                };
                readonly reviewDate: {
                    readonly name: "reviewDate";
                    readonly type: "DateTime";
                    readonly optional: true;
                };
                readonly restrictedFundType: {
                    readonly name: "restrictedFundType";
                    readonly type: "RestrictedCategory";
                    readonly isDiscriminator: true;
                };
            };
            readonly attributes: readonly AttributeApplication[];
            readonly idFields: readonly ["id"];
            readonly uniqueFields: {
                readonly id: {
                    readonly type: "String";
                };
            };
            readonly isDelegate: true;
            readonly subModels: readonly ["DesignatedFund", "IncomeFund", "EndownmentPermanent", "EndownmentExpendable"];
        };
        readonly DesignatedFund: {
            readonly name: "DesignatedFund";
            readonly baseModel: "RestrictedFund";
            readonly fields: {
                readonly id: {
                    readonly name: "id";
                    readonly type: "String";
                    readonly id: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly updatedAt: {
                    readonly name: "updatedAt";
                    readonly type: "DateTime";
                    readonly updatedAt: true;
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly createdAt: {
                    readonly name: "createdAt";
                    readonly type: "DateTime";
                    readonly optional: true;
                    readonly updatedAt: true;
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly fundName: {
                    readonly name: "fundName";
                    readonly type: "String";
                    readonly originModel: "Fund";
                };
                readonly donorName: {
                    readonly name: "donorName";
                    readonly type: "String";
                    readonly optional: true;
                    readonly originModel: "Fund";
                };
                readonly objective: {
                    readonly name: "objective";
                    readonly type: "String";
                    readonly optional: true;
                    readonly originModel: "Fund";
                };
                readonly organizationId: {
                    readonly name: "organizationId";
                    readonly type: "String";
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                    readonly foreignKeyFor: readonly string[];
                };
                readonly teamId: {
                    readonly name: "teamId";
                    readonly type: "String";
                    readonly optional: true;
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly organization: {
                    readonly name: "organization";
                    readonly type: "Organization";
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "funds";
                        readonly name: "fund";
                        readonly fields: readonly ["organizationId"];
                        readonly references: readonly ["id"];
                        readonly onDelete: "Cascade";
                        readonly hasDefault: true;
                    };
                };
                readonly createdById: {
                    readonly name: "createdById";
                    readonly type: "String";
                    readonly originModel: "Fund";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly createdBy: {
                    readonly name: "createdBy";
                    readonly type: "User";
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "fundsCreated";
                        readonly name: "fundCreatedBy";
                        readonly fields: readonly ["createdById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly updatedById: {
                    readonly name: "updatedById";
                    readonly type: "String";
                    readonly optional: true;
                    readonly originModel: "Fund";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly updatedBy: {
                    readonly name: "updatedBy";
                    readonly type: "User";
                    readonly optional: true;
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "fundsUpdated";
                        readonly name: "fundUpdatedBy";
                        readonly fields: readonly ["updatedById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly managedById: {
                    readonly name: "managedById";
                    readonly type: "String";
                    readonly originModel: "Fund";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly managedBy: {
                    readonly name: "managedBy";
                    readonly type: "User";
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "fundsManaged";
                        readonly name: "fundManagedBy";
                        readonly fields: readonly ["managedById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly fundType: {
                    readonly name: "fundType";
                    readonly type: "FundType";
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly currencyCode: {
                    readonly name: "currencyCode";
                    readonly type: "String";
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly currencyId: {
                    readonly name: "currencyId";
                    readonly type: "Int";
                    readonly originModel: "Fund";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly currency: {
                    readonly name: "currency";
                    readonly type: "ISO4217Currency";
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "fund";
                        readonly name: "fundCurr";
                        readonly fields: readonly ["currencyId"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly type: {
                    readonly name: "type";
                    readonly type: "FundCategory";
                    readonly originModel: "Fund";
                    readonly isDiscriminator: true;
                };
                readonly projectEndDate: {
                    readonly name: "projectEndDate";
                    readonly type: "DateTime";
                    readonly optional: true;
                    readonly originModel: "RestrictedFund";
                };
                readonly restrictedType: {
                    readonly name: "restrictedType";
                    readonly type: "String";
                    readonly originModel: "RestrictedFund";
                };
                readonly donorReviewDate: {
                    readonly name: "donorReviewDate";
                    readonly type: "DateTime";
                    readonly optional: true;
                    readonly originModel: "RestrictedFund";
                };
                readonly returnSurplus: {
                    readonly name: "returnSurplus";
                    readonly type: "Boolean";
                    readonly optional: true;
                    readonly originModel: "RestrictedFund";
                };
                readonly reviewDate: {
                    readonly name: "reviewDate";
                    readonly type: "DateTime";
                    readonly optional: true;
                    readonly originModel: "RestrictedFund";
                };
                readonly restrictedFundType: {
                    readonly name: "restrictedFundType";
                    readonly type: "RestrictedCategory";
                    readonly originModel: "RestrictedFund";
                    readonly isDiscriminator: true;
                };
                readonly designatedBal: {
                    readonly name: "designatedBal";
                    readonly type: "Int";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly currentBal: {
                    readonly name: "currentBal";
                    readonly type: "Int";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly designatedDate: {
                    readonly name: "designatedDate";
                    readonly type: "DateTime";
                };
                readonly releasedDate: {
                    readonly name: "releasedDate";
                    readonly type: "DateTime";
                    readonly optional: true;
                };
                readonly designatedById: {
                    readonly name: "designatedById";
                    readonly type: "String";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly designatedMeeting: {
                    readonly name: "designatedMeeting";
                    readonly type: "String";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly undesignateMeeting: {
                    readonly name: "undesignateMeeting";
                    readonly type: "String";
                    readonly optional: true;
                };
                readonly designationReleasedById: {
                    readonly name: "designationReleasedById";
                    readonly type: "String";
                    readonly optional: true;
                    readonly foreignKeyFor: readonly string[];
                };
                readonly designatedBy: {
                    readonly name: "designatedBy";
                    readonly type: "User";
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "designatedFund";
                        readonly name: "designatedBy";
                        readonly fields: readonly ["designatedById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly designationReleasedBy: {
                    readonly name: "designationReleasedBy";
                    readonly type: "User";
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "releasedDesignatedFund";
                        readonly name: "designationRelease";
                        readonly fields: readonly ["designationReleasedById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly balances: {
                    readonly name: "balances";
                    readonly type: "FundBalance";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "designatedfund";
                        readonly name: "designatedBal";
                    };
                };
            };
            readonly attributes: readonly AttributeApplication[];
            readonly idFields: readonly ["id"];
            readonly uniqueFields: {
                readonly id: {
                    readonly type: "String";
                };
            };
        };
        readonly IncomeFund: {
            readonly name: "IncomeFund";
            readonly baseModel: "RestrictedFund";
            readonly fields: {
                readonly id: {
                    readonly name: "id";
                    readonly type: "String";
                    readonly id: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly updatedAt: {
                    readonly name: "updatedAt";
                    readonly type: "DateTime";
                    readonly updatedAt: true;
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly createdAt: {
                    readonly name: "createdAt";
                    readonly type: "DateTime";
                    readonly optional: true;
                    readonly updatedAt: true;
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly fundName: {
                    readonly name: "fundName";
                    readonly type: "String";
                    readonly originModel: "Fund";
                };
                readonly donorName: {
                    readonly name: "donorName";
                    readonly type: "String";
                    readonly optional: true;
                    readonly originModel: "Fund";
                };
                readonly objective: {
                    readonly name: "objective";
                    readonly type: "String";
                    readonly optional: true;
                    readonly originModel: "Fund";
                };
                readonly organizationId: {
                    readonly name: "organizationId";
                    readonly type: "String";
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                    readonly foreignKeyFor: readonly string[];
                };
                readonly teamId: {
                    readonly name: "teamId";
                    readonly type: "String";
                    readonly optional: true;
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly organization: {
                    readonly name: "organization";
                    readonly type: "Organization";
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "funds";
                        readonly name: "fund";
                        readonly fields: readonly ["organizationId"];
                        readonly references: readonly ["id"];
                        readonly onDelete: "Cascade";
                        readonly hasDefault: true;
                    };
                };
                readonly createdById: {
                    readonly name: "createdById";
                    readonly type: "String";
                    readonly originModel: "Fund";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly createdBy: {
                    readonly name: "createdBy";
                    readonly type: "User";
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "fundsCreated";
                        readonly name: "fundCreatedBy";
                        readonly fields: readonly ["createdById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly updatedById: {
                    readonly name: "updatedById";
                    readonly type: "String";
                    readonly optional: true;
                    readonly originModel: "Fund";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly updatedBy: {
                    readonly name: "updatedBy";
                    readonly type: "User";
                    readonly optional: true;
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "fundsUpdated";
                        readonly name: "fundUpdatedBy";
                        readonly fields: readonly ["updatedById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly managedById: {
                    readonly name: "managedById";
                    readonly type: "String";
                    readonly originModel: "Fund";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly managedBy: {
                    readonly name: "managedBy";
                    readonly type: "User";
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "fundsManaged";
                        readonly name: "fundManagedBy";
                        readonly fields: readonly ["managedById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly fundType: {
                    readonly name: "fundType";
                    readonly type: "FundType";
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly currencyCode: {
                    readonly name: "currencyCode";
                    readonly type: "String";
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly currencyId: {
                    readonly name: "currencyId";
                    readonly type: "Int";
                    readonly originModel: "Fund";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly currency: {
                    readonly name: "currency";
                    readonly type: "ISO4217Currency";
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "fund";
                        readonly name: "fundCurr";
                        readonly fields: readonly ["currencyId"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly type: {
                    readonly name: "type";
                    readonly type: "FundCategory";
                    readonly originModel: "Fund";
                    readonly isDiscriminator: true;
                };
                readonly projectEndDate: {
                    readonly name: "projectEndDate";
                    readonly type: "DateTime";
                    readonly optional: true;
                    readonly originModel: "RestrictedFund";
                };
                readonly restrictedType: {
                    readonly name: "restrictedType";
                    readonly type: "String";
                    readonly originModel: "RestrictedFund";
                };
                readonly donorReviewDate: {
                    readonly name: "donorReviewDate";
                    readonly type: "DateTime";
                    readonly optional: true;
                    readonly originModel: "RestrictedFund";
                };
                readonly returnSurplus: {
                    readonly name: "returnSurplus";
                    readonly type: "Boolean";
                    readonly optional: true;
                    readonly originModel: "RestrictedFund";
                };
                readonly reviewDate: {
                    readonly name: "reviewDate";
                    readonly type: "DateTime";
                    readonly optional: true;
                    readonly originModel: "RestrictedFund";
                };
                readonly restrictedFundType: {
                    readonly name: "restrictedFundType";
                    readonly type: "RestrictedCategory";
                    readonly originModel: "RestrictedFund";
                    readonly isDiscriminator: true;
                };
                readonly balance: {
                    readonly name: "balance";
                    readonly type: "Int";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly balances: {
                    readonly name: "balances";
                    readonly type: "FundBalance";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "incomeFund";
                        readonly name: "incomeFundBal";
                    };
                };
            };
            readonly attributes: readonly AttributeApplication[];
            readonly idFields: readonly ["id"];
            readonly uniqueFields: {
                readonly id: {
                    readonly type: "String";
                };
            };
        };
        readonly EndownmentPermanent: {
            readonly name: "EndownmentPermanent";
            readonly baseModel: "RestrictedFund";
            readonly fields: {
                readonly id: {
                    readonly name: "id";
                    readonly type: "String";
                    readonly id: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly updatedAt: {
                    readonly name: "updatedAt";
                    readonly type: "DateTime";
                    readonly updatedAt: true;
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly createdAt: {
                    readonly name: "createdAt";
                    readonly type: "DateTime";
                    readonly optional: true;
                    readonly updatedAt: true;
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly fundName: {
                    readonly name: "fundName";
                    readonly type: "String";
                    readonly originModel: "Fund";
                };
                readonly donorName: {
                    readonly name: "donorName";
                    readonly type: "String";
                    readonly optional: true;
                    readonly originModel: "Fund";
                };
                readonly objective: {
                    readonly name: "objective";
                    readonly type: "String";
                    readonly optional: true;
                    readonly originModel: "Fund";
                };
                readonly organizationId: {
                    readonly name: "organizationId";
                    readonly type: "String";
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                    readonly foreignKeyFor: readonly string[];
                };
                readonly teamId: {
                    readonly name: "teamId";
                    readonly type: "String";
                    readonly optional: true;
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly organization: {
                    readonly name: "organization";
                    readonly type: "Organization";
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "funds";
                        readonly name: "fund";
                        readonly fields: readonly ["organizationId"];
                        readonly references: readonly ["id"];
                        readonly onDelete: "Cascade";
                        readonly hasDefault: true;
                    };
                };
                readonly createdById: {
                    readonly name: "createdById";
                    readonly type: "String";
                    readonly originModel: "Fund";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly createdBy: {
                    readonly name: "createdBy";
                    readonly type: "User";
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "fundsCreated";
                        readonly name: "fundCreatedBy";
                        readonly fields: readonly ["createdById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly updatedById: {
                    readonly name: "updatedById";
                    readonly type: "String";
                    readonly optional: true;
                    readonly originModel: "Fund";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly updatedBy: {
                    readonly name: "updatedBy";
                    readonly type: "User";
                    readonly optional: true;
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "fundsUpdated";
                        readonly name: "fundUpdatedBy";
                        readonly fields: readonly ["updatedById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly managedById: {
                    readonly name: "managedById";
                    readonly type: "String";
                    readonly originModel: "Fund";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly managedBy: {
                    readonly name: "managedBy";
                    readonly type: "User";
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "fundsManaged";
                        readonly name: "fundManagedBy";
                        readonly fields: readonly ["managedById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly fundType: {
                    readonly name: "fundType";
                    readonly type: "FundType";
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly currencyCode: {
                    readonly name: "currencyCode";
                    readonly type: "String";
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly currencyId: {
                    readonly name: "currencyId";
                    readonly type: "Int";
                    readonly originModel: "Fund";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly currency: {
                    readonly name: "currency";
                    readonly type: "ISO4217Currency";
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "fund";
                        readonly name: "fundCurr";
                        readonly fields: readonly ["currencyId"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly type: {
                    readonly name: "type";
                    readonly type: "FundCategory";
                    readonly originModel: "Fund";
                    readonly isDiscriminator: true;
                };
                readonly projectEndDate: {
                    readonly name: "projectEndDate";
                    readonly type: "DateTime";
                    readonly optional: true;
                    readonly originModel: "RestrictedFund";
                };
                readonly restrictedType: {
                    readonly name: "restrictedType";
                    readonly type: "String";
                    readonly originModel: "RestrictedFund";
                };
                readonly donorReviewDate: {
                    readonly name: "donorReviewDate";
                    readonly type: "DateTime";
                    readonly optional: true;
                    readonly originModel: "RestrictedFund";
                };
                readonly returnSurplus: {
                    readonly name: "returnSurplus";
                    readonly type: "Boolean";
                    readonly optional: true;
                    readonly originModel: "RestrictedFund";
                };
                readonly reviewDate: {
                    readonly name: "reviewDate";
                    readonly type: "DateTime";
                    readonly optional: true;
                    readonly originModel: "RestrictedFund";
                };
                readonly restrictedFundType: {
                    readonly name: "restrictedFundType";
                    readonly type: "RestrictedCategory";
                    readonly originModel: "RestrictedFund";
                    readonly isDiscriminator: true;
                };
                readonly initalCapital: {
                    readonly name: "initalCapital";
                    readonly type: "Int";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly incomeEarned: {
                    readonly name: "incomeEarned";
                    readonly type: "Int";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly incomeBalance: {
                    readonly name: "incomeBalance";
                    readonly type: "Int";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly capitalBalance: {
                    readonly name: "capitalBalance";
                    readonly type: "Int";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly permanentIncomeBalances: {
                    readonly name: "permanentIncomeBalances";
                    readonly type: "FundBalance";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "permanentIncomefund";
                        readonly name: "permanentIncomeFundBal";
                    };
                };
                readonly permanentCapitalBalances: {
                    readonly name: "permanentCapitalBalances";
                    readonly type: "FundBalance";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "permanentCapitalfund";
                        readonly name: "permanentCapitalFundBal";
                    };
                };
            };
            readonly attributes: readonly AttributeApplication[];
            readonly idFields: readonly ["id"];
            readonly uniqueFields: {
                readonly id: {
                    readonly type: "String";
                };
            };
        };
        readonly EndownmentExpendable: {
            readonly name: "EndownmentExpendable";
            readonly baseModel: "RestrictedFund";
            readonly fields: {
                readonly id: {
                    readonly name: "id";
                    readonly type: "String";
                    readonly id: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly updatedAt: {
                    readonly name: "updatedAt";
                    readonly type: "DateTime";
                    readonly updatedAt: true;
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly createdAt: {
                    readonly name: "createdAt";
                    readonly type: "DateTime";
                    readonly optional: true;
                    readonly updatedAt: true;
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly fundName: {
                    readonly name: "fundName";
                    readonly type: "String";
                    readonly originModel: "Fund";
                };
                readonly donorName: {
                    readonly name: "donorName";
                    readonly type: "String";
                    readonly optional: true;
                    readonly originModel: "Fund";
                };
                readonly objective: {
                    readonly name: "objective";
                    readonly type: "String";
                    readonly optional: true;
                    readonly originModel: "Fund";
                };
                readonly organizationId: {
                    readonly name: "organizationId";
                    readonly type: "String";
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                    readonly foreignKeyFor: readonly string[];
                };
                readonly teamId: {
                    readonly name: "teamId";
                    readonly type: "String";
                    readonly optional: true;
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly organization: {
                    readonly name: "organization";
                    readonly type: "Organization";
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "funds";
                        readonly name: "fund";
                        readonly fields: readonly ["organizationId"];
                        readonly references: readonly ["id"];
                        readonly onDelete: "Cascade";
                        readonly hasDefault: true;
                    };
                };
                readonly createdById: {
                    readonly name: "createdById";
                    readonly type: "String";
                    readonly originModel: "Fund";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly createdBy: {
                    readonly name: "createdBy";
                    readonly type: "User";
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "fundsCreated";
                        readonly name: "fundCreatedBy";
                        readonly fields: readonly ["createdById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly updatedById: {
                    readonly name: "updatedById";
                    readonly type: "String";
                    readonly optional: true;
                    readonly originModel: "Fund";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly updatedBy: {
                    readonly name: "updatedBy";
                    readonly type: "User";
                    readonly optional: true;
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "fundsUpdated";
                        readonly name: "fundUpdatedBy";
                        readonly fields: readonly ["updatedById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly managedById: {
                    readonly name: "managedById";
                    readonly type: "String";
                    readonly originModel: "Fund";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly managedBy: {
                    readonly name: "managedBy";
                    readonly type: "User";
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "fundsManaged";
                        readonly name: "fundManagedBy";
                        readonly fields: readonly ["managedById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly fundType: {
                    readonly name: "fundType";
                    readonly type: "FundType";
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly currencyCode: {
                    readonly name: "currencyCode";
                    readonly type: "String";
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly currencyId: {
                    readonly name: "currencyId";
                    readonly type: "Int";
                    readonly originModel: "Fund";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly currency: {
                    readonly name: "currency";
                    readonly type: "ISO4217Currency";
                    readonly originModel: "Fund";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "fund";
                        readonly name: "fundCurr";
                        readonly fields: readonly ["currencyId"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly type: {
                    readonly name: "type";
                    readonly type: "FundCategory";
                    readonly originModel: "Fund";
                    readonly isDiscriminator: true;
                };
                readonly projectEndDate: {
                    readonly name: "projectEndDate";
                    readonly type: "DateTime";
                    readonly optional: true;
                    readonly originModel: "RestrictedFund";
                };
                readonly restrictedType: {
                    readonly name: "restrictedType";
                    readonly type: "String";
                    readonly originModel: "RestrictedFund";
                };
                readonly donorReviewDate: {
                    readonly name: "donorReviewDate";
                    readonly type: "DateTime";
                    readonly optional: true;
                    readonly originModel: "RestrictedFund";
                };
                readonly returnSurplus: {
                    readonly name: "returnSurplus";
                    readonly type: "Boolean";
                    readonly optional: true;
                    readonly originModel: "RestrictedFund";
                };
                readonly reviewDate: {
                    readonly name: "reviewDate";
                    readonly type: "DateTime";
                    readonly optional: true;
                    readonly originModel: "RestrictedFund";
                };
                readonly restrictedFundType: {
                    readonly name: "restrictedFundType";
                    readonly type: "RestrictedCategory";
                    readonly originModel: "RestrictedFund";
                    readonly isDiscriminator: true;
                };
                readonly initalCapital: {
                    readonly name: "initalCapital";
                    readonly type: "Int";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly incomeEarned: {
                    readonly name: "incomeEarned";
                    readonly type: "Int";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly incomeBalance: {
                    readonly name: "incomeBalance";
                    readonly type: "Int";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly capitalBalance: {
                    readonly name: "capitalBalance";
                    readonly type: "Int";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly expendableIncomeBalances: {
                    readonly name: "expendableIncomeBalances";
                    readonly type: "FundBalance";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "expendableIncomefund";
                        readonly name: "expendableIncomeFundBal";
                    };
                };
                readonly expendableCapitalBalances: {
                    readonly name: "expendableCapitalBalances";
                    readonly type: "FundBalance";
                    readonly array: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "expendableCapitalfund";
                        readonly name: "expendableCapitalFundBal";
                    };
                };
            };
            readonly attributes: readonly AttributeApplication[];
            readonly idFields: readonly ["id"];
            readonly uniqueFields: {
                readonly id: {
                    readonly type: "String";
                };
            };
        };
        readonly FundBalance: {
            readonly name: "FundBalance";
            readonly fields: {
                readonly id: {
                    readonly name: "id";
                    readonly type: "String";
                    readonly id: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly fiscalPeriod: {
                    readonly name: "fiscalPeriod";
                    readonly type: "Int";
                };
                readonly fiscalYear: {
                    readonly name: "fiscalYear";
                    readonly type: "Int";
                };
                readonly balance: {
                    readonly name: "balance";
                    readonly type: "Int";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly curcyCode: {
                    readonly name: "curcyCode";
                    readonly type: "String";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly currencyId: {
                    readonly name: "currencyId";
                    readonly type: "Int";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly currency: {
                    readonly name: "currency";
                    readonly type: "ISO4217Currency";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "fundBalance";
                        readonly name: "fundBalanceCurr";
                        readonly fields: readonly ["currencyId"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly generalFundId: {
                    readonly name: "generalFundId";
                    readonly type: "String";
                    readonly optional: true;
                    readonly foreignKeyFor: readonly string[];
                };
                readonly generalFund: {
                    readonly name: "generalFund";
                    readonly type: "GeneralFund";
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "balances";
                        readonly name: "genFundBal";
                        readonly fields: readonly ["generalFundId"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly incomeFundId: {
                    readonly name: "incomeFundId";
                    readonly type: "String";
                    readonly optional: true;
                    readonly foreignKeyFor: readonly string[];
                };
                readonly incomeFund: {
                    readonly name: "incomeFund";
                    readonly type: "IncomeFund";
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "balances";
                        readonly name: "incomeFundBal";
                        readonly fields: readonly ["incomeFundId"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly designiatedFundId: {
                    readonly name: "designiatedFundId";
                    readonly type: "String";
                    readonly optional: true;
                    readonly foreignKeyFor: readonly string[];
                };
                readonly designatedfund: {
                    readonly name: "designatedfund";
                    readonly type: "DesignatedFund";
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "balances";
                        readonly name: "designatedBal";
                        readonly fields: readonly ["designiatedFundId"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly expendableIncomeFundId: {
                    readonly name: "expendableIncomeFundId";
                    readonly type: "String";
                    readonly optional: true;
                    readonly foreignKeyFor: readonly string[];
                };
                readonly expendableIncomefund: {
                    readonly name: "expendableIncomefund";
                    readonly type: "EndownmentExpendable";
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "expendableIncomeBalances";
                        readonly name: "expendableIncomeFundBal";
                        readonly fields: readonly ["expendableIncomeFundId"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly expendableCapitalFundId: {
                    readonly name: "expendableCapitalFundId";
                    readonly type: "String";
                    readonly optional: true;
                    readonly foreignKeyFor: readonly string[];
                };
                readonly expendableCapitalfund: {
                    readonly name: "expendableCapitalfund";
                    readonly type: "EndownmentExpendable";
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "expendableCapitalBalances";
                        readonly name: "expendableCapitalFundBal";
                        readonly fields: readonly ["expendableCapitalFundId"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly permanentIncomeFundId: {
                    readonly name: "permanentIncomeFundId";
                    readonly type: "String";
                    readonly optional: true;
                    readonly foreignKeyFor: readonly string[];
                };
                readonly permanentIncomefund: {
                    readonly name: "permanentIncomefund";
                    readonly type: "EndownmentPermanent";
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "permanentIncomeBalances";
                        readonly name: "permanentIncomeFundBal";
                        readonly fields: readonly ["permanentIncomeFundId"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly permanentCapitalFundId: {
                    readonly name: "permanentCapitalFundId";
                    readonly type: "String";
                    readonly optional: true;
                    readonly foreignKeyFor: readonly string[];
                };
                readonly permanentCapitalfund: {
                    readonly name: "permanentCapitalfund";
                    readonly type: "EndownmentPermanent";
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "permanentCapitalBalances";
                        readonly name: "permanentCapitalFundBal";
                        readonly fields: readonly ["permanentCapitalFundId"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly updatedAt: {
                    readonly name: "updatedAt";
                    readonly type: "DateTime";
                    readonly optional: true;
                    readonly updatedAt: true;
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly createdAt: {
                    readonly name: "createdAt";
                    readonly type: "DateTime";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly createdById: {
                    readonly name: "createdById";
                    readonly type: "String";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly createdBy: {
                    readonly name: "createdBy";
                    readonly type: "User";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "fundBalanceCreated";
                        readonly name: "fundBalCreatedBy";
                        readonly fields: readonly ["createdById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly updatedById: {
                    readonly name: "updatedById";
                    readonly type: "String";
                    readonly optional: true;
                    readonly foreignKeyFor: readonly string[];
                };
                readonly updatedBy: {
                    readonly name: "updatedBy";
                    readonly type: "User";
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "fundBalanceUpdated";
                        readonly name: "fundBalUpdatedBy";
                        readonly fields: readonly ["updatedById"];
                        readonly references: readonly ["id"];
                    };
                };
            };
            readonly attributes: readonly AttributeApplication[];
            readonly idFields: readonly ["id"];
            readonly uniqueFields: {
                readonly id: {
                    readonly type: "String";
                };
            };
        };
        readonly JournalDoc: {
            readonly name: "JournalDoc";
            readonly fields: {
                readonly id: {
                    readonly name: "id";
                    readonly type: "String";
                    readonly id: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly createdAt: {
                    readonly name: "createdAt";
                    readonly type: "DateTime";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly updatedAt: {
                    readonly name: "updatedAt";
                    readonly type: "DateTime";
                    readonly updatedAt: true;
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly ref: {
                    readonly name: "ref";
                    readonly type: "String";
                };
                readonly year: {
                    readonly name: "year";
                    readonly type: "Int";
                };
                readonly fiscalPeriod: {
                    readonly name: "fiscalPeriod";
                    readonly type: "Int";
                };
                readonly headerText: {
                    readonly name: "headerText";
                    readonly type: "String";
                };
                readonly createdById: {
                    readonly name: "createdById";
                    readonly type: "String";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly createdBy: {
                    readonly name: "createdBy";
                    readonly type: "User";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "journalDocsCreated";
                        readonly name: "JournalDocCreatedBy";
                        readonly fields: readonly ["createdById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly updatedById: {
                    readonly name: "updatedById";
                    readonly type: "String";
                    readonly optional: true;
                    readonly foreignKeyFor: readonly string[];
                };
                readonly updatedBy: {
                    readonly name: "updatedBy";
                    readonly type: "User";
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "journalDocsUpdated";
                        readonly name: "JournalDocUpdatedBy";
                        readonly fields: readonly ["updatedById"];
                        readonly references: readonly ["id"];
                    };
                };
            };
            readonly attributes: readonly AttributeApplication[];
            readonly idFields: readonly ["id"];
            readonly uniqueFields: {
                readonly id: {
                    readonly type: "String";
                };
            };
        };
        readonly VatCode: {
            readonly name: "VatCode";
            readonly fields: {
                readonly id: {
                    readonly name: "id";
                    readonly type: "String";
                    readonly id: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly code: {
                    readonly name: "code";
                    readonly type: "String";
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly description: {
                    readonly name: "description";
                    readonly type: "String";
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly rate: {
                    readonly name: "rate";
                    readonly type: "Float";
                };
                readonly vatAccountId: {
                    readonly name: "vatAccountId";
                    readonly type: "String";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly vatAccount: {
                    readonly name: "vatAccount";
                    readonly type: "GlBSAccount";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "vatIds";
                        readonly name: "vatAccount";
                        readonly fields: readonly ["vatAccountId"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly irrecoverable: {
                    readonly name: "irrecoverable";
                    readonly type: "Boolean";
                };
                readonly singleIrrecoverableAccount: {
                    readonly name: "singleIrrecoverableAccount";
                    readonly type: "Boolean";
                };
                readonly irrecoverableAccountId: {
                    readonly name: "irrecoverableAccountId";
                    readonly type: "String";
                    readonly optional: true;
                    readonly foreignKeyFor: readonly string[];
                };
                readonly irrecoverableAccount: {
                    readonly name: "irrecoverableAccount";
                    readonly type: "GlPLAccount";
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "irrecoverableVAT";
                        readonly name: "irrecoverableAccount";
                        readonly fields: readonly ["irrecoverableAccountId"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly irrecoverableRate: {
                    readonly name: "irrecoverableRate";
                    readonly type: "Float";
                    readonly optional: true;
                };
                readonly createdAt: {
                    readonly name: "createdAt";
                    readonly type: "DateTime";
                    readonly attributes: readonly AttributeApplication[];
                    readonly default: FieldDefault;
                };
                readonly updatedAt: {
                    readonly name: "updatedAt";
                    readonly type: "DateTime";
                    readonly optional: true;
                    readonly updatedAt: true;
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly createdById: {
                    readonly name: "createdById";
                    readonly type: "String";
                    readonly foreignKeyFor: readonly string[];
                };
                readonly createdBy: {
                    readonly name: "createdBy";
                    readonly type: "User";
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "vatCodeCreated";
                        readonly name: "vatCodeCreatedBy";
                        readonly fields: readonly ["createdById"];
                        readonly references: readonly ["id"];
                    };
                };
                readonly updatedById: {
                    readonly name: "updatedById";
                    readonly type: "String";
                    readonly optional: true;
                    readonly foreignKeyFor: readonly string[];
                };
                readonly updatedBy: {
                    readonly name: "updatedBy";
                    readonly type: "User";
                    readonly optional: true;
                    readonly attributes: readonly AttributeApplication[];
                    readonly relation: {
                        readonly opposite: "vatCodeUpdated";
                        readonly name: "vatCodeUpdatedBy";
                        readonly fields: readonly ["updatedById"];
                        readonly references: readonly ["id"];
                    };
                };
            };
            readonly attributes: readonly AttributeApplication[];
            readonly idFields: readonly ["id"];
            readonly uniqueFields: {
                readonly id: {
                    readonly type: "String";
                };
                readonly code_irrecoverableAccountId: {
                    readonly code: {
                        readonly type: "String";
                    };
                    readonly irrecoverableAccountId: {
                        readonly type: "String";
                    };
                };
            };
        };
    };
    typeDefs: {
        readonly Auth: {
            readonly name: "Auth";
            readonly fields: {
                readonly id: {
                    readonly name: "id";
                    readonly type: "String";
                    readonly attributes: readonly AttributeApplication[];
                };
                readonly orgId: {
                    readonly name: "orgId";
                    readonly type: "String";
                    readonly optional: true;
                };
                readonly roles: {
                    readonly name: "roles";
                    readonly type: "String";
                    readonly array: true;
                };
                readonly isSiteAdmin: {
                    readonly name: "isSiteAdmin";
                    readonly type: "Boolean";
                };
            };
            readonly attributes: readonly AttributeApplication[];
        };
    };
    enums: {
        readonly Role: {
            readonly name: "Role";
            readonly values: {
                readonly MANAGER: "MANAGER";
                readonly RECEIVABLE_POSTER: "RECEIVABLE_POSTER";
                readonly PAYABLE_POSTER: "PAYABLE_POSTER";
                readonly GL_POSTER: "GL_POSTER";
                readonly RECEIVABLE_DISPLAY: "RECEIVABLE_DISPLAY";
                readonly CLERK: "CLERK";
                readonly user: "user";
                readonly member: "member";
                readonly admin: "admin";
                readonly TenantAdmin: "TenantAdmin";
                readonly FundAdmin: "FundAdmin";
                readonly TenantUser: "TenantUser";
            };
        };
        readonly OrgLegalForm: {
            readonly name: "OrgLegalForm";
            readonly values: {
                readonly SoleTrader: "SoleTrader";
                readonly Company: "Company";
            };
        };
        readonly OrgIdentificationType: {
            readonly name: "OrgIdentificationType";
            readonly values: {
                readonly UTR_tax_ref: "UTR_tax_ref";
                readonly Company_Number: "Company_Number";
                readonly Charity_number: "Charity_number";
            };
        };
        readonly OrgPlanEnum: {
            readonly name: "OrgPlanEnum";
            readonly values: {
                readonly Trial: "Trial";
                readonly Free: "Free";
                readonly Standard: "Standard";
                readonly Premium: "Premium";
            };
        };
        readonly PersonType: {
            readonly name: "PersonType";
            readonly values: {
                readonly Person: "Person";
                readonly Organisation: "Organisation";
            };
        };
        readonly FundType: {
            readonly name: "FundType";
            readonly values: {
                readonly General: "General";
                readonly Designated: "Designated";
                readonly Income: "Income";
                readonly Expendable: "Expendable";
                readonly Permanent: "Permanent";
            };
        };
        readonly FundCategory: {
            readonly name: "FundCategory";
            readonly values: {
                readonly GeneralFund: "GeneralFund";
                readonly RestrictedFund: "RestrictedFund";
            };
        };
        readonly RestrictedCategory: {
            readonly name: "RestrictedCategory";
            readonly values: {
                readonly DesignatedFund: "DesignatedFund";
                readonly IncomeFund: "IncomeFund";
                readonly EndownmentPermanent: "EndownmentPermanent";
                readonly EndownmentExpendable: "EndownmentExpendable";
            };
        };
        readonly Honorific: {
            readonly name: "Honorific";
            readonly values: {
                readonly Mr: "Mr";
                readonly Ms: "Ms";
                readonly Miss: "Miss";
                readonly Mrs: "Mrs";
                readonly Dr: "Dr";
                readonly Prof: "Prof";
                readonly Mx: "Mx";
                readonly Organisation: "Organisation";
            };
        };
    };
    authType: "Auth";
    plugins: {};
}
export declare const schema: SchemaType;
