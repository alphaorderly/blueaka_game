import type {
    EventData,
    ObjectImage,
} from '@/types/inventory-management/inventory';

interface EventAssetConfig {
    folder: string;
    sprites: ReadonlyArray<readonly [number, number]>;
}

const EVENT_ASSET_CONFIGS: Record<string, EventAssetConfig> = {
    'shale-final-report': {
        folder: 'shale-final-report',
        sprites: [
            [2, 1],
            [1, 3],
            [1, 4],
            [2, 2],
            [3, 2],
            [4, 2],
            [3, 3],
        ],
    },
    'shale-final-report-1week': {
        folder: 'shale-final-report',
        sprites: [
            [2, 1],
            [1, 3],
            [1, 4],
            [2, 2],
            [3, 2],
            [4, 2],
            [3, 3],
        ],
    },
    'gentle-the-outside-strong-the-inside': {
        folder: 'gentle-the-outside-strong-the-inside',
        sprites: [
            [2, 1],
            [3, 1],
            [1, 4],
            [2, 2],
            [3, 2],
            [4, 2],
            [3, 3],
        ],
    },
    'secret-midnight-party': {
        folder: 'secret-midnight-party',
        sprites: [
            [2, 1],
            [3, 1],
            [1, 4],
            [2, 2],
            [3, 2],
            [4, 2],
            [3, 3],
        ],
    },
    'hyakayori-swimsuit-nagusaki': {
        folder: 'hyakayori-swimsuit-nagusaki',
        sprites: [
            [1, 2],
            [3, 1],
            [1, 4],
            [2, 2],
            [3, 2],
            [4, 2],
            [3, 3],
        ],
    },
    'dive-into-ocean': {
        folder: 'dive-into-ocean',
        sprites: [
            [1, 2],
            [3, 1],
            [1, 4],
            [2, 2],
            [3, 2],
            [4, 2],
            [3, 3],
        ],
    },
};

const assetUrl = (relativePath: string): string => {
    const base = (import.meta.env?.BASE_URL ?? '/').replace(/\/$/, '');
    return `${base}/${relativePath.replace(/^\//, '')}`;
};

export const getEventBannerImage = (eventId: string): string | undefined => {
    const config = EVENT_ASSET_CONFIGS[eventId];
    if (!config) return undefined;
    return assetUrl(`images/events/${config.folder}/banner.webp`);
};

export const getObjectImage = (
    eventId: string,
    w: number,
    h: number
): ObjectImage | undefined => {
    const config = EVENT_ASSET_CONFIGS[eventId];
    if (!config) return undefined;

    const match = config.sprites.find(
        ([sw, sh]) => (sw === w && sh === h) || (sw === h && sh === w)
    );
    if (!match) return undefined;

    const [naturalW, naturalH] = match;
    return {
        src: assetUrl(
            `images/events/${config.folder}/${naturalW}x${naturalH}.webp`
        ),
        naturalW,
        naturalH,
    };
};

export const withEventAssets = (event: EventData): EventData => {
    const bannerImage = event.bannerImage ?? getEventBannerImage(event.id);
    return {
        ...event,
        bannerImage,
        caseOptions: event.caseOptions.map((caseOption) => ({
            ...caseOption,
            objects: caseOption.objects.map((obj) => ({
                ...obj,
                image: obj.image ?? getObjectImage(event.id, obj.w, obj.h),
            })),
        })),
    };
};
