'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import * as React from 'react';
import { DayPicker } from 'react-day-picker';

import { cn } from '@/lib/utils';

import { buttonVariants } from '@/components/ui/button';

export type CalendarProps = React.ComponentProps<typeof DayPicker>;

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  ...props
}: CalendarProps) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn(`p-3`, className)}
      classNames={{
        months: `relative flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0`,
        month: `space-y-4`,
        month_caption: `flex justify-center pt-1 relative items-center h-7`,
        caption_label: `text-sm font-medium`,
        nav: `absolute inset-x-1 top-1 z-10 flex items-center justify-between`,
        button_previous: cn(
          buttonVariants({ variant: `outline` }),
          `h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100`,
        ),
        button_next: cn(
          buttonVariants({ variant: `outline` }),
          `h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100`,
        ),
        month_grid: `w-full border-collapse space-y-1`,
        weekdays: `flex`,
        weekday: `text-muted-foreground rounded-md w-9 font-normal text-[0.8rem]`,
        week: `flex w-full mt-2`,
        day: `h-9 w-9 text-center text-sm p-0 relative [&:has([aria-selected])]:bg-pink-200 first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20`,
        day_button: cn(
          buttonVariants({ variant: `ghost` }),
          `h-9 w-9 p-0 font-normal aria-selected:opacity-100`,
        ),
        selected: `[&>button]:bg-pink-400 [&>button]:text-black [&>button]:hover:bg-pink-400 [&>button]:focus:bg-pink-400`,
        range_middle: `[&>button]:bg-pink-200 [&>button]:text-accent-foreground [&>button]:hover:bg-pink-200`,
        today: `[&>button]:bg-pink-200 [&>button]:text-accent-foreground`,
        outside: `text-muted-foreground opacity-50`,
        disabled: `text-muted-foreground opacity-50`,
        hidden: `invisible`,
        ...classNames,
      }}
      components={{
        Chevron: ({ orientation }) =>
          orientation === `left` ? (
            <ChevronLeft className="h-4 w-4" />
          ) : (
            <ChevronRight className="h-4 w-4" />
          ),
      }}
      {...props}
    />
  );
}
Calendar.displayName = `Calendar`;

export { Calendar };
