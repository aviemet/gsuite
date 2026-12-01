import { CompanyDepartmentList } from "./CompanyDepartmentList"
import { useCompanyDraft } from "./CompanyDraftContext"

export function CompanyDepartmentsPanel() {
	const { draft, fieldsDisabled, setDepartments } = useCompanyDraft()

	return (
		<CompanyDepartmentList
			departments={ draft.departments }
			disabled={ fieldsDisabled }
			onChange={ setDepartments }
		/>
	)
}
