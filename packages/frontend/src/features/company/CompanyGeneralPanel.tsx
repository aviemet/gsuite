import { useCompanyDraft } from "./CompanyDraftContext"
import { CompanyNameField } from "./CompanyNameField"
import { CompanySection } from "./CompanySection"

export function CompanyGeneralPanel() {
	const { draft, fieldsDisabled, setName } = useCompanyDraft()

	return (
		<CompanySection>
			<CompanyNameField
				name={ draft.name }
				disabled={ fieldsDisabled }
				onChange={ setName }
			/>
		</CompanySection>
	)
}
