import { MantineProvider } from "@mantine/core"
import { cleanup, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { afterEach, describe, expect, it, vi } from "vitest"

import "@testing-library/jest-dom/vitest"

import { CompanySubnav } from "@/frontend/features/company/CompanySubnav"
import { theme } from "@/frontend/lib/theme"

const navigate = vi.fn()
let pathname = "/admin/company/general"

vi.mock("@tanstack/react-router", () => ({
	useNavigate: () => navigate,
	useRouterState: ({ select }: { select: (state: { location: { pathname: string } }) => string }) => (
		select({ location: { pathname } })
	),
}))

afterEach(() => {
	cleanup()
	navigate.mockReset()
	pathname = "/admin/company/general"
})

function renderSubnav() {
	render(
		<MantineProvider theme={ theme }>
			<CompanySubnav />
		</MantineProvider>,
	)
}

describe("CompanySubnav", () => {
	it("marks the current company subpage as the active tab", () => {
		pathname = "/admin/company/departments"
		renderSubnav()

		expect(screen.getByRole("tab", { name: "Departments" })).toHaveAttribute("aria-selected", "true")
		expect(screen.getByRole("tab", { name: "General" })).toHaveAttribute("aria-selected", "false")
		expect(screen.getByRole("tab", { name: "Contact" })).toHaveAttribute("aria-selected", "false")
	})

	it("navigates to the selected company subpage", async () => {
		const user = userEvent.setup()
		renderSubnav()

		await user.click(screen.getByRole("tab", { name: "Contact" }))

		expect(navigate).toHaveBeenCalledWith({ to: "/admin/company/contact" })
	})
})
