# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\login.spec.ts >> Login >> redirects admin to dashboard
- Location: playwright\e2e\login.spec.ts:14:7

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /admin\/dashboard/
Received string:  "http://localhost:3000/login"
Timeout: 10000ms

Call log:
  - Expect "toHaveURL" with timeout 10000ms
    13 × unexpected value "http://localhost:3000/login"

```

# Page snapshot

```yaml
- generic [ref=e1]:
    - generic [ref=e2]:
        - generic [ref=e3]:
            - heading "ACADEMY" [level=4] [ref=e5]
            - generic [ref=e6]:
                - heading "Track attendance. Stay accountable." [level=2] [ref=e7]:
                    - text: Track attendance.
                    - generic [ref=e8]: Stay accountable.
                - generic [ref=e9]:
                    - generic [ref=e10]:
                        - img [ref=e11]
                        - paragraph [ref=e13]: Check in with one tap
                    - generic [ref=e14]:
                        - img [ref=e15]
                        - paragraph [ref=e17]: See your monthly progress
                    - generic [ref=e18]:
                        - img [ref=e19]
                        - paragraph [ref=e21]: Role based access
            - paragraph [ref=e23]: Frontend Engineering. Cohort 3
        - generic [ref=e25]:
            - generic [ref=e26]:
                - img [ref=e29]
                - generic [ref=e32]:
                    - heading "Welcome back" [level=2] [ref=e33]
                    - paragraph [ref=e34]: Sign in your academy account
                - generic [ref=e35]:
                    - paragraph [ref=e36]: This account is not a student account
                    - generic [ref=e37]:
                        - generic [ref=e38]: Email address
                        - textbox "Email address" [ref=e39]: admin@academy.com
                    - generic [ref=e40]:
                        - generic [ref=e41]: Password
                        - generic [ref=e42]:
                            - textbox "Password" [ref=e43]: Admin1234!
                            - button [ref=e44]:
                                - img [ref=e45]
                    - button "Sign in" [active] [ref=e48] [cursor=pointer]
                - paragraph [ref=e49]:
                    - text: Forgot your password?
                    - link "Contact your instructor" [ref=e50] [cursor=pointer]:
                        - /url: '#'
            - generic [ref=e51] [cursor=pointer]:
                - button "Student" [ref=e52]: Student
                - button "Admin" [ref=e54]: Admin
    - button "Open Next.js Dev Tools" [ref=e61] [cursor=pointer]:
        - img [ref=e62]
    - alert [ref=e65]
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  |
  3  | test.describe('Login', () => {
  4  |   test.beforeEach(async ({ page }) => {
  5  |     await page.goto('/login');
  6  |   });
  7  |
  8  |   test('redirects student to dashboard', async ({ page }) => {
  9  |     await page.getByTestId('email-input').pressSequentially('ada@academy.com');
  10 |     await page.getByTestId('password-input').pressSequentially('Student123!');
  11 |     await page.getByTestId('login-btn').click();
  12 |     await expect(page).toHaveURL(/student\/dashboard/, { timeout: 10000 });
  13 |   });
  14 |   test('redirects admin to dashboard', async ({ page }) => {
  15 |     // await page.getByRole('button', { name: 'Admin' }).click();
  16 |     await page.getByTestId('email-input').pressSequentially('admin@academy.com');
  17 |     await page.getByTestId('password-input').pressSequentially('Admin1234!');
  18 |     await page.getByTestId('login-btn').click();
> 19 |     await expect(page).toHaveURL(/admin\/dashboard/, { timeout: 10000 });
     |                        ^ Error: expect(page).toHaveURL(expected) failed
  20 |   });
  21 | });
  22 |
```
