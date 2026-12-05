"use client";
import {
  ArrowUpRight,
  Box,
  Code,
  Code2,
  Database,
  GitBranch,
  Layers,
  Server,
  Terminal,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { OpenSourceTool } from "@/lib/data";

interface ToolCardProps {
  tool: OpenSourceTool;
  onDialogOpenChange: (open: boolean) => void;
}

export default function ToolCard({ tool, onDialogOpenChange }: ToolCardProps) {
  const { name, description, icon, category, whyItMatters, website } = tool;
  const getIcon = () => {
    switch (icon) {
      case "git-branch":
        return <GitBranch className="h-8 w-8 text-white" />;
      case "terminal":
        return <Terminal className="h-8 w-8 text-white" />;
      case "code":
        return <Code className="h-8 w-8 text-white" />;
      case "database":
        return <Database className="h-8 w-8 text-white" />;
      case "box":
        return <Box className="h-8 w-8 text-white" />;
      case "layers":
        return <Layers className="h-8 w-8 text-white" />;
      case "server":
        return <Server className="h-8 w-8 text-white" />;
      case "code-2":
        return <Code2 className="h-8 w-8 text-white" />;
      default:
        return <Code className="h-8 w-8 text-white" />;
    }
  };

  return (
    <Dialog onOpenChange={onDialogOpenChange}>
      <DialogTrigger asChild>
        <button
          type="button"
          aria-label={`View details for ${name}`}
          className="group flex w-full cursor-pointer flex-col items-center rounded-2xl p-4 text-center transition-ui hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background">
          <span className="mb-3 flex h-20 w-20 items-center justify-center rounded-full border-2 border-white/20 bg-gradient-to-br from-green-500 to-green-400 shadow-lg transition-ui group-hover:shadow-[0_0_16px_rgba(34,179,79,0.28)] group-focus-visible:shadow-[0_0_16px_rgba(34,179,79,0.28)] motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105 dark:border-black/20">
            {getIcon()}
          </span>
          <span className="mb-1 text-base font-bold text-gradient-green">
            {name}
          </span>
          <span className="text-xs text-muted-foreground">{description}</span>
        </button>
      </DialogTrigger>

      <DialogContent className="max-h-[90vh] w-[calc(100vw-2rem)] max-w-lg overflow-y-auto rounded-2xl border-border bg-card p-5 sm:p-6">
        <DialogHeader className="space-y-3 text-left">
          <span className="w-fit rounded-full border border-green-500/30 bg-green-500/10 px-3 py-1 text-xs font-semibold text-green-700 dark:text-green-400">
            {category}
          </span>
          <DialogTitle className="text-xl font-bold sm:text-2xl">
            {name}
          </DialogTitle>
          <DialogDescription className="text-sm leading-relaxed">
            {description}
          </DialogDescription>
        </DialogHeader>

        <div className="rounded-xl border border-border bg-muted/40 p-4">
          <h3 className="mb-2 text-sm font-semibold text-foreground">
            Why Do We Love It 💚
          </h3>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {whyItMatters}
          </p>
        </div>

        <a
          href={website}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit items-center gap-2 rounded-full border border-green-500/30 px-4 py-2 text-sm font-semibold text-green-700 transition-ui hover:bg-green-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500 dark:text-green-400">
          Official website
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </DialogContent>
    </Dialog>
  );
}
