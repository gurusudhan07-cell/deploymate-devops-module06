# AWS CI/CD Concepts — Reference Architecture

This is a learning reference for an AWS-native pipeline. It is not evidence that AWS resources have been deployed.

```mermaid
flowchart LR
  A[GitHub source] --> B[AWS CodePipeline]
  B --> C[AWS CodeBuild]
  C --> D{Tests pass?}
  D -->|No| E[Stop and inspect logs]
  D -->|Yes| F[Deployment stage]
  F --> G[Amazon S3]
  G --> H[Amazon CloudFront]
```

## Service responsibilities

- **AWS CodePipeline:** orchestrates stages such as source, build, test, approval, and deployment.
- **AWS CodeBuild:** runs build commands and tests in a managed build environment. A buildspec file can describe the commands.
- **AWS CodeDeploy:** automates deployments to supported compute targets. It is not required for every static website hosting architecture.
- **Amazon S3:** stores objects, static website assets, and pipeline artifacts.
- **Amazon CloudFront:** distributes content through edge locations and can use S3 as an origin.
- **AWS IAM:** provides roles and policies that control what pipeline services can access.
- **Amazon CloudWatch Logs:** can retain build logs for troubleshooting.

## Comparison with this repository

| Responsibility | Implemented here | AWS concept |
|---|---|---|
| Source | GitHub | GitHub source provider/connection |
| Workflow orchestration | GitHub Actions | CodePipeline |
| Build and test | GitHub Actions runner | CodeBuild |
| Static hosting | GitHub Pages | S3 with CloudFront |
| Deployment automation | GitHub Pages deploy action | CodeDeploy or an appropriate deployment action, depending on target |

The services are comparable by responsibility, not identical products.

## Cost and security
AWS usage may incur charges depending on region, service, configuration, usage, storage, and data transfer. Check current AWS pricing and free-tier terms before creating resources. Use least-privilege IAM roles, protect secrets, and avoid committing access keys to source control.
