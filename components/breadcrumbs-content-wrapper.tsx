'use client';

import {createContext, Dispatch, PropsWithChildren, SetStateAction, useState} from "react";
import {ClientBreadcrumbs} from "@/components/client-breadcrumbs";

export type SetBreadcrumbLabelOverrides = {
    setOverrides: Dispatch<SetStateAction<string[]>>
}

export const BreadcrumbContext = createContext<SetBreadcrumbLabelOverrides | undefined>(undefined);

export default function BreadcrumbsContentWrapper({children}: PropsWithChildren) {
    const [customBreadcrumbs, setCustomBreadcrumbs] = useState<string[]>([]);
    return (
        <div id="content" className="col-span-10 p-2">
            <ClientBreadcrumbs breadcrumbDisplayLabelOverrides={customBreadcrumbs}/>
            <BreadcrumbContext.Provider value={{setOverrides: setCustomBreadcrumbs}}>
                {children}
            </BreadcrumbContext.Provider>
        </div>
    );
}
