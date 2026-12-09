import { Code2, Layers, Database, Rocket, ShieldCheck, Smartphone } from 'lucide-react';
const icons = { code: Code2, layers: Layers, database: Database, rocket: Rocket, shield: ShieldCheck, smartphone: Smartphone };
export default function ServiceIcon({ name, size = 25 }: { name: keyof typeof icons; size?: number }) {
  const Icon = icons[name];
  return <Icon size={size} strokeWidth={1.7} aria-hidden="true" />;
}
