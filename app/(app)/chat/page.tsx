import { redirect } from "next/navigation";

// A new diagnosis starts in the garage. Kept for old links and bookmarks.
const NewChat = () => redirect("/dashboard");

export default NewChat;
