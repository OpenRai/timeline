# Markdown Archetype Specification

Every `research/*.md` file must use these four archetypes. The parser (`build.js`) only reads this format.

---

## A. `era-header`

Section header that divides the timeline into periods. All `timeline-event` blocks within a `## Era:` section belong to that era.

```markdown
## Era: Name (YYYY–YYYY)

Brief description of what defines this period.
```

**Rules:**
- Must be a `##` level heading
- Must start with `Era: Name (YYYY–YYYY)`
- Followed by one or more `timeline-event` blocks

---

## B. `timeline-event`

A single dated historical event. Must be nested under a `## Era:` heading.

```markdown
### [YYYY-MM-DD] Event Title
- **What**: Description of what happened
- **Who**: Person or organization involved (optional)
- **Source**: Link or source description
- **Note**: Context, consequence, or follow-up (optional)
```

**Rules:**
- Must be a `###` level heading starting with `[YYYY-MM-DD]`
- Must have at least `**What**` and `**Source**` fields
- `**Who**` and `**Note**` are optional
- Multiple events in the same era share the same `## Era:` parent

---

## C. `entity-profile`

Reference document for an organization or person. Not a timeline event itself, but referenced by timeline events via `**Who**`.

```markdown
## [Entity Name]

- **Type**: Category (e.g., Exchange, Wallet, Protocol, Platform)
- **Founded**: YYYY (optional)
- **Status**: Active | Stalled | Shut Down | Inactive
- **Key People**: Person1, Person2 (optional)
- **Website**: URL (optional)
- **GitHub**: URL (optional)
- **Details**: Free-form description of the entity, its products, and history
```

**Rules:**
- Must be a `##` level heading with the entity name
- Must have `**Type**` and `**Status**` fields
- All other fields optional
- Entity profiles may appear anywhere in the document

---

## D. `cross-reference`

A note about the relationship between two entities or events.

```markdown
## Related: EntityA ↔ EntityB

Description of the relationship, how they connect, or why they're mentioned together.
```

**Rules:**
- Must start with `## Related:`
- Used sparingly, only when the relationship is noteworthy

---

## File Structure Template

```markdown
# Document Title

<!-- Optional brief description -->

## Era: Name (YYYY–YYYY)

Era description paragraph.

### [YYYY-MM-DD] Event Title
- **What**: ...
- **Who**: ...
- **Source**: ...
- **Note**: ...

### [YYYY-MM-DD] Another Event
- **What**: ...
- **Source**: ...

## [Entity Name]

- **Type**: ...
- **Status**: ...
- ...
```

---

## Parser Rules

The `build.js` script:
1. Reads all `research/*.md` files
2. Identifies `## Era:` headings to group events
3. Extracts `### [YYYY-MM-DD]` events with their bullet fields
4. Identifies `## [Entity Name]` profiles
5. Outputs `timeline.html` with all events bundled inline
6. CSS and JS remain in separate files
