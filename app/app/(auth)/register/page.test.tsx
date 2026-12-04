import { afterEach, describe, expect, test, vi } from "vitest"
import { cleanup, render, screen } from "@testing-library/react"

/**
 * `/register` while sign-up is closed and while it is open (`RPT_REGISTRATION`).
 *
 * Closed is the default, so the first case leaves the setting unset. Closed, the page
 * must render no form at all: a form that rendered and then failed on submit would
 * still invite somebody to type a password into it.
 */

vi.mock("next/server", () => ({ connection: () => Promise.resolve() }))

vi.mock("next/navigation", async () => {
  const { redirect } = await import("@/test/next-doubles")
  return { redirect }
})

vi.mock("next/headers", async () => {
  const { FakeCookieStore } = await import("@/test/next-doubles")
  const store = new FakeCookieStore()
  return { cookies: () => Promise.resolve(store) }
})

vi.mock("@/lib/db", () => ({
  getDb: () => {
    throw new Error("Rendering the register page must not reach the database.")
  },
}))

import { REGISTRATION_VAR } from "@/lib/auth/registration"

import RegisterPage, { generateMetadata } from "./page"

async function renderRegisterPage(): Promise<void> {
  render(await RegisterPage())
}

afterEach(() => {
  cleanup()
  vi.unstubAllEnvs()
})

describe("/register, closed", () => {
  test("says sign-up is closed, offers sign in, and renders no form", async () => {
    vi.stubEnv(REGISTRATION_VAR, undefined)
    await renderRegisterPage()

    expect(
      screen.getByRole("heading", { level: 1, name: "Sign-ups are closed for now" })
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        "We are not creating new accounts at the moment. If you already have one, sign in as usual."
      )
    ).toBeInTheDocument()
    expect(screen.getByRole("link", { name: "Go to sign in" })).toHaveAttribute(
      "href",
      "/login"
    )

    expect(document.querySelector("form")).toBeNull()
    expect(screen.queryByLabelText("Email")).toBeNull()
    expect(screen.queryByLabelText("Password")).toBeNull()
    expect(screen.queryByRole("button", { name: "Create account" })).toBeNull()
  })

  test("the tab title says so too", async () => {
    vi.stubEnv(REGISTRATION_VAR, "closed")
    expect((await generateMetadata()).title).toBe("Sign-ups are closed for now")
  })
})

describe("/register, open", () => {
  test("renders the registration form", async () => {
    vi.stubEnv(REGISTRATION_VAR, "open")
    await renderRegisterPage()

    expect(screen.getByRole("form", { name: "Create an account" })).toBeInTheDocument()
    expect(screen.getByLabelText("Email")).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Create account" })).toBeInTheDocument()
    expect(screen.queryByText("Sign-ups are closed for now")).toBeNull()
    expect((await generateMetadata()).title).toBe("Create an account")
  })
})
