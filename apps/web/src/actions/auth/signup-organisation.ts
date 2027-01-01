'use server';

import { auth } from '~/src/lib/auth';
import { v7 as uuidv7 } from 'uuid';
import { OrgIdentificationType } from '@rationes/db/models';

import {
  responseType,
  statusEnum,
  userCreateResponse,
} from '~/src/types/helper';
import { userOrgSignupStrictValues } from '~/src/zodSchema/sigupUserOrg-schema';
import { APIError, boolean } from 'better-auth';
import { allDb } from '@rationes/db';
import { FullSignupValues } from '~/src/zodSchema/signup-full-schema';
import { OrgLegalFormEnum } from '~/src/app/constants/constants';
import { userInputValues } from '~/src/zodSchema/signupUser-schema';
import { logError } from '~/src/lib/helper/logError';
// import { OrgPlanType, OrgLegalFormEnum } from '~/src/app/constants/constants';
export async function signUpUserOrgAction(
  orgUser: FullSignupValues,

  // adminEmail: string,
): Promise<userCreateResponse> {
  const adminEmail = process.env.SITE_ADMIN_EMAIL;
  const idType = Object.keys(OrgIdentificationType)[orgUser.idType];
  const orgPlan = orgUser.accountType;
  const generatedSlug = orgUser.tradingName
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-');
  let userId: string | undefined;
  let createdOrgId: string | undefined;
  try {
    // check if organization with the same slug already exists

    const slugExists = await auth.api.checkOrganizationSlug({
      body: {
        slug: generatedSlug, // required, The organization slug to check.
      },
    });
  } catch (error) {
    if (error instanceof APIError) {
      if (error.body?.code === 'ORGANIZATION_SLUG_ALREADY_TAKEN') {
        return {
          status: statusEnum.ERROR,
          message: `An organization with the slug "${generatedSlug}" already exists. Please ask for an invitation or contact support.`,
        };
      }
      logError('checkOrganizationSlug', error);

      return {
        status: statusEnum.ERROR,
        message: `Slug check failed with error code ${error.body?.code}`,
      };
    }
  }
  try {
    const signUpResult = await auth.api.signUpEmail({
      body: {
        email: orgUser.email,
        password: orgUser.password,
        name: orgUser.displayName,
        displayName: orgUser.displayName,
        firstName: orgUser.firstName,
        familyName: orgUser.familyName,
      },
    });

    if (orgUser.email === adminEmail) {
      return { status: statusEnum.SUCCESS, message: 'User Created' };
    }
    userId = signUpResult.user.id;
    const newUserId = signUpResult.user.id;

    switch (idType) {
      case 'UTR_tax_ref':
        orgUser.taxRef = orgUser.identification;
        break;
      case 'Company_Number':
        orgUser.companyNumber = orgUser.identification;
        break;
      case 'Charity_number':
        orgUser.charityNumber = orgUser.identification;
        break;
    }

    if (orgUser.legalForm === OrgLegalFormEnum.Company) {
      orgUser.companyName = orgUser.legalName;
    }

    const organisation = await allDb.$transaction(async (tx) => {
      const idTypeKey = Object.keys(OrgIdentificationType)[orgUser.idType];
      if (!idTypeKey) {
        throw new Error(`Invalid idType index: ${orgUser.idType}`);
      }
      const idType = idTypeKey as OrgIdentificationType;

      const org = await auth.api.createOrganization({
        body: {
          slug: generatedSlug,
          name: orgUser.tradingName,
          tradingName: orgUser.tradingName,
          legalForm: orgUser.legalForm,
          legalName: orgUser.legalName,
          idType: idType,
          orgPlan: orgPlan,
          identification: orgUser.identification,
          userId: newUserId,
          taxRef: orgUser.taxRef,
          companyNumber: orgUser.companyNumber,
          charityNumber: orgUser.charityNumber,
          companyName: orgUser.companyName,
        },
      });
      createdOrgId = org.id;

      await tx.member.upsert({
        where: {
          organizationId_userId: {
            organizationId: org.id,
            userId: newUserId,
          },
        },
        update: { role: 'owner,tenantAdmin' },
        create: {
          userId: newUserId,
          organizationId: org.id,
          role: 'owner,tenantAdmin',
        },
      });
      return org;
    });

    return {
      status: statusEnum.SUCCESS,
      message: `userId ${userId}  organisationId ${organisation.id}`,
    };
  } catch (error) {
    logError('signUpUserOrgAction', error);

    if (userId) {
      // 1. Remove the organisation (and its dependants) created by this attempt
      try {
        if (createdOrgId) {
          const id = createdOrgId;
          // your existing deleteMany and delete calls, using id
          await allDb.teamMember.deleteMany({
            where: { team: { organizationId: id } },
          });
          await allDb.team.deleteMany({ where: { organizationId: id } });
          await allDb.member.deleteMany({ where: { organizationId: id } });

          await allDb.organization.delete({ where: { id: id } });
        }
        // const org = await allDb.organization.findFirst({
        //   where: { slug: generatedSlug },
        //   select: { id: true },
        // });
        // if (org) {
        //   // Only if member/team don't have onDelete: Cascade to organization

        // }
      } catch (cleanupError) {
        logError('cleanup: failed to delete organisation', cleanupError);
      }

      // 2. Remove the user (also removes their sessions and accounts)
      try {
        await auth.$context.then((ctx) =>
          ctx.internalAdapter.deleteUser(userId!),
        );
      } catch (cleanupError) {
        logError('cleanup: failed to delete user', cleanupError);
      }
    }
    if (error instanceof APIError) {
      console.error(error);

      const errorCode = error.body?.code;
      switch (errorCode) {
        case 'USER_ALREADY_EXISTS':
          return {
            status: statusEnum.ERROR,
            message: 'An account with this email already exists.',
          };

        case 'FAILED_TO_CREATE_USER':
          return {
            status: statusEnum.ERROR,
            message: 'Could not create user',
          };

        default:
          return {
            status: statusEnum.ERROR,
            message: `Sign up failed with error code  ${errorCode}`,
          };
      }
    }

    return {
      status: statusEnum.ERROR,
      message: `An unexpected error occured. Please conatct support`,
    };
  }
}

