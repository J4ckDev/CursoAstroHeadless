import type { InferEntrySchema, Render, RenderedContent } from "astro:content";

export interface Post {
  id: string;
  render(): Render[".md"];
  slug: string;
  body: string;
  collection: "postCollection";
  data: InferEntrySchema<"postCollection">;
  rendered?: RenderedContent;
  filePath?: string;
}
