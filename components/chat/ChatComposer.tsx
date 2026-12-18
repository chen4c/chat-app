import type { FormEventHandler } from "react"
import { Send, Square } from "lucide-react"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from "@/components/ui/input-group"

type ChatComposerProps = {
  input: string
  onInputChange: (input: string) => void
  onSubmit: FormEventHandler<HTMLFormElement>
  isGenerating: boolean
  error: Error | undefined
  onStop: () => void
}

export function ChatComposer({
  input,
  onInputChange,
  onSubmit,
  isGenerating,
  error,
  onStop,
}: ChatComposerProps) {
  return (
    <footer className="border-t bg-background px-4 py-4 sm:px-7 sm:py-5">
      <div className="mx-auto max-w-2xl">
        {error && (
          <p role="alert" className="mb-3 text-sm text-destructive">
            暂时无法获取回复，请稍后重试。
          </p>
        )}
        <form onSubmit={onSubmit}>
          <InputGroup className="min-h-14 rounded-2xl bg-muted/60 p-1.5 focus-within:bg-background">
            <InputGroupTextarea
              aria-label="消息"
              placeholder="发送消息给助手..."
              value={input}
              onChange={(event) => onInputChange(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault()
                  event.currentTarget.form?.requestSubmit()
                }
              }}
              className="max-h-40 min-h-10 px-3 py-2.5"
              rows={1}
              disabled={isGenerating}
            />
            <InputGroupAddon align="inline-end" className="self-end pb-0.5">
              {isGenerating ? (
                <InputGroupButton
                  type="button"
                  aria-label="停止生成"
                  variant="secondary"
                  size="icon-sm"
                  onClick={onStop}
                >
                  <Square
                    aria-hidden="true"
                    className="size-3.5 fill-current"
                  />
                </InputGroupButton>
              ) : (
                <InputGroupButton
                  type="submit"
                  aria-label="发送消息"
                  variant="default"
                  size="icon-sm"
                  disabled={!input.trim()}
                >
                  <Send aria-hidden="true" className="size-4" />
                </InputGroupButton>
              )}
            </InputGroupAddon>
          </InputGroup>
        </form>
        <p className="mt-2 text-center text-[11px] text-muted-foreground">
          按 Enter 发送 · 按 Shift + Enter 换行
        </p>
      </div>
    </footer>
  )
}