export async function signUpSiteAdminAction(
  siteAdminUser: userInputValues,
): Promise<userCreateResponse> {
  const existing = await allDb.user.findFirst({
    where: { role: 'admin' },
    select: { id: true },
  });
  if (existing) {
    return { status: statusEnum.ERROR, message: 'Setup is already complete' };
  }
  const adminEmail = process.env.SITE_ADMIN_EMAIL;
  if (siteAdminUser.email === adminEmail) {
    try {
      const signUpResult = await auth.api.signUpEmail({
        body: {
          email: siteAdminUser.email,
          password: siteAdminUser.password,
          name: siteAdminUser.displayName,
          displayName: siteAdminUser.displayName,
          firstName: siteAdminUser.firstName,
          familyName: siteAdminUser.familyName,
        },
      });
      await allDb.user.update({
        where: { id: signUpResult.user.id },
        data: { role: 'admin' }, // confirm exact enum value
      });
      const userId = signUpResult.user.id;
      return {
        status: statusEnum.SUCCESS,
        message: `userid ${userId} created`,
      };
    } catch (error) {
      if (error instanceof APIError) {
        console.error('Sign-up failed:', error.body?.code, error.body?.message);

        const errorCode = error.body?.code;
        switch (errorCode) {
          case 'USER_ALREADY_EXISTS':
            return {
              status: statusEnum.ERROR,
              message: 'An account with this email already exists.',
            };

          case 'FAILED_TO_CREATE_USER':
            return {
              status: statusEnum.ERROR,
              message: 'Could not create user',
            };
          case 'USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL':
            return {
              status: statusEnum.ERROR,
              message: 'An account with this email already exists.',
            };

          default:
            return {
              status: statusEnum.ERROR,
              message: `Sign up failed with error code  ${errorCode}`,
            };
        }
      }
      return {
        status: statusEnum.ERROR,
        message: `An unexpected error occured. Please conatct support`,
      };
    }
    return {
      status: statusEnum.ERROR,
      message: `An unexpected error occured. Please conatct support`,
    };
  } else {
    return {
      status: statusEnum.ERROR,
      message: `You are not authorised to create a site admin account`,
    };
  }
}

