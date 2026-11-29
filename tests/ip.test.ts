import { test } from "node:test";
import assert from "node:assert/strict";
import { ipBucket } from "../lib/rate-limit";

test("IPv4 igual; IPv6 agrupado pelo /64", () => {
  assert.equal(ipBucket("203.0.113.7"), "203.0.113.7");
  assert.equal(ipBucket("2001:0db8:0a0b:12f0:0000:0000:0000:0001"), "2001:db8:a0b:12f0::/64");
  assert.equal(ipBucket("2001:db8:a0b:12f0::1"), "2001:db8:a0b:12f0::/64");
  assert.equal(ipBucket("2001:DB8::"), "2001:db8:0:0::/64");
  assert.equal(ipBucket("::ffff:203.0.113.7"), "203.0.113.7");
  assert.equal(ipBucket("::1"), "0:0:0:0::/64");
});
