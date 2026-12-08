import type { AnchorHTMLAttributes, ReactNode } from "react";
import { Link as RouterLink } from "react-router-dom";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
  children: ReactNode;
  prefetch?: boolean;
  scroll?: boolean;
  replace?: boolean;
  passHref?: boolean;
  legacyBehavior?: boolean;
};

/**
 * React Router equivalent of next/link. Keeps the original `href` API so the
 * ported components stay byte-for-byte familiar, and leaves anchors, tel:,
 * mailto: and hash links as native browser links.
 */
export default function Link({
  href,
  prefetch: _prefetch,
  scroll: _scroll,
  passHref: _passHref,
  legacyBehavior: _legacyBehavior,
  replace,
  ...rest
}: Props) {
  if (href.startsWith("#") || /^(https?:|mailto:|tel:)/.test(href)) {
    const external = href.startsWith("http");
    return (
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      />
    );
  }

  return <RouterLink to={href} replace={replace} {...rest} />;
}
