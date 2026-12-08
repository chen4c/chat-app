"use client"

import { useState } from "react"
import { useChat } from "@ai-sdk/react"
import {
  Bot,
  MessageSquareText,
  Send,
  Sparkles,
  Square,
  UserRound,
} from "lucide-react"

import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Button } from "@/components/ui/button"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from "@/components/ui/input-group"
import { Message, MessageContent, MessageHeader } from "@/components/ui/message"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller"

export default function Page() {
  const [input, setInput] = useState("")
  const { messages, sendMessage, status, stop, error } = useChat()
  const isGenerating = status === "submitted" || status === "streaming"

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const text = input.trim()
    if (!text || isGenerating) return

    setInput("")
    void sendMessage({ text })
  }

  return (
    <main className="flex min-h-svh items-center justify-center bg-muted/30 p-3 sm:p-6">
      <section className="flex h-[min(900px,calc(100svh-1.5rem))] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border bg-background shadow-sm sm:h-[min(900px,calc(100svh-3rem))]">
        <header className="flex items-center justify-between border-b px-5 py-4 sm:px-7">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <Sparkles aria-hidden="true" className="size-5" />
            </div>
            <div className="min-w-0">
              <h1 className="truncate text-sm font-semibold">AI 助手</h1>
              <p className="text-xs text-muted-foreground">
                有什么问题都可以问我
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="size-2 rounded-full bg-emerald-500" />
            在线
          </div>
        </header>

        <MessageScrollerProvider autoScroll>
          <MessageScroller className="flex-1">
            <MessageScrollerViewport
              aria-label="聊天消息"
              className="px-4 py-6 sm:px-8"
            >
              <MessageScrollerContent className="mx-auto w-full max-w-2xl gap-6">
                {messages.length === 0 ? (
                  <div className="flex min-h-full flex-1 flex-col items-center justify-center gap-4 py-16 text-center">
                    <div className="flex size-14 items-center justify-center rounded-3xl bg-primary/10 text-primary">
                      <MessageSquareText
                        aria-hidden="true"
                        className="size-7"
                      />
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
                      {[
                        "解释一个概念",
                        "帮我想点子",
                        "帮我写点东西",
                      ].map((suggestion) => (
                        <Button
                          key={suggestion}
                          type="button"
                          variant="outline"
                          size="sm"
                          className="rounded-full text-muted-foreground"
                          onClick={() => setInput(suggestion)}
                        >
                          {suggestion}
                        </Button>
                      ))}
                    </div>
                  </div>
                ) : (
                  messages.map((message, messageIndex) => {
                    const isUser = message.role === "user"
                    const textParts = message.parts.filter(
                      (part) => part.type === "text"
                    )

                    return (
                      <MessageScrollerItem
                        key={message.id}
                        messageId={message.id}
                        scrollAnchor={messageIndex === messages.length - 1}
                      >
                        <Message align={isUser ? "end" : "start"}>
                          <div
                            className={`mt-5 flex size-8 shrink-0 items-center justify-center rounded-full ${
                              isUser
                                ? "bg-secondary text-secondary-foreground"
                                : "bg-primary/10 text-primary"
                            }`}
                          >
                            {isUser ? (
                              <UserRound
                                aria-hidden="true"
                                className="size-4"
                              />
                            ) : (
                              <Bot aria-hidden="true" className="size-4" />
                            )}
                          </div>
                          <MessageContent className="max-w-[calc(100%-2.5rem)]">
                            <MessageHeader className="px-1">
                              {isUser ? "你" : "助手"}
                            </MessageHeader>
                            <Bubble
                              align={isUser ? "end" : "start"}
                              variant={isUser ? "tinted" : "muted"}
                              className="max-w-full"
                            >
                              <BubbleContent className="whitespace-pre-wrap">
                                {textParts.map((part, partIndex) => (
                                  <span key={`${message.id}-${partIndex}`}>
                                    {part.text}
                                  </span>
                                ))}
                              </BubbleContent>
                            </Bubble>
                          </MessageContent>
                        </Message>
                      </MessageScrollerItem>
                    )
                  })
                )}
                {isGenerating && (
                  <MessageScrollerItem>
                    <Message>
                      <div className="mt-5 flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <Bot aria-hidden="true" className="size-4" />
                      </div>
                      <MessageContent>
                        <MessageHeader className="px-1">
                          助手
                        </MessageHeader>
                        <Bubble variant="muted">
                          <BubbleContent>
                            <span
                              aria-label="助手正在思考"
                              className="flex items-center gap-1 py-1"
                            >
                              <span className="size-1.5 animate-bounce rounded-full bg-current [animation-delay:-0.3s]" />
                              <span className="size-1.5 animate-bounce rounded-full bg-current [animation-delay:-0.15s]" />
                              <span className="size-1.5 animate-bounce rounded-full bg-current" />
                            </span>
                          </BubbleContent>
                        </Bubble>
                      </MessageContent>
                    </Message>
                  </MessageScrollerItem>
                )}
              </MessageScrollerContent>
            </MessageScrollerViewport>
            <MessageScrollerButton
              aria-label="滚动到最新消息"
              className="end-1/2"
            />
          </MessageScroller>
        </MessageScrollerProvider>

        <footer className="border-t bg-background px-4 py-4 sm:px-7 sm:py-5">
          <div className="mx-auto max-w-2xl">
            {error && (
              <p role="alert" className="mb-3 text-sm text-destructive">
                暂时无法获取回复，请稍后重试。
              </p>
            )}
            <form onSubmit={handleSubmit}>
              <InputGroup className="min-h-14 rounded-2xl bg-muted/60 p-1.5 focus-within:bg-background">
                <InputGroupTextarea
                  aria-label="消息"
                  placeholder="发送消息给助手..."
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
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
                      onClick={stop}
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
      </section>
    </main>
  )
}
