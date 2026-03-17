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
