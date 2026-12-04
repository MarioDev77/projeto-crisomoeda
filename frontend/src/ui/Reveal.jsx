import { useRef } from 'react';
import useReveal from '../hooks/useReveal.js';

/* Revela o elemento ao entrar na tela; `delay` escalona itens de uma lista. */
export default function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const ref = useRef(null);
  const shown = useReveal(ref);
  return (
    <Tag ref={ref} className={`rv ${shown ? 'in' : ''} ${className}`.trim()} style={{ '--i': delay }} {...rest}>
      {children}
    </Tag>
  );
}
