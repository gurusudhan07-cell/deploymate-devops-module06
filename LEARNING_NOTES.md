# CODOMAX DIGITAL — MODULE 06 LEARNING NOTES
## AWS DevOps & CI/CD

**Module:** 06  
**Scheduled dates:** 15/01/2027 – 17/01/2027  
**Difficulty:** High  
**Project:** DeployMate — DevOps & CI/CD Automation Platform  
**Student:** [Your Name]  
**GitHub repository:** [Add repository URL]  
**Live website:** [Add GitHub Pages URL after successful deployment]

---

# 1. Learning objectives

These notes address the six objectives shown in the Codomax Digital internship dashboard:

1. Learn Git and GitHub fundamentals.
2. Understand version control.
3. Learn Continuous Integration and Continuous Deployment.
4. Understand AWS CI/CD concepts.
5. Create a basic deployment pipeline.
6. Document the deployment workflow.

# 2. Introduction to DevOps

## 2.1 What is DevOps?

DevOps is a set of practices, cultural principles, and tools that helps development and operations teams collaborate throughout the software delivery lifecycle. Its purpose is to make software delivery more reliable, repeatable, and efficient.

Traditionally, developers wrote application code and operations teams handled deployment and infrastructure. This separation could create delays and communication problems. DevOps encourages shared responsibility, automation, feedback, and continuous improvement.

## 2.2 DevOps lifecycle

A commonly used DevOps lifecycle contains these activities:

| Stage | Explanation |
|---|---|
| Plan | Define requirements, tasks, and release goals. |
| Code | Develop application features and fixes. |
| Build | Convert source code into a deployable artifact where required. |
| Test | Run automated checks to detect defects. |
| Release | Prepare a validated version for release. |
| Deploy | Deliver the application to its target environment. |
| Operate | Run and maintain the application. |
| Monitor | Observe health, performance, logs, and errors. |

The lifecycle is continuous: feedback from operation and monitoring informs the next planning and development cycle.

## 2.3 Benefits of DevOps

- Faster and more repeatable software delivery.
- Earlier detection of bugs through automated testing.
- Better collaboration between development and operations.
- Traceable changes through version control.
- Reduced manual deployment work.
- More consistent releases and easier recovery.

# 3. Objective 1 — Git and GitHub fundamentals

## 3.1 What is Git?

Git is a distributed version control system. It records changes to a project over time. Each developer can have a complete local copy of the repository and its history.

Git helps developers:
- Track who changed files and when.
- Compare current work with earlier versions.
- Create branches for independent work.
- Merge reviewed changes.
- Restore or inspect earlier commits.

## 3.2 What is GitHub?

GitHub is an online platform for hosting Git repositories and collaborating on software projects. It adds features such as pull requests, code review, issues, project boards, releases, and GitHub Actions automation.

**Git vs GitHub:** Git is the version control tool; GitHub is a hosting and collaboration platform that works with Git.

## 3.3 Important Git terminology

| Term | Meaning |
|---|---|
| Repository | A project folder tracked by Git, including its history. |
| Working tree | The checked-out files currently being edited. |
| Staging area | The proposed set of changes for the next commit. |
| Commit | A saved snapshot of staged changes. |
| Branch | A movable line of development. |
| Remote | A named reference to another repository, often on GitHub. |
| Clone | A local copy of a remote repository and its history. |
| Push | Send local commits to a remote repository. |
| Pull | Fetch remote changes and integrate them into the current branch. |
| Merge | Combine changes from one branch into another. |
| Pull request | A GitHub proposal to review and merge a branch. |

## 3.4 Installing and configuring Git on Windows

1. Download Git for Windows from https://git-scm.com/download/win.
2. Install it using the recommended settings.
3. Open PowerShell or the VS Code terminal.
4. Verify the installation:

```powershell
git --version
```

Set the author name and email used in commits:

```powershell
git config --global user.name "Your Name"
git config --global user.email "your-email@example.com"
```

Check the configuration:

```powershell
git config --global --list
```

Use an email address appropriate for your GitHub account. Do not put passwords or access tokens in Git configuration or repository files.

## 3.5 Essential Git commands

