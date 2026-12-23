// Run: node --test test/*.test.mjs  (Node 22.18+ reads the .ts imports)
import test from "node:test";
import assert from "node:assert/strict";
import {
  canReadCertificate,
  isCertificateAdmin,
  isCertificateStaff,
} from "../lib/security/certificate-access.ts";
import { escapeHtml } from "../lib/security/escape-html.ts";

test("members and visitors are not certificate staff", () => {
  for (const role of ["MEMBER", "VISITOR", "", undefined]) {
    assert.equal(isCertificateStaff(role), false);
    assert.equal(isCertificateAdmin(role), false);
  }
  assert.equal(isCertificateStaff("MINISTRY_LEADER"), true);
  assert.equal(isCertificateAdmin("MINISTRY_LEADER"), false);
});

test("a member reads only their own certificate", () => {
  const me = { id: "u1", email: "a@example.com", role: "MEMBER" };
  assert.equal(canReadCertificate(me, { issuedTo: "u1" }), true);
  assert.equal(canReadCertificate(me, { recipientEmail: "A@Example.com " }), true);
  assert.equal(canReadCertificate(me, { issuedTo: "u2", recipientEmail: "b@example.com" }), false);
  assert.equal(canReadCertificate({ role: "MEMBER" }, { issuedTo: null, recipientEmail: null }), false);
});

test("names cannot inject markup", () => {
  const out = escapeHtml('<img src=x onerror="a()">{{qrCode}} $1');
  assert.ok(!/[<>"{}$]/.test(out.replace(/&#\d+;|&\w+;/g, "")), out);
});
