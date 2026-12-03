// Part (1):
// imports:
const path = require("node:path");
const fs = require("node:fs");
const os = require("node:os");
const { EventEmitter } = require("node:events");
const { unlink } = require("node:fs/promises");
const { writeFile } = require("node:fs/promises");
const { pipeline } = require("node:stream/promises");
const { createGzip } = require("node:zlib");

const emitter = new EventEmitter();

// 1- Write a function that logs the current file path and directory.
function logCurrentPath() {
  return {
    File: __filename,
    Dir: __dirname,
  };
}
console.log("=== Task-01 ===");
console.log(logCurrentPath());

// 2- Write a function that takes a file path and returns its file name.
function getFileName(filePath) {
  return path.basename(filePath);
}
console.log("=== Task-02 ===");
console.log(getFileName("/user/files/report.pdf"));

// 3- Write a function that builds a path from an object
function buildPath(pathObj) {
  return path.format(pathObj);
}
console.log("=== Task-03 ===");
console.log(buildPath({ dir: "/folder", name: "app", ext: ".js" }));

// 4- Write a function that returns the file extension from a given file path.
function getFileExtension(filePath) {
  return path.extname(filePath);
}
console.log("=== Task-04 ===");
console.log(getFileExtension("/docs/readme.md"));

// 5- Write a function that parses a given path and returns its name and ext.
function parseNameAndExtension(filePath) {
  const { name, ext } = path.parse(filePath);
  return { Name: name, Ext: ext };
}
console.log("=== Task-05 ===");
console.log(parseNameAndExtension("/home/app/main.js"));

// 6-  Write a function that checks whether a given path is absolute.
function checkIsAbsolute(filePath) {
  return path.isAbsolute(filePath);
}
console.log("=== Task-06 ===");
console.log(checkIsAbsolute("/home/user/file.txt"));

// 7- Write a function that joins multiple segments
function joinSegments(...segments) {
  return path.join(...segments);
}
console.log("=== Task-07 ===");
console.log(joinSegments("src", "components", "App.js"));

// 8- Write a function that resolves a relative path to an absolute one.
function relativeToAbsolute(relativePath) {
  return path.resolve(relativePath);
}
console.log("=== Task-08 ===");
console.log(relativeToAbsolute("./index.js"));

// 9-  Write a function that joins two paths.
function joinPaths(path1, path2) {
  return path.join(path1, path2);
}
console.log("=== Task-09 ===");
console.log(joinPaths("/folder1", "folder2/file.txt"));

//10- Write a function that deletes a file asynchronously.
async function deleteFileAsync(filePath) {
  await unlink(filePath);
  const message = `The ${path.basename(filePath)} is deleted.`;
  return message;
}
async function run() {
  console.log("=== Task-10 ===");
  try {
    const result = await deleteFileAsync("/path/to/file.txt");
    console.log(result);
  } catch (err) {
    console.error(err.message);
  }
}
run();

// 11- Write a function that creates a folder synchronously.
function createFolderSync(folderPath) {
  return fs.mkdirSync(folderPath, { recursive: true });
}
console.log("=== Task-11 ===");
console.log(createFolderSync("./new-folder"));

// 12- Create an event emitter that listens for a "start" event and logs a welcome message.
console.log("=== Task-12 ===");
emitter.on("start", () => {
  console.log("Welcome event triggered");
});
emitter.emit("start");

// 13- Emit a custom "login" event with a username parameter.
console.log("=== Task-13 ===");
emitter.on("login", (username) => {
  console.log(`User logged in: ${username}`);
});
emitter.emit("login", "Ahmed");

// 14- Read a file synchronously and log its contents.
console.log("=== Task-14 ===");
function readFileContentSync(filePath) {
  const content = fs.readFileSync(filePath, "utf-8");
  return content;
}
console.log(readFileContentSync("./note.txt"));

// 15- Write asynchronously to a file.
async function writeFileAsync(filePath, content) {
  await writeFile(filePath, content, "utf8");
}

async function writeRun() {
  console.log("=== Task-15 ===");
  try {
    const result = await writeFileAsync("./async.txt", "Async save");
    console.log(result);
  } catch (err) {
    console.error(err.message);
  }
}
writeRun();

// 16 - Check if a directory exists.
console.log("=== Task-16 ===");
function checkPathExists(targetPath) {
  return fs.existsSync(targetPath);
}
console.log(checkPathExists("./note.txt"));

//17- Write a function that returns the OS platform and CPU architecture.
console.log("=== Task-17 ===");
function getSystemInfo() {
  return { Platform: os.platform(), Arch: os.arch() };
}
console.log(getSystemInfo());

// 18 -  Use a readable stream to read a file in chunks and log each chunk.
console.log("=== Task-18 ===");
function readFileInChunks(filePath) {
  const stream = fs.createReadStream(filePath, { encoding: "utf8" });

  stream.on("data", (chunk) => {
    console.log("====================== chunk ======================");
    console.log(chunk);
  });

  stream.on("error", (err) => {
    console.error(err.message);
  });
}
readFileInChunks("./big.txt");

// 19- Use readable and writable streams to copy content from one file to another.
console.log("=== Task-19 ===");

function copyFileWithStreams(sourcePath, destPath) {
  const readStream = fs.createReadStream(sourcePath);
  const writeStream = fs.createWriteStream(destPath);

  readStream.on("error", (err) => console.error(err.message));
  writeStream.on("error", (err) => console.error(err.message));

  readStream.pipe(writeStream);
}

copyFileWithStreams("./source.txt", "./dest.txt");

// 20 - Create a pipeline that reads a file, compresses it, and writes it to another file.
console.log("=== Task-20 ===");

async function compressFile(sourcePath, destPath) {
  await pipeline(
    fs.createReadStream(sourcePath),
    createGzip(),
    fs.createWriteStream(destPath),
  );
}

compressFile("./data.txt", "./data.txt.gz").catch((err) =>
  console.error(err.message),
);