| Command | Purpose |
|---|---|
| `git init` | Start a new local repository. |
| `git clone <url>` | Copy a remote repository locally. |
| `git status` | Show modified, staged, and untracked files. |
| `git add <file>` | Stage a specific file. |
| `git add .` | Stage changes in the current directory. |
| `git commit -m "message"` | Save staged changes as a commit. |
| `git log --oneline` | Display concise commit history. |
| `git diff` | Inspect unstaged changes. |
| `git branch` | List local branches. |
| `git switch -c <name>` | Create and switch to a branch. |
| `git switch main` | Switch to the main branch. |
| `git merge <branch>` | Merge a branch into the current branch. |
| `git remote -v` | Display configured remotes. |
| `git push -u origin <branch>` | Push a branch and set its upstream. |
| `git pull` | Fetch and integrate remote changes. |

## 3.6 A basic Git workflow

```powershell
git init
git status
git add .
git commit -m "Initial project commit"
git branch -M main
git remote add origin https://github.com/USERNAME/REPOSITORY.git
git push -u origin main
```

For an existing repository, clone it rather than running `git init` again:

```powershell
git clone https://github.com/USERNAME/REPOSITORY.git
cd REPOSITORY
```

# 4. Objective 2 — Understanding version control

## 4.1 What is version control?

Version control is a system for recording and managing changes to files. It allows developers to understand how a project evolved, work in parallel, review proposed changes, and return to earlier known versions when necessary.

## 4.2 Three important Git areas

1. **Working directory:** files where edits are made.
2. **Staging area:** changes selected for the next commit.
3. **Repository history:** committed snapshots stored by Git.

Typical movement:

```text
Edit files → git add → Staging area → git commit → Repository history
```

## 4.3 Branching

A branch allows work to happen independently from the main development line. It is useful for implementing features, fixing bugs, and experimenting without immediately changing the stable branch.

Example:

```powershell
git switch -c feature/add-dashboard
```

After making changes:

```powershell
git status
git add .
git commit -m "Add dashboard section"
git push -u origin feature/add-dashboard
```

## 4.4 Pull requests and code review

A pull request (PR) proposes merging changes from one branch into another. Team members can review the code, discuss improvements, and inspect automated checks before merging.

A good pull request should:
- Have a clear title and description.
- Explain what changed and why.
- Be focused on one logical task.
- Pass required automated checks.
- Resolve review comments before merging.

## 4.5 Merge conflicts

A merge conflict occurs when Git cannot automatically combine changes, often because the same part of a file was changed on two branches.

Resolution process:

1. Run `git status` to identify conflicted files.
2. Open each file and inspect conflict markers.
3. Decide which changes should remain.
4. Remove conflict markers and save the correct content.
5. Run tests.
6. Stage the resolved file and complete the merge commit if required.

## 4.6 Good version-control practices

- Make small, meaningful commits.
- Write clear commit messages.
- Use feature branches instead of directly changing shared stable code.
- Review pull requests.
- Do not commit credentials, API keys, or private configuration.
- Use `.gitignore` for generated or sensitive local files.
- Pull or fetch remote updates regularly.
- Tag important release versions when appropriate.

# 5. Objective 3 — Continuous Integration and Continuous Deployment

## 5.1 What is Continuous Integration (CI)?

Continuous Integration is a software development practice in which developers frequently integrate their changes into a shared repository. Automated workflows build or validate the code and run tests so that defects are discovered early.

Typical CI activities:
1. A developer pushes code or opens a pull request.
2. The CI system checks out the source code.
3. Required runtimes and dependencies are prepared.
4. Static checks, builds, and automated tests run.
5. The system reports success or failure.

Benefits:
- Fast feedback.
- Earlier bug detection.
- Repeatable quality checks.
- Reduced integration risk.
- Better confidence before merging.

## 5.2 What is Continuous Delivery?

Continuous Delivery means that changes are automatically built, tested, and kept in a deployable state. A human approval or release decision may still be required before production deployment.

## 5.3 What is Continuous Deployment?

Continuous Deployment automatically releases every change that passes the required pipeline checks to the configured target environment, without a separate manual release decision.

