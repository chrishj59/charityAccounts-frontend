import { type SchemaType as $Schema } from "./schema-lite.js";
import type { ModelResult as $ModelResult, TypeDefResult as $TypeDefResult } from "@zenstackhq/orm";
export type TodoList = $ModelResult<$Schema, "TodoList">;
export type PostingPeriod = $ModelResult<$Schema, "PostingPeriod">;
export type Todo = $ModelResult<$Schema, "Todo">;
export type User = $ModelResult<$Schema, "User">;
export type Account = $ModelResult<$Schema, "Account">;
export type Verification = $ModelResult<$Schema, "Verification">;
export type Organization = $ModelResult<$Schema, "Organization">;
export type Team = $ModelResult<$Schema, "Team">;
export type TeamRole = $ModelResult<$Schema, "TeamRole">;
export type Member = $ModelResult<$Schema, "Member">;
export type TeamMember = $ModelResult<$Schema, "TeamMember">;
export type Invitation = $ModelResult<$Schema, "Invitation">;
export type Session = $ModelResult<$Schema, "Session">;
export type ISO3166Country = $ModelResult<$Schema, "ISO3166Country">;
export type ISO4217Currency = $ModelResult<$Schema, "ISO4217Currency">;
export type AddressRegion = $ModelResult<$Schema, "AddressRegion">;
export type Address = $ModelResult<$Schema, "Address">;
export type Apikey = $ModelResult<$Schema, "Apikey">;
export type GlAccount = $ModelResult<$Schema, "GlAccount">;
export type GlPLAccount = $ModelResult<$Schema, "GlPLAccount">;
export type GlBSAccount = $ModelResult<$Schema, "GlBSAccount">;
export type Partner = $ModelResult<$Schema, "Partner">;
export type ArAPPartner = $ModelResult<$Schema, "ArAPPartner">;
export type FiscalPeriodRuleHeader = $ModelResult<$Schema, "FiscalPeriodRuleHeader">;
export type FiscalPeriodRule = $ModelResult<$Schema, "FiscalPeriodRule">;
export type Parameter = $ModelResult<$Schema, "Parameter">;
export type ChartOfAccounts = $ModelResult<$Schema, "ChartOfAccounts">;
export type CompanyGroup = $ModelResult<$Schema, "CompanyGroup">;
export type Company = $ModelResult<$Schema, "Company">;
export type CompanyPostingPeriod = $ModelResult<$Schema, "CompanyPostingPeriod">;
export type Fund = $ModelResult<$Schema, "Fund">;
export type GeneralFund = $ModelResult<$Schema, "GeneralFund">;
export type RestrictedFund = $ModelResult<$Schema, "RestrictedFund">;
export type DesignatedFund = $ModelResult<$Schema, "DesignatedFund">;
export type IncomeFund = $ModelResult<$Schema, "IncomeFund">;
export type EndownmentPermanent = $ModelResult<$Schema, "EndownmentPermanent">;
export type EndownmentExpendable = $ModelResult<$Schema, "EndownmentExpendable">;
export type FundBalance = $ModelResult<$Schema, "FundBalance">;
export type JournalDoc = $ModelResult<$Schema, "JournalDoc">;
export type VatCode = $ModelResult<$Schema, "VatCode">;
/**
 * Shape of the `auth()` function
 */
export type Auth = $TypeDefResult<$Schema, "Auth">;
export declare const Role: {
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
export type Role = (typeof Role)[keyof typeof Role];
export declare const OrgLegalForm: {
    readonly SoleTrader: "SoleTrader";
    readonly Company: "Company";
};
export type OrgLegalForm = (typeof OrgLegalForm)[keyof typeof OrgLegalForm];
export declare const OrgIdentificationType: {
    readonly UTR_tax_ref: "UTR_tax_ref";
    readonly Company_Number: "Company_Number";
    readonly Charity_number: "Charity_number";
};
export type OrgIdentificationType = (typeof OrgIdentificationType)[keyof typeof OrgIdentificationType];
export declare const OrgPlanEnum: {
    readonly Trial: "Trial";
    readonly Free: "Free";
    readonly Standard: "Standard";
    readonly Premium: "Premium";
};
export type OrgPlanEnum = (typeof OrgPlanEnum)[keyof typeof OrgPlanEnum];
export declare const PersonType: {
    readonly Person: "Person";
    readonly Organisation: "Organisation";
};
export type PersonType = (typeof PersonType)[keyof typeof PersonType];
export declare const FundType: {
    readonly General: "General";
    readonly Designated: "Designated";
    readonly Income: "Income";
    readonly Expendable: "Expendable";
    readonly Permanent: "Permanent";
};
export type FundType = (typeof FundType)[keyof typeof FundType];
export declare const FundCategory: {
    readonly GeneralFund: "GeneralFund";
    readonly RestrictedFund: "RestrictedFund";
};
export type FundCategory = (typeof FundCategory)[keyof typeof FundCategory];
export declare const RestrictedCategory: {
    readonly DesignatedFund: "DesignatedFund";
    readonly IncomeFund: "IncomeFund";
    readonly EndownmentPermanent: "EndownmentPermanent";
    readonly EndownmentExpendable: "EndownmentExpendable";
};
export type RestrictedCategory = (typeof RestrictedCategory)[keyof typeof RestrictedCategory];
export declare const Honorific: {
    readonly Mr: "Mr";
    readonly Ms: "Ms";
    readonly Miss: "Miss";
    readonly Mrs: "Mrs";
    readonly Dr: "Dr";
    readonly Prof: "Prof";
    readonly Mx: "Mx";
    readonly Organisation: "Organisation";
};
export type Honorific = (typeof Honorific)[keyof typeof Honorific];
