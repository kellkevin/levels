import { localDateKey } from './date';

function parseKey(key: string): Date {
    const [ y, m, d ] = key.split('-').map(Number);
    return new Date(y, m - 1, d);   
}

export function currentStreak(completedDates: string[], today: string):number {
    const done = new Set(completedDates);
    const day  = parseKey(today);
    if(!done.has(today)) day.setDate(day.getDate() -1);
    let streak = 0;
    while (done.has(localDateKey(day))) {
        streak++; 
        day.setDate(day.getDate() - 1);
    }
    return streak;
}
