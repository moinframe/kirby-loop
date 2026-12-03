// @vitest-environment node
import { describe, expect, it } from "vitest";
import { decodeHTMLEntities } from "./decodeHTMLEntities";

describe("decodeHTMLEntities", () => {
	it("decodes the output of htmlspecialchars(ENT_QUOTES)", () => {
		expect(
			decodeHTMLEntities(
				"I&#039;ve updated everyone&#039;s &amp; &quot;quoted&quot; 1 &lt; 2 &gt; 0",
			),
		).toBe("I've updated everyone's & \"quoted\" 1 < 2 > 0");
	});

	it("decodes hex and other numeric entities", () => {
		expect(decodeHTMLEntities("&#x27;&#x2F;&#x60;&#x3D;&#8364;&#x1F44B;")).toBe(
			"'/`=€👋",
		);
	});

	it("decodes &apos;", () => {
		expect(decodeHTMLEntities("it&apos;s")).toBe("it's");
	});

	it("decodes only one level, so escaped entities typed by users survive", () => {
		expect(decodeHTMLEntities("&amp;lt;b&amp;gt;")).toBe("&lt;b&gt;");
	});

	it("leaves unknown or invalid entities untouched", () => {
		expect(decodeHTMLEntities("&foo; &#0; &#x110000; a & b")).toBe(
			"&foo; &#0; &#x110000; a & b",
		);
	});
});
