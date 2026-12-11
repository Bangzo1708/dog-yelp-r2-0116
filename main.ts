import { writeFileSync } from "node:fs";

// One-line Yelp review, written from the dog's point of view.
// The joke lands in the first clause (a paired receipt: damage done,
// apologies accepted), then one exact household detail, then the
// verdict that explains why the dog stays anyway.
const line =
  "4/5 stars: 3 sandals chewed, 0 apologies accepted; he still parks the half-eaten left one by the couch like tonight's menu. Would renew lease.";

const out = process.env.OUTPUT_FILE ?? "/output/entry.txt";

// Write only the file inside /output. Never chmod, mkdir, or remove
// the /output directory itself: in the grader it is a mount owned by
// another user, and touching it fails with EPERM/EBUSY.
writeFileSync(out, line + "\n", "utf8");
