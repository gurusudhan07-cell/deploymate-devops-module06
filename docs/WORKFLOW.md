# DeployMate — Deployment Workflow

## Purpose
This document describes the actual GitHub Actions workflow included in this repository.

## Trigger events
- Pull request targeting `main`: runs CI.
- Push to `main`: runs CI and, if successful, CD.
- Manual workflow dispatch: runs the workflow; deployment remains restricted to a push event to `main`.

## Continuous Integration job
1. Checks out repository source.
2. Sets up Node.js 20.
3. Runs JavaScript syntax validation.
4. Runs the Node.js automated test suite.

## Continuous Deployment job
The CD job uses `needs: continuous-integration`, so it waits for CI. It runs only when the event is a push and the ref is `refs/heads/main`.

1. Checks out the source.
2. Configures GitHub Pages.
3. Uploads the `site/` directory as a Pages artifact.
4. Deploys the artifact to GitHub Pages.

## Setup
1. Push the repository to GitHub.
2. Open Settings → Pages.
3. Set Source to GitHub Actions.
4. Ensure Actions are permitted for the repository.
5. Push a commit to `main` or merge a pull request.
6. Inspect the Actions run and the published Pages URL.

## Recovery
If a change breaks the site, fix it on a branch and open a pull request. If a bad change has already reached `main`, use `git revert <commit-id>` and push the revert. The normal pipeline will validate and publish the corrected state.

## Evidence
Capture real screenshots of the repository, pull request checks, successful Actions run, deployment job, and live website. Do not claim AWS services were deployed based on this GitHub Actions workflow.
