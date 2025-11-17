import { formatCurrency } from "../../scripts/utils/money.js";

describe("test suite: formatCurrency", () => {
	it("converts cents into dollars", () => {
		expect(formatCurrency(2095)).toBe("20.95");
		expect(formatCurrency(2200.5)).toEqual("22.01");
	});
	it("works with 0", () => {
		expect(formatCurrency(0)).toEqual("0.00");
	});

	it("round up to the nearest cent", () => {
		expect(formatCurrency(2000.5)).toBe("20.01");
	});
});
