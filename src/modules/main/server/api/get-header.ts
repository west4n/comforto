import type { Payload } from 'payload'

type Args = {
	payload: Payload
}

export const getHeader = async ({ payload }: Args) => {
	return await payload.findGlobal({
		slug: 'header',
		depth: 2,
	})
}
