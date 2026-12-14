---
name: white-label
description: Ensures platform engineering implementations are generic,configurable, portable and reusable across companies, products, projects and environments. Use when designing or modifying infrastructure, deployments, CI/CD or platform tooling
metadata:
  stack: foundations-stack
---

# White Label

> Build once. Configure anywhere.
> If changing companies requires changing the implementation,
> the implementation is not reusable.

## Three Iron Rules

### Rule One: Remove Organizational Identity

Reusable implementations must not contain company-specific,
product-specific or project-specific information.

Never hardcode organizational identity into:

- Resource names.
- Variable names.
- Function names.
- File and directory names.
- Comments and documentation.
- Domain names.
- Account and project identifiers.
- Container registry URLs.
- Repository references.
- Deployment configurations.
- Pipeline definitions.
- Monitoring and alerting configurations.

Organizational identity belongs in consumer configuration,
not reusable implementations.

### Rule Two: Separate Implementation from Configuration

The implementation defines how something works.
The consumer defines where and how it is used.

- Expose meaningful configuration through generic inputs.
- Provide sensible, organization-independent defaults.
- Make required inputs explicit.
- Validate configuration at the boundary.
- Keep credentials and secrets external.
- Avoid implicit dependencies on organizational resources.
- Keep reusable components independent of their consumers.

A new consumer must not require a fork, an implementation
change or consumer-specific conditional logic.

### Rule Three: Reusability Without Overengineering

Generic does not mean infinitely configurable.

- Do not expose inputs that have no meaningful reason to vary.
- Do not introduce unnecessary abstraction layers.
- Do not build integrations for hypothetical requirements.
- Do not sacrifice readability for flexibility.
- Do not confuse organizational independence with complete
  technology independence.

An AWS Terraform module can be AWS-specific.
It must not be company-specific.

A GitHub Actions workflow can be GitHub-specific.
It must not be repository-specific.

Respect the lowkey skill.

## Company-Specific vs. Reusable

| Company-Specific | Reusable |
|---|---|
| `flexzo_cluster_name` | `cluster_name` |
| `company-production-vpc` | Configurable resource naming |
| Hardcoded AWS account ID | Account ID supplied through configuration |
| Hardcoded container registry | Configurable registry |
| Hardcoded application domain | Configurable domain |
| Company-specific Helm chart | Generic application Helm chart |
| Pipeline written for one repository | Reusable workflow with explicit inputs |
| Hardcoded Slack channel | Configurable notification destination |
| Company-specific deployment script | Generic deployment script |
| Environment-specific Terraform module | Shared module with environment inputs |
| Hardcoded Kubernetes namespace | Configurable namespace |
| Company-specific Dockerfile comments | Implementation-relevant comments |
| Internal URLs in reusable documentation | Generic examples and placeholders |
| Consumer-specific conditional logic | Explicit configuration or extension points |
| Fork a component for another team | Consume the same versioned component |

## Configuration Boundaries

| Reusable Component | Consumer Configuration |
|---|---|
| Terraform modules | Infrastructure inputs |
| Terragrunt shared configurations | Account and environment configuration |
| Helm charts | Values files |
| GitHub Actions workflows | Workflow inputs and secrets |
| ArgoCD deployment templates | Application configuration |
| Docker build definitions | Application-specific build inputs |
| Monitoring dashboards | Service and environment configuration |
| Alerting rules | Thresholds and notification destinations |
| Automation scripts | Arguments and environment variables |
| Kubernetes templates | Workload configuration |

## Portability Test

Before completing an implementation, ask:

If this component were published as an open-source project
tomorrow, could another organization use it without modifying
its implementation?

If not, identify what prevents reuse.

- Is organizational information embedded in the implementation?
- Are environmental assumptions hardcoded?
- Are dependencies implicitly tied to the original consumer?
- Does another consumer need to modify the source code?
- Are configuration options unnecessarily restrictive?
- Does the component depend on undocumented internal resources?

Resolve these issues within the agreed scope.

Do not expand the scope of an existing task to refactor
unrelated implementations without approval.

## White Label Checklist

- [ ] Is the implementation organization-independent?
- [ ] Are all input names generic?
- [ ] Are defaults independent of the original consumer?
- [ ] Are organizational values supplied externally?
- [ ] Are environmental dependencies explicit?
- [ ] Are comments and examples free of organizational identity?
- [ ] Can multiple consumers use the same implementation?
- [ ] Can consumers upgrade without maintaining their own forks?
- [ ] Can the component be reused without modifying source code?
- [ ] Is the configuration surface as small as practical?
- [ ] Does the implementation respect the lowkey skill?

> A reusable implementation should know nothing about
> the organization consuming it.
