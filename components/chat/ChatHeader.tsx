import { Sparkles } from "lucide-react"

export function ChatHeader() {
  return (
    <header className="flex items-center justify-between border-b px-5 py-4 sm:px-7">
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <Sparkles aria-hidden="true" className="size-5" />
        </div>
        <div className="min-w-0">
          <h1 className="truncate text-sm font-semibold">AI 助手</h1>
          <p className="text-xs text-muted-foreground">有什么问题都可以问我</p>
        </div>
      </div>
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <span className="size-2 rounded-full bg-emerald-500" />
        在线
      </div>
    </header>
  )
}
