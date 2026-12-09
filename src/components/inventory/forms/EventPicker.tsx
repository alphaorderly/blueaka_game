import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';

interface EventPickerProps {
    events: { id: string; name: string; bannerImage?: string }[];
    cases: { value: string; label: string }[];
    selectedEvent: string;
    selectedCase: string;
    onEventChange: (eventId: string) => void;
    onCaseChange: (caseId: string) => void;
}

export const EventPicker = ({
    events,
    cases,
    selectedEvent,
    selectedCase,
    onEventChange,
    onCaseChange,
}: EventPickerProps) => {
    const activeEvent = events.find((event) => event.id === selectedEvent);

    return (
        <div className="space-y-3">
            {activeEvent?.bannerImage && (
                <div className="bg-sunken relative aspect-video w-full overflow-hidden rounded-lg">
                    <img
                        src={activeEvent.bannerImage}
                        alt={activeEvent.name}
                        decoding="async"
                        className="size-full object-cover"
                    />
                    <span
                        aria-hidden
                        className="pointer-events-none absolute inset-0 rounded-lg shadow-[inset_0_0_0_1px_rgb(0_0_0/0.08)] dark:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.1)]"
                    />
                </div>
            )}

            <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_9rem] lg:grid-cols-1">
                <div className="grid min-w-0 gap-1.5">
                    <Label htmlFor="event-select">이벤트</Label>
                    <Select value={selectedEvent} onValueChange={onEventChange}>
                        <SelectTrigger id="event-select" className="w-full">
                            <SelectValue placeholder="선택" />
                        </SelectTrigger>
                        <SelectContent>
                            {events.map((event) => (
                                <SelectItem key={event.id} value={event.id}>
                                    <span className="flex min-w-0 items-center gap-2">
                                        {event.bannerImage && (
                                            <img
                                                src={event.bannerImage}
                                                alt=""
                                                aria-hidden
                                                loading="lazy"
                                                decoding="async"
                                                className="bg-sunken h-5 w-9 shrink-0 rounded-[3px] object-cover ring-1 ring-black/10 dark:ring-white/10"
                                            />
                                        )}
                                        <span className="truncate">
                                            {event.name}
                                        </span>
                                    </span>
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
                <div className="grid min-w-0 gap-1.5">
                    <Label htmlFor="case-select">회차</Label>
                    <Select
                        value={selectedCase}
                        onValueChange={onCaseChange}
                        disabled={cases.length === 0}
                    >
                        <SelectTrigger id="case-select" className="w-full">
                            <SelectValue placeholder="선택" />
                        </SelectTrigger>
                        <SelectContent>
                            {cases.map((option) => (
                                <SelectItem
                                    key={option.value}
                                    value={option.value}
                                >
                                    {option.label}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
            </div>
        </div>
    );
};
