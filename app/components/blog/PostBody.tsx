import { PortableText, PortableTextComponents } from "@portabletext/react";
import type { PortableTextBlock } from "@portabletext/react";

const components: PortableTextComponents = {
  marks: {
    link: ({ value, children }) => {
      const href: string = value?.href ?? "";
      const external =
        /^https?:\/\//.test(href) && !href.includes("dashclue.com");
      return (
        <a
          href={href}
          {...(external
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
        >
          {children}
        </a>
      );
    },
  },
};

const PostBody = ({ value }: { value: PortableTextBlock[] }) => (
  <div className="markdown reading-body">
    <PortableText value={value} components={components} />
  </div>
);

export default PostBody;