## 5.4 CI vs Continuous Delivery vs Continuous Deployment

| Practice | Main idea | Manual production approval |
|---|---|---|
| CI | Integrate and test changes frequently. | Not a deployment practice by itself. |
| Continuous Delivery | Keep validated changes ready to release. | May be required. |
| Continuous Deployment | Automatically release changes after required checks. | Not normally required for each release. |

## 5.5 GitHub Actions

GitHub Actions is an automation platform integrated with GitHub. Workflows are defined using YAML files stored in `.github/workflows/`.

Important terms:

- **Workflow:** the complete automated process.
- **Event:** what starts a workflow, such as a push or pull request.
- **Job:** a group of steps executed on a runner.
- **Runner:** the machine that executes a job.
- **Step:** an individual command or reusable action.
- **Action:** a reusable unit of automation.
- **Artifact:** a file or bundle produced by a workflow and passed to another job or retained for download.

Example workflow:

```yaml
name: Basic CI

on:
  pull_request:
    branches: [main]
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: "20"
      - run: npm test
```

This example checks out the repository, sets up Node.js, and runs the project's tests.

# 6. Objective 4 — AWS CI/CD concepts

AWS provides managed services that can be combined to automate software delivery.

## 6.1 AWS CodePipeline

AWS CodePipeline is a continuous delivery orchestration service. It coordinates the stages of a release workflow, such as source, build, test, approval, and deployment.

Typical responsibilities:
- Detect source changes.
- Start pipeline stages.
- Pass artifacts between stages.
- Display execution status.
- Stop or fail a pipeline when a stage fails.

## 6.2 AWS CodeBuild

AWS CodeBuild is a managed build service. It can compile code, run tests, and produce build artifacts.

A build project commonly defines:
- Source location.
- Runtime and environment image.
- Build commands.
- Environment variables.
- Artifact output.
- IAM permissions.

Build instructions can be stored in a `buildspec.yml` file.

Example:

```yaml
version: 0.2

phases:
  install:
    runtime-versions:
      nodejs: 20
  build:
    commands:
      - npm install
      - npm test

artifacts:
  files:
    - '**/*'
```

This is an illustrative build specification. It must be adapted to the actual project and build environment before use.

## 6.3 AWS CodeDeploy

AWS CodeDeploy automates application deployments to supported compute targets, including Amazon EC2, on-premises instances, and supported AWS compute services. Its deployment behavior depends on the selected platform and configuration.

It can help coordinate deployment steps and deployment strategies, including rolling or blue/green approaches where supported.

## 6.4 Amazon S3

Amazon Simple Storage Service (S3) is object storage. In a static website delivery architecture, built HTML, CSS, JavaScript, images, and other assets can be stored as objects in an S3 bucket.

S3 can also store build artifacts used by a pipeline.

## 6.5 Amazon CloudFront

Amazon CloudFront is a content delivery network (CDN). It distributes content through edge locations to improve delivery performance and can use an S3 bucket or another supported origin.

## 6.6 AWS Identity and Access Management (IAM)

IAM controls who or what can access AWS resources. CI/CD services commonly use IAM roles to receive permissions for the actions they need.

Security principles:
- Grant only the permissions required.
- Prefer temporary role-based credentials over long-lived access keys.
- Do not commit AWS secrets to Git.
- Protect production deployment permissions.
- Review policies and audit access.

## 6.7 Conceptual AWS CI/CD architecture

```mermaid
flowchart TD
    A[Developer pushes code to GitHub] --> B[AWS CodePipeline]
    B --> C[Source stage]
    C --> D[AWS CodeBuild]
    D --> E{Build and tests pass?}
    E -->|No| F[Stop pipeline and inspect logs]
    E -->|Yes| G[Deployment stage]
    G --> H[Amazon S3]
    H --> I[Amazon CloudFront]
    I --> J[Users access the website]
```

This is a conceptual reference architecture. The actual services and connections must be configured in an AWS account before it can be called a deployed AWS pipeline.

## 6.8 GitHub Actions compared with AWS services

