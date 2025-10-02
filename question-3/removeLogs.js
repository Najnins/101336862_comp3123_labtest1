//Questuion 3: Remove Log files

const fsModule = require("fs");
const pathModule = require("path");

const logDirectory = pathModule.join(__dirname, "LogFiles");

if (fsModule.existsSync(logDirectory)) {
    fsModule.readdirSync(logDirectory).forEach(fileItem => {
        console.log(`Delete files: ${fileItem}`);
        fsModule.unlinkSync(pathModule.join(logDirectory, fileItem));
    });
    fsModule.rmdirSync(logDirectory);
    console.log("LogFiles directory deleted successfully.");
} else {
    console.log("No LogFiles directory found.");
}
