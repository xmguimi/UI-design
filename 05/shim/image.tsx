import * as React from 'react';
export const Image: any = ({ src, alt, width, height, fill, ...p }: any) => <img src={typeof src === 'string' ? src : src?.src} alt={alt} width={width} height={height} {...p} />;
export default Image;
