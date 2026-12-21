import { MoonIcon, SunIcon, TerminalIcon } from "lucide-react"

import { useTheme } from "@/components/theme-provider"
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { PROFILE } from "@/data/portfolio"

const NAV_ITEMS = [
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
]

export function Navbar() {
  const { theme, setTheme } = useTheme()

  const toggleTheme = () => {
    const isDark =
      theme === "dark" ||
      (theme === "system" &&
        window.matchMedia("(prefers-color-scheme: dark)").matches)
    setTheme(isDark ? "light" : "dark")
  }

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur-xs">
      <div className="mx-auto flex h-14 max-w-4xl items-center justify-between gap-4 px-4 sm:px-6">
        <a
          href="#top"
          className="inline-flex items-center gap-2 text-sm font-medium tracking-tight text-foreground transition-colors hover:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          <TerminalIcon className="size-4" aria-hidden="true" />
          <span>~/{PROFILE.handle}</span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 sm:flex"
        >
          {NAV_ITEMS.map((item) => (
            <Button
              key={item.href}
              variant="ghost"
              size="sm"
              render={<a href={item.href} />}
            >
              {item.label}
            </Button>
          ))}
        </nav>

        <Tooltip>
          <TooltipTrigger
            render={
              <Button
                variant="outline"
                size="icon-sm"
                onClick={toggleTheme}
                aria-label="Toggle color theme"
              />
            }
          >
            <SunIcon className="hidden dark:block" aria-hidden="true" />
            <MoonIcon className="block dark:hidden" aria-hidden="true" />
          </TooltipTrigger>
          <TooltipContent side="bottom">
            <span>Toggle theme</span>
            <kbd className="border bg-background/20 px-1 text-[10px]">D</kbd>
          </TooltipContent>
        </Tooltip>
      </div>
    </header>
  )
}
