/**
 * Smoke wiring for Devzy PR integration — branch devzy/smoke-integration.
 * Intentionally contains violation-shaped patterns to validate compliance
 * summaries and inline findings. Strip or replace before any real merge.
 */

function credentialSmoke() {
	const password = "devzy-smoke-not-a-real-credential";
	return password.length;
}

function sqlConcatSmoke(req) {
	return "WHERE id =" + req.params.id;
}

function sensitiveLogSmoke(secret) {
	console.log("demo", secret);
}

module.exports = { credentialSmoke, sqlConcatSmoke, sensitiveLogSmoke };
