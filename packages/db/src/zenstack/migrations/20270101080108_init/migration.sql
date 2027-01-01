-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "charitatis";

-- CreateEnum
CREATE TYPE "charitatis"."Role" AS ENUM ('MANAGER', 'RECEIVABLE_POSTER', 'PAYABLE_POSTER', 'GL_POSTER', 'RECEIVABLE_DISPLAY', 'CLERK', 'user', 'member', 'admin', 'TenantAdmin', 'FundAdmin', 'TenantUser');

-- CreateEnum
CREATE TYPE "charitatis"."OrgLegalForm" AS ENUM ('SoleTrader', 'Company');

-- CreateEnum
CREATE TYPE "charitatis"."OrgIdentificationType" AS ENUM ('UTR_tax_ref', 'Company_Number', 'Charity_number');

-- CreateEnum
CREATE TYPE "charitatis"."OrgPlanEnum" AS ENUM ('Trial', 'Free', 'Standard', 'Premium');

-- CreateEnum
CREATE TYPE "charitatis"."PersonType" AS ENUM ('Person', 'Organisation');

-- CreateEnum
CREATE TYPE "charitatis"."FundType" AS ENUM ('General', 'Designated', 'Income', 'Expendable', 'Permanent');

-- CreateEnum
CREATE TYPE "charitatis"."FundCategory" AS ENUM ('GeneralFund', 'RestrictedFund');

-- CreateEnum
CREATE TYPE "charitatis"."RestrictedCategory" AS ENUM ('DesignatedFund', 'IncomeFund', 'EndownmentPermanent', 'EndownmentExpendable');

-- CreateEnum
CREATE TYPE "charitatis"."Honorific" AS ENUM ('Mr', 'Ms', 'Miss', 'Mrs', 'Dr', 'Prof', 'Mx', 'Organisation');

