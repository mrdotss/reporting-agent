import { afterEach, describe, expect, test, vi } from "vitest"

import { REGISTRATION_VAR, isRegistrationOpen } from "@/lib/auth/registration"

afterEach(() => {
  vi.unstubAllEnvs()
})

describe("isRegistrationOpen", () => {
  test("closed when the setting is absent", () => {
    vi.stubEnv(REGISTRATION_VAR, undefined)
    expect(isRegistrationOpen()).toBe(false)
  })

  test("open only for `open`, ignoring case and surrounding space", () => {
    for (const value of ["open", "OPEN", " Open "]) {
      vi.stubEnv(REGISTRATION_VAR, value)
      expect(isRegistrationOpen(), value).toBe(true)
    }
  })

  test("closed for anything else, including values that look like yes", () => {
    for (const value of ["", "closed", "true", "1", "yes", "opened"]) {
      vi.stubEnv(REGISTRATION_VAR, value)
      expect(isRegistrationOpen(), value).toBe(false)
    }
  })

  test("read at call time, so a change applies without a reload", () => {
    vi.stubEnv(REGISTRATION_VAR, "closed")
    expect(isRegistrationOpen()).toBe(false)
    vi.stubEnv(REGISTRATION_VAR, "open")
    expect(isRegistrationOpen()).toBe(true)
  })
})
