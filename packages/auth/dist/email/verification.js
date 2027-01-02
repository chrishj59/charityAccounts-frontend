import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Html } from '@react-email/components';
import { Text } from '@react-email/components';
import { Heading } from '@react-email/components';
import { Link } from '@react-email/components';
export function VerificationEmail({ name, url, }) {
    return (_jsxs(Html, { children: [_jsxs(Heading, { children: ["Hello, ", name, " Please verify your email \uD83D\uDC4B"] }), _jsx(Link, { href: url, children: "Click here to verify your email" }), _jsx(Text, { children: "If you did not sign-up - please ignore this email" })] }));
}
export function WelcomeEmail({ name }) {
    return (_jsxs(Html, { children: [_jsxs(Heading, { children: ["Hello, ", name, " \uD83D\uDC4B"] }), _jsx(Text, { children: "Welcome to our platform. Glad to have you!" })] }));
}
