'use client'

import { Github, Linkedin, Instagram } from "lucide-react";
import ImageWithSkeleton from "@/components/ui/ImageWithSkeleton";
import type { TeamMemberProfile, TeamMemberSocials } from "@/types/sanity";

// Иконка X (Twitter) — lucide пока не имеет её, рисуем вручную
function XIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

// Маппинг соц. сетей на иконки
const socialIcons: { key: keyof TeamMemberSocials; icon: React.ComponentType<{ className?: string }>; label: string }[] = [
  { key: 'github', icon: Github, label: 'GitHub' },
  { key: 'linkedin', icon: Linkedin, label: 'LinkedIn' },
  { key: 'x', icon: XIcon, label: 'X' },
  { key: 'instagram', icon: Instagram, label: 'Instagram' },
];

interface MemberCardProps {
  name: string;
  role?: string;
  profilePictureUrl?: string;
  profilePictureAlt?: string;
  socials?: TeamMemberSocials;
  size?: 'lg' | 'md' | 'sm';
}

export default function MemberCard({
  name,
  role,
  profilePictureUrl,
  profilePictureAlt,
  socials,
  size = 'md',
}: MemberCardProps) {
  const sizeClasses = {
    lg: 'aspect-square',   // Founders / Department Leaders
    md: 'aspect-square',   // Sub-department leaders
    sm: 'aspect-square',   // Members
  };

  const textClasses = {
    lg: { name: 'font-display font-bold text-xl', role: 'text-sm text-gray-600' },
    md: { name: 'font-display font-bold text-lg', role: 'text-sm text-gray-600' },
    sm: { name: 'font-display font-semibold text-base', role: 'text-xs text-gray-500' },
  };

  const activeSocials = socials
    ? socialIcons.filter(s => socials[s.key])
    : [];

  return (
    <div className="border border-black group">
      {/* Фото */}
      <div className={`${sizeClasses[size]} bg-gray-100 overflow-hidden`}>
        <ImageWithSkeleton
          loading="lazy"
          width={400}
          height={400}
          src={profilePictureUrl || `/home/profile_placeholder_man.webp`}
          alt={profilePictureAlt || name}
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
        />
      </div>

      {/* Инфо */}
      <div className="p-4">
        <div className={textClasses[size].name}>{name}</div>
        {role && <div className={textClasses[size].role}>{role}</div>}

        {/* Соц. сети */}
        {activeSocials.length > 0 && (
          <div className="flex gap-2 mt-3">
            {activeSocials.map(({ key, icon: Icon, label }) => (
              <a
                key={key}
                href={socials![key]!}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 border border-black flex items-center justify-center hover:bg-black hover:text-white transition-colors"
                aria-label={label}
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
