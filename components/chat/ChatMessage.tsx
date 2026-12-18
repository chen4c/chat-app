import type { UIMessage } from "ai"
import { Bot, UserRound } from "lucide-react"

import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Message, MessageContent, MessageHeader } from "@/components/ui/message"
import { MessageScrollerItem } from "@/components/ui/message-scroller"

type ChatMessageProps = {
  message: UIMessage
  scrollAnchor: boolean
}

export function ChatMessage({ message, scrollAnchor }: ChatMessageProps) {
  const isUser = message.role === "user"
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
            <BubbleContent className="whitespace-pre-wrap">
              {textParts.map((part, partIndex) => (
                <span key={`${message.id}-${partIndex}`}>{part.text}</span>
              ))}
            </BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
    </MessageScrollerItem>
  )
}