| Delivery responsibility | GitHub-based project | AWS service concept |
|---|---|---|
| Source repository | GitHub | Source connection/provider |
| Workflow orchestration | GitHub Actions | CodePipeline |
| Build and tests | GitHub Actions runner | CodeBuild |
| Deployment automation | GitHub Actions deployment job | CodeDeploy or a deployment action |
| Static file storage | GitHub Pages platform | S3 |
| Content distribution | GitHub Pages platform | CloudFront |

These services are comparable by responsibility, not identical in features or configuration.

# 7. Objective 5 — Create a basic deployment pipeline

## 7.1 Project used: DeployMate

DeployMate is a static DevOps learning dashboard. It demonstrates a working GitHub Actions pipeline that validates the project and publishes the website to GitHub Pages.

Technologies:
- HTML for page structure.
- CSS for responsive styling.
- JavaScript for browser interactions.
- Node.js built-in test runner for automated tests.
- Git and GitHub for version control.
- GitHub Actions for CI/CD.
- GitHub Pages for static website hosting.

## 7.2 Pipeline architecture

```mermaid
flowchart TD
    A[Developer changes code] --> B[Commit and push]
    B --> C[GitHub repository]
    C --> D[GitHub Actions CI]
    D --> E[JavaScript syntax check]
    E --> F[Automated project tests]
    F --> G{All checks pass?}
    G -->|No| H[Fail workflow and fix code]
    G -->|Yes, push to main| I[GitHub Actions CD]
    I --> J[Upload site artifact]
    J --> K[Deploy to GitHub Pages]
    K --> L[Live website]
```

## 7.3 CI workflow behavior

The workflow is stored at:

` .github/workflows/pipeline.yml `

It is triggered by:
- Pull requests targeting `main`.
- Pushes to `main`.
- Manual workflow dispatch.

The CI job:
1. Checks out the source.
2. Sets up Node.js.
3. Checks JavaScript syntax.
4. Runs automated tests.

## 7.4 CD workflow behavior

The deployment job:
- Depends on the CI job completing successfully.
- Runs only for a push event to the `main` branch.
- Configures GitHub Pages.
- Uploads the `site/` folder as a Pages artifact.
- Deploys the artifact to GitHub Pages.

This creates a quality gate: the deployment job cannot proceed if CI fails.

## 7.5 Configure GitHub Pages

1. Push the repository to GitHub.
2. Open the repository's Settings.
3. Select Pages.
4. Under Build and deployment, select GitHub Actions as the source.
5. Open the Actions tab.
6. Push a commit to `main` or merge a pull request.
7. Inspect the workflow run.
8. After successful deployment, open the Pages URL shown in repository settings.

GitHub Pages hosts the static frontend. It does not run a Python server or provide an AWS Lambda backend.

## 7.6 Local testing

Install Node.js LTS and open a terminal in the project directory:

```powershell
node --version
npm --version
npm test
```

Run the site locally:

```powershell
py -m http.server 5500 --directory site
```

Open:

`http://localhost:5500`

# 8. Objective 6 — Document the deployment workflow

## 8.1 Workflow documentation

A deployment workflow document should explain:
- What event triggers the workflow.
- Which branch is the release branch.
- What jobs and steps run.
- What tests must pass.
- What artifact is deployed.
- Where the application is published.
- How to verify a successful deployment.
- How to investigate and recover from a failed deployment.

## 8.2 DeployMate deployment procedure

1. Create a feature branch.
2. Make a small, focused code change.
3. Run the tests locally.
4. Commit and push the branch.
5. Open a pull request targeting `main`.
6. Inspect the CI checks.
7. Review and merge the pull request.
8. The push to `main` starts the CI job.
9. If CI passes, the CD job publishes the `site/` directory.
10. Open the GitHub Pages URL and verify the updated website.

## 8.3 How to verify a deployment

- Confirm the workflow run completed successfully.
- Confirm the deployment job succeeded.
- Check the published website URL.
- Refresh the page and verify the expected change.
- Inspect browser developer tools if assets fail to load.
- Save screenshots of actual successful workflow runs.

## 8.4 Troubleshooting

