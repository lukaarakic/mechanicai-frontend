"use client";

import ChatMessages from "@/app/(app)/chat/[id]/ChatMessages";
import { sendGuestMessageAction } from "@/app/lib/actions/guest-chat";
import { Message } from "@/app/types/chat";

const GUEST = { avatar: null, first_name: null };

// The normal chat for a visitor without an account. `footer` replaces the
// message box once every question is answered.
const GuestChat = ({
  messages,
  footer,
}: {
  messages: Message[];
  footer: React.ReactNode;
}) => (
  <ChatMessages
    messages={messages}
    messagesRemaining={null}
    user={GUEST}
    sendMessage={sendGuestMessageAction}
    footer={footer}
  />
);

export default GuestChat;
