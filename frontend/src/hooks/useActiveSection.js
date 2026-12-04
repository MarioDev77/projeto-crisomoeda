import { useEffect, useState } from 'react';

/* Retorna o id da seção que está na faixa de leitura (35% da tela). */
export default function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + window.innerHeight * 0.35;
      let found = ids[0];
      ids.forEach((id) => { const s = document.getElementById(id); if (s && s.offsetTop <= y) found = id; });
      setActive(found);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [ids]);
  return active;
}
