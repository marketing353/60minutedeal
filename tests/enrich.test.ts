import { describe, it, expect } from 'vitest';
import { applySync, offSale } from '../scripts/lib/enrich.mjs';
import { parityProblem } from '../scripts/fetch-inventory.mjs';

const car = (vin: string, price = 20000) => ({ vin, stock: 'S' + vin, year: 2022, make: 'Jeep', model: 'Wrangler', trim: 'Sport', price, miles: 10000 });
const empty = () => ({ updated: '', syncs: 0, vehicles: {} as Record<string, any>, decode: {}, recalls: {} });
const fleet = (n: number) => Array.from({ length: n }, (_, i) => car('VIN' + String(i).padStart(14, '0')));

describe('vehicle history', () => {
  it('takes a car off sale after one miss and confirms sold after two', () => {
    const h = empty();
    const all = fleet(12);
    applySync(h, all);
    applySync(h, all.slice(1));
    expect(h.vehicles[all[0].vin].status).toBe('unconfirmed');
    expect(offSale(h).showing.map((e: any) => e.vin)).toContain(all[0].vin);
    applySync(h, all.slice(1));
    expect(h.vehicles[all[0].vin].status).toBe('sold');
  });

  it('brings a car back if it reappears', () => {
    const h = empty();
    const all = fleet(12);
    applySync(h, all);
    applySync(h, all.slice(1));
    applySync(h, all);
    expect(h.vehicles[all[0].vin].status).toBe('active');
    expect(h.vehicles[all[0].vin].goneOn).toBeUndefined();
  });

  it('refuses to mark cars sold when more than 30% vanish at once', () => {
    const h = empty();
    const all = fleet(20);
    applySync(h, all);
    const { problems } = applySync(h, all.slice(0, 10));
    expect(problems.length).toBe(1);
    expect(Object.values(h.vehicles).every((e: any) => e.status === 'active')).toBe(true);
  });

  it('records price changes', () => {
    const h = empty();
    const c = car('VIN00000000000001', 20000);
    applySync(h, [c]);
    applySync(h, [{ ...c, price: 19500 }]);
    expect(h.vehicles[c.vin].prices.map((p: any) => p[1])).toEqual([20000, 19500]);
  });
});

describe('price parity', () => {
  const lib = { 'Selling Price': 23667, 'Dealer Doc Fee': 85, 'EVR_fee': 37, 'Smog Check': 50, 'INTERNET PRICE': 23839 };
  it('passes when the advertised price matches the dealer build-up', () => {
    expect(parityProblem({ ...car('V1'), price: 23839, priceLib: lib })).toBeNull();
  });
  it('fails when the advertised price differs', () => {
    expect(parityProblem({ ...car('V1'), price: 22839, priceLib: lib })).toMatch(/advertised/);
  });
  it('fails when the build-up does not add up', () => {
    expect(parityProblem({ ...car('V1'), price: 23839, priceLib: { ...lib, 'Selling Price': 20000 } })).toMatch(/not selling price/);
  });
});
