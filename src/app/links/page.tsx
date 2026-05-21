import links from './links.json'
import { Globe, GraduationCap, Bot, TrendingUp, Wrench, Users } from 'lucide-react'

const iconMap: Record<string, React.ReactNode> = {
	academic: <GraduationCap className='size-5' />,
	ai: <Bot className='size-5' />,
	finance: <TrendingUp className='size-5' />,
	tools: <Wrench className='size-5' />,
	friends: <Users className='size-5' />
}

export default function LinksPage() {
	return (
		<div className='mx-auto max-w-3xl px-6 pt-32 pb-20'>
			<h1 className='text-primary mb-2 text-3xl font-bold'>资源导航</h1>
			<p className='text-secondary mb-10 text-sm'>常用学术、AI、金融工具与友链汇总</p>

			<div className='space-y-8'>
				{links.map((category) => (
					<section key={category.category}>
						<div className='mb-4 flex items-center gap-2'>
							<span className='text-brand'>{iconMap[category.icon] || <Globe className='size-5' />}</span>
							<h2 className='text-primary text-lg font-semibold'>{category.category}</h2>
						</div>
						<div className='grid grid-cols-2 gap-3 max-sm:grid-cols-1'>
							{category.links.map((link) => (
								<a
									key={link.url}
									href={link.url}
									target='_blank'
									rel='noopener noreferrer'
									className='group rounded-2xl border border-white/40 bg-white/40 p-4 backdrop-blur-md transition-all hover:bg-white/60 hover:shadow-lg'
									style={{
										boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.3)'
									}}
								>
									<div className='text-primary text-sm font-medium group-hover:text-[var(--color-brand)]'>{link.name}</div>
									<div className='text-secondary mt-0.5 text-xs'>{link.desc}</div>
								</a>
							))}
						</div>
					</section>
				))}
			</div>
		</div>
	)
}
