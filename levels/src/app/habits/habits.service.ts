// habits.service.ts
import { Service, inject, signal, computed } from '@angular/core';
import { Habit, HabitKind, Effort } from './habit.model';
import { HabitStorage } from './habit-storage';
import { localDateKey } from './date';
import { expForHabit } from './exp';


@Service()
export class HabitsService {
  /* readonly habits = signal<Habit[]>([]);
  readonly today = new Date().toISOString().slice(0, 10);
   */
  readonly doneToday = computed(() =>
    this.habits().filter(h => h.completedDates.includes(this.today)).length
  );

  readonly totalExp = computed(() => 
    this.habits().reduce((sum, h) => sum + expForHabit(h), 0)
  ); 
 
  private readonly storage = inject(HabitStorage);
  readonly habits = signal<Habit[]>(this.storage.load());

  get today(): string {
    return localDateKey(); 
  }

   add(name: string, kind: HabitKind = 'build', effort: Effort ='easy') {
    this.habits.update(list => [
      ...list,
      { id: crypto.randomUUID(), name, completedDates: [],  kind, effort},
    ]);

    console.log("effort", effort);
    this.persist();
  }

  

  toggleToday(id: string) {
    this.habits.update(list => list.map(h => h.id !== id ? h : {
      ...h,
      completedDates: h.completedDates.includes(this.today)
        ? h.completedDates.filter(d => d !== this.today)
        : [...h.completedDates, this.today],
    }));
    this.persist();
  }
  private persist() {
    this.storage.save(this.habits());
  }
}
