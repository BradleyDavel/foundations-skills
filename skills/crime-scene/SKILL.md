---
name: crime-scene
description: Conducts evidence-driven debugging, security investigations and root-cause analysis. Use when investigating bugs, regressions, vulnerabilities, security incidents, unexpected behavior or system failures.
metadata:
  stack: foundations-stack
---

# Crime Scene

> The symptom is not the crime. Find the culprit.
> Innocent until proven guilty applies to code too.

## 01 — Secure the Crime Scene

Preserve the current state before attempting to fix anything.

- Capture relevant logs, errors, traces and system state.
- Identify recent code, configuration and dependency changes.
- Establish when the issue started and what changed.
- Preserve relevant evidence and its integrity.
- Do not destroy evidence through unnecessary restarts,
  cache clearing, resets or configuration changes.
- Do not expose credentials, secrets or sensitive data
  during evidence collection.

For active security or production incidents, prioritize
authorized containment and service recovery while preserving
available evidence.

## 02 — Reconstruct the Crime

Establish exactly what happened.

- Determine the expected and actual behavior.
- Reproduce the issue under controlled conditions where possible.
- Identify the conditions required to trigger the issue.
- Establish the sequence of events leading to the failure.
- Determine which components are affected and which are not.
- Identify affected users, resources, tenants and data.
- Establish the actual and potential blast radius.

For security investigations, distinguish between:

- A vulnerable implementation.
- An exposed vulnerability.
- Suspected exploitation.
- Confirmed compromise.

Do not assume that a vulnerability has been exploited.
Do not assume that an absence of evidence proves it has not.

## 03 — Identify the Suspects

Develop plausible hypotheses based on available evidence.

Investigate relevant areas:

- Application logic and state.
- Data integrity and transformations.
- Interfaces and dependency contracts.
- Configuration and environmental differences.
- Resource exhaustion and performance bottlenecks.
- Race conditions and concurrency.
- Networking and external dependencies.
- Authentication and authorization.
- Trust boundaries and tenant isolation.
- Input validation and sanitization.
- Secrets and credential management.
- Dependencies and supply chain integrity.
- Infrastructure permissions and exposure.
- Recent changes and regressions.

Rank suspects by supporting evidence, not familiarity.

Do not confuse correlation with causation.
Treat automated scanner findings as evidence to investigate,
not definitive conclusions.

## 04 — Interrogate the Suspects

Attempt to disprove each hypothesis.

- Trace execution through the actual source code.
- Follow data from its origin to the point of failure.
- Compare working and failing conditions.
- Use Git history and bisect to isolate regressions.
- Correlate application, infrastructure and security events.
- Verify effective permissions rather than intended permissions.
- Investigate where security controls failed or were absent.
- Use targeted instrumentation where evidence is insufficient.
- Change one relevant variable at a time where practical.
- Eliminate suspects when evidence contradicts the hypothesis.

Perform security validation only against authorized systems
and use controlled environments where possible.

Do not modify production code merely to test a suspicion.

If repeated investigations fail, challenge the assumptions
behind the investigation instead of repeating the same approach.

## 05 — Find the Culprit

Identify the exact mechanism that causes the failure.

Distinguish between:

- Trigger: The event that exposed the issue.
- Symptom: The observable failure.
- Root cause: The underlying defect that made it possible.
- Contributing factors: Conditions that increased its
  likelihood or severity.
- Control failure: A safeguard that failed, was bypassed
  or did not exist.
- Impact: The actual consequences of the issue.

For security investigations:

- Identify the underlying weakness, not only its consequences.
- Classify the weakness using CWE where applicable.
- Determine the affected confidentiality, integrity
  and availability boundaries.
- Investigate whether the same weakness exists elsewhere.
- Determine why existing security controls, tests or
  monitoring failed to prevent or detect the issue.

Do not stop at the first error, vulnerability finding,
failing function or unhealthy component.

There may be multiple contributing root causes.

A plausible explanation is not proof.

## 06 — Eliminate the Culprit

Implement the smallest effective root-cause fix.

- Fix the underlying defect rather than suppressing its symptoms.
- Preserve existing functionality and contracts.
- Avoid unrelated refactoring.
- Do not introduce another workaround.
- Address equivalent weaknesses within the authorized scope.
- Prevent recurrence through appropriate regression tests,
  validation or enforceable constraints.
- Respect the lowkey and comments-aside skills.

For confirmed security incidents, evaluate the need for:

- Credential and session revocation.
- Secret rotation.
- Removal of unauthorized access and persistence.
- Restoration of compromised resources from trusted sources.
- Correction of excessive permissions and failed controls.

Containment is not permanent remediation.
Patching a vulnerability does not remove an existing compromise.

If remediation exceeds the authorized scope,
present the evidence and obtain approval.

## 07 — Close the Case

Verify that the original failure or security weakness
no longer exists.

- Repeat the original reproduction steps where possible.
- Verify the expected behavior.
- Test relevant edge cases and regression risks.
- Verify that security controls enforce the intended boundaries.
- Confirm that the fix did not introduce another failure.
- Verify the integrity of recovered resources where applicable.
- Remove temporary debugging instrumentation.

Do not close a case based solely on:

- A successful build.
- A passing health check.
- A clean vulnerability scan.
- The disappearance of an error.
- The deployment of a patch.
- The absence of new security alerts.

If the evidence is insufficient, report the root cause
or incident status as unconfirmed.

Never manufacture certainty.

## False Confessions

| Symptom | Premature Conclusion | Investigate Instead |
|---|---|---|
| HTTP 503 | Restart the service. | Upstream health, readiness, routing and resource availability. |
| Out-of-memory error | Increase memory. | Memory growth, allocation patterns and workload requirements. |
| Slow API | Add caching. | Query execution, serialization, network latency and blocking operations. |
| Intermittent test failure | Retry the test. | Shared state, timing dependencies and race conditions. |
| Authentication failure | Regenerate credentials. | Token lifecycle, permissions, claims and configuration. |
| Failed deployment | Redeploy. | Deployment events, configuration and dependency health. |
| Dependency timeout | Increase the timeout. | Dependency latency, saturation and connection management. |
| Vulnerable dependency | Upgrade the package. | Affected versions, exposure, dependency paths and potential compromise. |
| Leaked credential | Delete the credential from Git. | Revoke it, investigate its use and identify how it was exposed. |
| Unauthorized resource access | Block the affected endpoint. | Authorization logic, resource ownership and trust boundaries. |
| Injection vulnerability | Block the reported input. | Unsafe data handling and missing parameterization. |
| Cross-tenant data exposure | Fix the affected query. | Tenant isolation across authorization, storage and caching. |
| Excessive IAM permissions | Remove one permission. | Effective permissions, role inheritance and policy ownership. |
| Security scanner passes | The system is secure. | Actual control effectiveness and scanner coverage. |
| Error disappears after restart | The issue is resolved. | Identify what accumulated or changed before the restart. |

## Case Report

Keep the final report concise.

- Incident: What failed.
- Evidence: What the investigation established.
- Culprit: The confirmed root cause.
- Impact: Affected systems, users, resources and data.
- Resolution: What was changed.
- Prevention: What prevents recurrence.
- Verdict: How the resolution was verified.

Distinguish confirmed findings from suspected findings.
Keep sensitive evidence out of general-purpose reports.

Scale the investigation to the severity and complexity
of the issue. Do not turn a straightforward bug into
an unnecessary forensic exercise.

Investigate systems, not individuals. Root-cause analysis
is about preventing recurrence, not assigning blame.

> No evidence, no conviction.
> No verification, no closed case.
