from playwright.sync_api import sync_playwright
from pathlib import Path
import os
import sys
base=os.environ.get('PORTFOLIO_TEST_URL','http://127.0.0.1:8000/')
with sync_playwright() as p:
 browser=p.chromium.launch()
 context=browser.new_context(viewport={'width':1440,'height':1000},reduced_motion='reduce')
 page=context.new_page()
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.on('response',lambda r:errors.append(f'{r.status} {r.url}') if r.status>=400 else None)
 page.goto(base)
 
 for w in [320,375,768,1024,1440,1920]:
  page.set_viewport_size({'width':w,'height':900})
  page.wait_for_timeout(100)
  width=page.evaluate('({scroll:document.documentElement.scrollWidth,inner:innerWidth})')
  assert width['scroll']<=width['inner'],f'Overflow {w}: {width}'
  print('No horizontal overflow:',w)
 page.set_viewport_size({'width':375,'height':812})

 m=page.locator('#menu-toggle')
 m.click();assert m.get_attribute('aria-expanded')=='true'
 page.locator('#nav a[href="#projects"]').click();assert m.get_attribute('aria-expanded')=='false'
 page.locator('[data-filter="personal"]').click();assert page.locator('.project-card:visible').count()==1
 page.locator('#case-personal summary').click();assert page.locator('#case-personal').get_attribute('open') is not None
 page.locator('[data-filter="all"]').click();assert page.locator('.project-card:visible').count()==2
 page.locator('.theme-toggle').click();assert page.locator('html').get_attribute('data-theme')=='light'
 page.reload();assert page.locator('html').get_attribute('data-theme')=='light'
 page.locator('.theme-toggle').click()
 page.locator('[data-resume]:visible').first.click();assert page.locator('#notice').is_visible()
 page.keyboard.press('Escape');assert not page.locator('#notice').is_visible()
 page.locator('#copy-email').click();assert page.locator('#notice').is_visible()
 page.locator('#notice button').first.click()
 form=page.locator('#contact-form')
 form.locator('[name=name]').fill('Test Recruiter');form.locator('[name=email]').fill('test@example.com');form.locator('[name=subject]').fill('Opportunity');form.locator('[name=message]').fill('Hello')
 form.locator('button[type=submit]').click();assert 'No message was sent' in page.locator('#form-status').inner_text()
 page.locator('#back-top').click();assert page.evaluate('scrollY')<10
 page.set_viewport_size({'width':1440,'height':1000})
 page.goto(base)
 page.locator('.theme-toggle').click()

 assert not errors,errors
 print('Interactions and HTTP resource loads passed.')
 nojs=browser.new_page(java_script_enabled=False,viewport={'width':375,'height':812})
 nojs.goto(base);assert nojs.locator('h1').is_visible() and nojs.locator('#nav a').first.is_visible()
 nojs.locator('#case-personal summary').click();assert nojs.locator('#case-personal').get_attribute('open') is not None
 print('No-JS content and case studies passed.')
 file=browser.new_page();file.goto((Path(__file__).resolve().parents[1] / 'index.html').as_uri());assert file.locator('h1').is_visible()
 file.locator('.theme-toggle').click();assert file.locator('html').get_attribute('data-theme')=='light'
 print('Local file open passed.')
 browser.close()
