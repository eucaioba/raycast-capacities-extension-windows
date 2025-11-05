# Changelog

All notable changes to the Capacities Raycast extension will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2025-11-05

### Added
- 🎉 Initial release with Windows support
- 🔍 Search Content command: Search across all your Capacities spaces
- 📖 Open Space command: Quickly open any Capacities space
- 🔗 Save Weblink command: Save URLs to your spaces with metadata
- 📝 Add to Daily Note command: Add content to today's daily note
- 🔄 Synchronize Data command: Refresh spaces and structures cache
- 💾 Local caching for improved performance (1-hour cache)
- 🌐 Full Windows compatibility
- 🍎 macOS support maintained
- ⚡ Rate limiting handling with user-friendly error messages
- 🔐 Secure API key storage via Raycast preferences

### Technical Details
- TypeScript-based implementation
- React components using Raycast API v1.103.2
- Proper error handling and user feedback
- Deep link support for opening content in Capacities app
- Fallback to clipboard for Windows compatibility

## [Unreleased]

### Planned Features
- [ ] Filter search results by content type
- [ ] Create new objects directly from Raycast
- [ ] Quick capture from selected text
- [ ] Recent items command
- [ ] Favorites/bookmarks support
- [ ] Enhanced markdown preview
- [ ] Batch operations
- [ ] Export capabilities
