import type { Payload } from 'payload'

type Args = {
	payload: Payload
}

export const getFooter = async ({ payload }: Args) => {
	return await payload.findGlobal({
		slug: 'footer',
		depth: 2,
	})
}
