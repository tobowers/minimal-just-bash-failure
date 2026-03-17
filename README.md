# Minimal Reproduction: js-exec Never Returns Response

This is a minimal example demonstrating a bug where `js-exec` via `just-bash` never returns its response.

## The Problem

When running the `js-exec` command through `just-bash`, the response is never received. The promise completes (doesn't hang) but the result is never populated.

## How to Reproduce

```bash
npm install
node index.js
```

## Expected Behavior

The script should:
1. Run `ls` successfully
2. Run `js-exec -c "console.log(1 + 2)"` and return the result
3. Output "ok"

## Actual Behavior

The script:
1. Successfully runs `ls` and outputs the result
2. Runs `js-exec -c "console.log(1 + 2)"` but the result is never returned
3. Never reaches the console.log("ok") line

## Code

```javascript
import { Bash } from "just-bash";

const main = async () => {
  const bash = new Bash({
    javascript: true,
  });

  try {
    const lsResult = await bash.exec("ls");
    console.log("ls result: ", lsResult);

    const result = await bash.exec('js-exec -c "console.log(1 + 2)"');
    console.log("result", result);
  } catch (err) {
    console.error("error js exec", err);
    throw err;
  }
};

main()
  .then(() => {
    console.log("ok");
  })
  .catch((err) => {
    console.error("error", err);
  });
```

The issue is that the `bash.exec()` call for `js-exec` completes but the result is never populated.
