'use client'

import dynamic from 'next/dynamic'
import config from '@/sanity.config'

// Отключаем SSR для Sanity Studio, чтобы Next.js не пытался рендерить 6000+ модулей на сервере.
// Это радикально ускоряет компиляцию в dev-режиме и убирает зависания.
const NextStudioDynamic = dynamic(
  () => import('next-sanity/studio').then((mod) => mod.NextStudio),
  { ssr: false }
)

const AdminPage = () => {
	return (
		<NextStudioDynamic config={config} /> 
	)
}

export default AdminPage