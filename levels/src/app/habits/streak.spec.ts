import { currentStreak} from './streak';

describe('currentStreak', () => {
    it('is zero with no check-offs', ()=> {
        expect(currentStreak([], '2026-12-14')).toBe(0);
    })

    it('counts a run that ends today', ()=> {
        expect(currentStreak(['2026-12-12','2026-12-13'], '2026-12-14')).toBe(2);
    });

    it('keeps a run alive only today is still unchecked', ()=> {
        expect(currentStreak(['2026-12-12','2026-12-13'], '2026-12-14')).toBe(2);
    });

    it('counts a run that ended two days ago', ()=> {
        expect(currentStreak(['2026-12-12','2026-12-13'], '2026-12-16')).toBe(0);
    });

    it('counts a run that ended two days ago with today checked off', ()=> {
        expect(currentStreak(['2026-12-12','2026-12-13','2026-12-16'], '2026-12-16')).toBe(1);
    });

    it('counts a run that ended two days ago with today checked off and yesterday skipped', ()=> {
        expect(currentStreak(['2026-12-12','2026-12-13','2026-12-16'], '2026-12-16')).toBe(1);
    });
    
    it('stops at a gap', ()=> {
        expect(currentStreak(['2026-12-10','2026-12-13','2026-12-14'], '2026-12-14')).toBe(2);
    });

    it('counts across a month boundary', () => {
    expect(currentStreak(['2026-11-29', '2026-11-30', '2026-12-01'], '2026-12-01')).toBe(3);
  });

  it('counts across a year boundary', () => {
    expect(currentStreak(['2026-12-30', '2026-12-31', '2027-01-01'], '2027-01-01')).toBe(3);
  });

  it('counts across the fall daylight-saving change', () => {
    expect(currentStreak(['2026-10-31', '2026-11-01', '2026-11-02'], '2026-11-02')).toBe(3);
  });


    it('ignores duplicate dates', ()=> {
        expect(currentStreak(['2026-12-13','2026-12-13','2026-12-14'], '2026-12-14')).toBe(2);
    });

})