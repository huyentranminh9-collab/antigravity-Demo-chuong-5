import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

/**
 * Cross-platform Allure CLI launcher.
 * Uses relative classpath with Java directly to avoid Windows ANSI classpath
 * failures when the project directory contains non-ASCII characters.
 */
const args = process.argv.slice(2);
const libDir = path.join('node_modules', 'allure-commandline', 'dist', 'lib');
const configDir = path.join(libDir, 'config');
const fallbackBin = path.join(
  'node_modules',
  'allure-commandline',
  'dist',
  'bin',
  process.platform === 'win32' ? 'allure.bat' : 'allure',
);

const useJavaDirect = fs.existsSync(libDir) && fs.existsSync(configDir);

const command = useJavaDirect ? 'java' : fallbackBin;
const commandArgs = useJavaDirect
  ? [
      '-cp',
      `${path.join(libDir, '*')}${path.delimiter}${configDir}`,
      'io.qameta.allure.CommandLine',
      ...args,
    ]
  : args;

const child = spawn(command, commandArgs, {
  stdio: 'inherit',
  shell: !useJavaDirect && process.platform === 'win32',
});

child.on('error', (err) => {
  console.error(`Failed to launch Allure CLI: ${err.message}`);
  process.exit(1);
});

child.on('exit', (code) => {
  process.exit(code ?? 0);
});
