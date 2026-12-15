const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

export function startStampNod() {
  const frame = document.querySelector('.lp-stamped');
  const host = frame?.querySelector('.lp-stamp');
  if (!frame || !host) return;

  let avatar = null;
  let hovering = false;

  const cheer = () => avatar?.set({ state: 'done' });

  frame.addEventListener('pointerenter', () => {
    hovering = true;
    cheer();
  });
  frame.addEventListener('pointerleave', () => {
    hovering = false;
    avatar?.look(null);
    avatar?.set({ state: 'idle' });
  });
  frame.addEventListener('pointermove', (event) => {
    if (!avatar) return;
    const box = host.getBoundingClientRect();
    const x = (event.clientX - (box.left + box.width / 2)) / 320;
    const y = (event.clientY - (box.top + box.height / 2)) / 320;
    avatar.look([clamp(x, -0.7, 0.7), clamp(y, -0.3, 0.3)]);
  });

  import('../../../src/web/lib/clay/avatar.js').then((module) => {
    const mount = () => {
      if (avatar || !module.clayAvailable()) return;
      avatar = module.createAvatar(host, { character: 'nod', color: 'pink', state: 'idle' });
      host.classList.add('is-live');
      if (hovering) cheer();
    };
    mount();
    module.subscribeClayAvailability(mount);
  });
}
