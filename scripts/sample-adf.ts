// Writes docs/sample-lead-adf.xml from fake test data: npx tsx scripts/sample-adf.ts
import { writeFileSync } from 'node:fs';
import { validateLead } from '../src/lib/lead/validate';
import { buildAdf } from '../src/lib/lead/adf';
const v = validateLead({
  type: 'brief', lang: 'en', body: 'SUV', condition: 'Used', vin: '1C4HJXEN5PW000000', stock: 'P0000',
  vehicleTitle: '2023 Jeep Wrangler Sahara 4xe', vehiclePrice: '$23,667', budgetMode: 'monthly', budget: '$400–$500',
  down: '$2,500–$5,000', hasTrade: 'yes', tradeYear: '2016', tradeMake: 'Honda', tradeModel: 'Civic LX', tradeMiles: '98500',
  tradeCondition: 'Good', timing: 'This week', name: 'Test Buyer', phone: '805-555-0100', email: 'test.buyer@example.com',
  contactPref: 'text', language: 'English', consent: true, elapsed: 40000,
}, new Date('2026-12-02T18:30:00Z'));
if (!v.ok) throw new Error(v.error);
writeFileSync('docs/sample-lead-adf.xml', buildAdf({ ...v.lead, id: '00000000-0000-4000-8000-000000000000' }) + '\n');
console.log('wrote docs/sample-lead-adf.xml');
