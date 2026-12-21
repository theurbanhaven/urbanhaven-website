import type { MetadataRoute } from "next"
import { posts } from "./posts"
import { site, updated } from "./extra"

export default function sitemap():MetadataRoute.Sitemap {
  return [{url:site+"/blog"},...posts.map(p=>({
    url:site+"/blog/"+p.slug,lastModified:updated[p.slug] || p.date
  }))]
}
