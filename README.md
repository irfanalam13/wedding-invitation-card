# Reusable 3D Wedding Invitation

A mobile-first, vanilla HTML/CSS/JavaScript wedding invitation with a 3D book opening, countdown, event carousel, photo lightbox, venue actions, and optional music.

## Preview

Run a static server from this folder:

```bash
python3 -m http.server 4173
```

Open `http://localhost:4173` on desktop or `http://<your-local-ip>:4173` on a phone.

## Reuse for another couple

1. Duplicate this project folder.
2. Edit `js/config.js`. All sample names, dates, venues, events, photos, text, music, and theme choices are centralized there.
3. Replace files in `assets/photos/`, `assets/music/`, and `assets/flowers/`.
4. Set `INVITE.theme` to `rose-wine`, `emerald-gold`, or `ivory-sage`.
5. Set `INVITE.language` to `en`, `ur`, or `hi`.
6. Set an event's `enabled` property to `false` to hide it.
7. Leave `INVITE.music.src` empty to hide the local player. An optional YouTube URL opens in a safe external link.
8. Verify the date is an ISO timestamp with an explicit UTC offset.

## Configuration reference

- `couple.groom` / `couple.bride`: names and parent names.
- `nikah`: ISO date/time, display time, venue, address, landmark, and Maps URL.
- `events`: enabled event cards with date, time, place, dress code, and colour.
- `walima`: reception date, time, place, and dress code.
- `photos`: source, caption, and alt text.
- `music.src`: local MP3 path. `music.youtubeUrl`: external song link.
- `theme`: active visual preset.
- `language`: language used for labels and document direction.

## Optimize photos

Resize and convert photos to WebP, with a maximum width of 1080 px:

```bash
cwebp -q 80 photo.jpg -o photo.webp
```

Keep the final six files below roughly 4 MB combined and update `INVITE.photos`.

## Demo image and credit notes

The bundled demo photographs are locally stored Unsplash sample images used only for visual preview. Replace them with licensed or personally provided wedding photography before publication. Add the final photographer credit to the closing section or venue information when required.

## Accessibility and performance

- The invitation remains readable without animation or JavaScript.
- The book, tassel, carousels, and lightbox support keyboard interaction.
- Reduced-motion users receive immediate or short transitions.
- Decorative motion is paused or removed when off-screen or on low-power devices.
- Local photos are lazy-loaded except the first hero image.

## Deploy

### Netlify Drop

Zip the contents of this folder and upload the ZIP through Netlify Drop. Alternatively drag the folder itself.

### Vercel

In Vercel, import or drag the folder containing `index.html`. Use the included `vercel.json`.

## Pre-send checklist

- Names and parent names are spelled correctly.
- Wedding date, timezone, and ceremony time are correct.
- Venue address and Maps link open the intended place.
- Calendar links include the correct duration.
- Music plays on iPhone and Android.
- Six photos are in the intended order.
- WhatsApp preview title, description, and `assets/og.jpg` are valid.
