import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
    AVAILABLE_EVENTS,
    getEventBannerImage,
    getObjectImage,
} from '@/consts/inventory-management/events';

const publicPath = (assetUrl: string) =>
    resolve(process.cwd(), 'public', assetUrl.replace(/^\//, ''));

describe('event assets', () => {
    it('attaches existing banner and treasure sprite images to every built-in event', () => {
        for (const event of AVAILABLE_EVENTS) {
            expect(
                event.bannerImage,
                `${event.id} missing bannerImage`
            ).toBeTruthy();
            expect(
                existsSync(publicPath(event.bannerImage!)),
                `${event.id} banner file missing: ${event.bannerImage}`
            ).toBe(true);

            for (const caseOption of event.caseOptions) {
                for (const obj of caseOption.objects) {
                    expect(
                        obj.image,
                        `${event.id}/${caseOption.value} ${obj.w}x${obj.h} missing image`
                    ).toBeTruthy();
                    expect(
                        existsSync(publicPath(obj.image!.src)),
                        `${event.id}/${caseOption.value} sprite file missing: ${obj.image!.src}`
                    ).toBe(true);

                    const matchesDims =
                        (obj.image!.naturalW === obj.w &&
                            obj.image!.naturalH === obj.h) ||
                        (obj.image!.naturalW === obj.h &&
                            obj.image!.naturalH === obj.w);
                    expect(matchesDims).toBe(true);
                }
            }
        }
    });

    it('returns undefined for custom event IDs so UI falls back gracefully', () => {
        expect(getEventBannerImage('custom-12345')).toBeUndefined();
        expect(getObjectImage('custom-12345', 2, 1)).toBeUndefined();
    });
});
