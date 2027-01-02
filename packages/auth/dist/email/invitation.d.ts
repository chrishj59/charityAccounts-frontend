import * as React from 'react';
interface BetterAuthInviteUserEmailProps {
    username?: string;
    invitedByUsername?: string;
    invitedByEmail?: string;
    teamName?: string;
    teamImage?: string;
    inviteLink?: string;
}
export declare const InviteUserEmail: ({ username, invitedByUsername, invitedByEmail, teamName, teamImage, inviteLink, }: BetterAuthInviteUserEmailProps) => React.JSX.Element;
export declare function reactInvitationEmail(props: BetterAuthInviteUserEmailProps): React.JSX.Element;
export {};
