export declare const ac: {
    newRole<const TRoleStatements extends import("better-auth/plugins/access").Statements>(statements: import("better-auth/plugins/access").RoleInput<{
        readonly organization: readonly ["update", "delete"];
        readonly member: readonly ["create", "update", "delete"];
        readonly invitation: readonly ["create", "cancel"];
        readonly team: readonly ["create", "update", "delete"];
        readonly ac: readonly ["create", "read", "update", "delete"];
        readonly fund: readonly ['create', 'update', 'display'];
        readonly glPostall: readonly ['create_all', 'update_all', 'display_all'];
        readonly adminAc: readonly ['send-invitation', 'assignTeam'];
    }, TRoleStatements>): import("better-auth/plugins/access").Role<import("better-auth/plugins/access").ExactRoleStatements<TRoleStatements>, {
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
export declare const owner: import("better-auth/plugins/access").Role<import("better-auth/plugins/access").ExactRoleStatements<{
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
export declare const tenantAdmin: import("better-auth/plugins/access").Role<import("better-auth/plugins/access").ExactRoleStatements<{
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
export declare const fundManager: import("better-auth/plugins/access").Role<import("better-auth/plugins/access").ExactRoleStatements<{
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
export declare const glPoster: import("better-auth/plugins/access").Role<import("better-auth/plugins/access").ExactRoleStatements<{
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
