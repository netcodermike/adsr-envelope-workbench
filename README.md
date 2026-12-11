# ADSR Envelope Workbench

Shape and audition a synthesized note while seeing its attack, decay, sustain and release.

![Running demo](docs/demo.webp)

[Open the browser app](https://surfingcoder.com/apps/adsr-envelope-workbench/)

## Run locally

Run the following command in this repository and open [localhost:8000](http://localhost:8000).

    python -m http.server 8000

Attack, decay and release are times in seconds. Sustain is a level. Hold sets how long the note stays at that level. Playback uses a browser oscillator with linear amplitude ramps.

Choose Pluck, Swell, or Organ as a starting point. Any envelope slider returns the preset selector to Custom. Stop fades the note over 20 milliseconds to avoid an abrupt cutoff.

## Verify

Run the following command with Node.js 22 or newer.

    node --test
