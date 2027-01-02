import { type BetterAuthOptions, type BetterAuthPlugin } from 'better-auth';
export declare const createAuth: <P extends BetterAuthPlugin[]>(extra: P) => import("better-auth").Auth<{
    appName: string;
    database: (options: BetterAuthOptions) => import("better-auth").DBAdapter<BetterAuthOptions>;
    user: {
        additionalFields: {
            displayName: {
                type: "string";
                required: true;
                defaultValue: string;
                input: true;
            };
            firstName: {
                type: "string";
                required: true;
                defaultValue: string;
                input: true;
            };
            familyName: {
                type: "string";
                required: true;
                defaultValue: string;
                input: true;
            };
        };
    };
    emailVerification: {};
    emailAndPassword: {
        enabled: true;
        sendResetPassword({ user, url }: {
            user: import("better-auth").User;
            url: string;
            token: string;
        }): Promise<void>;
    };
    databaseHooks: {
        session: {
            create: {
                before: (session: {
                    id: string;
                    createdAt: Date;
                    updatedAt: Date;
                    userId: string;
                    expiresAt: Date;
                    token: string;
                    ipAddress?: string | null | undefined;
                    userAgent?: string | null | undefined;
                } & Record<string, unknown>) => Promise<{
                    data: {
                        id: string;
                        createdAt: Date;
                        updatedAt: Date;
                        userId: string;
                        expiresAt: Date;
                        token: string;
                        ipAddress?: string | null | undefined;
                        userAgent?: string | null | undefined;
                        activeOrganizationId: any;
                    };
                }>;
            };
        };
    };
    plugins: [{
        id: "organization";
        version: string;
        endpoints: import("better-auth/plugins").OrganizationEndpoints<{
            ac: {
                newRole<const TRoleStatements extends import("better-auth/plugins").Statements>(statements: import("better-auth/plugins").RoleInput<{
                    readonly organization: readonly ["update", "delete"];
                    readonly member: readonly ["create", "update", "delete"];
                    readonly invitation: readonly ["create", "cancel"];
                    readonly team: readonly ["create", "update", "delete"];
                    readonly ac: readonly ["create", "read", "update", "delete"];
                    readonly fund: readonly ['create', 'update', 'display'];
                    readonly glPostall: readonly ['create_all', 'update_all', 'display_all'];
                    readonly adminAc: readonly ['send-invitation', 'assignTeam'];
                }, TRoleStatements>): import("better-auth/plugins").Role<import("better-auth/plugins").ExactRoleStatements<TRoleStatements>, {
                    readonly organization: readonly ["update", "delete"];
                    readonly member: readonly ["create", "update", "delete"];
                    readonly invitation: readonly ["create", "cancel"];
                    readonly team: readonly ["create", "update", "delete"];
                    readonly ac: readonly ["create", "read", "update", "delete"];
                    readonly fund: readonly ['create', 'update', 'display'];
                    readonly glPostall: readonly ['create_all', 'update_all', 'display_all'];
                    readonly adminAc: readonly ['send-invitation', 'assignTeam'];
                }>;
                statements: {
                    readonly organization: readonly ["update", "delete"];
                    readonly member: readonly ["create", "update", "delete"];
                    readonly invitation: readonly ["create", "cancel"];
                    readonly team: readonly ["create", "update", "delete"];
                    readonly ac: readonly ["create", "read", "update", "delete"];
                    readonly fund: readonly ['create', 'update', 'display'];
                    readonly glPostall: readonly ['create_all', 'update_all', 'display_all'];
                    readonly adminAc: readonly ['send-invitation', 'assignTeam'];
                };
            };
            roles: {
                owner: import("better-auth/plugins").Role<import("better-auth/plugins").ExactRoleStatements<{
                    readonly organization: readonly ["update", "delete"];
                    readonly member: readonly ["create", "update", "delete"];
                    readonly invitation: readonly ["create", "cancel"];
                    readonly team: readonly ["create", "update", "delete"];
                    readonly ac: readonly ["create", "read", "update", "delete"];
                    readonly fund: ["create", "update", "display"];
                    readonly glPostall: ["create_all", "update_all", "display_all"];
                }>, {
                    readonly organization: readonly ["update", "delete"];
                    readonly member: readonly ["create", "update", "delete"];
                    readonly invitation: readonly ["create", "cancel"];
                    readonly team: readonly ["create", "update", "delete"];
                    readonly ac: readonly ["create", "read", "update", "delete"];
                    readonly fund: readonly ['create', 'update', 'display'];
                    readonly glPostall: readonly ['create_all', 'update_all', 'display_all'];
                    readonly adminAc: readonly ['send-invitation', 'assignTeam'];
                }>;
                tenantAdmin: import("better-auth/plugins").Role<import("better-auth/plugins").ExactRoleStatements<{
                    readonly organization: readonly ["update"];
                    readonly invitation: readonly ["create", "cancel"];
                    readonly member: readonly ["create", "update", "delete"];
                    readonly team: readonly ["create", "update", "delete"];
                    readonly ac: readonly ["create", "read", "update", "delete"];
                    readonly fund: ["create", "update", "display"];
                    readonly glPostall: ["create_all", "update_all", "display_all"];
                }>, {
                    readonly organization: readonly ["update", "delete"];
                    readonly member: readonly ["create", "update", "delete"];
                    readonly invitation: readonly ["create", "cancel"];
                    readonly team: readonly ["create", "update", "delete"];
                    readonly ac: readonly ["create", "read", "update", "delete"];
                    readonly fund: readonly ['create', 'update', 'display'];
                    readonly glPostall: readonly ['create_all', 'update_all', 'display_all'];
                    readonly adminAc: readonly ['send-invitation', 'assignTeam'];
                }>;
                fundManager: import("better-auth/plugins").Role<import("better-auth/plugins").ExactRoleStatements<{
                    readonly fund: ["create", "update", "display"];
                }>, {
                    readonly organization: readonly ["update", "delete"];
                    readonly member: readonly ["create", "update", "delete"];
                    readonly invitation: readonly ["create", "cancel"];
                    readonly team: readonly ["create", "update", "delete"];
                    readonly ac: readonly ["create", "read", "update", "delete"];
                    readonly fund: readonly ['create', 'update', 'display'];
                    readonly glPostall: readonly ['create_all', 'update_all', 'display_all'];
                    readonly adminAc: readonly ['send-invitation', 'assignTeam'];
                }>;
                glPoster: import("better-auth/plugins").Role<import("better-auth/plugins").ExactRoleStatements<{
                    readonly glPostall: ["create_all", "update_all", "display_all"];
                }>, {
                    readonly organization: readonly ["update", "delete"];
                    readonly member: readonly ["create", "update", "delete"];
                    readonly invitation: readonly ["create", "cancel"];
                    readonly team: readonly ["create", "update", "delete"];
                    readonly ac: readonly ["create", "read", "update", "delete"];
                    readonly fund: readonly ['create', 'update', 'display'];
                    readonly glPostall: readonly ['create_all', 'update_all', 'display_all'];
                    readonly adminAc: readonly ['send-invitation', 'assignTeam'];
                }>;
            };
            teams: {
                enabled: true;
                maximumTeams: number;
                allowRemovingAllTeams: true;
            };
            schema: {
                organization: {
                    additionalFields: {
                        tradingName: {
                            type: "string";
                            input: true;
                            required: true;
                        };
                        legalForm: {
                            type: "string";
                            input: true;
                            required: true;
                        };
                        legalName: {
                            type: "string";
                            input: true;
                            required: true;
                        };
                        charityNumber: {
                            type: "string";
                            input: true;
                            required: false;
                        };
                        taxRef: {
                            type: "string";
                            input: true;
                            required: false;
                        };
                        companyNumber: {
                            type: "string";
                            input: true;
                            required: false;
                        };
                        companyName: {
                            type: "string";
                            input: true;
                            required: false;
                        };
                        idType: {
                            type: "string";
                            input: true;
                            required: true;
                        };
                        identification: {
                            type: "string";
                            input: true;
                            required: true;
                        };
                        trial: {
                            type: "boolean";
                            input: true;
                            required: false;
                        };
                        trialStart: {
                            type: "date";
                            input: false;
                            required: false;
                        };
                        orgPlan: {
                            type: "string";
                            input: true;
                            required: false;
                        };
                    };
                };
            };
            sendInvitationEmail(): Promise<void>;
            organizationLimit: number;
        }> & import("better-auth/plugins").TeamEndpoints<{
            ac: {
                newRole<const TRoleStatements extends import("better-auth/plugins").Statements>(statements: import("better-auth/plugins").RoleInput<{
                    readonly organization: readonly ["update", "delete"];
                    readonly member: readonly ["create", "update", "delete"];
                    readonly invitation: readonly ["create", "cancel"];
                    readonly team: readonly ["create", "update", "delete"];
                    readonly ac: readonly ["create", "read", "update", "delete"];
                    readonly fund: readonly ['create', 'update', 'display'];
                    readonly glPostall: readonly ['create_all', 'update_all', 'display_all'];
                    readonly adminAc: readonly ['send-invitation', 'assignTeam'];
                }, TRoleStatements>): import("better-auth/plugins").Role<import("better-auth/plugins").ExactRoleStatements<TRoleStatements>, {
                    readonly organization: readonly ["update", "delete"];
                    readonly member: readonly ["create", "update", "delete"];
                    readonly invitation: readonly ["create", "cancel"];
                    readonly team: readonly ["create", "update", "delete"];
                    readonly ac: readonly ["create", "read", "update", "delete"];
                    readonly fund: readonly ['create', 'update', 'display'];
                    readonly glPostall: readonly ['create_all', 'update_all', 'display_all'];
                    readonly adminAc: readonly ['send-invitation', 'assignTeam'];
                }>;
                statements: {
                    readonly organization: readonly ["update", "delete"];
                    readonly member: readonly ["create", "update", "delete"];
                    readonly invitation: readonly ["create", "cancel"];
                    readonly team: readonly ["create", "update", "delete"];
                    readonly ac: readonly ["create", "read", "update", "delete"];
                    readonly fund: readonly ['create', 'update', 'display'];
                    readonly glPostall: readonly ['create_all', 'update_all', 'display_all'];
                    readonly adminAc: readonly ['send-invitation', 'assignTeam'];
                };
            };
            roles: {
                owner: import("better-auth/plugins").Role<import("better-auth/plugins").ExactRoleStatements<{
                    readonly organization: readonly ["update", "delete"];
                    readonly member: readonly ["create", "update", "delete"];
                    readonly invitation: readonly ["create", "cancel"];
                    readonly team: readonly ["create", "update", "delete"];
                    readonly ac: readonly ["create", "read", "update", "delete"];
                    readonly fund: ["create", "update", "display"];
                    readonly glPostall: ["create_all", "update_all", "display_all"];
                }>, {
                    readonly organization: readonly ["update", "delete"];
                    readonly member: readonly ["create", "update", "delete"];
                    readonly invitation: readonly ["create", "cancel"];
                    readonly team: readonly ["create", "update", "delete"];
                    readonly ac: readonly ["create", "read", "update", "delete"];
                    readonly fund: readonly ['create', 'update', 'display'];
                    readonly glPostall: readonly ['create_all', 'update_all', 'display_all'];
                    readonly adminAc: readonly ['send-invitation', 'assignTeam'];
                }>;
                tenantAdmin: import("better-auth/plugins").Role<import("better-auth/plugins").ExactRoleStatements<{
                    readonly organization: readonly ["update"];
                    readonly invitation: readonly ["create", "cancel"];
                    readonly member: readonly ["create", "update", "delete"];
                    readonly team: readonly ["create", "update", "delete"];
                    readonly ac: readonly ["create", "read", "update", "delete"];
                    readonly fund: ["create", "update", "display"];
                    readonly glPostall: ["create_all", "update_all", "display_all"];
                }>, {
                    readonly organization: readonly ["update", "delete"];
                    readonly member: readonly ["create", "update", "delete"];
                    readonly invitation: readonly ["create", "cancel"];
                    readonly team: readonly ["create", "update", "delete"];
                    readonly ac: readonly ["create", "read", "update", "delete"];
                    readonly fund: readonly ['create', 'update', 'display'];
                    readonly glPostall: readonly ['create_all', 'update_all', 'display_all'];
                    readonly adminAc: readonly ['send-invitation', 'assignTeam'];
                }>;
                fundManager: import("better-auth/plugins").Role<import("better-auth/plugins").ExactRoleStatements<{
                    readonly fund: ["create", "update", "display"];
                }>, {
                    readonly organization: readonly ["update", "delete"];
                    readonly member: readonly ["create", "update", "delete"];
                    readonly invitation: readonly ["create", "cancel"];
                    readonly team: readonly ["create", "update", "delete"];
                    readonly ac: readonly ["create", "read", "update", "delete"];
                    readonly fund: readonly ['create', 'update', 'display'];
                    readonly glPostall: readonly ['create_all', 'update_all', 'display_all'];
                    readonly adminAc: readonly ['send-invitation', 'assignTeam'];
                }>;
                glPoster: import("better-auth/plugins").Role<import("better-auth/plugins").ExactRoleStatements<{
                    readonly glPostall: ["create_all", "update_all", "display_all"];
                }>, {
                    readonly organization: readonly ["update", "delete"];
                    readonly member: readonly ["create", "update", "delete"];
                    readonly invitation: readonly ["create", "cancel"];
                    readonly team: readonly ["create", "update", "delete"];
                    readonly ac: readonly ["create", "read", "update", "delete"];
                    readonly fund: readonly ['create', 'update', 'display'];
                    readonly glPostall: readonly ['create_all', 'update_all', 'display_all'];
                    readonly adminAc: readonly ['send-invitation', 'assignTeam'];
                }>;
            };
            teams: {
                enabled: true;
                maximumTeams: number;
                allowRemovingAllTeams: true;
            };
            schema: {
                organization: {
                    additionalFields: {
                        tradingName: {
                            type: "string";
                            input: true;
                            required: true;
                        };
                        legalForm: {
                            type: "string";
                            input: true;
                            required: true;
                        };
                        legalName: {
                            type: "string";
                            input: true;
                            required: true;
                        };
                        charityNumber: {
                            type: "string";
                            input: true;
                            required: false;
                        };
                        taxRef: {
                            type: "string";
                            input: true;
                            required: false;
                        };
                        companyNumber: {
                            type: "string";
                            input: true;
                            required: false;
                        };
                        companyName: {
                            type: "string";
                            input: true;
                            required: false;
                        };
                        idType: {
                            type: "string";
                            input: true;
                            required: true;
                        };
                        identification: {
                            type: "string";
                            input: true;
                            required: true;
                        };
                        trial: {
                            type: "boolean";
                            input: true;
                            required: false;
                        };
                        trialStart: {
                            type: "date";
                            input: false;
                            required: false;
                        };
                        orgPlan: {
                            type: "string";
                            input: true;
                            required: false;
                        };
                    };
                };
            };
            sendInvitationEmail(): Promise<void>;
            organizationLimit: number;
        }>;
        schema: import("better-auth/plugins").OrganizationSchema<{
            ac: {
                newRole<const TRoleStatements extends import("better-auth/plugins").Statements>(statements: import("better-auth/plugins").RoleInput<{
                    readonly organization: readonly ["update", "delete"];
                    readonly member: readonly ["create", "update", "delete"];
                    readonly invitation: readonly ["create", "cancel"];
                    readonly team: readonly ["create", "update", "delete"];
                    readonly ac: readonly ["create", "read", "update", "delete"];
                    readonly fund: readonly ['create', 'update', 'display'];
                    readonly glPostall: readonly ['create_all', 'update_all', 'display_all'];
                    readonly adminAc: readonly ['send-invitation', 'assignTeam'];
                }, TRoleStatements>): import("better-auth/plugins").Role<import("better-auth/plugins").ExactRoleStatements<TRoleStatements>, {
                    readonly organization: readonly ["update", "delete"];
                    readonly member: readonly ["create", "update", "delete"];
                    readonly invitation: readonly ["create", "cancel"];
                    readonly team: readonly ["create", "update", "delete"];
                    readonly ac: readonly ["create", "read", "update", "delete"];
                    readonly fund: readonly ['create', 'update', 'display'];
                    readonly glPostall: readonly ['create_all', 'update_all', 'display_all'];
                    readonly adminAc: readonly ['send-invitation', 'assignTeam'];
                }>;
                statements: {
                    readonly organization: readonly ["update", "delete"];
                    readonly member: readonly ["create", "update", "delete"];
                    readonly invitation: readonly ["create", "cancel"];
                    readonly team: readonly ["create", "update", "delete"];
                    readonly ac: readonly ["create", "read", "update", "delete"];
                    readonly fund: readonly ['create', 'update', 'display'];
                    readonly glPostall: readonly ['create_all', 'update_all', 'display_all'];
                    readonly adminAc: readonly ['send-invitation', 'assignTeam'];
                };
            };
            roles: {
                owner: import("better-auth/plugins").Role<import("better-auth/plugins").ExactRoleStatements<{
                    readonly organization: readonly ["update", "delete"];
                    readonly member: readonly ["create", "update", "delete"];
                    readonly invitation: readonly ["create", "cancel"];
                    readonly team: readonly ["create", "update", "delete"];
                    readonly ac: readonly ["create", "read", "update", "delete"];
                    readonly fund: ["create", "update", "display"];
                    readonly glPostall: ["create_all", "update_all", "display_all"];
                }>, {
                    readonly organization: readonly ["update", "delete"];
                    readonly member: readonly ["create", "update", "delete"];
                    readonly invitation: readonly ["create", "cancel"];
                    readonly team: readonly ["create", "update", "delete"];
                    readonly ac: readonly ["create", "read", "update", "delete"];
                    readonly fund: readonly ['create', 'update', 'display'];
                    readonly glPostall: readonly ['create_all', 'update_all', 'display_all'];
                    readonly adminAc: readonly ['send-invitation', 'assignTeam'];
                }>;
                tenantAdmin: import("better-auth/plugins").Role<import("better-auth/plugins").ExactRoleStatements<{
                    readonly organization: readonly ["update"];
                    readonly invitation: readonly ["create", "cancel"];
                    readonly member: readonly ["create", "update", "delete"];
                    readonly team: readonly ["create", "update", "delete"];
                    readonly ac: readonly ["create", "read", "update", "delete"];
                    readonly fund: ["create", "update", "display"];
                    readonly glPostall: ["create_all", "update_all", "display_all"];
                }>, {
                    readonly organization: readonly ["update", "delete"];
                    readonly member: readonly ["create", "update", "delete"];
                    readonly invitation: readonly ["create", "cancel"];
                    readonly team: readonly ["create", "update", "delete"];
                    readonly ac: readonly ["create", "read", "update", "delete"];
                    readonly fund: readonly ['create', 'update', 'display'];
                    readonly glPostall: readonly ['create_all', 'update_all', 'display_all'];
                    readonly adminAc: readonly ['send-invitation', 'assignTeam'];
                }>;
                fundManager: import("better-auth/plugins").Role<import("better-auth/plugins").ExactRoleStatements<{
                    readonly fund: ["create", "update", "display"];
                }>, {
                    readonly organization: readonly ["update", "delete"];
                    readonly member: readonly ["create", "update", "delete"];
                    readonly invitation: readonly ["create", "cancel"];
                    readonly team: readonly ["create", "update", "delete"];
                    readonly ac: readonly ["create", "read", "update", "delete"];
                    readonly fund: readonly ['create', 'update', 'display'];
                    readonly glPostall: readonly ['create_all', 'update_all', 'display_all'];
                    readonly adminAc: readonly ['send-invitation', 'assignTeam'];
                }>;
                glPoster: import("better-auth/plugins").Role<import("better-auth/plugins").ExactRoleStatements<{
                    readonly glPostall: ["create_all", "update_all", "display_all"];
                }>, {
                    readonly organization: readonly ["update", "delete"];
                    readonly member: readonly ["create", "update", "delete"];
                    readonly invitation: readonly ["create", "cancel"];
                    readonly team: readonly ["create", "update", "delete"];
                    readonly ac: readonly ["create", "read", "update", "delete"];
                    readonly fund: readonly ['create', 'update', 'display'];
                    readonly glPostall: readonly ['create_all', 'update_all', 'display_all'];
                    readonly adminAc: readonly ['send-invitation', 'assignTeam'];
                }>;
            };
            teams: {
                enabled: true;
                maximumTeams: number;
                allowRemovingAllTeams: true;
            };
            schema: {
                organization: {
                    additionalFields: {
                        tradingName: {
                            type: "string";
                            input: true;
                            required: true;
                        };
                        legalForm: {
                            type: "string";
                            input: true;
                            required: true;
                        };
                        legalName: {
                            type: "string";
                            input: true;
                            required: true;
                        };
                        charityNumber: {
                            type: "string";
                            input: true;
                            required: false;
                        };
                        taxRef: {
                            type: "string";
                            input: true;
                            required: false;
                        };
                        companyNumber: {
                            type: "string";
                            input: true;
                            required: false;
                        };
                        companyName: {
                            type: "string";
                            input: true;
                            required: false;
                        };
                        idType: {
                            type: "string";
                            input: true;
                            required: true;
                        };
                        identification: {
                            type: "string";
                            input: true;
                            required: true;
                        };
                        trial: {
                            type: "boolean";
                            input: true;
                            required: false;
                        };
                        trialStart: {
                            type: "date";
                            input: false;
                            required: false;
                        };
                        orgPlan: {
                            type: "string";
                            input: true;
                            required: false;
                        };
                    };
                };
            };
            sendInvitationEmail(): Promise<void>;
            organizationLimit: number;
        }>;
        $Infer: {
            Organization: {
                id: string;
                name: string;
                slug: string;
                logo?: string | null | undefined;
                metadata?: any;
                createdAt: Date;
                tradingName: string;
                legalForm: string;
                legalName: string;
                charityNumber?: string | undefined;
                taxRef?: string | undefined;
                companyNumber?: string | undefined;
                companyName?: string | undefined;
                idType: string;
                identification: string;
                trial?: boolean | undefined;
                trialStart?: Date | undefined;
                orgPlan?: string | undefined;
            };
            Invitation: {
                id: string;
                organizationId: string;
                email: string;
                role: "fundManager" | "glPoster" | "owner" | "tenantAdmin";
                status: import("better-auth/plugins").InvitationStatus;
                inviterId: string;
                expiresAt: Date;
                createdAt: Date;
                teamId?: string | undefined;
            };
            Member: {
                id: string;
                organizationId: string;
                role: "fundManager" | "glPoster" | "owner" | "tenantAdmin";
                createdAt: Date;
                userId: string;
                teamId?: string | undefined;
                user: {
                    id: string;
                    email: string;
                    name: string;
                    image?: string | undefined;
                };
            };
            Team: {
                id: string;
                name: string;
                organizationId: string;
                createdAt: Date;
                updatedAt?: Date | undefined;
            };
            TeamMember: {
                id: string;
                teamId: string;
                userId: string;
                createdAt: Date;
            };
            ActiveOrganization: {
                members: {
                    id: string;
                    organizationId: string;
                    role: "fundManager" | "glPoster" | "owner" | "tenantAdmin";
                    createdAt: Date;
                    userId: string;
                    teamId?: string | undefined;
                    user: {
                        id: string;
                        email: string;
                        name: string;
                        image?: string | undefined;
                    };
                }[];
                invitations: {
                    id: string;
                    organizationId: string;
                    email: string;
                    role: "fundManager" | "glPoster" | "owner" | "tenantAdmin";
                    status: import("better-auth/plugins").InvitationStatus;
                    inviterId: string;
                    expiresAt: Date;
                    createdAt: Date;
                    teamId?: string | undefined;
                }[];
                teams: {
                    id: string;
                    name: string;
                    organizationId: string;
                    createdAt: Date;
                    updatedAt?: Date | undefined;
                }[];
            } & {
                id: string;
                name: string;
                slug: string;
                logo?: string | null | undefined;
                metadata?: any;
                createdAt: Date;
                tradingName: string;
                legalForm: string;
                legalName: string;
                charityNumber?: string | undefined;
                taxRef?: string | undefined;
                companyNumber?: string | undefined;
                companyName?: string | undefined;
                idType: string;
                identification: string;
                trial?: boolean | undefined;
                trialStart?: Date | undefined;
                orgPlan?: string | undefined;
            };
        };
        $ERROR_CODES: {
            YOU_ARE_NOT_ALLOWED_TO_CREATE_A_NEW_ORGANIZATION: import("better-auth").RawError<"YOU_ARE_NOT_ALLOWED_TO_CREATE_A_NEW_ORGANIZATION">;
            YOU_HAVE_REACHED_THE_MAXIMUM_NUMBER_OF_ORGANIZATIONS: import("better-auth").RawError<"YOU_HAVE_REACHED_THE_MAXIMUM_NUMBER_OF_ORGANIZATIONS">;
            ORGANIZATION_ALREADY_EXISTS: import("better-auth").RawError<"ORGANIZATION_ALREADY_EXISTS">;
            ORGANIZATION_SLUG_ALREADY_TAKEN: import("better-auth").RawError<"ORGANIZATION_SLUG_ALREADY_TAKEN">;
            ORGANIZATION_NOT_FOUND: import("better-auth").RawError<"ORGANIZATION_NOT_FOUND">;
            USER_IS_NOT_A_MEMBER_OF_THE_ORGANIZATION: import("better-auth").RawError<"USER_IS_NOT_A_MEMBER_OF_THE_ORGANIZATION">;
            YOU_ARE_NOT_ALLOWED_TO_UPDATE_THIS_ORGANIZATION: import("better-auth").RawError<"YOU_ARE_NOT_ALLOWED_TO_UPDATE_THIS_ORGANIZATION">;
            YOU_ARE_NOT_ALLOWED_TO_DELETE_THIS_ORGANIZATION: import("better-auth").RawError<"YOU_ARE_NOT_ALLOWED_TO_DELETE_THIS_ORGANIZATION">;
            NO_ACTIVE_ORGANIZATION: import("better-auth").RawError<"NO_ACTIVE_ORGANIZATION">;
            USER_IS_ALREADY_A_MEMBER_OF_THIS_ORGANIZATION: import("better-auth").RawError<"USER_IS_ALREADY_A_MEMBER_OF_THIS_ORGANIZATION">;
            MEMBER_NOT_FOUND: import("better-auth").RawError<"MEMBER_NOT_FOUND">;
            ROLE_NOT_FOUND: import("better-auth").RawError<"ROLE_NOT_FOUND">;
            YOU_ARE_NOT_ALLOWED_TO_CREATE_A_NEW_TEAM: import("better-auth").RawError<"YOU_ARE_NOT_ALLOWED_TO_CREATE_A_NEW_TEAM">;
            TEAM_ALREADY_EXISTS: import("better-auth").RawError<"TEAM_ALREADY_EXISTS">;
            TEAM_NOT_FOUND: import("better-auth").RawError<"TEAM_NOT_FOUND">;
            YOU_CANNOT_LEAVE_THE_ORGANIZATION_AS_THE_ONLY_OWNER: import("better-auth").RawError<"YOU_CANNOT_LEAVE_THE_ORGANIZATION_AS_THE_ONLY_OWNER">;
            YOU_CANNOT_LEAVE_THE_ORGANIZATION_WITHOUT_AN_OWNER: import("better-auth").RawError<"YOU_CANNOT_LEAVE_THE_ORGANIZATION_WITHOUT_AN_OWNER">;
            YOU_ARE_NOT_ALLOWED_TO_DELETE_THIS_MEMBER: import("better-auth").RawError<"YOU_ARE_NOT_ALLOWED_TO_DELETE_THIS_MEMBER">;
            YOU_ARE_NOT_ALLOWED_TO_INVITE_USERS_TO_THIS_ORGANIZATION: import("better-auth").RawError<"YOU_ARE_NOT_ALLOWED_TO_INVITE_USERS_TO_THIS_ORGANIZATION">;
            USER_IS_ALREADY_INVITED_TO_THIS_ORGANIZATION: import("better-auth").RawError<"USER_IS_ALREADY_INVITED_TO_THIS_ORGANIZATION">;
            INVITATION_NOT_FOUND: import("better-auth").RawError<"INVITATION_NOT_FOUND">;
            YOU_ARE_NOT_THE_RECIPIENT_OF_THE_INVITATION: import("better-auth").RawError<"YOU_ARE_NOT_THE_RECIPIENT_OF_THE_INVITATION">;
            EMAIL_VERIFICATION_REQUIRED_BEFORE_ACCEPTING_OR_REJECTING_INVITATION: import("better-auth").RawError<"EMAIL_VERIFICATION_REQUIRED_BEFORE_ACCEPTING_OR_REJECTING_INVITATION">;
            EMAIL_VERIFICATION_REQUIRED_FOR_INVITATION: import("better-auth").RawError<"EMAIL_VERIFICATION_REQUIRED_FOR_INVITATION">;
            YOU_ARE_NOT_ALLOWED_TO_CANCEL_THIS_INVITATION: import("better-auth").RawError<"YOU_ARE_NOT_ALLOWED_TO_CANCEL_THIS_INVITATION">;
            YOU_ARE_NOT_ALLOWED_TO_LIST_INVITATIONS: import("better-auth").RawError<"YOU_ARE_NOT_ALLOWED_TO_LIST_INVITATIONS">;
            INVITER_IS_NO_LONGER_A_MEMBER_OF_THE_ORGANIZATION: import("better-auth").RawError<"INVITER_IS_NO_LONGER_A_MEMBER_OF_THE_ORGANIZATION">;
            YOU_ARE_NOT_ALLOWED_TO_INVITE_USER_WITH_THIS_ROLE: import("better-auth").RawError<"YOU_ARE_NOT_ALLOWED_TO_INVITE_USER_WITH_THIS_ROLE">;
            FAILED_TO_RETRIEVE_INVITATION: import("better-auth").RawError<"FAILED_TO_RETRIEVE_INVITATION">;
            YOU_HAVE_REACHED_THE_MAXIMUM_NUMBER_OF_TEAMS: import("better-auth").RawError<"YOU_HAVE_REACHED_THE_MAXIMUM_NUMBER_OF_TEAMS">;
            UNABLE_TO_REMOVE_LAST_TEAM: import("better-auth").RawError<"UNABLE_TO_REMOVE_LAST_TEAM">;
            YOU_ARE_NOT_ALLOWED_TO_UPDATE_THIS_MEMBER: import("better-auth").RawError<"YOU_ARE_NOT_ALLOWED_TO_UPDATE_THIS_MEMBER">;
            ORGANIZATION_MEMBERSHIP_LIMIT_REACHED: import("better-auth").RawError<"ORGANIZATION_MEMBERSHIP_LIMIT_REACHED">;
            YOU_ARE_NOT_ALLOWED_TO_CREATE_TEAMS_IN_THIS_ORGANIZATION: import("better-auth").RawError<"YOU_ARE_NOT_ALLOWED_TO_CREATE_TEAMS_IN_THIS_ORGANIZATION">;
            YOU_ARE_NOT_ALLOWED_TO_DELETE_TEAMS_IN_THIS_ORGANIZATION: import("better-auth").RawError<"YOU_ARE_NOT_ALLOWED_TO_DELETE_TEAMS_IN_THIS_ORGANIZATION">;
            YOU_ARE_NOT_ALLOWED_TO_UPDATE_THIS_TEAM: import("better-auth").RawError<"YOU_ARE_NOT_ALLOWED_TO_UPDATE_THIS_TEAM">;
            YOU_ARE_NOT_ALLOWED_TO_DELETE_THIS_TEAM: import("better-auth").RawError<"YOU_ARE_NOT_ALLOWED_TO_DELETE_THIS_TEAM">;
            INVITATION_LIMIT_REACHED: import("better-auth").RawError<"INVITATION_LIMIT_REACHED">;
            TEAM_MEMBER_LIMIT_REACHED: import("better-auth").RawError<"TEAM_MEMBER_LIMIT_REACHED">;
            USER_IS_NOT_A_MEMBER_OF_THE_TEAM: import("better-auth").RawError<"USER_IS_NOT_A_MEMBER_OF_THE_TEAM">;
            YOU_CAN_NOT_ACCESS_THE_MEMBERS_OF_THIS_TEAM: import("better-auth").RawError<"YOU_CAN_NOT_ACCESS_THE_MEMBERS_OF_THIS_TEAM">;
            YOU_DO_NOT_HAVE_AN_ACTIVE_TEAM: import("better-auth").RawError<"YOU_DO_NOT_HAVE_AN_ACTIVE_TEAM">;
            YOU_ARE_NOT_ALLOWED_TO_CREATE_A_NEW_TEAM_MEMBER: import("better-auth").RawError<"YOU_ARE_NOT_ALLOWED_TO_CREATE_A_NEW_TEAM_MEMBER">;
            YOU_ARE_NOT_ALLOWED_TO_REMOVE_A_TEAM_MEMBER: import("better-auth").RawError<"YOU_ARE_NOT_ALLOWED_TO_REMOVE_A_TEAM_MEMBER">;
            YOU_ARE_NOT_ALLOWED_TO_ACCESS_THIS_ORGANIZATION: import("better-auth").RawError<"YOU_ARE_NOT_ALLOWED_TO_ACCESS_THIS_ORGANIZATION">;
            YOU_ARE_NOT_A_MEMBER_OF_THIS_ORGANIZATION: import("better-auth").RawError<"YOU_ARE_NOT_A_MEMBER_OF_THIS_ORGANIZATION">;
            MISSING_AC_INSTANCE: import("better-auth").RawError<"MISSING_AC_INSTANCE">;
            YOU_MUST_BE_IN_AN_ORGANIZATION_TO_CREATE_A_ROLE: import("better-auth").RawError<"YOU_MUST_BE_IN_AN_ORGANIZATION_TO_CREATE_A_ROLE">;
            YOU_ARE_NOT_ALLOWED_TO_CREATE_A_ROLE: import("better-auth").RawError<"YOU_ARE_NOT_ALLOWED_TO_CREATE_A_ROLE">;
            YOU_ARE_NOT_ALLOWED_TO_UPDATE_A_ROLE: import("better-auth").RawError<"YOU_ARE_NOT_ALLOWED_TO_UPDATE_A_ROLE">;
            YOU_ARE_NOT_ALLOWED_TO_DELETE_A_ROLE: import("better-auth").RawError<"YOU_ARE_NOT_ALLOWED_TO_DELETE_A_ROLE">;
            YOU_ARE_NOT_ALLOWED_TO_READ_A_ROLE: import("better-auth").RawError<"YOU_ARE_NOT_ALLOWED_TO_READ_A_ROLE">;
            YOU_ARE_NOT_ALLOWED_TO_LIST_A_ROLE: import("better-auth").RawError<"YOU_ARE_NOT_ALLOWED_TO_LIST_A_ROLE">;
            YOU_ARE_NOT_ALLOWED_TO_GET_A_ROLE: import("better-auth").RawError<"YOU_ARE_NOT_ALLOWED_TO_GET_A_ROLE">;
            TOO_MANY_ROLES: import("better-auth").RawError<"TOO_MANY_ROLES">;
            INVALID_RESOURCE: import("better-auth").RawError<"INVALID_RESOURCE">;
            ROLE_NAME_IS_ALREADY_TAKEN: import("better-auth").RawError<"ROLE_NAME_IS_ALREADY_TAKEN">;
            INVALID_ROLE_NAME: import("better-auth").RawError<"INVALID_ROLE_NAME">;
            CANNOT_DELETE_A_PRE_DEFINED_ROLE: import("better-auth").RawError<"CANNOT_DELETE_A_PRE_DEFINED_ROLE">;
            ROLE_IS_ASSIGNED_TO_MEMBERS: import("better-auth").RawError<"ROLE_IS_ASSIGNED_TO_MEMBERS">;
            INVALID_TEAM_ID: import("better-auth").RawError<"INVALID_TEAM_ID">;
        };
        options: NoInfer<{
            ac: {
                newRole<const TRoleStatements extends import("better-auth/plugins").Statements>(statements: import("better-auth/plugins").RoleInput<{
                    readonly organization: readonly ["update", "delete"];
                    readonly member: readonly ["create", "update", "delete"];
                    readonly invitation: readonly ["create", "cancel"];
                    readonly team: readonly ["create", "update", "delete"];
                    readonly ac: readonly ["create", "read", "update", "delete"];
                    readonly fund: readonly ['create', 'update', 'display'];
                    readonly glPostall: readonly ['create_all', 'update_all', 'display_all'];
                    readonly adminAc: readonly ['send-invitation', 'assignTeam'];
                }, TRoleStatements>): import("better-auth/plugins").Role<import("better-auth/plugins").ExactRoleStatements<TRoleStatements>, {
                    readonly organization: readonly ["update", "delete"];
                    readonly member: readonly ["create", "update", "delete"];
                    readonly invitation: readonly ["create", "cancel"];
                    readonly team: readonly ["create", "update", "delete"];
                    readonly ac: readonly ["create", "read", "update", "delete"];
                    readonly fund: readonly ['create', 'update', 'display'];
                    readonly glPostall: readonly ['create_all', 'update_all', 'display_all'];
                    readonly adminAc: readonly ['send-invitation', 'assignTeam'];
                }>;
                statements: {
                    readonly organization: readonly ["update", "delete"];
                    readonly member: readonly ["create", "update", "delete"];
                    readonly invitation: readonly ["create", "cancel"];
                    readonly team: readonly ["create", "update", "delete"];
                    readonly ac: readonly ["create", "read", "update", "delete"];
                    readonly fund: readonly ['create', 'update', 'display'];
                    readonly glPostall: readonly ['create_all', 'update_all', 'display_all'];
                    readonly adminAc: readonly ['send-invitation', 'assignTeam'];
                };
            };
            roles: {
                owner: import("better-auth/plugins").Role<import("better-auth/plugins").ExactRoleStatements<{
                    readonly organization: readonly ["update", "delete"];
                    readonly member: readonly ["create", "update", "delete"];
                    readonly invitation: readonly ["create", "cancel"];
                    readonly team: readonly ["create", "update", "delete"];
                    readonly ac: readonly ["create", "read", "update", "delete"];
                    readonly fund: ["create", "update", "display"];
                    readonly glPostall: ["create_all", "update_all", "display_all"];
                }>, {
                    readonly organization: readonly ["update", "delete"];
                    readonly member: readonly ["create", "update", "delete"];
                    readonly invitation: readonly ["create", "cancel"];
                    readonly team: readonly ["create", "update", "delete"];
                    readonly ac: readonly ["create", "read", "update", "delete"];
                    readonly fund: readonly ['create', 'update', 'display'];
                    readonly glPostall: readonly ['create_all', 'update_all', 'display_all'];
                    readonly adminAc: readonly ['send-invitation', 'assignTeam'];
                }>;
                tenantAdmin: import("better-auth/plugins").Role<import("better-auth/plugins").ExactRoleStatements<{
                    readonly organization: readonly ["update"];
                    readonly invitation: readonly ["create", "cancel"];
                    readonly member: readonly ["create", "update", "delete"];
                    readonly team: readonly ["create", "update", "delete"];
                    readonly ac: readonly ["create", "read", "update", "delete"];
                    readonly fund: ["create", "update", "display"];
                    readonly glPostall: ["create_all", "update_all", "display_all"];
                }>, {
                    readonly organization: readonly ["update", "delete"];
                    readonly member: readonly ["create", "update", "delete"];
                    readonly invitation: readonly ["create", "cancel"];
                    readonly team: readonly ["create", "update", "delete"];
                    readonly ac: readonly ["create", "read", "update", "delete"];
                    readonly fund: readonly ['create', 'update', 'display'];
                    readonly glPostall: readonly ['create_all', 'update_all', 'display_all'];
                    readonly adminAc: readonly ['send-invitation', 'assignTeam'];
                }>;
                fundManager: import("better-auth/plugins").Role<import("better-auth/plugins").ExactRoleStatements<{
                    readonly fund: ["create", "update", "display"];
                }>, {
                    readonly organization: readonly ["update", "delete"];
                    readonly member: readonly ["create", "update", "delete"];
                    readonly invitation: readonly ["create", "cancel"];
                    readonly team: readonly ["create", "update", "delete"];
                    readonly ac: readonly ["create", "read", "update", "delete"];
                    readonly fund: readonly ['create', 'update', 'display'];
                    readonly glPostall: readonly ['create_all', 'update_all', 'display_all'];
                    readonly adminAc: readonly ['send-invitation', 'assignTeam'];
                }>;
                glPoster: import("better-auth/plugins").Role<import("better-auth/plugins").ExactRoleStatements<{
                    readonly glPostall: ["create_all", "update_all", "display_all"];
                }>, {
                    readonly organization: readonly ["update", "delete"];
                    readonly member: readonly ["create", "update", "delete"];
                    readonly invitation: readonly ["create", "cancel"];
                    readonly team: readonly ["create", "update", "delete"];
                    readonly ac: readonly ["create", "read", "update", "delete"];
                    readonly fund: readonly ['create', 'update', 'display'];
                    readonly glPostall: readonly ['create_all', 'update_all', 'display_all'];
                    readonly adminAc: readonly ['send-invitation', 'assignTeam'];
                }>;
            };
            teams: {
                enabled: true;
                maximumTeams: number;
                allowRemovingAllTeams: true;
            };
            schema: {
                organization: {
                    additionalFields: {
                        tradingName: {
                            type: "string";
                            input: true;
                            required: true;
                        };
                        legalForm: {
                            type: "string";
                            input: true;
                            required: true;
                        };
                        legalName: {
                            type: "string";
                            input: true;
                            required: true;
                        };
                        charityNumber: {
                            type: "string";
                            input: true;
                            required: false;
                        };
                        taxRef: {
                            type: "string";
                            input: true;
                            required: false;
                        };
                        companyNumber: {
                            type: "string";
                            input: true;
                            required: false;
                        };
                        companyName: {
                            type: "string";
                            input: true;
                            required: false;
                        };
                        idType: {
                            type: "string";
                            input: true;
                            required: true;
                        };
                        identification: {
                            type: "string";
                            input: true;
                            required: true;
                        };
                        trial: {
                            type: "boolean";
                            input: true;
                            required: false;
                        };
                        trialStart: {
                            type: "date";
                            input: false;
                            required: false;
                        };
                        orgPlan: {
                            type: "string";
                            input: true;
                            required: false;
                        };
                    };
                };
            };
            sendInvitationEmail(): Promise<void>;
            organizationLimit: number;
        }>;
    }, {
        id: "last-login-method";
        version: string;
        init(ctx: import("better-auth").AuthContext): {
            options: {
                databaseHooks: {
                    user: {
                        create: {
                            before(user: {
                                id: string;
                                createdAt: Date;
                                updatedAt: Date;
                                email: string;
                                emailVerified: boolean;
                                name: string;
                                image?: string | null | undefined;
                            } & Record<string, unknown>, context: import("better-auth").GenericEndpointContext | null): Promise<{
                                data: {
                                    lastLoginMethod: string;
                                    id: string;
                                    createdAt: Date;
                                    updatedAt: Date;
                                    email: string;
                                    emailVerified: boolean;
                                    name: string;
                                    image?: string | null | undefined;
                                };
                            } | undefined>;
                        };
                    };
                    session: {
                        create: {
                            after(session: {
                                id: string;
                                createdAt: Date;
                                updatedAt: Date;
                                userId: string;
                                expiresAt: Date;
                                token: string;
                                ipAddress?: string | null | undefined;
                                userAgent?: string | null | undefined;
                            } & Record<string, unknown>, context: import("better-auth").GenericEndpointContext | null): Promise<void>;
                        };
                    };
                };
            };
        };
        hooks: {
            after: {
                matcher(): true;
                handler: import("better-auth").Middleware<import("better-auth").MiddlewareOptions, (inputContext: import("better-auth").MiddlewareInputContext<import("better-auth").MiddlewareOptions>) => Promise<void>>;
            }[];
        };
        schema: {
            user: {
                fields: {
                    lastLoginMethod: {
                        type: "string";
                        required: false;
                        input: false;
                    };
                };
            };
        };
        options: NoInfer<{
            storeInDatabase: true;
        }>;
    }, {
        id: "bearer";
        version: string;
        hooks: {
            before: {
                matcher(context: import("better-auth").HookEndpointContext): boolean;
                handler: import("better-auth").Middleware<import("better-auth").MiddlewareOptions, (inputContext: import("better-auth").MiddlewareInputContext<import("better-auth").MiddlewareOptions>) => Promise<{
                    context: {
                        headers: Headers;
                    };
                } | undefined>>;
            }[];
            after: {
                matcher(context: import("better-auth").HookEndpointContext): true;
                handler: import("better-auth").Middleware<import("better-auth").MiddlewareOptions, (inputContext: import("better-auth").MiddlewareInputContext<import("better-auth").MiddlewareOptions>) => Promise<void>>;
            }[];
        };
        options: import("better-auth/plugins").BearerOptions | undefined;
    }, {
        id: "admin";
        version: string;
        init(authContext: import("better-auth").AuthContext): {
            options: {
                databaseHooks: {
                    user: {
                        create: {
                            before(user: {
                                id: string;
                                createdAt: Date;
                                updatedAt: Date;
                                email: string;
                                emailVerified: boolean;
                                name: string;
                                image?: string | null | undefined;
                            } & Record<string, unknown>): Promise<{
                                data: {
                                    id: string;
                                    createdAt: Date;
                                    updatedAt: Date;
                                    email: string;
                                    emailVerified: boolean;
                                    name: string;
                                    image?: string | null | undefined;
                                    role: string;
                                };
                            }>;
                        };
                    };
                    session: {
                        create: {
                            before(session: {
                                id: string;
                                createdAt: Date;
                                updatedAt: Date;
                                userId: string;
                                expiresAt: Date;
                                token: string;
                                ipAddress?: string | null | undefined;
                                userAgent?: string | null | undefined;
                            } & Record<string, unknown>, ctx: import("better-auth").GenericEndpointContext | null): Promise<void>;
                        };
                    };
                };
            };
        };
        hooks: {
            after: {
                matcher(context: import("better-auth").HookEndpointContext): boolean;
                handler: import("better-auth").Middleware<import("better-auth").MiddlewareOptions, (inputContext: import("better-auth").MiddlewareInputContext<import("better-auth").MiddlewareOptions>) => Promise<import("better-auth/plugins").SessionWithImpersonatedBy[] | undefined>>;
            }[];
        };
        endpoints: {
            setRole: import("better-auth").StrictEndpoint<"/admin/set-role", {
                method: "POST";
                body: import("better-auth").ZodObject<{
                    userId: import("better-auth").ZodCoercedString<unknown>;
                    role: import("better-auth").ZodUnion<readonly [import("better-auth").ZodString, import("better-auth").ZodArray<import("better-auth").ZodString>]>;
                }, import("zod/v4/core").$strip>;
                requireHeaders: true;
                use: import("better-auth").Middleware<import("better-auth").MiddlewareOptions, (inputContext: import("better-auth").MiddlewareInputContext<import("better-auth").MiddlewareOptions>) => Promise<{
                    session: {
                        user: import("better-auth/plugins").UserWithRole;
                        session: {
                            id: string;
                            createdAt: Date;
                            updatedAt: Date;
                            userId: string;
                            expiresAt: Date;
                            token: string;
                            ipAddress?: string | null | undefined;
                            userAgent?: string | null | undefined;
                        };
                    };
                }>>[];
                metadata: {
                    openapi: {
                        operationId: string;
                        summary: string;
                        description: string;
                        responses: {
                            200: {
                                description: string;
                                content: {
                                    "application/json": {
                                        schema: {
                                            type: "object";
                                            properties: {
                                                user: {
                                                    $ref: string;
                                                };
                                            };
                                        };
                                    };
                                };
                            };
                        };
                    };
                    $Infer: {
                        body: {
                            userId: string;
                            role: "admin" | "user" | ("admin" | "user")[];
                        };
                    };
                };
            }, {
                user: import("better-auth/plugins").UserWithRole;
            }>;
            getUser: import("better-auth").StrictEndpoint<"/admin/get-user", {
                method: "GET";
                query: import("better-auth").ZodObject<{
                    id: import("better-auth").ZodString;
                }, import("zod/v4/core").$strip>;
                use: import("better-auth").Middleware<import("better-auth").MiddlewareOptions, (inputContext: import("better-auth").MiddlewareInputContext<import("better-auth").MiddlewareOptions>) => Promise<{
                    session: {
                        user: import("better-auth/plugins").UserWithRole;
                        session: {
                            id: string;
                            createdAt: Date;
                            updatedAt: Date;
                            userId: string;
                            expiresAt: Date;
                            token: string;
                            ipAddress?: string | null | undefined;
                            userAgent?: string | null | undefined;
                        };
                    };
                }>>[];
                metadata: {
                    openapi: {
                        operationId: string;
                        summary: string;
                        description: string;
                        responses: {
                            200: {
                                description: string;
                                content: {
                                    "application/json": {
                                        schema: {
                                            type: "object";
                                            properties: {
                                                user: {
                                                    $ref: string;
                                                };
                                            };
                                        };
                                    };
                                };
                            };
                        };
                    };
                };
            }, import("better-auth/plugins").UserWithRole>;
            createUser: import("better-auth").StrictEndpoint<"/admin/create-user", {
                method: "POST";
                body: import("better-auth").ZodObject<{
                    email: import("better-auth").ZodString;
                    password: import("better-auth").ZodOptional<import("better-auth").ZodString>;
                    name: import("better-auth").ZodString;
                    role: import("better-auth").ZodOptional<import("better-auth").ZodUnion<readonly [import("better-auth").ZodString, import("better-auth").ZodArray<import("better-auth").ZodString>]>>;
                    data: import("better-auth").ZodOptional<import("better-auth").ZodRecord<import("better-auth").ZodString, import("better-auth").ZodAny>>;
                }, import("zod/v4/core").$strip>;
                metadata: {
                    openapi: {
                        operationId: string;
                        summary: string;
                        description: string;
                        responses: {
                            200: {
                                description: string;
                                content: {
                                    "application/json": {
                                        schema: {
                                            type: "object";
                                            properties: {
                                                user: {
                                                    $ref: string;
                                                };
                                            };
                                        };
                                    };
                                };
                            };
                        };
                    };
                    $Infer: {
                        body: {
                            email: string;
                            password?: string | undefined;
                            name: string;
                            role?: "admin" | "user" | ("admin" | "user")[] | undefined;
                            data?: Record<string, any> | undefined;
                        };
                    };
                };
            }, {
                user: import("better-auth/plugins").UserWithRole;
            }>;
            adminUpdateUser: import("better-auth").StrictEndpoint<"/admin/update-user", {
                method: "POST";
                body: import("better-auth").ZodObject<{
                    userId: import("better-auth").ZodCoercedString<unknown>;
                    data: import("better-auth").ZodRecord<import("better-auth").ZodAny, import("better-auth").ZodAny>;
                }, import("zod/v4/core").$strip>;
                use: import("better-auth").Middleware<import("better-auth").MiddlewareOptions, (inputContext: import("better-auth").MiddlewareInputContext<import("better-auth").MiddlewareOptions>) => Promise<{
                    session: {
                        user: import("better-auth/plugins").UserWithRole;
                        session: {
                            id: string;
                            createdAt: Date;
                            updatedAt: Date;
                            userId: string;
                            expiresAt: Date;
                            token: string;
                            ipAddress?: string | null | undefined;
                            userAgent?: string | null | undefined;
                        };
                    };
                }>>[];
                metadata: {
                    openapi: {
                        operationId: string;
                        summary: string;
                        description: string;
                        responses: {
                            200: {
                                description: string;
                                content: {
                                    "application/json": {
                                        schema: {
                                            type: "object";
                                            properties: {
                                                user: {
                                                    $ref: string;
                                                };
                                            };
                                        };
                                    };
                                };
                            };
                        };
                    };
                };
            }, import("better-auth/plugins").UserWithRole>;
            listUsers: import("better-auth").StrictEndpoint<"/admin/list-users", {
                method: "GET";
                use: import("better-auth").Middleware<import("better-auth").MiddlewareOptions, (inputContext: import("better-auth").MiddlewareInputContext<import("better-auth").MiddlewareOptions>) => Promise<{
                    session: {
                        user: import("better-auth/plugins").UserWithRole;
                        session: {
                            id: string;
                            createdAt: Date;
                            updatedAt: Date;
                            userId: string;
                            expiresAt: Date;
                            token: string;
                            ipAddress?: string | null | undefined;
                            userAgent?: string | null | undefined;
                        };
                    };
                }>>[];
                query: import("better-auth").ZodObject<{
                    searchValue: import("better-auth").ZodOptional<import("better-auth").ZodString>;
                    searchField: import("better-auth").ZodOptional<import("better-auth").ZodEnum<{
                        email: "email";
                        name: "name";
                    }>>;
                    searchOperator: import("better-auth").ZodOptional<import("better-auth").ZodEnum<{
                        contains: "contains";
                        starts_with: "starts_with";
                        ends_with: "ends_with";
                    }>>;
                    limit: import("better-auth").ZodOptional<import("better-auth").ZodUnion<[import("better-auth").ZodString, import("better-auth").ZodNumber]>>;
                    offset: import("better-auth").ZodOptional<import("better-auth").ZodUnion<[import("better-auth").ZodString, import("better-auth").ZodNumber]>>;
                    sortBy: import("better-auth").ZodOptional<import("better-auth").ZodString>;
                    sortDirection: import("better-auth").ZodOptional<import("better-auth").ZodEnum<{
                        asc: "asc";
                        desc: "desc";
                    }>>;
                    filterField: import("better-auth").ZodOptional<import("better-auth").ZodString>;
                    filterValue: import("better-auth").ZodOptional<import("better-auth").ZodUnion<[import("better-auth").ZodUnion<[import("better-auth").ZodUnion<[import("better-auth").ZodUnion<[import("better-auth").ZodString, import("better-auth").ZodNumber]>, import("better-auth").ZodBoolean]>, import("better-auth").ZodArray<import("better-auth").ZodString>]>, import("better-auth").ZodArray<import("better-auth").ZodNumber>]>>;
                    filterOperator: import("better-auth").ZodOptional<import("better-auth").ZodEnum<{
                        in: "in";
                        lte: "lte";
                        eq: "eq";
                        ne: "ne";
                        lt: "lt";
                        gt: "gt";
                        gte: "gte";
                        not_in: "not_in";
                        contains: "contains";
                        starts_with: "starts_with";
                        ends_with: "ends_with";
                    }>>;
                }, import("zod/v4/core").$strip>;
                metadata: {
                    openapi: {
                        operationId: string;
                        summary: string;
                        description: string;
                        responses: {
                            200: {
                                description: string;
                                content: {
                                    "application/json": {
                                        schema: {
                                            type: "object";
                                            properties: {
                                                users: {
                                                    type: string;
                                                    items: {
                                                        $ref: string;
                                                    };
                                                };
                                                total: {
                                                    type: string;
                                                };
                                                limit: {
                                                    type: string;
                                                };
                                                offset: {
                                                    type: string;
                                                };
                                            };
                                            required: string[];
                                        };
                                    };
                                };
                            };
                        };
                    };
                };
            }, {
                users: import("better-auth/plugins").UserWithRole[];
                total: number;
            }>;
            listUserSessions: import("better-auth").StrictEndpoint<"/admin/list-user-sessions", {
                method: "POST";
                use: import("better-auth").Middleware<import("better-auth").MiddlewareOptions, (inputContext: import("better-auth").MiddlewareInputContext<import("better-auth").MiddlewareOptions>) => Promise<{
                    session: {
                        user: import("better-auth/plugins").UserWithRole;
                        session: {
                            id: string;
                            createdAt: Date;
                            updatedAt: Date;
                            userId: string;
                            expiresAt: Date;
                            token: string;
                            ipAddress?: string | null | undefined;
                            userAgent?: string | null | undefined;
                        };
                    };
                }>>[];
                body: import("better-auth").ZodObject<{
                    userId: import("better-auth").ZodCoercedString<unknown>;
                }, import("zod/v4/core").$strip>;
                metadata: {
                    openapi: {
                        operationId: string;
                        summary: string;
                        description: string;
                        responses: {
                            200: {
                                description: string;
                                content: {
                                    "application/json": {
                                        schema: {
                                            type: "object";
                                            properties: {
                                                sessions: {
                                                    type: string;
                                                    items: {
                                                        $ref: string;
                                                    };
                                                };
                                            };
                                        };
                                    };
                                };
                            };
                        };
                    };
                };
            }, {
                sessions: import("better-auth/plugins").SessionWithImpersonatedBy[];
            }>;
            unbanUser: import("better-auth").StrictEndpoint<"/admin/unban-user", {
                method: "POST";
                body: import("better-auth").ZodObject<{
                    userId: import("better-auth").ZodCoercedString<unknown>;
                }, import("zod/v4/core").$strip>;
                use: import("better-auth").Middleware<import("better-auth").MiddlewareOptions, (inputContext: import("better-auth").MiddlewareInputContext<import("better-auth").MiddlewareOptions>) => Promise<{
                    session: {
                        user: import("better-auth/plugins").UserWithRole;
                        session: {
                            id: string;
                            createdAt: Date;
                            updatedAt: Date;
                            userId: string;
                            expiresAt: Date;
                            token: string;
                            ipAddress?: string | null | undefined;
                            userAgent?: string | null | undefined;
                        };
                    };
                }>>[];
                metadata: {
                    openapi: {
                        operationId: string;
                        summary: string;
                        description: string;
                        responses: {
                            200: {
                                description: string;
                                content: {
                                    "application/json": {
                                        schema: {
                                            type: "object";
                                            properties: {
                                                user: {
                                                    $ref: string;
                                                };
                                            };
                                        };
                                    };
                                };
                            };
                        };
                    };
                };
            }, {
                user: import("better-auth/plugins").UserWithRole;
            }>;
            banUser: import("better-auth").StrictEndpoint<"/admin/ban-user", {
                method: "POST";
                body: import("better-auth").ZodObject<{
                    userId: import("better-auth").ZodCoercedString<unknown>;
                    banReason: import("better-auth").ZodOptional<import("better-auth").ZodString>;
                    banExpiresIn: import("better-auth").ZodOptional<import("better-auth").ZodNumber>;
                }, import("zod/v4/core").$strip>;
                use: import("better-auth").Middleware<import("better-auth").MiddlewareOptions, (inputContext: import("better-auth").MiddlewareInputContext<import("better-auth").MiddlewareOptions>) => Promise<{
                    session: {
                        user: import("better-auth/plugins").UserWithRole;
                        session: {
                            id: string;
                            createdAt: Date;
                            updatedAt: Date;
                            userId: string;
                            expiresAt: Date;
                            token: string;
                            ipAddress?: string | null | undefined;
                            userAgent?: string | null | undefined;
                        };
                    };
                }>>[];
                metadata: {
                    openapi: {
                        operationId: string;
                        summary: string;
                        description: string;
                        responses: {
                            200: {
                                description: string;
                                content: {
                                    "application/json": {
                                        schema: {
                                            type: "object";
                                            properties: {
                                                user: {
                                                    $ref: string;
                                                };
                                            };
                                        };
                                    };
                                };
                            };
                        };
                    };
                };
            }, {
                user: import("better-auth/plugins").UserWithRole;
            }>;
            impersonateUser: import("better-auth").StrictEndpoint<"/admin/impersonate-user", {
                method: "POST";
                body: import("better-auth").ZodObject<{
                    userId: import("better-auth").ZodCoercedString<unknown>;
                }, import("zod/v4/core").$strip>;
                use: import("better-auth").Middleware<import("better-auth").MiddlewareOptions, (inputContext: import("better-auth").MiddlewareInputContext<import("better-auth").MiddlewareOptions>) => Promise<{
                    session: {
                        user: import("better-auth/plugins").UserWithRole;
                        session: {
                            id: string;
                            createdAt: Date;
                            updatedAt: Date;
                            userId: string;
                            expiresAt: Date;
                            token: string;
                            ipAddress?: string | null | undefined;
                            userAgent?: string | null | undefined;
                        };
                    };
                }>>[];
                metadata: {
                    openapi: {
                        operationId: string;
                        summary: string;
                        description: string;
                        responses: {
                            200: {
                                description: string;
                                content: {
                                    "application/json": {
                                        schema: {
                                            type: "object";
                                            properties: {
                                                session: {
                                                    $ref: string;
                                                };
                                                user: {
                                                    $ref: string;
                                                };
                                            };
                                        };
                                    };
                                };
                            };
                        };
                    };
                };
            }, {
                session: {
                    id: string;
                    createdAt: Date;
                    updatedAt: Date;
                    userId: string;
                    expiresAt: Date;
                    token: string;
                    ipAddress?: string | null | undefined;
                    userAgent?: string | null | undefined;
                };
                user: import("better-auth/plugins").UserWithRole;
            }>;
            stopImpersonating: import("better-auth").StrictEndpoint<"/admin/stop-impersonating", {
                method: "POST";
                requireHeaders: true;
            }, {
                session: {
                    id: string;
                    createdAt: Date;
                    updatedAt: Date;
                    userId: string;
                    expiresAt: Date;
                    token: string;
                    ipAddress?: string | null | undefined;
                    userAgent?: string | null | undefined;
                } & Record<string, any>;
                user: {
                    id: string;
                    createdAt: Date;
                    updatedAt: Date;
                    email: string;
                    emailVerified: boolean;
                    name: string;
                    image?: string | null | undefined;
                } & Record<string, any>;
            }>;
            revokeUserSession: import("better-auth").StrictEndpoint<"/admin/revoke-user-session", {
                method: "POST";
                body: import("better-auth").ZodObject<{
                    sessionToken: import("better-auth").ZodString;
                }, import("zod/v4/core").$strip>;
                use: import("better-auth").Middleware<import("better-auth").MiddlewareOptions, (inputContext: import("better-auth").MiddlewareInputContext<import("better-auth").MiddlewareOptions>) => Promise<{
                    session: {
                        user: import("better-auth/plugins").UserWithRole;
                        session: {
                            id: string;
                            createdAt: Date;
                            updatedAt: Date;
                            userId: string;
                            expiresAt: Date;
                            token: string;
                            ipAddress?: string | null | undefined;
                            userAgent?: string | null | undefined;
                        };
                    };
                }>>[];
                metadata: {
                    openapi: {
                        operationId: string;
                        summary: string;
                        description: string;
                        responses: {
                            200: {
                                description: string;
                                content: {
                                    "application/json": {
                                        schema: {
                                            type: "object";
                                            properties: {
                                                success: {
                                                    type: string;
                                                };
                                            };
                                        };
                                    };
                                };
                            };
                        };
                    };
                };
            }, {
                success: boolean;
            }>;
            revokeUserSessions: import("better-auth").StrictEndpoint<"/admin/revoke-user-sessions", {
                method: "POST";
                body: import("better-auth").ZodObject<{
                    userId: import("better-auth").ZodCoercedString<unknown>;
                }, import("zod/v4/core").$strip>;
                use: import("better-auth").Middleware<import("better-auth").MiddlewareOptions, (inputContext: import("better-auth").MiddlewareInputContext<import("better-auth").MiddlewareOptions>) => Promise<{
                    session: {
                        user: import("better-auth/plugins").UserWithRole;
                        session: {
                            id: string;
                            createdAt: Date;
                            updatedAt: Date;
                            userId: string;
                            expiresAt: Date;
                            token: string;
                            ipAddress?: string | null | undefined;
                            userAgent?: string | null | undefined;
                        };
                    };
                }>>[];
                metadata: {
                    openapi: {
                        operationId: string;
                        summary: string;
                        description: string;
                        responses: {
                            200: {
                                description: string;
                                content: {
                                    "application/json": {
                                        schema: {
                                            type: "object";
                                            properties: {
                                                success: {
                                                    type: string;
                                                };
                                            };
                                        };
                                    };
                                };
                            };
                        };
                    };
                };
            }, {
                success: boolean;
            }>;
            removeUser: import("better-auth").StrictEndpoint<"/admin/remove-user", {
                method: "POST";
                body: import("better-auth").ZodObject<{
                    userId: import("better-auth").ZodCoercedString<unknown>;
                }, import("zod/v4/core").$strip>;
                use: import("better-auth").Middleware<import("better-auth").MiddlewareOptions, (inputContext: import("better-auth").MiddlewareInputContext<import("better-auth").MiddlewareOptions>) => Promise<{
                    session: {
                        user: import("better-auth/plugins").UserWithRole;
                        session: {
                            id: string;
                            createdAt: Date;
                            updatedAt: Date;
                            userId: string;
                            expiresAt: Date;
                            token: string;
                            ipAddress?: string | null | undefined;
                            userAgent?: string | null | undefined;
                        };
                    };
                }>>[];
                metadata: {
                    openapi: {
                        operationId: string;
                        summary: string;
                        description: string;
                        responses: {
                            200: {
                                description: string;
                                content: {
                                    "application/json": {
                                        schema: {
                                            type: "object";
                                            properties: {
                                                success: {
                                                    type: string;
                                                };
                                            };
                                        };
                                    };
                                };
                            };
                        };
                    };
                };
            }, {
                success: boolean;
            }>;
            setUserPassword: import("better-auth").StrictEndpoint<"/admin/set-user-password", {
                method: "POST";
                body: import("better-auth").ZodObject<{
                    newPassword: import("better-auth").ZodString;
                    userId: import("better-auth").ZodCoercedString<unknown>;
                }, import("zod/v4/core").$strip>;
                use: import("better-auth").Middleware<import("better-auth").MiddlewareOptions, (inputContext: import("better-auth").MiddlewareInputContext<import("better-auth").MiddlewareOptions>) => Promise<{
                    session: {
                        user: import("better-auth/plugins").UserWithRole;
                        session: {
                            id: string;
                            createdAt: Date;
                            updatedAt: Date;
                            userId: string;
                            expiresAt: Date;
                            token: string;
                            ipAddress?: string | null | undefined;
                            userAgent?: string | null | undefined;
                        };
                    };
                }>>[];
                metadata: {
                    openapi: {
                        operationId: string;
                        summary: string;
                        description: string;
                        responses: {
                            200: {
                                description: string;
                                content: {
                                    "application/json": {
                                        schema: {
                                            type: "object";
                                            properties: {
                                                status: {
                                                    type: string;
                                                };
                                            };
                                        };
                                    };
                                };
                            };
                        };
                    };
                };
            }, {
                status: boolean;
            }>;
            userHasPermission: import("better-auth").StrictEndpoint<"/admin/has-permission", {
                method: "POST";
                body: import("better-auth").ZodIntersection<import("better-auth").ZodObject<{
                    userId: import("better-auth").ZodOptional<import("better-auth").ZodCoercedString<unknown>>;
                    role: import("better-auth").ZodOptional<import("better-auth").ZodString>;
                }, import("zod/v4/core").$strip>, import("better-auth").ZodXor<readonly [import("better-auth").ZodObject<{
                    permission: import("better-auth").ZodRecord<import("better-auth").ZodString, import("better-auth").ZodArray<import("better-auth").ZodString>>;
                }, import("zod/v4/core").$strip>, import("better-auth").ZodObject<{
                    permissions: import("better-auth").ZodRecord<import("better-auth").ZodString, import("better-auth").ZodArray<import("better-auth").ZodString>>;
                }, import("zod/v4/core").$strip>]>>;
                metadata: {
                    openapi: {
                        description: string;
                        requestBody: {
                            content: {
                                "application/json": {
                                    schema: {
                                        type: "object";
                                        properties: {
                                            permissions: {
                                                type: string;
                                                description: string;
                                            };
                                        };
                                        required: string[];
                                    };
                                };
                            };
                        };
                        responses: {
                            "200": {
                                description: string;
                                content: {
                                    "application/json": {
                                        schema: {
                                            type: "object";
                                            properties: {
                                                error: {
                                                    type: string;
                                                };
                                                success: {
                                                    type: string;
                                                };
                                            };
                                            required: string[];
                                        };
                                    };
                                };
                            };
                        };
                    };
                    $Infer: {
                        body: {
                            permissions: {
                                readonly user?: ("ban" | "create" | "delete" | "get" | "impersonate" | "impersonate-admins" | "list" | "set-email" | "set-password" | "set-phone" | "set-role" | "update")[] | undefined;
                                readonly session?: ("delete" | "list" | "revoke")[] | undefined;
                            };
                        } & {
                            userId?: string | undefined;
                            role?: "admin" | "user" | undefined;
                        };
                    };
                };
            }, {
                error: null;
                success: boolean;
            }>;
        };
        $ERROR_CODES: {
            USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL: import("better-auth").RawError<"USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL">;
            FAILED_TO_CREATE_USER: import("better-auth").RawError<"FAILED_TO_CREATE_USER">;
            USER_ALREADY_EXISTS: import("better-auth").RawError<"USER_ALREADY_EXISTS">;
            YOU_CANNOT_BAN_YOURSELF: import("better-auth").RawError<"YOU_CANNOT_BAN_YOURSELF">;
            YOU_ARE_NOT_ALLOWED_TO_CHANGE_USERS_ROLE: import("better-auth").RawError<"YOU_ARE_NOT_ALLOWED_TO_CHANGE_USERS_ROLE">;
            YOU_ARE_NOT_ALLOWED_TO_CREATE_USERS: import("better-auth").RawError<"YOU_ARE_NOT_ALLOWED_TO_CREATE_USERS">;
            YOU_ARE_NOT_ALLOWED_TO_LIST_USERS: import("better-auth").RawError<"YOU_ARE_NOT_ALLOWED_TO_LIST_USERS">;
            YOU_ARE_NOT_ALLOWED_TO_LIST_USERS_SESSIONS: import("better-auth").RawError<"YOU_ARE_NOT_ALLOWED_TO_LIST_USERS_SESSIONS">;
            YOU_ARE_NOT_ALLOWED_TO_BAN_USERS: import("better-auth").RawError<"YOU_ARE_NOT_ALLOWED_TO_BAN_USERS">;
            YOU_ARE_NOT_ALLOWED_TO_IMPERSONATE_USERS: import("better-auth").RawError<"YOU_ARE_NOT_ALLOWED_TO_IMPERSONATE_USERS">;
            YOU_ARE_NOT_ALLOWED_TO_REVOKE_USERS_SESSIONS: import("better-auth").RawError<"YOU_ARE_NOT_ALLOWED_TO_REVOKE_USERS_SESSIONS">;
            YOU_ARE_NOT_ALLOWED_TO_DELETE_USERS: import("better-auth").RawError<"YOU_ARE_NOT_ALLOWED_TO_DELETE_USERS">;
            YOU_ARE_NOT_ALLOWED_TO_SET_USERS_PASSWORD: import("better-auth").RawError<"YOU_ARE_NOT_ALLOWED_TO_SET_USERS_PASSWORD">;
            BANNED_USER: import("better-auth").RawError<"BANNED_USER">;
            YOU_ARE_NOT_ALLOWED_TO_GET_USER: import("better-auth").RawError<"YOU_ARE_NOT_ALLOWED_TO_GET_USER">;
            NO_DATA_TO_UPDATE: import("better-auth").RawError<"NO_DATA_TO_UPDATE">;
            YOU_ARE_NOT_ALLOWED_TO_UPDATE_USERS: import("better-auth").RawError<"YOU_ARE_NOT_ALLOWED_TO_UPDATE_USERS">;
            YOU_CANNOT_REMOVE_YOURSELF: import("better-auth").RawError<"YOU_CANNOT_REMOVE_YOURSELF">;
            YOU_ARE_NOT_ALLOWED_TO_SET_NON_EXISTENT_VALUE: import("better-auth").RawError<"YOU_ARE_NOT_ALLOWED_TO_SET_NON_EXISTENT_VALUE">;
            YOU_CANNOT_IMPERSONATE_ADMINS: import("better-auth").RawError<"YOU_CANNOT_IMPERSONATE_ADMINS">;
            INVALID_ROLE_TYPE: import("better-auth").RawError<"INVALID_ROLE_TYPE">;
            YOU_ARE_NOT_ALLOWED_TO_SET_USERS_EMAIL: import("better-auth").RawError<"YOU_ARE_NOT_ALLOWED_TO_SET_USERS_EMAIL">;
            YOU_ARE_NOT_ALLOWED_TO_SET_USERS_PHONE_NUMBER: import("better-auth").RawError<"YOU_ARE_NOT_ALLOWED_TO_SET_USERS_PHONE_NUMBER">;
            PASSWORD_CANNOT_BE_UPDATED_VIA_UPDATE_USER: import("better-auth").RawError<"PASSWORD_CANNOT_BE_UPDATED_VIA_UPDATE_USER">;
            USER_ID_CANNOT_BE_UPDATED: import("better-auth").RawError<"USER_ID_CANNOT_BE_UPDATED">;
        };
        schema: {
            user: {
                fields: {
                    role: {
                        type: "string";
                        required: false;
                        input: false;
                    };
                    banned: {
                        type: "boolean";
                        defaultValue: false;
                        required: false;
                        input: false;
                    };
                    banReason: {
                        type: "string";
                        required: false;
                        input: false;
                    };
                    banExpires: {
                        type: "date";
                        required: false;
                        input: false;
                    };
                };
            };
            session: {
                fields: {
                    impersonatedBy: {
                        type: "string";
                        required: false;
                        input: false;
                    };
                };
            };
        };
        options: NoInfer<{
            adminRoles: string[];
        }>;
    }, {
        id: "custom-session";
        version: string;
        hooks: {
            after: {
                matcher: (ctx: import("better-auth").HookEndpointContext) => boolean;
                handler: import("better-auth").Middleware<import("better-auth").MiddlewareOptions, (inputContext: import("better-auth").MiddlewareInputContext<import("better-auth").MiddlewareOptions>) => Promise<{
                    user: {
                        id: string;
                        createdAt: Date;
                        updatedAt: Date;
                        email: string;
                        emailVerified: boolean;
                        name: string;
                        image?: string | null | undefined;
                        banExpires?: Date | null | undefined;
                        banReason?: string | null | undefined;
                        banned: boolean | null | undefined;
                        displayName: string;
                        familyName: string;
                        firstName: string;
                        lastLoginMethod?: string | null | undefined;
                        role?: string | null | undefined;
                    };
                    session: {
                        id: string;
                        createdAt: Date;
                        updatedAt: Date;
                        userId: string;
                        expiresAt: Date;
                        token: string;
                        ipAddress?: string | null | undefined;
                        userAgent?: string | null | undefined;
                        organizationId: any;
                        organizationRoles: any;
                        activeOrganizationId: any;
                        activeTeamId?: string | null | undefined;
                        impersonatedBy?: string | null | undefined;
                    };
                }[] | undefined>>;
            }[];
        };
        endpoints: {
            getSession: import("better-auth").StrictEndpoint<"/get-session", {
                method: "GET";
                query: import("better-auth").ZodOptional<import("better-auth").ZodObject<{
                    disableCookieCache: import("better-auth").ZodOptional<import("better-auth").ZodCoercedBoolean<unknown>>;
                    disableRefresh: import("better-auth").ZodOptional<import("better-auth").ZodCoercedBoolean<unknown>>;
                }, import("zod/v4/core").$strip>>;
                metadata: {
                    CUSTOM_SESSION: boolean;
                    openapi: {
                        description: string;
                        responses: {
                            "200": {
                                description: string;
                                content: {
                                    "application/json": {
                                        schema: {
                                            type: "array";
                                            nullable: boolean;
                                            items: {
                                                $ref: string;
                                            };
                                        };
                                    };
                                };
                            };
                        };
                    };
                };
                requireHeaders: true;
            }, {
                user: {
                    id: string;
                    createdAt: Date;
                    updatedAt: Date;
                    email: string;
                    emailVerified: boolean;
                    name: string;
                    image?: string | null | undefined;
                    banExpires?: Date | null | undefined;
                    banReason?: string | null | undefined;
                    banned: boolean | null | undefined;
                    displayName: string;
                    familyName: string;
                    firstName: string;
                    lastLoginMethod?: string | null | undefined;
                    role?: string | null | undefined;
                };
                session: {
                    id: string;
                    createdAt: Date;
                    updatedAt: Date;
                    userId: string;
                    expiresAt: Date;
                    token: string;
                    ipAddress?: string | null | undefined;
                    userAgent?: string | null | undefined;
                    organizationId: any;
                    organizationRoles: any;
                    activeOrganizationId: any;
                    activeTeamId?: string | null | undefined;
                    impersonatedBy?: string | null | undefined;
                };
            } | null>;
        };
        $Infer: {
            Session: {
                user: {
                    id: string;
                    createdAt: Date;
                    updatedAt: Date;
                    email: string;
                    emailVerified: boolean;
                    name: string;
                    image?: string | null | undefined;
                    banExpires?: Date | null | undefined;
                    banReason?: string | null | undefined;
                    banned: boolean | null | undefined;
                    displayName: string;
                    familyName: string;
                    firstName: string;
                    lastLoginMethod?: string | null | undefined;
                    role?: string | null | undefined;
                };
                session: {
                    id: string;
                    createdAt: Date;
                    updatedAt: Date;
                    userId: string;
                    expiresAt: Date;
                    token: string;
                    ipAddress?: string | null | undefined;
                    userAgent?: string | null | undefined;
                    organizationId: any;
                    organizationRoles: any;
                    activeOrganizationId: any;
                    activeTeamId?: string | null | undefined;
                    impersonatedBy?: string | null | undefined;
                };
            };
        };
        options: import("better-auth/plugins").CustomSessionPluginOptions | undefined;
    }, ...P];
}>;
