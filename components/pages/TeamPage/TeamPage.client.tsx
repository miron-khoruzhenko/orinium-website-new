'use client'

import type { TeamPageData, Department, MemberWithRole } from "@/types/sanity";
import MemberCard from "./MemberCard";

interface TeamPageClientProps {
  data: TeamPageData | null;
}

function MemberGrid({ members, size = 'sm' }: { members: MemberWithRole[]; size?: 'lg' | 'md' | 'sm' }) {
  const activeMembers = members.filter(Boolean);

  const gridClasses = {
    lg: `grid sm:grid-cols-2 ${activeMembers.length < 3 ? 'md:grid-cols-2 max-w-2xl mx-auto' : 'md:grid-cols-3'} gap-8`,
    md: 'grid grid-cols-2 md:grid-cols-3 gap-6',
    sm: 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4',
  };

  return (
    <div className={gridClasses[size]}>
      {activeMembers.map((m) => (
        <MemberCard
          key={m.member?._id || m.member?.name}
          name={m.member?.name || ''}
          role={m.role}
          profilePictureUrl={m.member?.profilePictureUrl}
          profilePictureAlt={m.member?.profilePictureAlt}
          socials={m.member?.socials}
          size={size}
        />
      ))}
    </div>
  );
}

function DepartmentBlock({ dept }: { dept: Department }) {
  return (
    <div className="py-12">
      {/* Название департамента */}
      <h3 className="font-display font-bold text-3xl mb-8 border-l-4 border-black pl-4">{dept.name}</h3>

      {/* Контейнер департамента: Лидер слева, остальные справа */}
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Лидер департамента — крупная карточка */}
        {dept.leader && (
          <div className="w-full lg:w-1/3 max-w-[320px] shrink-0">
            <MemberCard
              name={dept.leader.member?.name || ''}
              role={dept.leader.role}
              profilePictureUrl={dept.leader.member?.profilePictureUrl}
              profilePictureAlt={dept.leader.member?.profilePictureAlt}
              socials={dept.leader.member?.socials}
              size="lg"
            />
          </div>
        )}

        {/* Участники департамента */}
        {dept.members && dept.members.length > 0 && (
          <div className="flex-1">
            <MemberGrid members={dept.members} size="md" />
          </div>
        )}
      </div>
    </div>
  );
}

export default function TeamPageClient({ data }: TeamPageClientProps) {
  if (!data) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <p className="text-gray-500">No team data available.</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      {/* Заголовок страницы */}
      <div className="mb-20 text-center">
        <h1 className="font-display font-bold text-5xl lg:text-6xl mb-6">{data.title}</h1>
        {data.subtitle && (
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">{data.subtitle}</p>
        )}
      </div>

      {/* Основатели */}
      {data.founders && data.founders.length > 0 && (
        <section className="mb-24">
          <div className="text-center mb-12">
            <h2 className="font-display font-bold text-3xl inline-block relative">
              {data.foundersTitle}
              <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-12 h-1 bg-black"></span>
            </h2>
          </div>
          <div className="flex justify-center">
            <div className="w-full max-w-4xl">
              <MemberGrid members={data.founders} size="lg" />
            </div>
          </div>
        </section>
      )}

      {/* Департаменты */}
      {data.departments && data.departments.length > 0 && (
        <section>
          {data.departmentsTitle && (
            <div className="text-center mb-12">
              <h2 className="font-display font-bold text-3xl inline-block relative">
                {data.departmentsTitle}
                <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-12 h-1 bg-black"></span>
              </h2>
            </div>
          )}
          
          <div className="space-y-4">
            {data.departments.filter(Boolean).map((dept) => (
              <DepartmentBlock key={dept.name} dept={dept} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
