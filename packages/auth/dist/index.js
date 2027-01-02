import { betterAuth, } from 'better-auth';
import { admin as adminPlugin, bearer, customSession, lastLoginMethod, organization, } from 'better-auth/plugins';
import { zenstackAdapter } from '@zenstackhq/better-auth';
import { allDb, asPlainClient } from '@rationes/db';
import { resend } from './email/resend.js';
import { reactResetPasswordEmail } from './email/reset-password.js';
import { ac, owner, tenantAdmin, fundManager, glPoster, } from './permissions.js';
import { SITE_ADMIN_ROLES } from './roles.js';
const from = process.env.BETTER_AUTH_EMAIL || 'delivered@resend.dev';
const to = process.env.TEST_EMAIL || '';
const getOrgId = async (userId) => {
    const orgId = await allDb.member.findFirst({
        select: { organizationId: true },
        where: { userId: userId },
    });
    return orgId?.organizationId; // '7MB5idvLxFQ9UfZVckSrcki1rKxnz6vT';
};
const getMembership = (userId) => allDb.member.findFirst({
    select: { organizationId: true, role: true },
    where: { userId },
});
const getOrganizationRole = async (userId) => {
    const members = await allDb.member.findMany();
    let organizationRole = '';
    if (members) {
        const currMember = members.find((m) => m.userId === userId);
        if (currMember) {
            return currMember.role;
        }
    }
};
const options = {
    appName: 'Rationes-Charitatis',
    database: zenstackAdapter(asPlainClient(allDb), { provider: 'postgresql' }),
    user: {
        additionalFields: {
            displayName: {
                type: 'string',
                required: true,
                defaultValue: ' ',
                input: true,
            },
            firstName: {
                type: 'string',
                required: true,
                defaultValue: ' ',
                input: true,
            },
            familyName: {
                type: 'string',
                required: true,
                defaultValue: ' ',
                input: true,
            },
        },
    },
    emailVerification: {
    // async sendVerificationEmail({ user, url }) {
    //   console.log('Sending verification email to', user.email);
    //   const res = await resend.emails.send({
    //     from,
    //     to: to || user.email,
    //     subject: 'Verify your email address',
    //     html: `<a href="${url}">Verify your email address</a>`,
    //   });
    //   console.log(res, user.email);
    // },
    // sendOnSignUp: true,
    },
    emailAndPassword: {
        enabled: true,
        async sendResetPassword({ user, url }) {
            await resend.emails.send({
                from,
                to: user.email,
                subject: 'Reset your password',
                react: reactResetPasswordEmail({
                    username: user.email,
                    resetLink: url,
                }),
            });
        },
    },
    plugins: [
        organization({
            ac,
            roles: { owner, tenantAdmin, fundManager, glPoster },
            teams: {
                enabled: true,
                maximumTeams: 1000, // Optional: limit teams per organization
                allowRemovingAllTeams: true, // Optional: prevent removing the last team
            },
            schema: {
                organization: {
                    // name: 'Trading name',
                    additionalFields: {
                        tradingName: {
                            type: 'string',
                            input: true,
                            required: true,
                        },
                        legalForm: {
                            type: 'string',
                            input: true,
                            required: true,
                        },
                        legalName: {
                            type: 'string',
                            input: true,
                            required: true,
                        },
                        charityNumber: {
                            type: 'string',
                            input: true,
                            required: false,
                        },
                        taxRef: {
                            type: 'string',
                            input: true,
                            required: false,
                        },
                        companyNumber: {
                            type: 'string',
                            input: true,
                            required: false,
                        },
                        companyName: {
                            type: 'string',
                            input: true,
                            required: false,
                        },
                        idType: {
                            type: 'string',
                            input: true,
                            required: true,
                        },
                        identification: {
                            type: 'string',
                            input: true,
                            required: true,
                        },
                        trial: {
                            type: 'boolean',
                            input: true,
                            required: false,
                        },
                        trialStart: {
                            type: 'date',
                            input: false,
                            required: false,
                        },
                        orgPlan: {
                            type: 'string',
                            input: true,
                            required: false,
                        },
                    },
                },
            },
            async sendInvitationEmail() {
                // const res = await resend.emails.send({
                //   from,
                //   to: data.email,
                //   subject: "You've been invited to join an organization",
                //   react: reactInvitationEmail({
                //     username: data.email,
                //     invitedByUsername: data.inviter.user.name,
                //     invitedByEmail: data.inviter.user.email,
                //     teamName: data.organization.name,
                //     inviteLink:
                //       process.env.NODE_ENV === 'development'
                //         ? `http://localhost:3000/accept-invitation/${data.id}`
                //         : `${
                //             process.env.BETTER_AUTH_URL ||
                //             'https://demo.better-auth.com'
                //           }/accept-invitation/${data.id}`,
                //   }),
                // });
                // console.log(res, data.email);
            },
            // teams: {
            //   modelName: 'Fund',
            //   enabled: true,
            //   defaultTeam: { enabled: false },
            //   allowRemovingAllTeams: true,
            //   additionalFields: {
            //     isRestricted: {
            //       type: 'boolean',
            //       input: true,
            //       required: true,
            //     },
            //     fundCategory: {
            //       type: 'string',
            //       input: true,
            //       required: true,
            //     },
            //     fundSource: {
            //       type: 'string',
            //       input: true,
            //       required: false,
            //     },
            //   },
            // },
            organizationLimit: 1,
        }),
        lastLoginMethod({ storeInDatabase: true }),
        bearer(),
        adminPlugin({ adminRoles: SITE_ADMIN_ROLES }),
        // nextCookies(),
    ],
    databaseHooks: {
        session: {
            create: {
                before: async (session) => {
                    const member = await allDb.member.findFirst({
                        select: { organizationId: true },
                        where: { userId: session.userId },
                    });
                    return {
                        data: { ...session, activeOrganizationId: member?.organizationId },
                    };
                },
            },
        },
    },
};
export const createAuth = (extra) => betterAuth({
    ...options,
    plugins: [
        ...options.plugins,
        customSession(async ({ user, session }) => {
            const member = await getMembership(user.id);
            return {
                user,
                session: {
                    ...session,
                    organizationId: member?.organizationId,
                    organizationRoles: member?.role,
                    activeOrganizationId: member?.organizationId,
                },
            };
        }, options),
        ...extra,
    ],
});
