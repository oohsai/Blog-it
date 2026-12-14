# Changelog

This project follows [Semantic Versioning](https://semver.org).

## 1.0.0 - 2026-12-14

### Security

- Sign-in now checks the email. Before, a password alone could open an account.
- Passwords are hashed with PBKDF2. Old plaintext passwords are hashed at the next sign-in.
- Only the author can update a post.
- Tokens expire after 7 days. Old tokens are rejected, so users must sign in again.

### Added

- Post editing, sign out, pagination and publish dates.
- Error messages, protected routes, tests and CI.

### Changed

- New app icon, a better phone layout and `react-router` 7.
- The API returns HTTP error status codes.
- `/blog/bulk` returns 10 posts for each page, newest first.
- Requires the database migration `add_blog_created_at`. Existing posts get the migration date.
