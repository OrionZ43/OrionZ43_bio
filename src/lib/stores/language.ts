import { writable } from 'svelte/store';

export const currentLang = writable<'ru' | 'en'>('ru');

export function toggleLanguage(): void {
    currentLang.update(l => l === 'ru' ? 'en' : 'ru');
}