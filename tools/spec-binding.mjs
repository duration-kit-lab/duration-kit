// Checks that the scenarios in specs/ and the tests in test/ agree:
//   - every scenario id (a tag such as @DUR-001) is cited by at least one test;
//   - every citation in a test (a comment such as "// spec: DUR-001") names a scenario that exists;
//   - no scenario id is used twice.
// Exits 1 and lists the problems when they do not.

import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

function filesUnder(dir, suffix) {
  const found = [];
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) {
      found.push(...filesUnder(path, suffix));
    } else if (name.endsWith(suffix)) {
      found.push(path);
    }
  }
  return found;
}

const problems = [];

const scenarios = new Map();
for (const file of filesUnder('specs', '.feature')) {
  for (const [, id] of readFileSync(file, 'utf8').matchAll(/^\s*@([A-Z]+-\d+)\s*$/gm)) {
    if (scenarios.has(id)) {
      problems.push(`scenario ${id} appears twice: ${scenarios.get(id)} and ${file}`);
    }
    scenarios.set(id, file);
  }
}

const cited = new Map();
for (const file of filesUnder('test', '.js')) {
  for (const [, id] of readFileSync(file, 'utf8').matchAll(/\/\/\s*spec:\s*([A-Z]+-\d+)/g)) {
    cited.set(id, file);
  }
}

for (const [id, file] of scenarios) {
  if (!cited.has(id)) {
    problems.push(`scenario ${id} (${file}) is not cited by any test`);
  }
}
for (const [id, file] of cited) {
  if (!scenarios.has(id)) {
    problems.push(`${file} cites ${id}, which is not a scenario in specs/`);
  }
}

if (scenarios.size === 0) {
  problems.push('no scenarios found in specs/');
}

if (problems.length > 0) {
  process.stderr.write(`spec binding: ${problems.length} problem(s)\n`);
  for (const problem of problems) {
    process.stderr.write(`  - ${problem}\n`);
  }
  process.exit(1);
}

process.stdout.write(`spec binding: ${scenarios.size} scenarios, all cited by a test\n`);
