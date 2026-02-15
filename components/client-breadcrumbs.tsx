'use client';

import {usePathname} from "next/navigation";
import Link from "next/link";
import {Fragment} from "react";

export type ClientBreadcrumbsProps = {
    breadcrumbDisplayLabelOverrides: string[];
};

export function ClientBreadcrumbs({breadcrumbDisplayLabelOverrides}: ClientBreadcrumbsProps) {
    const pathname = usePathname();
    const pathSegments = pathname.split('/').filter(segment => segment !== '');
    return (
        <div className="mb-2">
            {pathname === '/' && <Link href="/" key="breadcrumb0">Home</Link>}
            {pathSegments.map((segment, index) => {
                const renderBreadcrumbSeparation = index > 0 && ' -> ';
                const labelOverride: string | undefined = breadcrumbDisplayLabelOverrides[index];
                const label = labelOverride || segment;
                const url = `/${pathSegments.slice(0, index + 1).join('/')}`;
                return (
                    <Fragment key={`breadcrumb${index + 1}`}>
                        {renderBreadcrumbSeparation}
                        <Link href={url}>
                            <span className="capitalize">{label}</span>
                        </Link>
                    </Fragment>
                );
            })}
        </div>
    );
}
