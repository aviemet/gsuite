import { Tabs } from "@mantine/core"
import { useNavigate, useRouterState } from "@tanstack/react-router"

const companyTabs = [
	{ value: "general", label: "General", to: "/admin/company/general" },
	{ value: "departments", label: "Departments", to: "/admin/company/departments" },
	{ value: "contact", label: "Contact", to: "/admin/company/contact" },
] as const

type CompanyTab = typeof companyTabs[number]["value"]

function isCompanyTab(value: string | null): value is CompanyTab {
	return companyTabs.some((tab) => tab.value === value)
}

function tabFromPathname(pathname: string): CompanyTab {
	const match = companyTabs.find((tab) => pathname.startsWith(tab.to))
	return match?.value ?? "general"
}

export function CompanySubnav() {
	const navigate = useNavigate()
	const pathname = useRouterState({ select: (state) => state.location.pathname })
	const activeTab = tabFromPathname(pathname)

	function handleTabChange(value: string | null) {
		if(!isCompanyTab(value)) return
		const tab = companyTabs.find((entry) => entry.value === value)
		if(!tab) return
		void navigate({ to: tab.to })
	}

	return (
		<Tabs value={ activeTab } onChange={ handleTabChange }>
			<Tabs.List>
				{ companyTabs.map((tab) => (
					<Tabs.Tab key={ tab.value } value={ tab.value }>
						{ tab.label }
					</Tabs.Tab>
				)) }
			</Tabs.List>
		</Tabs>
	)
}
