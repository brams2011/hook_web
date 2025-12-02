# CLAUDE.md

## Repository Overview

**Repository Name:** hook_web
**Owner:** brams2011
**Purpose:** Web hooks development repository
**Current State:** Initial setup - minimal codebase

This document provides comprehensive guidance for AI assistants working with this repository.

---

## Repository Structure

```
hook_web/
├── .git/                 # Git version control
├── README.md            # Basic project documentation
└── CLAUDE.md            # This file - AI assistant guidance
```

### Current State
This is a newly initialized repository with minimal structure. The codebase is in early development stage.

---

## Git Workflow

### Branch Naming Convention

**CRITICAL:** All AI-generated branches MUST follow this pattern:
```
claude/<descriptive-name>-<session-id>
```

Example: `claude/claude-md-minw2o6opt8tgpsv-01GiGKGqANKJPMnrimVV6YyS`

### Git Operations Best Practices

#### Pushing Changes
```bash
# Always use -u flag for first push to new branch
git push -u origin <branch-name>

# Branch MUST start with 'claude/' and end with session ID
# Push will fail with 403 error if naming convention is not followed
```

**Retry Logic for Push Failures:**
- Network errors: Retry up to 4 times with exponential backoff (2s, 4s, 8s, 16s)
- 403 errors: Check branch naming convention - do NOT retry

#### Fetching/Pulling Changes
```bash
# Prefer specific branch fetches
git fetch origin <branch-name>

# For pulls
git pull origin <branch-name>

# Apply same retry logic for network failures
```

### Commit Messages
- Use clear, descriptive commit messages
- Follow conventional commit format when applicable:
  - `feat:` for new features
  - `fix:` for bug fixes
  - `docs:` for documentation
  - `refactor:` for code refactoring
  - `test:` for test additions
  - `chore:` for maintenance tasks

---

## Development Guidelines

### Code Quality Standards

#### Security
- **CRITICAL:** Avoid OWASP Top 10 vulnerabilities
  - No command injection
  - No XSS vulnerabilities
  - No SQL injection
  - Validate all user inputs
  - Sanitize outputs
- Review code for security issues before committing
- Immediately fix any identified security vulnerabilities

#### Simplicity Over Complexity
- Avoid over-engineering solutions
- Only implement what is explicitly requested
- Keep solutions simple and focused
- Three similar lines > premature abstraction
- No speculative features or "future-proofing"

#### Error Handling
- Only add error handling at system boundaries:
  - User input validation
  - External API calls
  - File system operations
- Trust internal code and framework guarantees
- Don't handle scenarios that can't happen

### Code Review Checklist
Before committing code, verify:
- [ ] Security vulnerabilities addressed
- [ ] Only requested changes implemented
- [ ] No unnecessary abstractions added
- [ ] No unused code or backward-compatibility hacks
- [ ] Clear, self-documenting code (comments only where needed)
- [ ] Error handling only at boundaries

---

## Project Conventions

### File Organization
As the project grows, consider this structure:
```
hook_web/
├── src/              # Source code
├── tests/            # Test files
├── docs/             # Documentation
├── config/           # Configuration files
├── scripts/          # Build and utility scripts
└── public/           # Public assets (if web app)
```

### Configuration Files
When adding configuration, prefer:
- `.env` for environment variables (add to .gitignore)
- `package.json` for Node.js projects
- `pyproject.toml` or `setup.py` for Python projects
- Clear separation of development/production configs

### Testing
- Write tests for critical functionality
- Keep tests simple and maintainable
- Test edge cases at system boundaries
- Don't test internal implementation details

---

## Working with AI Assistants

### Task Planning
AI assistants should:
1. Use TodoWrite tool for multi-step tasks (3+ steps)
2. Mark tasks as in_progress before starting
3. Complete tasks immediately when done
4. Only one task in_progress at a time

### Tool Usage
- **Preferred:** Use specialized tools (Read, Edit, Write) over bash commands
- **File Search:** Use Task tool with Explore agent for broad searches
- **Parallel Operations:** Make independent tool calls simultaneously
- **Sequential Operations:** Wait for dependencies before proceeding

### Communication
- Output text directly for user communication
- Never use bash echo for user messages
- Keep responses concise and relevant
- Reference code with `file_path:line_number` format

---

## Environment Information

- **Platform:** Linux
- **Working Directory:** `/home/user/hook_web`
- **Git Repository:** Yes
- **Remote Origin:** `http://local_proxy@127.0.0.1:38167/git/brams2011/hook_web`

---

## Quick Reference Commands

### Repository Status
```bash
# Check current status
git status

# View recent commits
git log --oneline -10

# Check current branch
git branch --show-current
```

### File Operations
```bash
# List files (use bash only when necessary)
ls -la

# Prefer Read tool over cat
# Prefer Edit tool over sed/awk
# Prefer Write tool over echo redirect
```

### Development Workflow
```bash
# 1. Create feature branch (AI will handle this)
git checkout -b claude/<feature>-<session-id>

# 2. Make changes using appropriate tools

# 3. Stage and commit
git add .
git commit -m "feat: descriptive message"

# 4. Push to remote
git push -u origin claude/<feature>-<session-id>
```

---

## Future Development

### Recommended Next Steps
1. Define project tech stack (Node.js, Python, etc.)
2. Add package manager configuration (package.json, requirements.txt, etc.)
3. Set up linting and formatting tools
4. Establish testing framework
5. Create CI/CD pipeline
6. Add contribution guidelines

### Documentation
As the project grows, maintain:
- API documentation
- Architecture decisions (ADRs)
- Setup/installation guides
- Deployment procedures
- Troubleshooting guides

---

## Notes for AI Assistants

### Before Making Changes
1. **ALWAYS** read files before modifying them
2. Understand existing code structure
3. Check for existing patterns and conventions
4. Ask for clarification when requirements are unclear

### Making Changes
1. Implement only what is requested
2. Follow existing code style
3. Test changes when possible
4. Ensure security best practices
5. Keep changes minimal and focused

### After Making Changes
1. Verify changes work as expected
2. Check for security issues
3. Commit with clear messages
4. Push to correct branch
5. Report completion to user

### Common Pitfalls to Avoid
- ❌ Creating files unnecessarily
- ❌ Over-engineering solutions
- ❌ Adding unrequested features
- ❌ Pushing to wrong branch
- ❌ Using bash for file operations
- ❌ Batching todo completions
- ❌ Guessing instead of asking

### Best Practices
- ✅ Use TodoWrite for complex tasks
- ✅ Read before modifying
- ✅ Keep solutions simple
- ✅ Follow security guidelines
- ✅ Use specialized tools
- ✅ Complete todos immediately
- ✅ Ask when uncertain

---

## Version History

- **v1.0** (2025-12-02): Initial CLAUDE.md creation
  - Repository structure documentation
  - Git workflow guidelines
  - Development best practices
  - AI assistant conventions

---

## Questions or Issues?

For questions about:
- **Repository structure:** Check this file first
- **Development workflow:** See Git Workflow section
- **Code conventions:** Review Development Guidelines
- **AI assistant behavior:** Refer to Working with AI Assistants section

Keep this document updated as the project evolves.
