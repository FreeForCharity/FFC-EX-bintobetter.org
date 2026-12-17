# Changelog

All notable changes to the Bin to Better website are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/). The site deploys continuously from `main` and has had one tagged release (`0.1.0`), so changes since then are grouped by month. Numbers in parentheses are pull requests. Routine Dependabot version bumps are not listed.

## [Unreleased]

### December 2026

- Added an officer to the Eco-Filament team and refreshed a member photo (#138)
- Swapped the Eco-Filament cleanup photo and removed the album link (#137)
- Post-deploy smoke check treats Zeffy's bot challenge as unverified instead of failing (#136)
- CI now produces the required "Test and Build" check (#135)

### November 2026

- Added a Donate tab with Bounce Back impact tiers; used Lalit's full name (#134)
- Added the Anakin.io sponsor mention to the Partners page (#133)

### October 2026

- Added a daily security audit of production dependencies for high and critical advisories (#123)
- Added the Global Citizen award selection and NBC Bay Area recognition (#119)
- Pinned the smoke test's Playwright version and stopped downloading browsers twice (#106)

### September 2026

- Combined both bootcamps, removed a dead Contact Us button, and updated the team roster (#114)
- Restored Yuvraj Dar's headshot (#111)

### August 2026

- Replaced the site with the Bin to Better redesign (#90)
- Modernized dependencies, closed review findings, and fixed the compliance smoke check (#92)
- Applied requested content edits and pulled the Impact & Events page (#94)
- Improved search visibility, leading with the tennis-ball programme (#97)
- Updated the officers roster and fixed a hydration error on the team page (#98)
- Migrated from npm to pnpm 10 with a 7-day release cooldown (#101)
- Added workshop outcomes, made contact buttons clearer, and did an SEO pass (#100)

### July 2026

- Added the post-deploy smoke engine: runs after each deploy and daily, opens an issue on failure, targets the URL from the Pages API, and checks that donation links work (#83, #85, #86, #87, #88, #89)

### April 2026

- Updated officer positions (#70)

### March 2026

- Tech to Treasure workshop page, event title and sponsor updates (#36, #37, #38)
- Centered Rohan Babbellapati's photo on the Officers & Team page (#44)
- Merged the partners pages, added classes to the Donate page, and updated the team and landing pages (#48)
- Officers & Team updates and role changes, and a fix for Deepam's image path (#49, #50, #51)
- Get Involved email changed to outreach@bintobetter.org (#52)
- Added a post-deploy smoke check and incident issues for failed deploys (#59, #60)
- Dependabot no longer proposes unsupported ESLint and TypeScript major versions (#62, #67)

### February 2026

- Multi-page layout with Eco-Filament and Officers & Team pages, single-line header, and dark mode fixes (still static HTML)
- **Migrated the site from static HTML to Next.js 16 (App Router)** with static export to GitHub Pages (#29)
- Follow-ups to the migration: project structure, static-export sitemap and robots routes, and GitHub Pages custom domain (#30, #31, #32)
- Homepage hero, navbar, team and event sponsor updates (#33, #34)

## [0.1.0] - 2026-01-22

Published as the GitHub release "First Release". Still the static HTML site built from the Free For Charity template.

### January 2026

- Rebuilt the site content to match the Bin to Better content outline (#18)
- Header logo, wordmark and desktop nav polish (#20, #21, #22)
- Homepage spacing and typography, section-to-section visual bridges, and a footer support credit (#24, #25)
- Fixed GitHub Pages serving the README instead of the site, and configured the custom domain bintobetter.org (#12, #14, #15)
- Updated package metadata for Bin to Better (#6)

### December 2025 to January 2, 2026

- Converted the Free For Charity template into the Bin to Better website (#1)
- Migrated content and branding from the previous Wix site (#8)
- Fixed duplicate and root CNAME files breaking GitHub Pages (#4, #10)

### Repository setup (previously listed as 1.0.0, 2026-01-02)

The entry below was written as version 1.0.0, but no 1.0.0 tag or release was ever published.

#### Changed

- Updated package.json to reflect BinToBetter project name and description
- Updated CITATION.cff to reference BinToBetter organization and mission
- Updated version to 1.0.0 to reflect production-ready status

#### Repository History

This repository was created using the Free For Charity website template and converted to serve the BinToBetter nonprofit organization. The template provided a professional, accessible, and performant static HTML website structure that was adapted for BinToBetter's mission of waste reduction and environmental sustainability.

**BinToBetter** is a youth-led nonprofit organization that transforms used tennis balls, e-waste, and hard-to-recycle plastics into valuable tools for schools, seniors, and students through hands-on recycling initiatives and educational workshops.

### Inherited from the template (previously listed as 0.1.0, 2025-12-11)

This describes the Free For Charity template the repository started from. Most of it is gone: the cookie banner, the template's Playwright end-to-end suite and the static HTML structure were removed across the January 2026 HTML rebuild and the February 2026 Next.js migration, and the August 2026 redesign replaced what remained. Playwright itself is still used, but only by the post-deploy smoke check in CI (`.github/workflows/post-deploy-smoke.yml`).

- Pure HTML static website structure (converted from Next.js template)
- Community health files for better GitHub integration
  - SUPPORT.md for support resources
  - .github/FUNDING.yml for sponsorship information
  - .github/CODEOWNERS for code ownership
  - .github/PULL_REQUEST_TEMPLATE.md for PR guidelines
  - .github/ISSUE_TEMPLATE/bug_report.md for bug reporting
  - .github/ISSUE_TEMPLATE/feature_request.md for feature suggestions
  - .github/ISSUE_TEMPLATE/documentation.md for documentation issues
  - .github/ISSUE_TEMPLATE/config.yml for issue template configuration
  - CITATION.cff for academic citation
  - CHANGELOG.md for release tracking
  - COMMUNITY_HEALTH_FILES.md for community health documentation
- Comprehensive testing suite (Playwright E2E tests)
- Mobile-responsive navigation with hamburger menu
- Accessibility features and WCAG compliance
- SEO optimization with metadata
- Cookie consent banner with preferences
- Multiple policy pages (Privacy, Cookie, Terms of Service)
- Team member showcase
- FAQ section with accordion UI
- Impact numbers and testimonials
- Programs and events sections
- CNCF-compliant project governance
- Security features:
  - CodeQL security scanning
  - Dependabot for dependency updates
  - Vulnerability disclosure policy
- Professional documentation:
  - README.md with comprehensive project overview
  - CODE_OF_CONDUCT.md (Contributor Covenant 2.1)
  - CONTRIBUTING.md with detailed guidelines
  - SECURITY.md with security policies
  - GOVERNANCE.md for project leadership
  - MAINTAINERS.md listing project maintainers
  - THREAT-MODEL.md for security analysis
  - DEPLOYMENT.md for deployment instructions
  - Multiple technical guides and documentation

#### Technical Stack

- Pure HTML, CSS, and JavaScript
- Playwright for E2E testing
- GitHub Pages deployment with custom domain (bintobetter.org)

#### Infrastructure

- GitHub Pages deployment
- GitHub Actions CI/CD
- Automated testing in CI

[unreleased]: https://github.com/FreeForCharity/FFC-EX-bintobetter.org/compare/0.1.0...HEAD
[0.1.0]: https://github.com/FreeForCharity/FFC-EX-bintobetter.org/releases/tag/0.1.0
