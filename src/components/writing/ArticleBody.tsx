import Image from "next/image";
import type { ArticleBlock } from "@/types/content";
export function ArticleBody({ blocks }: { blocks: ArticleBlock[] }) {
  return (
    <div className="article-body">
      {blocks.map((block, index) => {
        switch (block.type) {
          case "paragraph":
            return <p key={`p-${index}`}>{block.text}</p>;
          case "heading":
            return (
              <h2 id={block.id} key={block.id}>
                {block.text}
              </h2>
            );
          case "quote":
            return (
              <blockquote
                className="article-pullquote"
                data-article-quote
                key={`q-${index}`}
              >
                <p>“{block.text}”</p>
                {block.attribution && <cite>{block.attribution}</cite>}
              </blockquote>
            );
          case "image":
            return (
              <figure
                className="article-inline-image"
                data-article-image
                key={`img-${index}`}
              >
                <div className="article-inline-image__frame">
                  <Image
                    src={block.src}
                    alt={block.alt}
                    fill
                    sizes="(max-width: 760px) 100vw, 760px"
                  />
                </div>
                <figcaption>{block.caption}</figcaption>
              </figure>
            );
          case "list":
            return (
              <ul key={`list-${index}`}>
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            );
          case "note":
            return (
              <aside className="article-note" key={`note-${index}`}>
                <span>{block.label}</span>
                <p>{block.text}</p>
              </aside>
            );
          default: {
            const exhaustive: never = block;
            return exhaustive;
          }
        }
      })}
    </div>
  );
}
