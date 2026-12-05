const { test, expect } = require('@playwright/test');
const { url, buy, finish } = require('./helpers');

test('R1: 7 tickets shows the limit message and disables Checkout', async ({ page }) => {
  await buy(page, 'movie', 7);
  await expect(page.getByTestId('qty-error')).toHaveText('Limit is 6 tickets per order');
  await expect(page.getByTestId('checkout')).toBeDisabled();
});
test('R1: 6 tickets is allowed', async ({ page }) => {
  await buy(page, 'movie', 6);
  await expect(page.getByTestId('qty-error')).toHaveText('');
  await expect(page.getByTestId('checkout')).toBeEnabled();
});
test('R2: three tickets to Bonfire mean $7.50 in service fees', async ({ page }) => {
  await buy(page, 'bonfire', 3);
  await expect(page.getByTestId('fees')).toHaveText('$7.50');
});
test('R3: CAMP10 takes 10% off tickets and leaves fees alone', async ({ page }) => {
  await buy(page, 'movie', 2);
  await page.getByTestId('code').fill('CAMP10');
  await page.getByTestId('apply').click();
  await expect(page.getByTestId('discount')).toHaveText('-$2.40');
  await expect(page.getByTestId('fees')).toHaveText('$5.00');
});
test('R3: applying CAMP10 twice says already applied and keeps one discount', async ({ page }) => {
  await buy(page, 'movie', 2);
  await page.getByTestId('code').fill('CAMP10');
  await page.getByTestId('apply').click();
  await page.getByTestId('apply').click();
  await expect(page.getByTestId('code-message')).toHaveText('Code already applied');
  await expect(page.getByTestId('discount')).toHaveText('-$2.40');
});
test('R3: an unknown code says Unknown code', async ({ page }) => {
  await buy(page, 'movie', 1);
  await page.getByTestId('code').fill('FREEBIE');
  await page.getByTestId('apply').click();
  await expect(page.getByTestId('code-message')).toHaveText('Unknown code');
  await expect(page.getByTestId('discount')).toHaveText('$0.00');
});
test('R4: the sold-out event says Sold out and cannot be bought', async ({ page }) => {
  await page.goto(url());
  await expect(page.getByTestId('left-trivia')).toHaveText('Sold out');
  await expect(page.getByTestId('buy-trivia')).toBeDisabled();
});
test('R5: an email without a dot after the @ is rejected and no order is placed', async ({ page }) => {
  await buy(page, 'movie', 1);
  await finish(page, 'sam@campus');
  await expect(page.getByTestId('email-error')).toHaveText('Enter a valid email');
  await expect(page.getByTestId('confirm-title')).toBeHidden();
});
test('R5: an email with text, @ and a dotted domain is accepted', async ({ page }) => {
  await buy(page, 'movie', 1);
  await finish(page, 'sam@campus.edu');
  await expect(page.getByTestId('confirm-title')).toHaveText('Order confirmed');
});
test('R6: after buying 2 Movie Night tickets, 18 are left', async ({ page }) => {
  await buy(page, 'movie', 2);
  await finish(page);
  await expect(page.getByTestId('order-number')).toContainText('CT-');
  await page.getByTestId('again').click();
  await expect(page.getByTestId('left-movie')).toHaveText('18 left');
});
test('R7: the worked example totals $26.60', async ({ page }) => {
  await buy(page, 'movie', 2);
  await page.getByTestId('code').fill('CAMP10');
  await page.getByTestId('apply').click();
  await expect(page.getByTestId('subtotal')).toHaveText('$24.00');
  await expect(page.getByTestId('total')).toHaveText('$26.60');
});
test('R7: confirmation shows the same total as checkout', async ({ page }) => {
  await buy(page, 'bonfire', 4);
  await finish(page);
  await expect(page.getByTestId('confirm-total')).toHaveText('Total paid: $42.00');
});
