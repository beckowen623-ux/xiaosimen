import { copyFileSync, cpSync, existsSync, lstatSync, mkdirSync, readFileSync, readdirSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";

const project = realpathSync(fileURLToPath(new URL("../", import.meta.url)));
const folder = process.argv[2] || ".deploy-pages";
if (![".deploy-pages", ".deploy-preview"].includes(folder)) {
  throw new Error("Choose .deploy-pages or .deploy-preview as the output folder.");
}

const launchDate = process.env.XIAOSIMEN_PAID_LAUNCH_DATE?.trim() || "";
if (!launchDate && process.env.CF_PAGES === "1" && process.env.CF_PAGES_BRANCH === "main") {
  throw new Error("Set XIAOSIMEN_PAID_LAUNCH_DATE to the first paid launch date in China (YYYY-MM-DD).");
}
if (launchDate) {
  const day = new Date(launchDate + "T00:00:00Z");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(launchDate) || !Number.isFinite(day.getTime()) ||
      day.toISOString().slice(0, 10) !== launchDate) {
    throw new Error("XIAOSIMEN_PAID_LAUNCH_DATE must be a calendar date in YYYY-MM-DD format.");
  }
}
const index = readFileSync(join(project, "index.html"), "utf8");
const dateMeta = 'name="xiaosimen-paid-launch-date" content=""';
if (!index.includes(dateMeta)) throw new Error("Missing launch date meta tag in index.html.");

const output = join(project, folder);
if (existsSync(output)) {
  if (!lstatSync(output).isDirectory() || realpathSync(output) !== output) {
    throw new Error("The release directory must be a normal folder inside the project.");
  }
  rmSync(output, { recursive: true });
}

const pages = [
  "app.js", "styles.css", "print-help.js", "referrals.js", "share-offer.js", "referrals.css", "qrcode.js",
  "key-points.html", "key-points.js", "key-points.css",
  "models.html", "models.css", "models.js", "lab-x4m.html", "lab-x4m.css", "lab-x4m.js",
  "lab-yy.html", "lab-yy.css", "lab-yy.js",
  "robots.txt", "12bc7c3346ddc5bc9fdf031dce24dafc.txt", "sitemap.xml",
  "manifest.webmanifest", "_routes.json", "_headers", "sw.js",
  "national-exams.js", "national-exams.css", "knowledge.js", "knowledge.css",
  "answer-tools.js", "answer-tools.css",
  "sprint-study.html", "sprint-study.js",
];
mkdirSync(output);
writeFileSync(join(output, "index.html"), index.replace(dateMeta, `name="xiaosimen-paid-launch-date" content="${launchDate}"`));
for (const page of pages) {
  copyFileSync(join(project, page), join(output, page));
}
cpSync(join(project, "assets"), join(output, "assets"), { recursive: true });

const data = join(project, "data");
const publicData = join(output, "data");
mkdirSync(publicData);
const studyManifest = readFileSync(join(data, "study-chapters.json"));
writeFileSync(join(publicData, "study-chapters.json"), studyManifest);
const studyHash = createHash("sha256").update(studyManifest).digest("hex").slice(0, 10);
const studyScript = join(output, "sprint-study.js");
writeFileSync(studyScript, readFileSync(studyScript, "utf8")
  .replace(/(study-chapters\.json\?v=)[\w-]+/, (_, prefix) => prefix + studyHash));
const LEGACY_DATA_FILES = new Set(["figures.js", "figures-2.js"]);
for (const file of readdirSync(data, { withFileTypes: true })) {
  if (file.isFile() && file.name.endsWith(".js") && !LEGACY_DATA_FILES.has(file.name)) {
    copyFileSync(join(data, file.name), join(publicData, file.name));
  }
}
// 题目配图（157 张 jpg，按题 id 命名）必须一起发布，否则线上显示“配图加载失败”。
cpSync(join(project, "data", "figures"), join(publicData, "figures"), { recursive: true });
cpSync(join(project, "data", "national"), join(publicData, "national"), { recursive: true });
const baseNationalCatalog = readFileSync(join(publicData, "national-catalog.js"), "utf8");
const nationalHash = createHash("sha256").update(baseNationalCatalog);
for (const name of readdirSync(join(publicData, "national")).sort()) {
  nationalHash.update(readFileSync(join(publicData, "national", name)));
}
const nationalScript = join(output, "national-exams.js");
const nationalVersion = nationalHash.digest("hex").slice(0, 12);
const catalogName = `national-catalog-${nationalVersion}.js`;
const versionedCatalog = baseNationalCatalog.replace(/\.\/data\/national\/(final-[789]up-[a-z]+-(?:v2|l2-v2|l[123])-2026)\.js/g, (url, id) => {
  const dir = join(publicData, "national");
  const source = readFileSync(join(dir, `${id}.js`));
  const hash = createHash("sha256").update(source).digest("hex").slice(0, 10);
  const name = `${id}-${hash}.js`;
  writeFileSync(join(dir, name), source);
  return `./data/national/${name}`;
});
writeFileSync(join(publicData, catalogName), versionedCatalog);
const catalogReference = /national-catalog\.js(?=\?v=[\w-]+)/;
const nationalSource = readFileSync(nationalScript, "utf8").replace(catalogReference, catalogName);
const nationalScriptHash = createHash("sha256").update(nationalSource).digest("hex").slice(0, 10);
const nationalScriptName = `national-exams-${nationalScriptHash}.js`;
writeFileSync(nationalScript, nationalSource);
writeFileSync(join(output, nationalScriptName), nationalSource);
// 目录与加载脚本使用独立版本路径，旧边缘缓存按路径返回时也不会混用目录。
const indexOutput = join(output, "index.html");
writeFileSync(indexOutput, readFileSync(indexOutput, "utf8")
  .replace(catalogReference, catalogName)
  .replace(/national-exams\.js\?v=[\w-]+/, nationalScriptName));

// 知识点数据（data/knowledge-*.js）按内容生成版本号，填进 knowledge.js
const knowledgeHash = createHash("sha256");
for (const name of readdirSync(publicData).filter(n => n.startsWith("knowledge-")).sort()) knowledgeHash.update(readFileSync(join(publicData, name)));
const knowledgeScript = join(output, "knowledge.js");
writeFileSync(knowledgeScript, readFileSync(knowledgeScript, "utf8").replace("__KNOWLEDGE_VERSION__", knowledgeHash.digest("hex").slice(0, 12)));

// 每次发布按文件内容生成版本号（?v=内容哈希），文件一改，访客浏览器就会拿新文件。
for (const page of ["index.html", "key-points.html", "models.html", "lab-x4m.html", "lab-yy.html", "sprint-study.html"]) {
  const file = join(output, page);
  const html = readFileSync(file, "utf8").replace(/(["'])\.\/([\w./-]+\.(?:js|css))\?v=[\w-]+\1/g, (match, quote, path) => {
    const target = join(output, path);
    if (!existsSync(target)) return match;
    const hash = createHash("sha256").update(readFileSync(target)).digest("hex").slice(0, 10);
    return `${quote}./${path}?v=${hash}${quote}`;
  });
  writeFileSync(file, html);
}
console.log(output);
