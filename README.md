# Salsof Space

An interactive website portfolio inspired by SEVENTEEN's 17 Is Right Here album cover concept. Every room has its own color and theme, made to help you get to know me better. Cora, my corgi, is there to show you around.

## Take a peek

- **Lobby**: ring the bell and grab your room key
- **About Me**: my personality, favorites, and the people who inspire me
- **The Study**: eight semesters, course by course
- **The Workshop**: projects I've built
- **Team Room**: the teams I've been part of
- **Work Diary**: every job and lab shift, logged like a flight
- **Little Classroom**: where I teach and learn with others
- **Trophy Room**: every trophy and the lesson behind it
- **Memory Gallery**: photos, films, an album, and a photobooth
- **Message Bottles**: letters that open for the right person
- **Renovation Room**: what I'm still working on
- **Screening Room**: what I've been watching
- **Reading Nook**: what I've read and what I took from it
- **Mixtape Room**: a tape for every mood
- **The Listening Treehouse**: a warm lamp and someone who listens
- **Clay & Beads**: spin, string, and open a box
- **Bites & Miles**: cafés and places, one train stop at a time
- **Yoga Deck**: take a breath with Cora
- **Little Trail**: small hikes and the stories along the way
- **My Way Home**: a courtyard in Madinah for the moments that brought me closer
- **The Café**: grab a drink and hear a story
- **Rooftop**: balloons by day, lanterns by night, each one a dream
- **Staff Only**: this door isn't for everyone

...and many more little things to find.

## Built with

Next.js, React, and plain CSS. Supabase handles the owner sign in and what the rooms show.

## Status

Work in progress. The hotel and all rooms run in React, and the rooms now read from a database. Work Diary and visitor messages are not saved yet. Some letters and stories are still sample content.

## Run it locally

You need Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Database and admin

The site opens without a database and shows sample content. To connect your own:

1. Create a Supabase project, add one user, and turn off new sign ups.
2. Run `supabase/workshop.sql`, then `supabase/rooms.sql` in the SQL Editor. The first user becomes the owner.
3. Add these to `.env.local`, then restart the dev server:

```bash
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
```

Sign in at `/admin`, or find the golden key and use the Staff Only gate, to add, edit, and publish what each room shows, including photos and PDF notes. Visitors can peek at the panel with sample data.
