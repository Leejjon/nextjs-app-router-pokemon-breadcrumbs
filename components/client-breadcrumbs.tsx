'use client';

import {usePathname} from "next/navigation";
import Link from "next/link";
import {Fragment} from "react";

export type ClientBreadcrumbsProps = {
    breadcrumbLabelOverrides: string[];
};

export function ClientBreadcrumbs({breadcrumbLabelOverrides}: ClientBreadcrumbsProps) {
    const pathname = usePathname();
    const pathSegments = pathname.split('/').filter(segment => segment !== '');
    return (
        <div className="mb-2">
            <Link href="/" key="breadcrumb0">Home</Link>{pathname === '/' ? '' : ' -> '}
            {pathSegments.map((segment, index) => {
                const renderBreadcrumbSeparation = index > 0 && ' -> ';
                const labelOverride: string | undefined = breadcrumbLabelOverrides[index];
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
