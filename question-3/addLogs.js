//Questuion 3: Create Log files

const fsLib = require("fs");
const pathLib = require("path");

const logFolder = pathLib.join(__dirname, "LogFiles");

if (!fsLib.existsSync(logFolder)) {
    fsLib.mkdirSync(logFolder);
}

process.chdir(logFolder);

for (let index = 1; index <= 10; index++) {
    const logFileName = `log${index}.txt`;
    fsLib.writeFileSync(logFileName, `This is log entry number ${index}`);
    console.log(`Generated file: ${logFileName}`);
}
