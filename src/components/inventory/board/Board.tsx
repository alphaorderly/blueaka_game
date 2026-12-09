import type { ComponentProps, ReactNode } from 'react';
import { GRID_HEIGHT, GRID_WIDTH } from '@/consts/inventory-management/events';
import type { ObjectImage } from '@/types/inventory-management/inventory';
import type { ObjectTypeColor } from '@/utils/inventory/colorUtils';
import { cn } from '@/lib/utils';
import {
    COLUMN_LABELS,
    gridArea,
    objectColorClass,
    objectColorVars,
} from './boardUtils';

interface BoardProps extends Omit<ComponentProps<'div'>, 'children'> {
    children: ReactNode;
}

export const Board = ({ children, className, style, ...props }: BoardProps) => {
    return (
        <div
            className={cn('grid gap-[3px] select-none', className)}
            style={{
                gridTemplateColumns: `0.875rem repeat(${GRID_WIDTH}, minmax(0, 1fr))`,
                gridTemplateRows: `0.875rem repeat(${GRID_HEIGHT}, auto)`,
                ...style,
            }}
            {...props}
        >
            {Array.from({ length: GRID_WIDTH }, (_, x) => (
                <span
                    key={`col-${x}`}
                    aria-hidden
                    className="text-faint self-start text-center text-[10px] leading-none font-medium"
                    style={{ gridColumn: x + 2, gridRow: 1 }}
                >
                    {COLUMN_LABELS[x]}
                </span>
            ))}
            {Array.from({ length: GRID_HEIGHT }, (_, y) => (
                <span
                    key={`row-${y}`}
                    aria-hidden
                    className="text-faint tabular self-center text-left text-[10px] leading-none font-medium"
                    style={{ gridColumn: 1, gridRow: y + 2 }}
                >
                    {y + 1}
                </span>
            ))}
            {children}
        </div>
    );
};

interface ObjectSpriteProps {
    image: ObjectImage;
    width: number;
    height: number;
    alt?: string;
    className?: string;
}

/** Renders an event treasure sprite fitted to a width×height cell box, rotating 90° when needed. */
export const ObjectSprite = ({
    image,
    width,
    height,
    alt = '',
    className,
}: ObjectSpriteProps) => {
    const needsRotate =
        image.naturalW !== image.naturalH &&
        image.naturalW > image.naturalH !== width > height;

    if (needsRotate) {
        return (
            <img
                src={image.src}
                alt={alt}
                aria-hidden={alt === ''}
                draggable={false}
                decoding="async"
                className={cn(
                    'pointer-events-none absolute top-1/2 left-1/2 max-w-none object-contain p-0.5 select-none',
                    className
                )}
                style={{
                    width: `${(height / width) * 100}%`,
                    height: `${(width / height) * 100}%`,
                    transform: 'translate(-50%, -50%) rotate(90deg)',
                }}
            />
        );
    }

    return (
        <img
            src={image.src}
            alt={alt}
            aria-hidden={alt === ''}
            draggable={false}
            decoding="async"
            className={cn(
                'pointer-events-none absolute inset-0 size-full object-contain p-0.5 select-none',
                className
            )}
        />
    );
};

interface ObjectBlockProps {
    x: number;
    y: number;
    width: number;
    height: number;
    color?: ObjectTypeColor;
    image?: ObjectImage;
    label?: ReactNode;
    className?: string;
}

/** A placed/found object drawn as one block spanning its cells. */
export const ObjectBlock = ({
    x,
    y,
    width,
    height,
    color,
    image,
    label,
    className,
}: ObjectBlockProps) => {
    if (image) {
        return (
            <div
                aria-hidden
                className={cn(
                    'pointer-events-none relative z-10 overflow-hidden rounded-[5px] bg-[color-mix(in_oklab,var(--obj-bg,var(--sunken))_52%,transparent)] shadow-[inset_0_0_0_1px_rgb(0_0_0/0.12)] dark:bg-[color-mix(in_oklab,var(--obj-bg-dark,var(--sunken))_48%,transparent)] dark:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.14)]',
                    className
                )}
                style={{
                    ...gridArea(x, y, width, height),
                    ...objectColorVars(color),
                }}
            >
                <ObjectSprite
                    image={image}
                    width={width}
                    height={height}
                    className="drop-shadow-[0_1px_2px_rgb(0_0_0/0.24)]"
                />
                {label !== undefined && (
                    <span
                        className={cn(
                            objectColorClass,
                            'tabular absolute top-1 left-1 z-10 flex size-4 items-center justify-center rounded-[3px] text-[10px] leading-none font-semibold shadow-xs ring-1 ring-black/10 dark:ring-white/15'
                        )}
                    >
                        {label}
                    </span>
                )}
            </div>
        );
    }

    return (
        <div
            aria-hidden
            className={cn(
                objectColorClass,
                'pointer-events-none z-10 flex items-start justify-start rounded-[5px] p-1.5 shadow-[inset_0_0_0_1px_rgb(0_0_0/0.08)] dark:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08)]',
                className
            )}
            style={{
                ...gridArea(x, y, width, height),
                ...objectColorVars(color),
            }}
        >
            {label !== undefined && (
                <span className="tabular text-[11px] leading-none font-semibold sm:text-xs">
                    {label}
                </span>
            )}
        </div>
    );
};

interface ShapeGlyphProps {
    w: number;
    h: number;
    className?: string;
}

/** Tiny w×h dot matrix used to identify an object by its footprint. */
export const ShapeGlyph = ({ w, h, className }: ShapeGlyphProps) => {
    return (
        <span
            aria-hidden
            className={cn('grid shrink-0 gap-[2px]', className)}
            style={{ gridTemplateColumns: `repeat(${w}, 5px)` }}
        >
            {Array.from({ length: w * h }, (_, i) => (
                <span key={i} className="size-[5px] rounded-[1px] bg-current" />
            ))}
        </span>
    );
};