-- CreateTable
CREATE TABLE "charitatis"."TodoList" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "name" TEXT NOT NULL,
    "ownerId" TEXT NOT NULL,
    "organizationId" TEXT,

    CONSTRAINT "TodoList_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "charitatis"."PostingPeriod" (
    "id" SERIAL NOT NULL,
    "year" INTEGER NOT NULL,
    "period" INTEGER NOT NULL,
    "open" BOOLEAN NOT NULL,
    "organizationId" TEXT,
    "createdById" TEXT NOT NULL,
    "updatedById" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),

    CONSTRAINT "PostingPeriod_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "charitatis"."Todo" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "title" TEXT NOT NULL,
    "done" BOOLEAN NOT NULL DEFAULT false,
    "listId" TEXT NOT NULL,

    CONSTRAINT "Todo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "charitatis"."user" (
    "id" TEXT NOT NULL,
    "honorific" "charitatis"."Honorific" NOT NULL DEFAULT 'Mr',
    "name" TEXT NOT NULL DEFAULT '',
    "displayName" TEXT NOT NULL DEFAULT '',
    "firstName" TEXT NOT NULL DEFAULT '',
    "familyName" TEXT NOT NULL DEFAULT '',
    "email" TEXT NOT NULL,
    "emailVerified" BOOLEAN NOT NULL DEFAULT false,
    "image" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),
    "role" "charitatis"."Role" NOT NULL DEFAULT 'user',
    "banned" BOOLEAN,
    "banReason" TEXT,
    "banExpires" TIMESTAMP(3),
    "lastLoginMethod" TEXT,

    CONSTRAINT "user_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "charitatis"."account" (
    "id" TEXT NOT NULL,
    "accountId" TEXT NOT NULL,
    "providerId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "accessToken" TEXT,
    "refreshToken" TEXT,
    "idToken" TEXT,
    "accessTokenExpiresAt" TIMESTAMP(3),
    "refreshTokenExpiresAt" TIMESTAMP(3),
    "scope" TEXT,
    "password" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),

    CONSTRAINT "account_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "charitatis"."verification" (
    "id" TEXT NOT NULL,
    "identifier" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),

    CONSTRAINT "verification_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "charitatis"."organization" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "logo" TEXT,
    "metadata" TEXT,
    "tradingName" TEXT NOT NULL,
    "legalForm" "charitatis"."OrgLegalForm" NOT NULL DEFAULT 'SoleTrader',
    "legalName" TEXT NOT NULL,
    "charityNumber" TEXT,
    "taxRef" TEXT,
    "companyNumber" TEXT,
    "companyName" TEXT,
    "idType" "charitatis"."OrgIdentificationType" NOT NULL DEFAULT 'UTR_tax_ref',
    "identification" TEXT NOT NULL,
    "orgPlan" "charitatis"."OrgPlanEnum" NOT NULL DEFAULT 'Trial',
    "createdAt" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),
    "createdById" TEXT,
    "updateById" TEXT,

    CONSTRAINT "organization_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "charitatis"."Team" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "organizationId" TEXT NOT NULL,
    "memberCount" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),

    CONSTRAINT "Team_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "charitatis"."teamRole" (
    "id" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "roleName" TEXT NOT NULL,
    "createdById" TEXT NOT NULL,
    "updatedById" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),

    CONSTRAINT "teamRole_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "charitatis"."member" (
    "id" TEXT NOT NULL,
    "organizationId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "role" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),

    CONSTRAINT "member_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "charitatis"."TeamMember" (
    "id" TEXT NOT NULL,
    "teamId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatesAt" TIMESTAMP(3),

    CONSTRAINT "TeamMember_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "charitatis"."invitation" (
    "id" TEXT NOT NULL,
    "organizationId" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "role" TEXT,
    "status" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "inviterId" TEXT NOT NULL,

    CONSTRAINT "invitation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "charitatis"."session" (
    "id" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "token" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "ipAddress" TEXT,
    "userAgent" TEXT,
    "userId" TEXT NOT NULL,
    "activeOrganizationId" TEXT,
    "impersonatedBy" TEXT,

    CONSTRAINT "session_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "charitatis"."ISO3166Country" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "alpha2" TEXT NOT NULL,
    "alpha3" TEXT NOT NULL,
    "countryCode" TEXT NOT NULL,
    "iso3166" TEXT NOT NULL,
    "region" TEXT NOT NULL,
    "subRegion" TEXT NOT NULL,
    "intermediateRegion" TEXT NOT NULL,
    "intermediateRegionCode" TEXT NOT NULL,
    "createdById" TEXT NOT NULL,
    "updatedById" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),

    CONSTRAINT "ISO3166Country_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "charitatis"."ISO4217Currency" (
    "id" SERIAL NOT NULL,
    "entity" TEXT NOT NULL,
    "currency" TEXT NOT NULL,
    "alphabeticCode" TEXT NOT NULL,
    "numericCode" INTEGER NOT NULL,
    "minorUnit" TEXT NOT NULL,
    "withdrawalDate" TEXT,
    "createdById" TEXT NOT NULL,
    "updatedById" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),

    CONSTRAINT "ISO4217Currency_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "charitatis"."AddressRegion" (
    "regionId" SERIAL NOT NULL,
    "isoCountryId" INTEGER NOT NULL,
    "region" TEXT NOT NULL,
    "subRegion" TEXT NOT NULL,
    "intermediateRegion" TEXT NOT NULL,
    "regionCode" TEXT NOT NULL,
    "subRegionCode" TEXT NOT NULL,

    CONSTRAINT "AddressRegion_pkey" PRIMARY KEY ("regionId")
);

