# PRODUCT.md — Rautia

## What it is

A small website about the Rautia people, plus the community's meeting
record, kept up to date by an admin.

## Who it is for

- **Visitors** who want to understand the Rautia: who they are, how
  they live, what they believe, what they need, and when the community
  next meets.
- **The community admin** who writes up each meeting and adds photos
  and videos from it.

## Surfaces

- **Public site** (`#/`), mode: Read. Success = the visitor
  understands the people and finds the next meeting in seconds.
- **Admin portal** (`#/admin`), mode: Operate. Success = the admin
  records a meeting and uploads its photos in under a minute.

## Content truth

The story text (History, Lives, Beliefs, Needs, Prayer Points) was
supplied by the site owner and must not be rewritten without their
word. The two images are illustrations, labelled as such — never
presented as photographs of named people.

## Storage (shape-first)

- Meetings: MongoDB `meetings` collection (see Admin → How it works
  for the document shape). Today: localStorage, same shape.
- Media: Cloudinary, unsigned upload preset. Today: local browser
  storage until keys are set.
- Admin passcode: demo `rautia2026`, overridable via
  `VITE_ADMIN_PASSCODE`. Demo-grade only — not real access control.

## Non-goals

- No real backend, no accounts, no payments, no comments.
- No fake photography of real people.
