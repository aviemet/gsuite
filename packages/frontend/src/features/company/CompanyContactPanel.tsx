import { Stack } from "@mantine/core"

import { CompanyAddressList } from "./CompanyAddressList"
import { useCompanyDraft } from "./CompanyDraftContext"
import { CompanyPhoneList } from "./CompanyPhoneList"

export function CompanyContactPanel() {
	const { draft, fieldsDisabled, setPhones, setAddresses } = useCompanyDraft()

	return (
		<Stack gap="xl">
			<CompanyPhoneList
				phones={ draft.phones }
				disabled={ fieldsDisabled }
				onChange={ setPhones }
			/>
			<CompanyAddressList
				addresses={ draft.addresses }
				disabled={ fieldsDisabled }
				onChange={ setAddresses }
			/>
		</Stack>
	)
}
