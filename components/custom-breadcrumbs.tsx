'use client';

import {PropsWithChildren, useContext, useEffect} from "react";
import {BreadcrumbContext} from "@/components/breadcrumbs-content-wrapper";

export default function CustomBreadcrumbs({children, labelOverrides}: PropsWithChildren & {
    labelOverrides: string[];
}) {
    const breadcrumbContext = useContext(BreadcrumbContext);

    useEffect(() => {
        breadcrumbContext?.setOverrides(labelOverrides);

        // To make sure the override disappears when a user navigates to another page.
        return () => {
            breadcrumbContext?.setOverrides([]);
        }
    }, [labelOverrides, breadcrumbContext]);

    return <>{children}</>
}