// // API Error codes
// // USER_NOT_FOUND: RawError<"USER_NOT_FOUND">;
// //   FAILED_TO_CREATE_USER: RawError<"FAILED_TO_CREATE_USER">;
// //   FAILED_TO_CREATE_SESSION: RawError<"FAILED_TO_CREATE_SESSION">;
// //   FAILED_TO_UPDATE_USER: RawError<"FAILED_TO_UPDATE_USER">;
// //   FAILED_TO_GET_SESSION: RawError<"FAILED_TO_GET_SESSION">;
// //   INVALID_PASSWORD: RawError<"INVALID_PASSWORD">;
// //   INVALID_EMAIL: RawError<"INVALID_EMAIL">;
// //   INVALID_EMAIL_OR_PASSWORD: RawError<"INVALID_EMAIL_OR_PASSWORD">;
// //   INVALID_USER: RawError<"INVALID_USER">;
// //   SOCIAL_ACCOUNT_ALREADY_LINKED: RawError<"SOCIAL_ACCOUNT_ALREADY_LINKED">;
// //   PROVIDER_NOT_FOUND: RawError<"PROVIDER_NOT_FOUND">;
// //   INVALID_TOKEN: RawError<"INVALID_TOKEN">;
// //   TOKEN_EXPIRED: RawError<"TOKEN_EXPIRED">;
// //   ID_TOKEN_NOT_SUPPORTED: RawError<"ID_TOKEN_NOT_SUPPORTED">;
// //   FAILED_TO_GET_USER_INFO: RawError<"FAILED_TO_GET_USER_INFO">;
// //   USER_EMAIL_NOT_FOUND: RawError<"USER_EMAIL_NOT_FOUND">;
// //   EMAIL_NOT_VERIFIED: RawError<"EMAIL_NOT_VERIFIED">;
// //   PASSWORD_TOO_SHORT: RawError<"PASSWORD_TOO_SHORT">;
// //   PASSWORD_TOO_LONG: RawError<"PASSWORD_TOO_LONG">;
// //   USER_ALREADY_EXISTS: RawError<"USER_ALREADY_EXISTS">;
// //   USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL: RawError<"USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL">;
// //   EMAIL_CAN_NOT_BE_UPDATED: RawError<"EMAIL_CAN_NOT_BE_UPDATED">;
// //   CHANGE_EMAIL_DISABLED: RawError<"CHANGE_EMAIL_DISABLED">;
// //   CREDENTIAL_ACCOUNT_NOT_FOUND: RawError<"CREDENTIAL_ACCOUNT_NOT_FOUND">;
// //   ACCOUNT_NOT_FOUND: RawError<"ACCOUNT_NOT_FOUND">;
// //   SESSION_EXPIRED: RawError<"SESSION_EXPIRED">;
// //   FAILED_TO_UNLINK_LAST_ACCOUNT: RawError<"FAILED_TO_UNLINK_LAST_ACCOUNT">;
// //   USER_ALREADY_HAS_PASSWORD: RawError<"USER_ALREADY_HAS_PASSWORD">;
// //   CROSS_SITE_NAVIGATION_LOGIN_BLOCKED: RawError<"CROSS_SITE_NAVIGATION_LOGIN_BLOCKED">;
// //   VERIFICATION_EMAIL_NOT_ENABLED: RawError<"VERIFICATION_EMAIL_NOT_ENABLED">;
// //   EMAIL_ALREADY_VERIFIED: RawError<"EMAIL_ALREADY_VERIFIED">;
// //   EMAIL_MISMATCH: RawError<"EMAIL_MISMATCH">;
// //   SESSION_NOT_FRESH: RawError<"SESSION_NOT_FRESH">;
// //   LINKED_ACCOUNT_ALREADY_EXISTS: RawError<"LINKED_ACCOUNT_ALREADY_EXISTS">;
// //   INVALID_ORIGIN: RawError<"INVALID_ORIGIN">;
// //   INVALID_CALLBACK_URL: RawError<"INVALID_CALLBACK_URL">;
// //   INVALID_REDIRECT_URL: RawError<"INVALID_REDIRECT_URL">;
// //   INVALID_ERROR_CALLBACK_URL: RawError<"INVALID_ERROR_CALLBACK_URL">;
// //   INVALID_NEW_USER_CALLBACK_URL: RawError<"INVALID_NEW_USER_CALLBACK_URL">;
// //   MISSING_OR_NULL_ORIGIN: RawError<"MISSING_OR_NULL_ORIGIN">;
// //   CALLBACK_URL_REQUIRED: RawError<"CALLBACK_URL_REQUIRED">;
// //   FAILED_TO_CREATE_VERIFICATION: RawError<"FAILED_TO_CREATE_VERIFICATION">;
// //   FIELD_NOT_ALLOWED: RawError<"FIELD_NOT_ALLOWED">;
// //   ASYNC_VALIDATION_NOT_SUPPORTED: RawError<"ASYNC_VALIDATION_NOT_SUPPORTED">;
// //   VALIDATION_ERROR: RawError<"VALIDATION_ERROR">;
// //   MISSING_FIELD: RawError<"MISSING_FIELD">;
// //   METHOD_NOT_ALLOWED_DEFER_SESSION_REQUIRED: RawError<"METHOD_NOT_ALLOWED_DEFER_SESSION_REQUIRED">;
// //   BODY_MUST_BE_AN_OBJECT: RawError<"BODY_MUST_BE_AN_OBJECT">;
// //  PASSWORD_ALREADY_SET:
