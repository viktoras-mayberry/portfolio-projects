/**
 * ============================================
 * KRISTAN STUDIOS — CONTACT DETAILS
 * ============================================
 *
 * The single place for the studio's direct contact details. The Contact
 * section and the footer both read from this list, so editing it here
 * updates the whole site.
 */

import { AtSign, Mail, MessageCircle, type LucideIcon } from 'lucide-react';

export interface ContactLink {
  label: string;
  /** What visitors see, e.g. the address or handle. */
  value: string;
  href: string;
  icon: LucideIcon;
}

export const contactLinks: ContactLink[] = [
  {
    label: 'Email',
    value: 'kristanstudios@gmail.com',
    href: 'mailto:kristanstudios@gmail.com',
    icon: Mail,
  },
  {
    label: 'WhatsApp',
    value: '+234 814 893 1333',
    href: 'https://wa.me/2348148931333',
    icon: MessageCircle,
  },
  {
    label: 'X',
    value: '@ItsKristanos',
    href: 'https://x.com/ItsKristanos',
    icon: AtSign,
  },
];
