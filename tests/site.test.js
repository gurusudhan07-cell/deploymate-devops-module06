const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const html = read("site/index.html");
const css = read("site/styles.css");
const js = read("site/app.js");
const workflow = read(".github/workflows/pipeline.yml");
const notes = read("LEARNING_NOTES.md");

test("homepage has accessible responsive document metadata", () => {
  assert.match(html, /<html lang="en">/);
  assert.match(html, /name="viewport"/);
  assert.match(html, /name="description"/);
  assert.match(html, /<title>DeployMate/);
});

test("homepage references existing stylesheet and script", () => {
  assert.match(html, /href="styles\.css"/);
  assert.match(html, /src="app\.js"/);
  assert.ok(fs.existsSync(path.join(root, "site/styles.css")));
  assert.ok(fs.existsSync(path.join(root, "site/app.js")));
});

test("dashboard includes all four delivery stages", () => {
  for (const stage of ["SOURCE CONTROL", "CONTINUOUS INTEGRATION", "QUALITY GATE", "CONTINUOUS DEPLOYMENT"]) {
    assert.ok(html.includes(stage), `Missing stage: ${stage}`);
  }
});

test("all six official module objectives appear in dashboard", () => {
  for (const phrase of ["Git and GitHub fundamentals", "Version control", "Continuous Integration and Continuous Deployment", "AWS CI/CD concepts", "Create a basic deployment pipeline", "Document the deployment workflow"]) {
    assert.ok(html.includes(phrase), `Missing objective: ${phrase}`);
  }
});

test("interactive dashboard includes copy, progress persistence and theme controls", () => {
  assert.match(js, /navigator\.clipboard\.writeText/);
  assert.match(js, /localStorage\.setItem/);
  assert.match(js, /theme-toggle/);
  assert.match(js, /reset-progress/);
});

test("styles include responsive breakpoints and dark theme", () => {
  assert.match(css, /@media/);
  assert.match(css, /body\.dark/);
});

test("CI runs on pull requests and pushes to main", () => {
  assert.match(workflow, /pull_request:/);
  assert.match(workflow, /push:/);
  assert.match(workflow, /branches: \[main\]/);
  assert.match(workflow, /npm test/);
});

test("deployment waits for CI and is limited to pushes to main", () => {
  assert.match(workflow, /needs: continuous-integration/);
  assert.match(workflow, /github\.event_name == 'push'/);
  assert.match(workflow, /github\.ref == 'refs\/heads\/main'/);
  assert.match(workflow, /actions\/deploy-pages@v4/);
});

test("learning notes map to all six official objectives", () => {
  for (const phrase of ["Git and GitHub fundamentals", "Version control", "Continuous Integration", "AWS CI/CD concepts", "deployment pipeline", "deployment workflow"]) {
    assert.ok(notes.toLowerCase().includes(phrase.toLowerCase()), `Learning notes missing: ${phrase}`);
  }
});
