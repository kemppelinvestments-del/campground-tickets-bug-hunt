// BUGS is set by the bounty runner (one hidden defect at a time). Left empty, the app is the correct one.
const url = () => '/app/' + (process.env.BUGS ? '?bugs=' + process.env.BUGS : '');
async function buy(page, id, qty = 1) {
  await page.goto(url());
  await page.getByTestId('buy-' + id).click();
  await page.getByTestId('qty').fill(String(qty));
}
async function finish(page, email = 'sam@campus.edu') {
  await page.getByTestId('email').fill(email);
  await page.getByTestId('checkout').click();
}
module.exports = { url, buy, finish };
