import { Helmet } from "react-helmet-async";
import { SITE_URL } from "@/lib/links";

type Props = {
  /** Path on naskenhealth.com, e.g. "/about". Omit for pages that must not be indexed. */
  path?: string;
  title: string;
  description: string;
  noindex?: boolean;
};

const OG_IMAGE = `${SITE_URL}/og-image.png`;

// Every page renders this once. The matching tags in index.html carry data-rh="true",
// so Helmet replaces them instead of adding duplicates.
export default function Seo({ path, title, description, noindex }: Props) {
  const url = path ? `${SITE_URL}${path}` : undefined;
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {noindex && <meta name="robots" content="noindex" />}
      {url && <link rel="canonical" href={url} />}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Nasken Health" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      {url && <meta property="og:url" content={url} />}
      <meta property="og:image" content={OG_IMAGE} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content="Nasken Health" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={OG_IMAGE} />
    </Helmet>
  );
}
