import { test, describe } from 'node:test';
import assert from 'node:assert';
import { altLoreChapters } from './alt_lore.ts';

describe('altLoreChapters schema validation', () => {
    const validBlockTypes = ['text', 'orion', 'onyx', 'system', 'code', 'enemy', 'civilian', 'unknown'];

    test('should have unique IDs', () => {
        const ids = altLoreChapters.map(c => c.id);
        const uniqueIds = new Set(ids);
        assert.strictEqual(ids.length, uniqueIds.size, `IDs should be unique: ${ids}`);
    });

    test('should have required structure for each chapter', () => {
        altLoreChapters.forEach(chapter => {
            assert.ok(typeof chapter.id === 'number', `Chapter ${chapter.id} should have a numeric id`);
            assert.ok(chapter.ru, `Chapter ${chapter.id} should have RU content`);
            assert.ok(chapter.en, `Chapter ${chapter.id} should have EN content`);

            if (chapter.soundtrack) {
                assert.ok(typeof chapter.soundtrack === 'string' && chapter.soundtrack.startsWith('/'),
                    `Chapter ${chapter.id} soundtrack should be a valid path starting with /`);
            }

            assert.ok(chapter.ru.title, `Chapter ${chapter.id} RU should have a title`);
            assert.ok(chapter.ru.subtitle, `Chapter ${chapter.id} RU should have a subtitle`);
            assert.ok(Array.isArray(chapter.ru.blocks), `Chapter ${chapter.id} RU should have blocks array`);

            assert.ok(chapter.en.title, `Chapter ${chapter.id} EN should have a title`);
            assert.ok(chapter.en.subtitle, `Chapter ${chapter.id} EN should have a subtitle`);
            assert.ok(Array.isArray(chapter.en.blocks), `Chapter ${chapter.id} EN should have blocks array`);
        });
    });

    test('should have valid blocks in each chapter', () => {
        altLoreChapters.forEach(chapter => {
            ['ru', 'en'].forEach(lang => {
                const content = (chapter as any)[lang];
                content.blocks.forEach((block: any, index: number) => {
                    assert.ok(validBlockTypes.includes(block.type),
                        `Chapter ${chapter.id} ${lang} block ${index} has invalid type: ${block.type}`);
                    assert.ok(typeof block.content === 'string' && block.content.length > 0,
                        `Chapter ${chapter.id} ${lang} block ${index} has invalid or empty content`);
                });
            });
        });
    });
});