| Problem | Possible cause | Action |
|---|---|---|
| Workflow does not start | Wrong branch or event configuration | Check workflow triggers and branch name. |
| Tests fail | Code or test assertion is incorrect | Run `npm test` locally and inspect the failure. |
| Pages site not found | Pages source is not configured | Set Pages source to GitHub Actions. |
| Deployment permission error | Workflow permissions are insufficient | Review Pages and Actions permissions. |
| Website is not updated | Deployment failed or browser cache is stale | Inspect Actions run and hard-refresh. |
| Workflow YAML error | Invalid YAML syntax or indentation | Review the workflow file carefully. |

## 8.5 Rollback and recovery

For a simple static website, a practical recovery can be to revert the faulty commit:

```powershell
git revert <commit-id>
git push origin main
```

This creates a new commit that reverses the selected change. The normal pipeline then validates and deploys the reverted state.

For production systems, rollback design should also consider database changes, infrastructure changes, deployment strategy, and data compatibility.

# 9. Practical exercises

Complete these exercises to demonstrate understanding rather than only memorizing definitions.

## Exercise 1 — Git basics

1. Initialize or clone a repository.
2. Create a file named `practice.txt`.
3. Run `git status`.
4. Stage and commit the file.
5. View the commit using `git log --oneline`.

## Exercise 2 — Branching

1. Create a branch named `feature/practice`.
2. Make a small change.
3. Commit and push the branch.
4. Open a pull request.
5. Inspect the checks before merging.

## Exercise 3 — CI failure and recovery

1. Make a controlled change that causes one project test to fail.
2. Push it to a feature branch.
3. Inspect the failed GitHub Actions check.
4. Correct the issue.
5. Push again and verify the check result.

Do this only on a practice branch, not by intentionally breaking the live main branch.

## Exercise 4 — Deployment

1. Merge a valid change to `main`.
2. Open GitHub Actions.
3. Observe the CI job.
4. Observe the CD job after CI succeeds.
5. Verify the updated website.

# 10. Knowledge check

1. What is the difference between Git and GitHub?
2. What is the purpose of the staging area?
3. Why do developers create feature branches?
4. What is the purpose of a pull request?
5. What does Continuous Integration automate?
6. How is Continuous Delivery different from Continuous Deployment?
7. What is a GitHub Actions workflow?
8. What is the responsibility of AWS CodePipeline?
9. What is the responsibility of AWS CodeBuild?
10. Why should CI succeed before deployment?
11. What is the purpose of IAM roles in a pipeline?
12. How can a faulty commit be reverted?

## Suggested answers

1. Git is a version control tool; GitHub hosts Git repositories and collaboration features.
2. It selects changes for the next commit.
3. To isolate work and avoid directly changing the shared stable branch.
4. To propose changes for review and merging.
5. Frequent integration and automated validation/testing.
6. Delivery keeps changes ready for release; deployment releases passing changes automatically.
7. A YAML-defined automation process triggered by repository events or manual dispatch.
8. It orchestrates delivery stages.
9. It runs build commands and tests.
10. It prevents known failing changes from proceeding to deployment.
11. They provide controlled permissions to AWS services.
12. Use `git revert` to create a commit that reverses the earlier change.

# 11. Internship evidence checklist

| Evidence | Status |
|---|---|
| GitHub repository publicly accessible | Pending your upload verification |
| Git fundamentals and version-control notes | Included in this document |
| Feature branch and pull request | Capture actual GitHub evidence |
| CI workflow source code | Included in repository |
| Successful automated test run | Capture actual Actions result |
| CD workflow source code | Included in repository |
| Successful GitHub Pages deployment | Capture after deployment |
| Live website | Verify after deployment |
| AWS CodePipeline / CodeBuild console evidence | Not claimed; optional AWS practice |
| Deployment workflow documentation | Included in this document |

# 12. Conclusion

Through Module 06 and the DeployMate project, the key learning areas are version control, collaboration through GitHub, automated validation, CI/CD pipeline design, AWS DevOps service concepts, and deployment documentation.

The project demonstrates a real GitHub Actions workflow that runs automated checks and deploys a static website to GitHub Pages after successful checks on the main branch.

The AWS architecture is included as a learning reference. AWS deployment evidence should only be added after the corresponding AWS services have actually been configured and tested.

**End of Module 06 Learning Notes.**
