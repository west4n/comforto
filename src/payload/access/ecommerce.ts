import type { Access, FieldAccess } from 'payload'

import type { User } from '@/payload-types'

const isAdminUser = (user: User | null | undefined) => {
	return Boolean(user?.roles?.includes('admin'))
}

export const isAdmin: Access = ({ req }) => {
	return isAdminUser(req.user as User | null | undefined)
}

export const isAuthenticated: Access = ({ req }) => {
	return Boolean(req.user)
}

export const isCustomer: FieldAccess = ({ req }) => {
	const user = req.user as User | null | undefined

	return Boolean(user && !isAdminUser(user))
}

export const adminOnlyFieldAccess: FieldAccess = ({ req }) => {
	return isAdminUser(req.user as User | null | undefined)
}

export const adminOrPublishedStatus: Access = ({ req }) => {
	if (isAdminUser(req.user as User | null | undefined)) {
		return true
	}

	return {
		_status: {
			equals: 'published',
		},
	}
}

export const isDocumentOwner: Access = ({ req }) => {
	const user = req.user as User | null | undefined

	if (isAdminUser(user)) {
		return true
	}

	if (!user) {
		return false
	}

	return {
		customer: {
			equals: user.id,
		},
	}
}
