import { Button, Group, Stack, Text } from "@mantine/core"
import { type ReactNode, useState } from "react"

import {
	type CompanyAddress,
	type CompanyDepartment,
	type CompanyPhone,
	type CompanyProfile,
	normalizeCompanyProfile,
} from "@/shared/company"

import { CompanyDraftProvider } from "./CompanyDraftContext"
import { CompanySubnav } from "./CompanySubnav"

interface CompanyEditorProps {
	profile: CompanyProfile
	canSave: boolean
	isSaving: boolean
	onSave: (profile: CompanyProfile) => void
	children: ReactNode
}

export function CompanyEditor({
	profile,
	canSave,
	isSaving,
	onSave,
	children,
}: CompanyEditorProps) {
	const [draft, setDraft] = useState(profile)
	const [errorMessage, setErrorMessage] = useState("")
	const fieldsDisabled = !canSave || isSaving

	function setName(name: string) {
		setDraft({ ...draft, name })
	}

	function setDepartments(departments: CompanyDepartment[]) {
		setDraft({ ...draft, departments })
	}

	function setPhones(phones: CompanyPhone[]) {
		setDraft({ ...draft, phones })
	}

	function setAddresses(addresses: CompanyAddress[]) {
		setDraft({ ...draft, addresses })
	}

	function handleSave() {
		try {
			setErrorMessage("")
			onSave(normalizeCompanyProfile(draft))
		} catch (error) {
			const message = error instanceof Error ? error.message : "Could not save company"
			setErrorMessage(message)
		}
	}

	return (
		<CompanyDraftProvider
			value={ {
				draft,
				fieldsDisabled,
				setName,
				setDepartments,
				setPhones,
				setAddresses,
			} }
		>
			<Stack gap="xl">
				<CompanySubnav />
				{ children }
				{ errorMessage
					? <Text c="red" role="alert">{ errorMessage }</Text>
					: null }
				{ canSave
					? (
						<Group justify="flex-end">
							<Button loading={ isSaving } onClick={ handleSave }>
								Save
							</Button>
						</Group>
					)
					: null }
			</Stack>
		</CompanyDraftProvider>
	)
}
