Source for the demo video (Dec 31 2026), in Joe's own voice. Never an AI voice.

1. Copy public/screens, public/art/*.svg and src/fonts/*.woff2 beside these files.
2. `python3 make.py` writes the scenes to v.html. Scene lengths are set there.
3. `node shot.mjs still scene@seconds` takes a test picture;
   `node shot.mjs render scene...` makes one MP4 per scene. Join them in order.
4. `python3 vo.py recording.m4a vo.wav` cuts the recording to the scenes (same
   lengths, in D). It uses the left microphone only (mixing a phone's two mics
   muffles the voice), cleans up lightly and keeps room sound between lines.
   Then add it to the joined video. Joe listens before it goes on the site.

The recording's money line was cut after "everybody gets paid": "108" could be
heard as "180". The numbers are on screen instead.
