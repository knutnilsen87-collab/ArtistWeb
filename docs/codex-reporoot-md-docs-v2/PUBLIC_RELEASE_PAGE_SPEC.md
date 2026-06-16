# Public Release Page Spec

## Purpose
Define what public release pages should show.

## Required sections
- Artist header.
- Cover/artwork.
- Release title.
- Release date.
- Genre/mood.
- Player.
- Smartlink buttons.
- Story/description.
- Promo previews optional.
- Related tracks.
- Back to artist home.

## Player
- Uses selected public audio version.
- Records player_started event.
- Should work even if cover is missing.

## Title hygiene
Do not show generated/test-like titles publicly unless user confirmed.

## DoD
- Page renders from release/audio data.
- Player works.
- Smartlink buttons work.
- Analytics events fire locally.
