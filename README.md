# DeployMate — DevOps & CI/CD Automation

**Codomax Digital Internship · Module 06 · AWS DevOps & CI/CD**

DeployMate is a portfolio-ready learning project that demonstrates Git and GitHub workflows, automated CI checks, a gated deployment pipeline, and AWS CI/CD architecture concepts.

> **Transparency:** The working pipeline in this repository uses GitHub Actions and GitHub Pages. AWS CodePipeline, CodeBuild, CodeDeploy, S3, and CloudFront are explained as AWS concepts. This repository does not claim that AWS resources have been deployed.

## Highlights

- Responsive DevOps dashboard with light/dark theme.
- Interactive Git command copy controls.
- Six-objective learning tracker saved in browser localStorage.
- Automated Node.js test suite.
- CI on pull requests and pushes to `main`.
- CD to GitHub Pages only after CI passes on a push to `main`.
- Detailed Module 06 learning notes and deployment documentation.

## Architecture

```mermaid
flowchart TD
  A[Developer changes code] --> B[Git commit and push]
  B --> C[GitHub repository]
  C --> D[GitHub Actions CI]
  D --> E{Tests pass?}
  E -->|No| F[Stop and fix]
  E -->|Yes, push to main| G[GitHub Actions CD]
  G --> H[GitHub Pages]
  H --> I[Live DeployMate dashboard]
```

## Repository structure

```text
deploymate-devops-module06/
├── site/
│   ├── index.html
│   ├── styles.css
│   └── app.js
├── tests/
│   └── site.test.js
├── .github/
│   └── workflows/
│       └── pipeline.yml
├── docs/
│   ├── AWS_CICD_CONCEPTS.md
│   └── WORKFLOW.md
├── LEARNING_NOTES.md
├── package.json
├── README.md
├── LICENSE
└── .gitignore
```

## Requirements

- Git for Windows: https://git-scm.com/download/win
- Node.js 20 or later: https://nodejs.org/
- A GitHub account for repository hosting and Actions.

## Run locally on Windows

Open PowerShell in the repository folder:

```powershell
node --version
npm --version
npm test
```

Start the static website:

```powershell
py -m http.server 5500 --directory site
```

Open `http://localhost:5500`.

## GitHub setup and upload

Create a public GitHub repository named `deploymate-devops-module06`. Do not initialize it with another README, license, or `.gitignore`.

From this project folder:

```powershell
git init
git add .
git commit -m "Build DeployMate DevOps CI/CD project"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/deploymate-devops-module06.git
git push -u origin main
```

## Enable GitHub Pages

1. Open repository Settings → Pages.
2. Set Build and deployment Source to **GitHub Actions**.
3. Open the Actions tab.
4. Push a commit to `main` or merge a pull request.
5. Confirm the CI job succeeds, then confirm the CD job succeeds.
6. Copy the website URL displayed in Settings → Pages.

GitHub Pages hosts this static frontend. It does not run an AWS Lambda backend or a Python application server.

## CI/CD behavior

The workflow file is `.github/workflows/pipeline.yml`.

- Pull requests to `main` run CI.
- Pushes to `main` run CI.
- CD depends on CI succeeding.
- CD is restricted to a push to `main`.
- The `site/` directory is uploaded and deployed to GitHub Pages.

## Recommended feature-branch exercise

```powershell
git switch -c feature/improve-dashboard
```

Make a small change, then:

```powershell
npm test
git status
git add .
git commit -m "Improve dashboard"
git push -u origin feature/improve-dashboard
```

Open a pull request to `main`, inspect the automated checks, and merge only after review.

## Module objective mapping

| Codomax objective | Project evidence |
|---|---|
| Git and GitHub fundamentals | Learning notes and Git command lab |
| Version control | Branch, commit, merge and PR exercises |
| CI and CD concepts | Learning notes and workflow diagram |
| AWS CI/CD concepts | `docs/AWS_CICD_CONCEPTS.md` |
| Create a basic deployment pipeline | `.github/workflows/pipeline.yml` |
| Document deployment workflow | `docs/WORKFLOW.md` and this README |

## Submission evidence checklist

- [ ] Public GitHub repository.
- [ ] Learning notes reviewed and included.
- [ ] Feature branch and pull request screenshot.
- [ ] Successful CI test run screenshot.
- [ ] Successful CD deployment screenshot.
- [ ] Live GitHub Pages website screenshot.
- [ ] AWS console screenshots only if real AWS resources are configured.

## License

MIT. See [LICENSE](LICENSE).
