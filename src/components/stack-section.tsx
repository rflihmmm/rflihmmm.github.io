import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { STACK_GROUPS } from "@/data/portfolio"

export function StackSection() {
  return (
    <section id="stack" className="flex flex-col gap-6 py-12">
      <div className="flex flex-col gap-1">
        <span className="text-xs text-muted-foreground uppercase tracking-widest">
          03 / Capabilities
        </span>
        <h2 className="text-xl font-semibold tracking-tight">Technical Stack</h2>
      </div>

      <Separator />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {STACK_GROUPS.map((group) => (
          <Card key={group.category}>
            <CardHeader>
              <CardTitle className="text-sm">{group.category}</CardTitle>
              <CardDescription className="text-xs">
                {group.description}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <Badge key={item} variant="outline">
                    {item}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
