import * as React from 'react';
export const Link: any = ({ href, children, ...p }: any) => <a href={typeof href === 'string' ? href : '#'} {...p}>{children}</a>;
export default Link;
