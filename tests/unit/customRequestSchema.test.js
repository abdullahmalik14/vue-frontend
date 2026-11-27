import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const product = JSON.parse(
  readFileSync(
    new URL('../../src/dev/utils/customRequest/customRequest.schema.json', import.meta.url),
    'utf8',
  ),
);

describe('custom request product', () => {
  it('is one product blob with deadlines and no order', () => {
    expect(product.accept_requests).toBe(true);
    expect(product.currency).toBe('USD');
    expect(product.kinks.deadlines[0]).toEqual({ label: '1 Week', price: 30 });
    expect(product.clips.video_lengths).toHaveLength(4);
    expect(product.kinks.video_lengths).toBeUndefined();
    expect(product.orders).toBeUndefined();
    expect(product.payment).toBeUndefined();
    expect(JSON.stringify(product)).not.toContain('amount_minor');
    expect(JSON.stringify(product).toLowerCase()).not.toContain('figma');
  });
});
