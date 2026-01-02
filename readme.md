## Introduction To Pulumi

## What is Pulumi
Pulumi is an infrastructure as code tool that helps software engineers to create/provision resources on a supported cloud platform like AWS, GCP, Azure…


## Pulumi command
- To create a new pulumi project
```
pulumi new typescript/python/go
pulumi up -y # provision resources on cloud provider with auto approve option
pulumi down -y # destroy resources on cloud provider with auto approve option
export PULUMI_CONFIG_PASSPHRASE="password" # set the passphrase as an environment variable - optional
```

## Why you should use Pulumi
- Developer expereince
- Policy as Code
- Clean CI/CD Integration
- Strong K8S support(Great for EKS + Karpenter + Observability stacks.)
- Better Testing & Validation
- First-Class Secret Management(Secret never show in plaintext in state files, encrypted at rest)
- Easier Multi-Environment Management(dev, staging, prod)
- Strong Abstration and Reusability. Pulumi supports ComponentResources, allowing you to create reusable infrastructure building blocks. DRY infrastructure patterns, Platform engineering.
- Real Programming Languages(Not DSLs). No fighting against limitations of YAML or HCL,it is let you write iac using typescript, py, Go, and C#