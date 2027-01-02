export function areDatesEqual(date1: Date, date2: Date): boolean {
  return date1.getTime() === date2.getTime();
}

function formatInUserTimezone(date: Date, userTimezone: string): string {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: userTimezone,
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZoneName: 'short',
  }).format(date);
}

type DateFormatOptions = {
  locale?: string;
  style?: 'short' | 'medium' | 'long' | 'full';
};

export function formatUserDate(
  date: Date,
  usrlocale: string = 'en-GB',
  options: DateFormatOptions = {},
): string {
  const { locale = usrlocale, style = 'medium' } = options;

  return new Intl.DateTimeFormat(locale, {
    dateStyle: style,
    timeStyle: style,
  }).format(date);
}

export function formatAsISO(date: Date): string {
  const year = date.getFullYear();
  // Month is zero-indexed, so add 1
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const day = date.getDate().toString().padStart(2, '0');
  return `${year}-${month}-${day}`;
}

// const eventDate = new Date('2024-09-16T14:30:00.000Z');
// console.log(formatUserFriendlyDate(eventDate, usrlocale = 'en-GB', { style: 'full' }));

export function add_years(dt: Date, years: number) {
  // Set the full year of the provided date to the result of adding n years to its current full year
  return new Date(dt.setFullYear(dt.getFullYear() + years));
}

export function compareDates(date1: Date, date2: Date): number {
  // Returns negative if date1 is earlier, 0 if equal, positive if date1 is later
  return date1.getTime() - date2.getTime();
}

// const events = [
//   { name: 'Product Launch', date: new Date('2024-10-01') },
//   { name: 'Team Meeting', date: new Date('2024-09-20') },
//   { name: 'Q4 Review', date: new Date('2024-12-15') }
// ];

// // Sort events chronologically
// events.sort((a, b) => compareDates(a.date, b.date));
