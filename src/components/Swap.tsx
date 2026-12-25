"use client";
import { useState } from "react";
type Layer = { k: number; id: string; node: React.ReactNode };
/** Changes a picture without an empty moment: the last one stays underneath until the new one has finished opening over it. */
export default function Swap({ id, className, children }: { id: string; className: string; children: React.ReactNode }) {
  const [layers, setLayers] = useState<Layer[]>([{ k: 0, id, node: children }]), top = layers[layers.length - 1];
  if (top.id !== id) setLayers([top, { k: top.k + 1, id, node: children }]);
  return <>{layers.map((l, i) => <div key={l.k} className={className} data-old={i < layers.length - 1 || l.k === 0 || undefined} aria-hidden={i < layers.length - 1 || undefined} onAnimationEnd={(e) => { if (e.target === e.currentTarget && i > 0) setLayers((x) => x.slice(-1)); }}>{l.node}</div>)}</>;
}
