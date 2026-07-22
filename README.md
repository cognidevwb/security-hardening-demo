# acme-portal (demo)

A deliberately-insecure demo app used to exercise the CogniDev **security-hardening**
playbook end to end: vulnerable dependencies, a hardcoded secret, a leaked cloud key,
SQL built by string concatenation, weak hashing, and `eval` of input.
