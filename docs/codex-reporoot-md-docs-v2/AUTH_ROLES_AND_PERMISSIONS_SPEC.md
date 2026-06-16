# Auth, Roles and Permissions Spec

## Purpose
Define who can access and change what in the Artist Web World admin.

## Roles
### Owner
Full access. Can manage users, settings, social accounts, publishing, delete/archive.

### Artist
Can upload media, edit own releases, generate promo, review analytics, publish if allowed.

### Manager
Can manage release workflows, campaigns, schedule, analytics, and social drafts.

### Designer
Can edit artwork, theme, visual assets, promo templates, but not publish unless granted.

### Content Editor
Can edit copy, captions, hashtags, metadata, release descriptions.

### Viewer
Read-only access.

## Permission matrix
| Action | Owner | Artist | Manager | Designer | Editor | Viewer |
|---|---|---|---|---|---|---|
| Upload audio | yes | yes | yes | optional | no | no |
| Edit metadata | yes | yes | yes | optional | yes | no |
| Publish to artist site | yes | optional | yes | no | no | no |
| Create release | yes | yes | yes | no | optional | no |
| Generate promo | yes | yes | yes | yes | optional | no |
| Connect social accounts | yes | no | optional | no | no | no |
| Schedule social drafts | yes | optional | yes | no | optional | no |
| View analytics | yes | yes | yes | optional | optional | yes |
| Manage users | yes | no | no | no | no | no |

## MVP note
If roles are not implemented yet, keep API structured so authorization can be added without rewrites.
