import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { showNobodyAnswersBox } from "./book-placement";

const lt = (...t: string[]) => t.map((title) => ({ title }));

describe("showNobodyAnswersBox", () => {
  test("the two source posts always show it", () => {
    assert.equal(showNobodyAnswersBox({ slug: { current: "70-dials-nobody-answers-email-decides-who-you-call" } }), true);
    assert.equal(showNobodyAnswersBox({ slug: { current: "aged-leads-customer-database-ai-assistant" }, leadTypes: lt("Solar Leads") }), true);
  });
  test("insurance lead types show it", () => {
    for (const t of ["Final Expense Leads", "Life Insurance Leads", "IUL Leads", "Medicare Leads", "Insurance Leads"]) {
      assert.equal(showNobodyAnswersBox({ leadTypes: lt(t) }), true, t);
    }
  });
  test("legal, solar and home improvement only posts do not", () => {
    for (const t of ["Legal Leads", "MVA Leads", "SSDI Leads", "Solar Leads", "Home Improvement Leads"]) {
      assert.equal(showNobodyAnswersBox({ leadTypes: lt(t), categories: lt("Strategies") }), false, t);
    }
  });
  test("a mixed post with an insurance type still shows it", () => {
    assert.equal(showNobodyAnswersBox({ leadTypes: lt("Solar Leads", "Life Insurance Leads") }), true);
  });
  test("general strategy and script posts show it; others do not", () => {
    assert.equal(showNobodyAnswersBox({ categories: lt("Strategies") }), true);
    assert.equal(showNobodyAnswersBox({ categories: lt("Scripts & Outreach") }), true);
    assert.equal(showNobodyAnswersBox({ categories: lt("ROI & Analytics"), leadTypes: lt("Mortgage Leads") }), false);
  });
});
