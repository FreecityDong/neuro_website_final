// Resolve public resources for both local development and repository-subpath hosting.
export const asset = path => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
