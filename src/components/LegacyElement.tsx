import { createElement, type HTMLAttributes } from 'react';

type LegacyElementProps = {
  tag: string;
  attributes?: Record<string, unknown>;
  html: string;
};

/** Renders one original HTML element while React owns the surrounding page tree. */
export default function LegacyElement({ tag, attributes = {}, html }: LegacyElementProps) {
  const props: Record<string, unknown> = { ...attributes };
  if ('class' in props) {
    props.className = props.class;
    delete props.class;
  }
  return createElement(tag, { ...props, dangerouslySetInnerHTML: { __html: html } });
}
