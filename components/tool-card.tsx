"use client"
import { IconBox, IconBraces, IconCode, IconDatabase, IconGitBranch, IconServer, IconStack2, IconTerminal2 } from "@/components/icons"

interface ToolCardProps {
  name: string
  description: string
  icon: string
}

export default function ToolCard({ name, description, icon }: ToolCardProps) {
  const getIcon = () => {
    switch (icon) {
      case "git-branch":
        return <IconGitBranch className="h-8 w-8 text-white" />
      case "terminal":
        return <IconTerminal2 className="h-8 w-8 text-white" />
      case "code":
        return <IconCode className="h-8 w-8 text-white" />
      case "database":
        return <IconDatabase className="h-8 w-8 text-white" />
      case "box":
        return <IconBox className="h-8 w-8 text-white" />
      case "layers":
        return <IconStack2 className="h-8 w-8 text-white" />
      case "server":
        return <IconServer className="h-8 w-8 text-white" />
      case "code-2":
        return <IconBraces className="h-8 w-8 text-white" />
      default:
        return <IconCode className="h-8 w-8 text-white" />
    }
  }

  return (
    <div className="flex flex-col items-center text-center p-4">
      <div className="w-20 h-20 rounded-full bg-gradient-to-br from-green-500 to-green-400 shadow-lg flex items-center justify-center mb-3 border-2 border-white/20 dark:border-black/20">
        {getIcon()}
      </div>
      <h3 className="text-base font-bold mb-1 text-gradient-green">{name}</h3>
      <p className="text-xs text-muted-foreground">{description}</p>
    </div>
  )
}

