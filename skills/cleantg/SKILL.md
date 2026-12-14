---
name: "cleantg"
description: "This skill ensures Terragrunt work is done cleanly and efficiently."
metadata:
  stack: "foundations-stack"
---

# Clean TG

1. Look at current repo structure and take note of grouped resources. (Respect those groupings unless told otherwise).

2. Run a terragrunt plan. (if there is anything trailing along from unapplied changes flag it and what it does)

2. Make the smallest input change at the terragrunt.hcl level.(If the change requires changes from the _envcommon or terraform module level flag that before changing anything with a very short breakdown of the effect it will have on the live resources that already exist.)

3. Leave each unit applied fully without using --target unnecessarily. (If changes are made to the envcommon or terraform module level all terragrunt.hcl level units need to be applied fully before done).

4. Evaluate all changes by taking the following four pillars into consideration:
-Security
-Cost
-Reliability
-Scalability
