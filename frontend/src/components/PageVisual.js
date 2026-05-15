import { useEffect, useState } from "react";

const placeholderSrc = `${process.env.PUBLIC_URL || ""}/images/placeholder.svg`;

/**
 * Local images from `/public/images` load reliably; shows a neutral placeholder if a file is missing.
 */
export default function PageVisual({ src, alt = "", className = "", imgClassName = "" }) {
  const [current, setCurrent] = useState(src);

  useEffect(() => {
    setCurrent(src);
  }, [src]);

  return (
    <div className={`overflow-hidden bg-slate-200/80 dark:bg-slate-800/80 ${className}`}>
      <img
        src={current}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={`h-full w-full object-cover ${imgClassName}`}
        onError={() => {
          if (current !== placeholderSrc) setCurrent(placeholderSrc);
        }}
      />
    </div>
  );
}
