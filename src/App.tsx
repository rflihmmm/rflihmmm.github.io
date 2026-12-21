import { ContactSection } from "@/components/contact-section"
import { ExperienceSection } from "@/components/experience-section"
import { HeroSection } from "@/components/hero-section"
import { Navbar } from "@/components/navbar"
import { ProjectsSection } from "@/components/projects-section"
import { StackSection } from "@/components/stack-section"
import { Separator } from "@/components/ui/separator"
import { PROFILE } from "@/data/portfolio"

const CURRENT_YEAR = new Date().getFullYear()

export function App() {
  return (
    <div className="min-h-svh bg-background text-foreground">
      <Navbar />

      <main className="mx-auto max-w-4xl px-4 sm:px-6">
        <HeroSection />
        <ExperienceSection />
        <ProjectsSection />
        <StackSection />
        <ContactSection />
      </main>

      <footer className="mx-auto max-w-4xl px-4 pb-10 sm:px-6">
        <Separator className="mb-6" />
        <div className="flex flex-col items-start justify-between gap-2 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <span>
            © {CURRENT_YEAR} {PROFILE.name} ({PROFILE.handle})
          </span>
          <span>
            Minimalist Mono · Press{" "}
            <kbd className="border px-1 py-0.5 text-[10px]">D</kbd> to toggle
            theme
          </span>
        </div>
      </footer>
    </div>
  )
}

export default App
