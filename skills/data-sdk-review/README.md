# data-sdk-review

Audit an existing reopt Data SDK integration without changing it. Findings cover package versions, runtime and credential boundaries, Next.js bootstrap/proxy behavior, identity, consent, delivery, gateway forwarding, visitor erasure, catalogue ownership and devtool exposure.

## Use when

- checking an existing analytics integration before release
- auditing event ownership and privacy across the codebase
- validating multi-tenant, consent, server, or delayed-conversion flows

For one missing, duplicate or misattributed event, use `data-sdk-diagnose`.
