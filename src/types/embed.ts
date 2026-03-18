/**
 * This interface represents the JSON configuration stored in our SQLite database.
 * It maps directly to the Open Graph meta tags that Discord reads when unfurling a link.
 *
 * NOTE: Only these fields are supported by Discord link unfurls (og: meta tags).
 * Author, footer, fields, thumbnail etc. only work in bot-sent embeds via the Discord API
 * and are NOT available for link previews.
 */
export interface DiscordEmbedConfig {
  // og:title — the bold title of the embed
  title?: string;

  // og:description — the text below the title
  description?: string;

  // og:url — makes the title a clickable link
  url?: string;

  // og:site_name — the small grey text shown above the title
  site_name?: string;

  // og:image — the large image shown in the embed
  image?: string;

  // theme-color — the hex color for the left bar (e.g. "#7289da")
  color?: string;

  /**
   * POWER USER FEATURE:
   * When a human clicks the link, where should they actually land?
   * If null/undefined, defaults to the root of your subdomain.
   */
  redirect_url?: string;
}