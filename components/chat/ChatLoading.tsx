import { Bot } from "lucide-react"

import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Message, MessageContent, MessageHeader } from "@/components/ui/message"
import { MessageScrollerItem } from "@/components/ui/message-scroller"

export function ChatLoading() {
  return (
    <MessageScrollerItem>
      <Message>
        <div className="mt-5 flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
          <Bot aria-hidden="true" className="size-4" />
        </div>
        <MessageContent>
          <MessageHeader className="px-1">助手</MessageHeader>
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
  )
}
