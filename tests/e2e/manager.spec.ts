import { expect, test } from '@playwright/test'

test('searches and previews the Input component', async ({ page }) => {
  await page.goto('/')

  await page.getByPlaceholder('搜索组件').fill('Input')

  await expect(
    page.getByRole('button', { name: /Input \/ Default/ }),
  ).toBeVisible()

  await page.getByRole('button', { name: /Input \/ Default/ }).click()

  await expect(
    page.frameLocator('iframe').getByRole('textbox'),
  ).toBeVisible()
})

test('logs Button click events', async ({ page }) => {
  await page.goto('/')

  await page.getByRole('button', { name: /Button \/ Default/ }).click()

  await page
    .frameLocator('iframe')
    .getByRole('button', { name: '默认按钮' })
    .click()

  await expect(page.getByText('click')).toBeVisible()
})