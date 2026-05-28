import { PageView } from '@/modules/pages'
import { generatePageMetadata } from '@/modules/pages/lib/generate-page-metadata'

export const generateMetadata = () => {
	return generatePageMetadata('main')
}

const HomePage = () => {
	return <PageView slug='main' />
}

export default HomePage
