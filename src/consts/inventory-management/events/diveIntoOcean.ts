import { EventData } from '@/types/inventory-management/inventory';

export const diveIntoOceanEvent: EventData = {
    id: 'dive-into-ocean',
    name: 'DIVE into OCEAN!',
    description: '숨겨진 물건들을 찾아보세요!',
    startDate: '2026-12-08 11:00',
    endDate: '2026-12-22 10:59',
    caseOptions: [
        {
            value: 'case1',
            label: '1, 5, 9 회차',
            objects: [
                { w: 3, h: 2, count: 1, totalCount: 1 },
                { w: 1, h: 4, count: 3, totalCount: 3 },
                { w: 3, h: 1, count: 4, totalCount: 4 },
            ],
        },
        {
            value: 'case2',
            label: '2, 6, 10 회차',
            objects: [
                { w: 4, h: 2, count: 1, totalCount: 1 },
                { w: 2, h: 2, count: 4, totalCount: 4 },
                { w: 1, h: 2, count: 3, totalCount: 3 },
            ],
        },
        {
            value: 'case3',
            label: '3, 7, 11 회차',
            objects: [
                { w: 3, h: 3, count: 1, totalCount: 1 },
                { w: 2, h: 2, count: 3, totalCount: 3 },
                { w: 3, h: 1, count: 3, totalCount: 3 },
            ],
        },
        {
            value: 'case4',
            label: '4, 8, 12 회차',
            objects: [
                { w: 3, h: 2, count: 2, totalCount: 2 },
                { w: 2, h: 2, count: 3, totalCount: 3 },
                { w: 3, h: 1, count: 2, totalCount: 2 },
            ],
        },
        {
            value: 'case5',
            label: '13 회차 이상',
            objects: [
                { w: 4, h: 2, count: 2, totalCount: 2 },
                { w: 1, h: 4, count: 2, totalCount: 2 },
                { w: 3, h: 1, count: 2, totalCount: 2 },
            ],
        },
    ],
};
