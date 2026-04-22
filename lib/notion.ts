import { Client, collectPaginatedAPI, isFullDatabase, isFullPage } from "@notionhq/client";
import type { PageObjectResponse } from "@notionhq/client";
import { NotionToMarkdown } from "notion-to-md";

/** Valor de la propiedad cuando Notion la devuelve como `type: "title"`. */
export type TitlePropertyValue = Extract<
  PageObjectResponse["properties"][string],
  { type: "title" }
>;

type RichTextPropertyValue = Extract<
  PageObjectResponse["properties"][string],
  { type: "rich_text" }
>;

type DatePropertyValue = Extract<
  PageObjectResponse["properties"][string],
  { type: "date" }
>;

type SelectPropertyValue = Extract<
  PageObjectResponse["properties"][string],
  { type: "select" }
>;

const notion = new Client({
  auth: process.env.NOTION_TOKEN,
});

const n2m = new NotionToMarkdown({ notionClient: notion });

export { notion };

function requireEnv(name: "NOTION_TOKEN" | "NOTION_DATABASE_ID"): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export type PublishedEntry = {
  id: string;
  title: string;
  slug: string;
};

export type BlogEntry = {
  id: string;
  title: string;
  slug: string;
  date: string;
  extract: string;
};

async function getDataSourceId(): Promise<string> {
  const databaseId = requireEnv("NOTION_DATABASE_ID");
  const database = await notion.databases.retrieve({ database_id: databaseId });
  if (!isFullDatabase(database)) {
    throw new Error("Could not load full database metadata (data sources).");
  }
  const dataSourceId = database.data_sources[0]?.id;
  if (!dataSourceId) {
    throw new Error("Database has no data sources to query.");
  }
  return dataSourceId;
}

function extractPageFields(page: PageObjectResponse): PublishedEntry {
  const titulo = page.properties.Título;
  const title =
    titulo?.type === "title"
      ? (titulo as TitlePropertyValue).title[0]?.plain_text ?? "(sin titulo)"
      : "(sin titulo)";

  const slugProp = page.properties.Slug;
  const slug =
    slugProp?.type === "rich_text"
      ? (slugProp as RichTextPropertyValue).rich_text[0]?.plain_text ?? ""
      : "";

  return { id: page.id, title, slug };
}

/**
 * Queries the Notion database (via its data source) and returns pages whose
 * Status property "Estado" equals "Publicado".
 */
export async function getPublishedEntries(): Promise<PublishedEntry[]> {
  requireEnv("NOTION_TOKEN");
  const dataSourceId = await getDataSourceId();

  const results = await collectPaginatedAPI(notion.dataSources.query, {
    data_source_id: dataSourceId,
    filter: {
      property: "Estado",
      type: "status",
      status: { equals: "Publicado" },
    },
  });

  return results.filter(isFullPage).map(extractPageFields);
}

/**
 * Finds a single published page by its Slug property.
 */
export async function getEntryBySlug(slug: string): Promise<PublishedEntry | null> {
  requireEnv("NOTION_TOKEN");
  const dataSourceId = await getDataSourceId();

  const results = await collectPaginatedAPI(notion.dataSources.query, {
    data_source_id: dataSourceId,
    filter: {
      and: [
        {
          property: "Slug",
          type: "rich_text",
          rich_text: { equals: slug },
        },
        {
          property: "Estado",
          type: "status",
          status: { equals: "Publicado" },
        },
      ],
    },
  });

  const page = results.filter(isFullPage)[0];
  if (!page) return null;

  return extractPageFields(page);
}

function extractBlogFields(page: PageObjectResponse): BlogEntry {
  const base = extractPageFields(page);

  const fechaProp = page.properties.Fecha;
  const date =
    fechaProp?.type === "date"
      ? (fechaProp as DatePropertyValue).date?.start ?? ""
      : "";

  const extractoProp = page.properties.Extracto;
  const extract =
    extractoProp?.type === "rich_text"
      ? (extractoProp as RichTextPropertyValue).rich_text
          .map((t) => t.plain_text)
          .join("")
      : "";

  return { ...base, date, extract };
}

/**
 * Returns published pages whose Sección is "Blog" and Estado is "Publicado",
 * sorted by date descending.
 */
export async function getBlogEntries(): Promise<BlogEntry[]> {
  requireEnv("NOTION_TOKEN");
  const dataSourceId = await getDataSourceId();

  const results = await collectPaginatedAPI(notion.dataSources.query, {
    data_source_id: dataSourceId,
    filter: {
      and: [
        {
          property: "Sección",
          type: "select",
          select: { equals: "Blog" },
        },
        {
          property: "Estado",
          type: "status",
          status: { equals: "Publicado" },
        },
      ],
    },
  });

  const entries = results.filter(isFullPage).map(extractBlogFields);
  entries.sort((a, b) => (b.date > a.date ? 1 : b.date < a.date ? -1 : 0));
  return entries;
}

/**
 * Finds a single published blog post by its Slug property,
 * returning full blog fields (date, extract).
 */
export async function getBlogPostBySlug(slug: string): Promise<BlogEntry | null> {
  requireEnv("NOTION_TOKEN");
  const dataSourceId = await getDataSourceId();

  const results = await collectPaginatedAPI(notion.dataSources.query, {
    data_source_id: dataSourceId,
    filter: {
      and: [
        {
          property: "Slug",
          type: "rich_text",
          rich_text: { equals: slug },
        },
        {
          property: "Sección",
          type: "select",
          select: { equals: "Blog" },
        },
        {
          property: "Estado",
          type: "status",
          status: { equals: "Publicado" },
        },
      ],
    },
  });

  const page = results.filter(isFullPage)[0];
  if (!page) return null;

  return extractBlogFields(page);
}

/**
 * Converts a Notion page's block content into a Markdown string.
 */
export async function getEntryContent(pageId: string): Promise<string> {
  const mdBlocks = await n2m.pageToMarkdown(pageId);
  const mdString = n2m.toMarkdownString(mdBlocks);
  return mdString.parent ?? "";
}
