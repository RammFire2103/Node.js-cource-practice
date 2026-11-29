const fs = require("fs").promises;

(async () => {
  const content = await fs.readFile('some-file');
  console.log(content.toString("hex"));
})();