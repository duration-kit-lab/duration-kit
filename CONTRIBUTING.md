# Rules for changes

These apply to every change, whoever or whatever makes it.

1. **Every behaviour is a scenario.** Scenarios live in `specs/` and each has an id, such as `@DUR-001`.
2. **Every scenario is cited by a test.** A test names its scenario in a comment: `// spec: DUR-001`.
3. **New behaviour goes scenario first.** Add the scenario, then a test that cites it and fails, then the code.
4. **Expected values are written out.** A test states the value it expects. It does not compute it.
5. **A failing test is not fixed by editing the test.** Change or remove an existing test only when the issue
   changes that behaviour, and say so in the pull request.
6. **An unstated behaviour is a question.** If an issue leaves a behaviour open, or disagrees with a scenario, ask
   and stop. Do not pick an answer.
7. **One issue, one pull request.** The title starts with the issue number, such as `#3: Accept days`.

## Before you open a pull request

```sh
node --test
node tools/spec-binding.mjs
```
