
import path from 'node:path';
import { mkdirSync } from 'node:fs';

const downloadDir = path.resolve(process.cwd(), 'downloads');

mkdirSync(downloadDir, { recursive: true });

export const config: WebdriverIO.Config = {

    // Runner configuration
    runner: 'local',

    // TypeScript configuration
    tsConfigPath: './tsconfig.json',

    // Feature files
    specs: ['./features/**/*.feature'],

    // Files to exclude
    exclude: [],

    // Maximum number of parallel browser sessions
    maxInstances: 1,

    // Browser configuration
    capabilities: [
        {
            browserName: 'chrome',

            'goog:chromeOptions': {
                prefs: {
                    'download.default_directory': downloadDir,
                    'download.prompt_for_download': false,
                    'download.directory_upgrade': true,
                    'safebrowsing.enabled': true,
                },
            },
        },
    ],

    // Logging
    logLevel: 'info',

    // Stop after failures
    bail: 0,

    // Default waiting timeout
    waitforTimeout: 10000,

    // Connection settings
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,

    // Test framework
    framework: 'cucumber',

    // Cucumber configuration
    cucumberOpts: {
        import: ['./features/stepDefinitions/**/*.ts'],
        timeout: 60000,
    },

    // Test reporter
    reporters: ['spec'],
};
