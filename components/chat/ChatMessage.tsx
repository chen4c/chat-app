import type { UIMessage } from "ai"
import { Bot, UserRound } from "lucide-react"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"

import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Message, MessageContent, MessageHeader } from "@/components/ui/message"
import { MessageScrollerItem } from "@/components/ui/message-scroller"

type ChatMessageProps = {
  message: UIMessage
  scrollAnchor: boolean
}

export function ChatMessage({ message, scrollAnchor }: ChatMessageProps) {
  const isUser = message.role === "user"
  const isAssistant = message.role === "assistant"
  const textParts = message.parts.filter((part) => part.type === "text")

  return (
    <MessageScrollerItem messageId={message.id} scrollAnchor={scrollAnchor}>
      <Message align={isUser ? "end" : "start"}>
        <div
          className={`mt-5 flex size-8 shrink-0 items-center justify-center rounded-full ${
            isUser
              ? "bg-secondary text-secondary-foreground"
              : "bg-primary/10 text-primary"
          }`}
        >
          {isUser ? (
            <UserRound aria-hidden="true" className="size-4" />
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
            <BubbleContent
              className={
                isAssistant
                  ? "[&_a]:text-primary [&_a]:underline [&_blockquote]:border-l-2 [&_blockquote]:pl-3 [&_code]:rounded [&_code]:bg-background/70 [&_code]:px-1 [&_code]:py-0.5 [&_ol]:my-2 [&_ol]:list-decimal [&_ol]:pl-5 [&_p:first-child]:mt-0 [&_p:last-child]:mb-0 [&_p]:my-2 [&_pre]:my-2 [&_pre]:overflow-x-auto [&_pre]:rounded-md [&_pre]:bg-background/70 [&_pre]:p-3 [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_ul]:my-2 [&_ul]:list-disc [&_ul]:pl-5"
                  : "whitespace-pre-wrap"
              }
            >
              {textParts.map((part, partIndex) =>
                isAssistant ? (
                  <ReactMarkdown
                    key={`${message.id}-${partIndex}`}
                    remarkPlugins={[remarkGfm]}
                  >
                    {part.text}
                  </ReactMarkdown>
                ) : (
                  <span key={`${message.id}-${partIndex}`}>{part.text}</span>
                )
              )}
            </BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
    </MessageScrollerItem>
  )
}
