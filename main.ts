// Wi-Fi Password Punchline Sprint — one line of comedy about Wi-Fi passwords.
//
// The entry is a single deterministic string: the program below only writes
// it to /output/entry.txt. No input, no randomness, no network.
//
// The joke (87 characters):
//   Our Wi-Fi password is 'admin' — the hacker got in, looked around, and
//   left out of pity.
//
// Why this line: the setup is the laziest password imaginable ('admin'), and
// the snap is an intruder who breaks in, looks around, and leaves out of
// pity — the network is so worthless even a criminal feels sorry for it.
// The punchline turns on the password/login itself, lands in one breath,
// and retells cleanly to a friend.
const JOKE =
  "Our Wi-Fi password is 'admin' — the hacker got in, looked around, and left out of pity.";

import { mkdirSync, writeFileSync } from "node:fs";

// Write the line to /output/entry.txt (UTF-8, one line, 87 characters).
// The output directory is created if the sandbox has not made it yet.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
