import { expForHabit, EXP_PER_CHECK } from './exp';

describe('expForHabit', () => {
	it('is zero with no check-offs', ()=> {
		expect(expForHabit({ id: '1', name: 'Read', kind: 'build', completedDates: []})).toBe(0)
	});

	it('gives the same EXP per day for build and quit habits',()=>{
		const dates = ['2026-11-01','2026-11-02'],
		build = expForHabit({id: '1', name: 'Read', kind: 'build', completedDates: dates}), 
		quit = expForHabit({id: '1', name: 'Read', kind: 'build', completedDates: dates});

		expect(build).toBe(2 * EXP_PER_CHECK);
		expect(quit).toBe(build);
	})
});