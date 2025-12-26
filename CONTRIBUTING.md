# Contributing to Krishi

Thank you for your interest in contributing to Krishi. This document explains how to contribute, the workflow we follow, and expectations for code quality and reviews.

## Table of Contents

- How to contribute
- Branching and workflow
- Pull request guidelines
- Commit message style
- Local development and testing
- Code reviews and approvals
- Reporting issues
- Communication

## How to contribute

1. Fork the repository and clone your fork.
2. Create a feature branch from `main` named `feature/<short-description>` or a bugfix branch `fix/<short-description>`.
3. Make commits addressing a single concern per commit.
4. Run tests and linters locally before opening a PR.
5. Open a pull request against `main` with a clear title and description linking any relevant issues.

## Branching and workflow

- `main` contains production-ready code.
- Create short-lived feature branches off `main` for changes.
- Rebase or merge `main` into your branch frequently to reduce conflicts.

## Pull request guidelines

- Provide a descriptive title and a summary of changes.
- List any database migrations or new environment variables.
- Include screenshots for front-end changes where applicable.
- Add tests for new features and bug fixes.
- Assign reviewers and add labels if your workflow uses them.

## Commit message style

Use clear, imperative commit messages. Example:

```
feat(listings): add pagination to listing endpoint
fix(auth): validate token expiry before use
chore(deps): bump lodash to 4.17.21
```

Include a short description and, if needed, a longer body explaining the reasoning.

## Local development and testing

See `DEVELOPMENT_SETUP.md` for full local setup and run instructions. Always run the existing test suite before opening a PR.

## Code reviews and approvals

- At least one approving review is required before merging to `main`.
- Reviewers may request changes; please address them promptly.
- For significant changes, add a short design note or RFC.

## Reporting issues

Open issues in the repository with a clear title and reproduction steps. For security-sensitive issues, see `SECURITY.md`.

## Communication

We use the repository issues and PRs for asynchronous communication. For urgent matters, contact the maintainers listed in `README.md`.
