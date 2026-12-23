import { useState } from "react"
import { ArrowUpRightIcon, Code2Icon, FolderGit2Icon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PROJECTS, type Project, type ProjectCategory } from "@/data/portfolio"

const ENABLE_PROJECT_FILTER = false

const CATEGORIES: { value: ProjectCategory; label: string }[] = [
  { value: "all", label: "All" },
  { value: "fullstack", label: "Full-Stack" },
  { value: "backend", label: "Backend & CLI" },
  { value: "frontend", label: "Frontend" },
]

export function ProjectsSection() {
  const [category, setCategory] = useState<ProjectCategory>("all")
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const filteredProjects =
    category === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === category)

  return (
    <section id="projects" className="flex flex-col gap-6 py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="text-xs text-muted-foreground uppercase tracking-widest">
            02 / Selected Work
          </span>
          <h2 className="text-xl font-semibold tracking-tight">Projects</h2>
        </div>

        {ENABLE_PROJECT_FILTER && (
          <Tabs
            value={category}
            onValueChange={(value) => setCategory(value as ProjectCategory)}
          >
            <TabsList>
              {CATEGORIES.map((cat) => (
                <TabsTrigger key={cat.value} value={cat.value}>
                  {cat.label}
                </TabsTrigger>
              ))}
            </TabsList>
            <TabsContent value={category} className="hidden" />
          </Tabs>
        )}
      </div>

      <Separator />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {(ENABLE_PROJECT_FILTER ? filteredProjects : PROJECTS).map((project) => (
          <Card key={project.id} className="flex flex-col justify-between">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-muted-foreground">
                  {project.year} · {project.role}
                </span>
                <Badge variant="outline">{project.category}</Badge>
              </div>
              <CardTitle className="pt-1 text-base">{project.title}</CardTitle>
              <CardDescription>{project.tagline}</CardDescription>
            </CardHeader>

            <CardContent className="flex flex-col gap-3">
              <p className="text-xs leading-relaxed text-muted-foreground">
                {project.summary}
              </p>

              <div className="border-l-2 pl-2.5 text-xs font-medium text-foreground">
                {project.metrics}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <Badge key={tech} variant="secondary">
                    {tech}
                  </Badge>
                ))}
              </div>
            </CardContent>

            <CardFooter className="justify-between gap-2 border-t pt-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelectedProject(project)}
              >
                <Code2Icon data-icon="inline-start" aria-hidden="true" />
                <span>Case Study</span>
              </Button>

              <div className="flex items-center gap-1">
                {project.repoUrl && (
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    render={
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} repository`}
                      />
                    }
                  >
                    <FolderGit2Icon aria-hidden="true" />
                  </Button>
                )}
                {project.liveUrl && (
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    render={
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} live site`}
                      />
                    }
                  >
                    <ArrowUpRightIcon aria-hidden="true" />
                  </Button>
                )}
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>

      <Dialog
        open={selectedProject !== null}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedProject(null)
          }
        }}
      >
        <DialogContent className="sm:max-w-lg">
          {selectedProject && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-2">
                  <Badge variant="outline">{selectedProject.category}</Badge>
                  <span className="text-xs text-muted-foreground">
                    {selectedProject.year} · {selectedProject.metrics}
                  </span>
                </div>
                <DialogTitle>{selectedProject.title}</DialogTitle>
                <DialogDescription>{selectedProject.tagline}</DialogDescription>
              </DialogHeader>

              <div className="flex flex-col gap-4 py-2 text-xs leading-relaxed">
                <p className="text-foreground/90">{selectedProject.summary}</p>

                <div className="flex flex-col gap-1.5">
                  <h4 className="font-medium text-foreground uppercase tracking-wider">
                    Architecture
                  </h4>
                  <ul className="flex flex-col gap-1 text-muted-foreground">
                    {selectedProject.architecture.map((point) => (
                      <li key={point} className="flex gap-2">
                        <span aria-hidden="true">-</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-1.5">
                  <h4 className="font-medium text-foreground uppercase tracking-wider">
                    Outcomes
                  </h4>
                  <ul className="flex flex-col gap-1 text-muted-foreground">
                    {selectedProject.outcomes.map((outcome) => (
                      <li key={outcome} className="flex gap-2">
                        <span aria-hidden="true">+</span>
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.stack.map((tech) => (
                    <Badge key={tech} variant="secondary">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

              <DialogFooter showCloseButton>
                {selectedProject.repoUrl && (
                  <Button
                    variant="outline"
                    render={
                      <a
                        href={selectedProject.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                      />
                    }
                  >
                    <FolderGit2Icon data-icon="inline-start" aria-hidden="true" />
                    <span>Source</span>
                  </Button>
                )}
                {selectedProject.liveUrl && (
                  <Button
                    render={
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                      />
                    }
                  >
                    <span>Visit</span>
                    <ArrowUpRightIcon data-icon="inline-end" aria-hidden="true" />
                  </Button>
                )}
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
