import { createAccessControl } from 'better-auth/plugins/access';
import { defaultStatements, ownerAc, adminAc, } from 'better-auth/plugins/organization/access';
const statement = {
    ...defaultStatements,
    fund: ['create', 'update', 'display'],
    glPostall: ['create_all', 'update_all', 'display_all'],
    adminAc: ['send-invitation', 'assignTeam'],
    // fund: ['create-all', 'create-general', 'create-restricted', 'create-designated', 'create-income', 'create-endownment-permament','create-endownment-expendable','update-all', 'update-general', 'update-restricted', 'update-designated', 'update-income', 'update-endownment-permament','update-endownment-expendable'  ],
    // financeJournalPost:['create-all','create-pl', 'create-bs', 'update-all', 'update-pl','update-bs','display-all', 'display-pl','display-bs']
};
export const ac = createAccessControl(statement);
export const owner = ac.newRole({
    ...ownerAc.statements,
    fund: ['create', 'update', 'display'],
    glPostall: ['create_all', 'update_all', 'display_all'],
});
export const tenantAdmin = ac.newRole({
    ...adminAc.statements,
    fund: ['create', 'update', 'display'],
    glPostall: ['create_all', 'update_all', 'display_all'],
});
export const fundManager = ac.newRole({
    fund: ['create', 'update', 'display'],
});
export const glPoster = ac.newRole({
    glPostall: ['create_all', 'update_all', 'display_all'],
});