-- CreateTable
CREATE TABLE "charitatis"."Address" (
    "id" SERIAL NOT NULL,
    "buildingCode" TEXT,
    "room" TEXT,
    "careOf" TEXT,
    "street2" TEXT,
    "street3" TEXT,
    "houseName" TEXT,
    "houseNumber" INTEGER,
    "street" TEXT NOT NULL,
    "town" TEXT,
    "county" TEXT,
    "postCode" TEXT NOT NULL,
    "isoCountryId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),
    "createdById" TEXT NOT NULL,
    "updatedById" TEXT,
    "organizationId" TEXT NOT NULL,

    CONSTRAINT "Address_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "charitatis"."apikey" (
    "id" TEXT NOT NULL,
    "name" TEXT,
    "start" TEXT,
    "prefix" TEXT,
    "key" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "refillInterval" INTEGER,
    "refillAmount" INTEGER,
    "lastRefillAt" TIMESTAMP(3),
    "enabled" BOOLEAN DEFAULT true,
    "rateLimitEnabled" BOOLEAN DEFAULT true,
    "rateLimitTimeWindow" INTEGER,
    "rateLimitMax" INTEGER,
    "requestCount" INTEGER,
    "remaining" INTEGER,
    "lastRequest" TIMESTAMP(3),
    "expiresAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "permissions" TEXT,
    "metadata" TEXT,

    CONSTRAINT "apikey_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "charitatis"."GlAccount" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "balanceSheet" BOOLEAN NOT NULL,
    "reportCat" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "createdById" TEXT NOT NULL,
    "updatedById" TEXT,
    "type" TEXT NOT NULL,

    CONSTRAINT "GlAccount_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "charitatis"."GlPLAccount" (
    "id" TEXT NOT NULL,

    CONSTRAINT "GlPLAccount_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "charitatis"."GlBSAccount" (
    "id" TEXT NOT NULL,
    "retainedEarningsAccount" BOOLEAN NOT NULL,
    "openItem" BOOLEAN NOT NULL,

    CONSTRAINT "GlBSAccount_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "charitatis"."Partner" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "personType" "charitatis"."PersonType" NOT NULL,
    "familyName" TEXT,
    "addressId" INTEGER NOT NULL,
    "searchTerm" TEXT NOT NULL,
    "stripeId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),
    "createdById" TEXT NOT NULL,
    "updatedById" TEXT,
    "type" TEXT NOT NULL,

    CONSTRAINT "Partner_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "charitatis"."ArAPPartner" (
    "id" TEXT NOT NULL,
    "reconAccountId" TEXT NOT NULL,
    "companyId" TEXT NOT NULL,

    CONSTRAINT "ArAPPartner_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "charitatis"."FiscalPeriodRuleHeader" (
    "id" UUID NOT NULL,
    "title" TEXT NOT NULL,
    "calendarBased" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),
    "createdById" TEXT NOT NULL,
    "updatedById" TEXT,
    "organizationId" TEXT NOT NULL,
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "FiscalPeriodRuleHeader_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "charitatis"."FiscalPeriodRule" (
    "id" SERIAL NOT NULL,
    "periodName" TEXT NOT NULL,
    "periodNum" INTEGER NOT NULL,
    "day" INTEGER NOT NULL,
    "fiscPeriod" INTEGER NOT NULL,
    "headerId" UUID NOT NULL,
    "yearShift" BOOLEAN NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),
    "createdById" TEXT NOT NULL,
    "updatedById" TEXT,
    "deletedAt" TIMESTAMP(3),
    "organizationId" TEXT NOT NULL,

    CONSTRAINT "FiscalPeriodRule_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "charitatis"."Parameter" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "value" TEXT NOT NULL,

    CONSTRAINT "Parameter_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "charitatis"."Coa" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "organizationId" TEXT NOT NULL,
    "fiscalPeriodRuleId" UUID NOT NULL,
    "GlAccountLength" INTEGER NOT NULL DEFAULT 10,
    "PartnerLength" INTEGER NOT NULL DEFAULT 10,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),
    "createdById" TEXT NOT NULL,
    "updatedById" TEXT,
    "deleatedAt" TIMESTAMP(3),

    CONSTRAINT "Coa_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "charitatis"."CompanyGroup" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "fiscalPeriodRuleId" UUID NOT NULL,
    "organizationId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),
    "createdById" TEXT NOT NULL,
    "updatedById" TEXT,

    CONSTRAINT "CompanyGroup_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "charitatis"."Company" (
    "id" SERIAL NOT NULL,
    "companyCode" TEXT NOT NULL,
    "companyName" TEXT NOT NULL,
    "tradingName" TEXT NOT NULL,
    "registeredOfficeAddressId" INTEGER,
    "vatNumber" TEXT,
    "fiscalPeriodRuleId" UUID NOT NULL,
    "organizationId" TEXT NOT NULL,
    "chartOfAccountsId" INTEGER NOT NULL,
    "companyGroupId" INTEGER,
    "registeredCountryId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),
    "createdById" TEXT NOT NULL,
    "updatedById" TEXT,

    CONSTRAINT "Company_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "charitatis"."CompanyPostingPeriod" (
    "companyId" INTEGER NOT NULL,
    "postingPeriodId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),
    "createdById" TEXT NOT NULL,
    "updatedById" TEXT,

    CONSTRAINT "CompanyPostingPeriod_pkey" PRIMARY KEY ("companyId","postingPeriodId")
);

