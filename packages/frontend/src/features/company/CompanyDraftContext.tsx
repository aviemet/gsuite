import { createContext, type ReactNode, useContext } from "react"

import {
	type CompanyAddress,
	type CompanyDepartment,
	type CompanyPhone,
	type CompanyProfile,
} from "@/shared/company"

export interface CompanyDraftContextValue {
	draft: CompanyProfile
	fieldsDisabled: boolean
	setName: (name: string) => void
	setDepartments: (departments: CompanyDepartment[]) => void
	setPhones: (phones: CompanyPhone[]) => void
	setAddresses: (addresses: CompanyAddress[]) => void
}

const CompanyDraftContext = createContext<CompanyDraftContextValue | null>(null)

export function CompanyDraftProvider({
	value,
	children,
}: {
	value: CompanyDraftContextValue
	children: ReactNode
}) {
	return (
		<CompanyDraftContext.Provider value={ value }>
			{ children }
		</CompanyDraftContext.Provider>
	)
}

export function useCompanyDraft(): CompanyDraftContextValue {
	const value = useContext(CompanyDraftContext)
	if(!value) throw new Error("useCompanyDraft requires CompanyDraftProvider")
	return value
}
