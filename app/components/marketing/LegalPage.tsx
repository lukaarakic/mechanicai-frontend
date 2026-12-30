import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { LEGAL_UPDATED } from "@/app/content/legal";

const LegalPage = ({ title, content }: { title: string; content: string }) => (
  <article>
    <header className="bg-accent text-accent-ink">
      <div className="page-wrap pt-4 pb-8 md:pb-12">
        <h1 className="page-title">{title}</h1>
        <p className="mt-5 text-base font-medium">Last updated: {LEGAL_UPDATED}</p>
      </div>
    </header>
    <div className="legal reading-body page-wrap py-8 md:py-12">
      <Markdown remarkPlugins={[remarkGfm]}>{content}</Markdown>
    </div>
  </article>
);

export default LegalPage;
