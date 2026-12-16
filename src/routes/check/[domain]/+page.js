import { redirect } from '@sveltejs/kit';
export const prerender = true

export function load({ params }) {
  redirect(302, `/tools/validator/?domain=${params.domain}`);
}
