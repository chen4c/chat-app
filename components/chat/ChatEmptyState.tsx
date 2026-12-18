import { MessageSquareText } from "lucide-react"

import { Button } from "@/components/ui/button"

const suggestions = ["解释一个概念", "帮我想点子", "帮我写点东西"]

type ChatEmptyStateProps = {
  onSuggestionSelect: (suggestion: string) => void
}

export function ChatEmptyState({ onSuggestionSelect }: ChatEmptyStateProps) {
  return (
    <div className="flex min-h-full flex-1 flex-col items-center justify-center gap-4 py-16 text-center">
      <div className="flex size-14 items-center justify-center rounded-3xl bg-primary/10 text-primary">
        <MessageSquareText aria-hidden="true" className="size-7" />
      </div>
      <div className="max-w-sm space-y-2">
        <h2 className="text-lg font-semibold tracking-tight">
          有什么可以帮你？
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          在下方发送消息，我会尽力为你解答。
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-2 pt-1">
        {suggestions.map((suggestion) => (
          <Button
            key={suggestion}
            type="button"
            variant="outline"
            size="sm"
            className="rounded-full text-muted-foreground"
            onClick={() => onSuggestionSelect(suggestion)}
          >
            {suggestion}
          </Button>
        ))}
      </div>
    </div>
  )
}
