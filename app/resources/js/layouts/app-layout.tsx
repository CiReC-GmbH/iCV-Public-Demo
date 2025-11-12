import React from "react";

import Header from "@/components/cirec/Header";

type AppLayoutProps = {
    children: React.ReactNode;
}

/**
 * A layout component that provides a consistent structure for an application.
 * Includes a header and a main content area.
 *
 * @param {Object} props - The properties object.
 * @param {React.ReactNode} props.children - The child elements to be rendered within the layout's main content area.
 * @return {JSX.Element} The application layout component with header and main content area.
 */
export default function AppLayout({children}: AppLayoutProps) {
    return (
        <>
            <Header/>
            <main className="page-width">{children}</main>
        </>
    );
}
