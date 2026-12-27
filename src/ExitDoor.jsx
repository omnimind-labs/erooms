import React, { useEffect, useRef } from 'react';
import { mountVault } from './lib/vault.js';

/* The vault keypad (src/lib/vault.js) as a React component. The keypad draws itself once; the
   game re-renders every second for its clock, so the latest props are read through a ref. */
export default function ExitDoor(props) {
  const host = useRef(null);
  const now = useRef(props);
  now.current = props;
  useEffect(() => {
    const p = now.current;
    const door = mountVault(host.current, {
      digits: p.digits.map((d) => (d.on === 'true' ? String(d.v) : null)),
      motion: p.motion !== 'off',
      sound: (name) => now.current.onSound(name),
      onSubmit: (code) => now.current.onSubmit(code),
      onOpen: () => now.current.onOpen(),
      onBack: () => now.current.onBack(),
    });
    return () => door.destroy();
  }, []);
  return <div className="vk-host" ref={host} />;
}