-- CreateTable
CREATE TABLE "charitatis"."Fund" (
    "id" TEXT NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3),
    "fundName" TEXT NOT NULL,
    "donorName" TEXT,
    "objective" TEXT,
    "organizationId" TEXT NOT NULL DEFAULT '',
    "teamId" TEXT DEFAULT '',
    "createdById" TEXT NOT NULL,
    "updatedById" TEXT,
    "managedById" TEXT NOT NULL,
    "fundType" "charitatis"."FundType" NOT NULL DEFAULT 'General',
    "currencyCode" CHAR(3) NOT NULL DEFAULT '',
    "currencyId" INTEGER NOT NULL,
    "type" "charitatis"."FundCategory" NOT NULL,

    CONSTRAINT "Fund_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "charitatis"."GeneralFund" (
    "id" TEXT NOT NULL,
    "balance" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "GeneralFund_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "charitatis"."RestrictedFund" (
    "id" TEXT NOT NULL,
    "projectEndDate" TIMESTAMP(3),
    "restrictedType" TEXT NOT NULL,
    "donorReviewDate" TIMESTAMP(3),
    "returnSurplus" BOOLEAN,
    "reviewDate" TIMESTAMP(3),
    "restrictedFundType" "charitatis"."RestrictedCategory" NOT NULL,

    CONSTRAINT "RestrictedFund_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "charitatis"."DesignatedFund" (
    "id" TEXT NOT NULL,
    "designatedBal" INTEGER NOT NULL DEFAULT 0,
    "currentBal" INTEGER NOT NULL DEFAULT 0,
    "designatedDate" TIMESTAMP(3) NOT NULL,
    "releasedDate" TIMESTAMP(3),
    "designatedById" TEXT NOT NULL,
    "designatedMeeting" TEXT NOT NULL DEFAULT '',
    "undesignateMeeting" TEXT,
    "designationReleasedById" TEXT,

    CONSTRAINT "DesignatedFund_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "charitatis"."IncomeFund" (
    "id" TEXT NOT NULL,
    "balance" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "IncomeFund_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "charitatis"."EndownmentPermanent" (
    "id" TEXT NOT NULL,
    "initalCapital" INTEGER NOT NULL DEFAULT 0,
    "incomeEarned" INTEGER NOT NULL DEFAULT 0,
    "incomeBalance" INTEGER NOT NULL DEFAULT 0,
    "capitalBalance" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "EndownmentPermanent_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "charitatis"."EndownmentExpendable" (
    "id" TEXT NOT NULL,
    "initalCapital" INTEGER NOT NULL DEFAULT 0,
    "incomeEarned" INTEGER NOT NULL DEFAULT 0,
    "incomeBalance" INTEGER NOT NULL DEFAULT 0,
    "capitalBalance" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "EndownmentExpendable_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "charitatis"."FundBalance" (
    "id" TEXT NOT NULL,
    "fiscalPeriod" INTEGER NOT NULL,
    "fiscalYear" INTEGER NOT NULL,
    "balance" INTEGER NOT NULL DEFAULT 0,
    "curcyCode" CHAR(3) NOT NULL DEFAULT '',
    "currencyId" INTEGER NOT NULL,
    "generalFundId" TEXT,
    "incomeFundId" TEXT,
    "designiatedFundId" TEXT,
    "expendableIncomeFundId" TEXT,
    "expendableCapitalFundId" TEXT,
    "permanentIncomeFundId" TEXT,
    "permanentCapitalFundId" TEXT,
    "updatedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdById" TEXT NOT NULL,
    "updatedById" TEXT,

    CONSTRAINT "FundBalance_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "charitatis"."JournalDoc" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "ref" TEXT NOT NULL,
    "year" INTEGER NOT NULL,
    "fiscalPeriod" INTEGER NOT NULL,
    "headerText" TEXT NOT NULL,
    "createdById" TEXT NOT NULL,
    "updatedById" TEXT,

    CONSTRAINT "JournalDoc_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "charitatis"."VatCode" (
    "id" UUID NOT NULL,
    "code" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "rate" DOUBLE PRECISION NOT NULL,
    "vatAccountId" TEXT NOT NULL,
    "irrecoverable" BOOLEAN NOT NULL,
    "singleIrrecoverableAccount" BOOLEAN NOT NULL,
    "irrecoverableAccountId" TEXT,
    "irrecoverableRate" DOUBLE PRECISION,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),
    "createdById" TEXT NOT NULL,
    "updatedById" TEXT,

    CONSTRAINT "VatCode_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "user_email_key" ON "charitatis"."user"("email");

