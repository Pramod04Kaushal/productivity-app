export const isSameDate = (date1: Date, date2: Date) =>
    date1.getFullYear() === date2.getFullYear() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getDate() === date2.getDate();

// Local-time key such as "2026-12-19", used to look up events for a day.
export const toDateKey = (date: Date) =>
    [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, "0"),
        String(date.getDate()).padStart(2, "0"),
    ].join("-");

export const getMonthDates = (year: number, month: number) => {
    const firstDayOffset = (new Date(year, month, 1).getDay() + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    return Array.from({ length: 42 }, (_, index) => {
        const date = index - firstDayOffset + 1;

        return date >= 1 && date <= daysInMonth ? date : null;
    });
};

// Moves by whole months and clamps the day (31 Jan + 1 month = 28/29 Feb).
export const changeMonth = (date: Date, amount: number) => {
    const targetMonth = new Date(date.getFullYear(), date.getMonth() + amount, 1);

    const lastDay = new Date(
        targetMonth.getFullYear(),
        targetMonth.getMonth() + 1,
        0
    ).getDate();

    return new Date(
        targetMonth.getFullYear(),
        targetMonth.getMonth(),
        Math.min(date.getDate(), lastDay)
    );
};

export const getWeekDates = (date: Date) => {
    const monday = new Date(date);
    const dayOffset = (date.getDay() + 6) % 7;

    monday.setDate(date.getDate() - dayOffset);

    return Array.from({ length: 7 }, (_, index) => {
        const current = new Date(monday);
        current.setDate(monday.getDate() + index);
        return current;
    });
};
