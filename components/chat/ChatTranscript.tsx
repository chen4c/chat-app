import type { UIMessage } from "ai"

import { ChatEmptyState } from "@/components/chat/ChatEmptyState"
import { ChatLoading } from "@/components/chat/ChatLoading"
import { ChatMessage } from "@/components/chat/ChatMessage"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller"

type ChatTranscriptProps = {
  messages: UIMessage[]
  isGenerating: boolean
  onSuggestionSelect: (suggestion: string) => void
}

export function ChatTranscript({
  messages,
  isGenerating,
  onSuggestionSelect,
}: ChatTranscriptProps) {
  return (
    <MessageScrollerProvider autoScroll>
      <MessageScroller className="flex-1">
        <MessageScrollerViewport
          aria-label="聊天消息"
          className="px-4 py-6 sm:px-8"
        >
          <MessageScrollerContent className="mx-auto w-full max-w-2xl gap-6">
            {messages.length === 0 ? (
              <ChatEmptyState onSuggestionSelect={onSuggestionSelect} />
            ) : (
              messages.map((message, messageIndex) => (
                <ChatMessage
                  key={message.id}
                  message={message}
                  scrollAnchor={messageIndex === messages.length - 1}
                />
              ))
            )}
            {isGenerating && <ChatLoading />}
          </MessageScrollerContent>
        </MessageScrollerViewport>
        <MessageScrollerButton
          aria-label="滚动到最新消息"
          className="end-1/2"
        />
      </MessageScroller>
    </MessageScrollerProvider>
  )
}
