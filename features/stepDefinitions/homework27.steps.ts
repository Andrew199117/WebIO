
import { Given, When, Then } from '@wdio/cucumber-framework';
import { $, $$, browser, expect } from '@wdio/globals';
import {
    existsSync,
    mkdirSync,
    readdirSync,
    writeFileSync,
    rmSync,
} from 'node:fs';
import path from 'node:path';

const baseUrl = 'https://the-internet.herokuapp.com';

const downloadDir = path.resolve(process.cwd(), 'downloads');
const uploadDir = path.resolve(process.cwd(), 'fixtures');
const uploadFileName = 'homework27.txt';

let downloadedFileName = '';

// 1. CHECKBOXES

Given('I open the checkboxes page', async () => {
  await browser.url(`${baseUrl}/checkboxes`);
});

When('I select the first checkbox by index', async () => {
  const checkboxes = await $$('#checkboxes input[type="checkbox"]');
  const firstCheckbox = checkboxes[0];

  if (!(await firstCheckbox.isSelected())) {
    await firstCheckbox.click();
  }
});

Then('the first checkbox should be selected', async () => {
  const checkboxes = await $$('#checkboxes input[type="checkbox"]');

  await expect(checkboxes[0]).toBeSelected();
});

// 2. DROPDOWN

Given('I open the dropdown page', async () => {
  await browser.url(`${baseUrl}/dropdown`);
});

When(
  'I select {string} from the dropdown',
  async (option: string) => {
    await $('#dropdown').selectByVisibleText(option);
  }
);

Then(
  'the selected dropdown value should be {string}',
  async (value: string) => {
    await expect($('#dropdown')).toHaveValue(value);
  }
);

// 3. DOWNLOAD FILE

Given('I open the download page', async () => {
  mkdirSync(downloadDir, { recursive: true });

  await browser.url(`${baseUrl}/download`);
});


When('I download the first available file', async () => {
  const links = await $$('.example a');
  const fileLink = links[0];

  const fileName = await fileLink.getText();
  downloadedFileName = path.basename(fileName);

  await fileLink.click();

  const targetFile = path.join(downloadDir, downloadedFileName);

  if (existsSync(targetFile)) {
    rmSync(targetFile);
  }

  await fileLink.click();
});

Then('the file should appear in the downloads folder', async () => {
  await browser.waitUntil(
    async () => {
      const files = readdirSync(downloadDir);

      const fileExists = files.includes(downloadedFileName);

      const stillDownloading = files.some(
        (file) => file.endsWith('.crdownload')
      );

      return fileExists && !stillDownloading;
    },
    {
      timeout: 20000,
      interval: 500,
      timeoutMsg: 'The downloaded file did not appear in time',
    }
  );

  expect(
    existsSync(path.join(downloadDir, downloadedFileName))
  ).toBe(true);
});

// 4. UPLOAD FILE

Given('I open the upload page', async () => {
  await browser.url(`${baseUrl}/upload`);
});


When('I upload a test file', async () => {
  mkdirSync(uploadDir, { recursive: true });

  const localFilePath = path.join(uploadDir, uploadFileName);

  writeFileSync(
    localFilePath,
    'Homework 27 - file upload test'
  );

  await $('#file-upload').setFiles(localFilePath);

  await $('#file-submit').click();
});


Then('I should see the uploaded file name', async () => {
  await expect($('h3')).toHaveText('File Uploaded!');

  await expect($('#uploaded-files')).toHaveText(uploadFileName);
});

// 5. DYNAMIC ELEMENT

Given('I open the dynamic loading page', async () => {
  await browser.url(`${baseUrl}/dynamic_loading/1`);
});

When('I click the Start button', async () => {
  await $('#start button').click();
});

Then(
  'I should see the text {string}',
  async (expectedText: string) => {
    const result = await $('#finish h4');

    await result.waitForDisplayed({
      timeout: 15000,
    });

    await expect(result).toHaveText(expectedText);
  }
);
