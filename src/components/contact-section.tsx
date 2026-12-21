import { useState, type FormEvent } from "react"
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  MailIcon,
  SendIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import { PROFILE } from "@/data/portfolio"

interface FormErrors {
  name?: string
  email?: string
  message?: string
}

export function ContactSection() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const nextErrors: FormErrors = {}
    if (!name.trim()) {
      nextErrors.name = "Name is required."
    }
    if (!email.trim() || !email.includes("@")) {
      nextErrors.email = "Enter a valid email address."
    }
    if (message.trim().length < 10) {
      nextErrors.message = "Message must be at least 10 characters."
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    setErrors({})
    setSubmitted(true)
    setName("")
    setEmail("")
    setMessage("")
  }

  return (
    <section id="contact" className="flex flex-col gap-6 py-12">
      <div className="flex flex-col gap-1">
        <span className="text-xs text-muted-foreground uppercase tracking-widest">
          04 / Contact
        </span>
        <h2 className="text-xl font-semibold tracking-tight">Get in Touch</h2>
      </div>

      <Separator />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-[1fr_1.2fr]">
        <div className="flex flex-col justify-between gap-6 border p-5">
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-medium">Direct Channels</h3>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Open for full-stack architecture consulting, founding engineer
              roles, or technical advisory. Usually replies within 24 hours.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <Button
              variant="outline"
              className="justify-between"
              onClick={handleCopy}
            >
              <span className="inline-flex items-center gap-2 truncate">
                <MailIcon data-icon="inline-start" aria-hidden="true" />
                <span className="truncate">{PROFILE.email}</span>
              </span>
              {copied ? (
                <CheckIcon data-icon="inline-end" aria-hidden="true" />
              ) : (
                <CopyIcon data-icon="inline-end" aria-hidden="true" />
              )}
            </Button>

            <div className="grid grid-cols-2 gap-2">
              <Button
                variant="ghost"
                size="sm"
                className="justify-between border"
                render={
                  <a
                    href={PROFILE.links.github}
                    target="_blank"
                    rel="noreferrer"
                  />
                }
              >
                <span>GitHub</span>
                <ArrowUpRightIcon data-icon="inline-end" aria-hidden="true" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="justify-between border"
                render={
                  <a
                    href={PROFILE.links.linkedin}
                    target="_blank"
                    rel="noreferrer"
                  />
                }
              >
                <span>LinkedIn</span>
                <ArrowUpRightIcon data-icon="inline-end" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Send a Message</CardTitle>
            <CardDescription className="text-xs">
              Share your project scope, timeline, or role details.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {submitted ? (
              <div className="flex flex-col gap-4 border p-4">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <CheckIcon className="size-4" aria-hidden="true" />
                  <span>Message queued locally</span>
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Thanks for reaching out. Since this is a static portfolio, you
                  can also email directly at{" "}
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="underline underline-offset-4 hover:text-foreground"
                  >
                    {PROFILE.email}
                  </a>
                  .
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-fit"
                  onClick={() => setSubmitted(false)}
                >
                  Send another
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <FieldGroup>
                  <Field data-invalid={Boolean(errors.name) || undefined}>
                    <FieldLabel htmlFor="contact-name">Name</FieldLabel>
                    <Input
                      id="contact-name"
                      placeholder="Ada Lovelace"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      aria-invalid={Boolean(errors.name) || undefined}
                    />
                    {errors.name && <FieldError>{errors.name}</FieldError>}
                  </Field>

                  <Field data-invalid={Boolean(errors.email) || undefined}>
                    <FieldLabel htmlFor="contact-email">Email</FieldLabel>
                    <Input
                      id="contact-email"
                      type="email"
                      placeholder="ada@analytical.engine"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      aria-invalid={Boolean(errors.email) || undefined}
                    />
                    {errors.email && <FieldError>{errors.email}</FieldError>}
                  </Field>

                  <Field data-invalid={Boolean(errors.message) || undefined}>
                    <FieldLabel htmlFor="contact-message">Message</FieldLabel>
                    <Textarea
                      id="contact-message"
                      placeholder="Tell me about what you are building..."
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      aria-invalid={Boolean(errors.message) || undefined}
                    />
                    {errors.message && (
                      <FieldError>{errors.message}</FieldError>
                    )}
                  </Field>

                  <Button type="submit" className="w-full sm:w-fit">
                    <SendIcon data-icon="inline-start" aria-hidden="true" />
                    <span>Send Message</span>
                  </Button>
                </FieldGroup>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