-- CreateIndex
CREATE UNIQUE INDEX "organization_slug_key" ON "charitatis"."organization"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "member_organizationId_userId_key" ON "charitatis"."member"("organizationId", "userId");

-- CreateIndex
CREATE UNIQUE INDEX "session_token_key" ON "charitatis"."session"("token");

-- CreateIndex
CREATE UNIQUE INDEX "ISO3166Country_alpha2_key" ON "charitatis"."ISO3166Country"("alpha2");

-- CreateIndex
CREATE UNIQUE INDEX "ISO3166Country_alpha3_key" ON "charitatis"."ISO3166Country"("alpha3");

-- CreateIndex
CREATE UNIQUE INDEX "apikey_userId_key" ON "charitatis"."apikey"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "Coa_name_key" ON "charitatis"."Coa"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Company_registeredOfficeAddressId_key" ON "charitatis"."Company"("registeredOfficeAddressId");

-- CreateIndex
CREATE UNIQUE INDEX "VatCode_code_irrecoverableAccountId_key" ON "charitatis"."VatCode"("code", "irrecoverableAccountId");

-- AddForeignKey
ALTER TABLE "charitatis"."TodoList" ADD CONSTRAINT "TodoList_ownerId_fkey" FOREIGN KEY ("ownerId") REFERENCES "charitatis"."user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."TodoList" ADD CONSTRAINT "TodoList_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "charitatis"."organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."PostingPeriod" ADD CONSTRAINT "PostingPeriod_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "charitatis"."organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."PostingPeriod" ADD CONSTRAINT "PostingPeriod_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "charitatis"."user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."PostingPeriod" ADD CONSTRAINT "PostingPeriod_updatedById_fkey" FOREIGN KEY ("updatedById") REFERENCES "charitatis"."user"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."Todo" ADD CONSTRAINT "Todo_listId_fkey" FOREIGN KEY ("listId") REFERENCES "charitatis"."TodoList"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."account" ADD CONSTRAINT "account_userId_fkey" FOREIGN KEY ("userId") REFERENCES "charitatis"."user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."organization" ADD CONSTRAINT "organization_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "charitatis"."user"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."organization" ADD CONSTRAINT "organization_updateById_fkey" FOREIGN KEY ("updateById") REFERENCES "charitatis"."user"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."teamRole" ADD CONSTRAINT "teamRole_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "charitatis"."user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."teamRole" ADD CONSTRAINT "teamRole_updatedById_fkey" FOREIGN KEY ("updatedById") REFERENCES "charitatis"."user"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."member" ADD CONSTRAINT "member_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "charitatis"."organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."member" ADD CONSTRAINT "member_userId_fkey" FOREIGN KEY ("userId") REFERENCES "charitatis"."user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."TeamMember" ADD CONSTRAINT "TeamMember_teamId_fkey" FOREIGN KEY ("teamId") REFERENCES "charitatis"."Team"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."TeamMember" ADD CONSTRAINT "TeamMember_userId_fkey" FOREIGN KEY ("userId") REFERENCES "charitatis"."user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."invitation" ADD CONSTRAINT "invitation_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "charitatis"."organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."invitation" ADD CONSTRAINT "invitation_inviterId_fkey" FOREIGN KEY ("inviterId") REFERENCES "charitatis"."user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."session" ADD CONSTRAINT "session_userId_fkey" FOREIGN KEY ("userId") REFERENCES "charitatis"."user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."ISO3166Country" ADD CONSTRAINT "ISO3166Country_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "charitatis"."user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."ISO3166Country" ADD CONSTRAINT "ISO3166Country_updatedById_fkey" FOREIGN KEY ("updatedById") REFERENCES "charitatis"."user"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."ISO4217Currency" ADD CONSTRAINT "ISO4217Currency_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "charitatis"."user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."ISO4217Currency" ADD CONSTRAINT "ISO4217Currency_updatedById_fkey" FOREIGN KEY ("updatedById") REFERENCES "charitatis"."user"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."AddressRegion" ADD CONSTRAINT "AddressRegion_isoCountryId_fkey" FOREIGN KEY ("isoCountryId") REFERENCES "charitatis"."ISO3166Country"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."Address" ADD CONSTRAINT "Address_isoCountryId_fkey" FOREIGN KEY ("isoCountryId") REFERENCES "charitatis"."ISO3166Country"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."Address" ADD CONSTRAINT "Address_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "charitatis"."user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."Address" ADD CONSTRAINT "Address_updatedById_fkey" FOREIGN KEY ("updatedById") REFERENCES "charitatis"."user"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."Address" ADD CONSTRAINT "Address_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "charitatis"."organization"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."apikey" ADD CONSTRAINT "apikey_userId_fkey" FOREIGN KEY ("userId") REFERENCES "charitatis"."user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."GlAccount" ADD CONSTRAINT "GlAccount_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "charitatis"."user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."GlAccount" ADD CONSTRAINT "GlAccount_updatedById_fkey" FOREIGN KEY ("updatedById") REFERENCES "charitatis"."user"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."GlPLAccount" ADD CONSTRAINT "GlPLAccount_id_fkey" FOREIGN KEY ("id") REFERENCES "charitatis"."GlAccount"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."GlBSAccount" ADD CONSTRAINT "GlBSAccount_id_fkey" FOREIGN KEY ("id") REFERENCES "charitatis"."GlAccount"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."Partner" ADD CONSTRAINT "Partner_addressId_fkey" FOREIGN KEY ("addressId") REFERENCES "charitatis"."Address"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."Partner" ADD CONSTRAINT "Partner_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "charitatis"."user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."Partner" ADD CONSTRAINT "Partner_updatedById_fkey" FOREIGN KEY ("updatedById") REFERENCES "charitatis"."user"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."ArAPPartner" ADD CONSTRAINT "ArAPPartner_reconAccountId_fkey" FOREIGN KEY ("reconAccountId") REFERENCES "charitatis"."GlBSAccount"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."ArAPPartner" ADD CONSTRAINT "ArAPPartner_id_fkey" FOREIGN KEY ("id") REFERENCES "charitatis"."Partner"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."FiscalPeriodRuleHeader" ADD CONSTRAINT "FiscalPeriodRuleHeader_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "charitatis"."user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."FiscalPeriodRuleHeader" ADD CONSTRAINT "FiscalPeriodRuleHeader_updatedById_fkey" FOREIGN KEY ("updatedById") REFERENCES "charitatis"."user"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."FiscalPeriodRuleHeader" ADD CONSTRAINT "FiscalPeriodRuleHeader_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "charitatis"."organization"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."FiscalPeriodRule" ADD CONSTRAINT "FiscalPeriodRule_headerId_fkey" FOREIGN KEY ("headerId") REFERENCES "charitatis"."FiscalPeriodRuleHeader"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."FiscalPeriodRule" ADD CONSTRAINT "FiscalPeriodRule_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "charitatis"."user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."FiscalPeriodRule" ADD CONSTRAINT "FiscalPeriodRule_updatedById_fkey" FOREIGN KEY ("updatedById") REFERENCES "charitatis"."user"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."FiscalPeriodRule" ADD CONSTRAINT "FiscalPeriodRule_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "charitatis"."organization"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."Coa" ADD CONSTRAINT "Coa_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "charitatis"."organization"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."Coa" ADD CONSTRAINT "Coa_fiscalPeriodRuleId_fkey" FOREIGN KEY ("fiscalPeriodRuleId") REFERENCES "charitatis"."FiscalPeriodRuleHeader"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."Coa" ADD CONSTRAINT "Coa_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "charitatis"."user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."Coa" ADD CONSTRAINT "Coa_updatedById_fkey" FOREIGN KEY ("updatedById") REFERENCES "charitatis"."user"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."CompanyGroup" ADD CONSTRAINT "CompanyGroup_fiscalPeriodRuleId_fkey" FOREIGN KEY ("fiscalPeriodRuleId") REFERENCES "charitatis"."FiscalPeriodRuleHeader"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."CompanyGroup" ADD CONSTRAINT "CompanyGroup_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "charitatis"."organization"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."CompanyGroup" ADD CONSTRAINT "CompanyGroup_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "charitatis"."user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."CompanyGroup" ADD CONSTRAINT "CompanyGroup_updatedById_fkey" FOREIGN KEY ("updatedById") REFERENCES "charitatis"."user"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."Company" ADD CONSTRAINT "Company_registeredOfficeAddressId_fkey" FOREIGN KEY ("registeredOfficeAddressId") REFERENCES "charitatis"."Address"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."Company" ADD CONSTRAINT "Company_fiscalPeriodRuleId_fkey" FOREIGN KEY ("fiscalPeriodRuleId") REFERENCES "charitatis"."FiscalPeriodRuleHeader"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."Company" ADD CONSTRAINT "Company_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "charitatis"."organization"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."Company" ADD CONSTRAINT "Company_chartOfAccountsId_fkey" FOREIGN KEY ("chartOfAccountsId") REFERENCES "charitatis"."Coa"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."Company" ADD CONSTRAINT "Company_companyGroupId_fkey" FOREIGN KEY ("companyGroupId") REFERENCES "charitatis"."CompanyGroup"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."Company" ADD CONSTRAINT "Company_registeredCountryId_fkey" FOREIGN KEY ("registeredCountryId") REFERENCES "charitatis"."ISO3166Country"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."Company" ADD CONSTRAINT "Company_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "charitatis"."user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."Company" ADD CONSTRAINT "Company_updatedById_fkey" FOREIGN KEY ("updatedById") REFERENCES "charitatis"."user"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."CompanyPostingPeriod" ADD CONSTRAINT "CompanyPostingPeriod_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "charitatis"."Company"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."CompanyPostingPeriod" ADD CONSTRAINT "CompanyPostingPeriod_postingPeriodId_fkey" FOREIGN KEY ("postingPeriodId") REFERENCES "charitatis"."PostingPeriod"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."CompanyPostingPeriod" ADD CONSTRAINT "CompanyPostingPeriod_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "charitatis"."user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."CompanyPostingPeriod" ADD CONSTRAINT "CompanyPostingPeriod_updatedById_fkey" FOREIGN KEY ("updatedById") REFERENCES "charitatis"."user"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."Fund" ADD CONSTRAINT "Fund_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "charitatis"."organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."Fund" ADD CONSTRAINT "Fund_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "charitatis"."user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."Fund" ADD CONSTRAINT "Fund_updatedById_fkey" FOREIGN KEY ("updatedById") REFERENCES "charitatis"."user"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."Fund" ADD CONSTRAINT "Fund_managedById_fkey" FOREIGN KEY ("managedById") REFERENCES "charitatis"."user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."Fund" ADD CONSTRAINT "Fund_currencyId_fkey" FOREIGN KEY ("currencyId") REFERENCES "charitatis"."ISO4217Currency"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."GeneralFund" ADD CONSTRAINT "GeneralFund_id_fkey" FOREIGN KEY ("id") REFERENCES "charitatis"."Fund"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."RestrictedFund" ADD CONSTRAINT "RestrictedFund_id_fkey" FOREIGN KEY ("id") REFERENCES "charitatis"."Fund"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."DesignatedFund" ADD CONSTRAINT "DesignatedFund_designatedById_fkey" FOREIGN KEY ("designatedById") REFERENCES "charitatis"."user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."DesignatedFund" ADD CONSTRAINT "DesignatedFund_designationReleasedById_fkey" FOREIGN KEY ("designationReleasedById") REFERENCES "charitatis"."user"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."DesignatedFund" ADD CONSTRAINT "DesignatedFund_id_fkey" FOREIGN KEY ("id") REFERENCES "charitatis"."RestrictedFund"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."IncomeFund" ADD CONSTRAINT "IncomeFund_id_fkey" FOREIGN KEY ("id") REFERENCES "charitatis"."RestrictedFund"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."EndownmentPermanent" ADD CONSTRAINT "EndownmentPermanent_id_fkey" FOREIGN KEY ("id") REFERENCES "charitatis"."RestrictedFund"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."EndownmentExpendable" ADD CONSTRAINT "EndownmentExpendable_id_fkey" FOREIGN KEY ("id") REFERENCES "charitatis"."RestrictedFund"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."FundBalance" ADD CONSTRAINT "FundBalance_currencyId_fkey" FOREIGN KEY ("currencyId") REFERENCES "charitatis"."ISO4217Currency"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."FundBalance" ADD CONSTRAINT "FundBalance_generalFundId_fkey" FOREIGN KEY ("generalFundId") REFERENCES "charitatis"."GeneralFund"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."FundBalance" ADD CONSTRAINT "FundBalance_incomeFundId_fkey" FOREIGN KEY ("incomeFundId") REFERENCES "charitatis"."IncomeFund"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."FundBalance" ADD CONSTRAINT "FundBalance_designiatedFundId_fkey" FOREIGN KEY ("designiatedFundId") REFERENCES "charitatis"."DesignatedFund"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."FundBalance" ADD CONSTRAINT "FundBalance_expendableIncomeFundId_fkey" FOREIGN KEY ("expendableIncomeFundId") REFERENCES "charitatis"."EndownmentExpendable"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."FundBalance" ADD CONSTRAINT "FundBalance_expendableCapitalFundId_fkey" FOREIGN KEY ("expendableCapitalFundId") REFERENCES "charitatis"."EndownmentExpendable"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."FundBalance" ADD CONSTRAINT "FundBalance_permanentIncomeFundId_fkey" FOREIGN KEY ("permanentIncomeFundId") REFERENCES "charitatis"."EndownmentPermanent"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."FundBalance" ADD CONSTRAINT "FundBalance_permanentCapitalFundId_fkey" FOREIGN KEY ("permanentCapitalFundId") REFERENCES "charitatis"."EndownmentPermanent"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."FundBalance" ADD CONSTRAINT "FundBalance_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "charitatis"."user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."FundBalance" ADD CONSTRAINT "FundBalance_updatedById_fkey" FOREIGN KEY ("updatedById") REFERENCES "charitatis"."user"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."JournalDoc" ADD CONSTRAINT "JournalDoc_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "charitatis"."user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."JournalDoc" ADD CONSTRAINT "JournalDoc_updatedById_fkey" FOREIGN KEY ("updatedById") REFERENCES "charitatis"."user"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."VatCode" ADD CONSTRAINT "VatCode_vatAccountId_fkey" FOREIGN KEY ("vatAccountId") REFERENCES "charitatis"."GlBSAccount"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."VatCode" ADD CONSTRAINT "VatCode_irrecoverableAccountId_fkey" FOREIGN KEY ("irrecoverableAccountId") REFERENCES "charitatis"."GlPLAccount"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."VatCode" ADD CONSTRAINT "VatCode_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "charitatis"."user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "charitatis"."VatCode" ADD CONSTRAINT "VatCode_updatedById_fkey" FOREIGN KEY ("updatedById") REFERENCES "charitatis"."user"("id") ON DELETE SET NULL ON UPDATE CASCADE;
