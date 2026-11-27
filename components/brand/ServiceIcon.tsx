import { Code, Globe, Layers, Smartphone, Workflow, MessageSquare, Mic } from "lucide-react";
import type { Service } from "@/lib/site";

const map = {
  code: Code,
  globe: Globe,
  layers: Layers,
  smartphone: Smartphone,
  workflow: Workflow,
  message: MessageSquare,
  mic: Mic,
} as const;

export function ServiceIcon({ name, className }: { name: Service["icon"]; className?: string }) {
  const Icon = map[name];
  return <Icon className={className} aria-hidden="true" strokeWidth={1.75} />;
}
