import { LucideIcon } from 'lucide-react';

export interface NavItem {
  name: string;
  href: string;
}

export interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}
