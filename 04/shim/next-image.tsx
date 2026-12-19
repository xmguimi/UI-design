import React from 'react';
export default function Image(props: any) {
  const { src, alt, fill, priority, loader, placeholder, blurDataURL, quality, sizes, unoptimized, ...rest } = props;
  return <img src={typeof src === 'string' ? src : src && src.src} alt={alt || ''} {...rest} />;
}
