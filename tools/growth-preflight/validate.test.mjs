import test from "node:test";
import assert from "node:assert/strict";
import {validateGrowthBrief} from "./validate.mjs";
const fixture={
  "schema_version": "3.0",
  "brand": "Does It Automate?",
  "locale": "en",
  "format": "SHORT",
  "content_id": "FIXTURE-NOT-A-VIDEO",
  "audience_problem": "Synthetic example",
  "pillar": "EXPERIMENT_STRESS",
  "viewer_job": "Understand",
  "demand_status": "UNKNOWN",
  "demand_refs": [],
  "novelty_review_ref": "fixture-only",
  "novelty_status": "REVIEWED_DISTINCT",
  "novelty_dimensions": {
    "topic": "t",
    "angle": "a",
    "hook": "h",
    "lesson": "l",
    "problem": "p",
    "structure": "s",
    "visual": "v",
    "cta": "c"
  },
  "titles": [
    "Fixture A",
    "Fixture B",
    "Fixture C"
  ],
  "hooks": [
    {
      "text": "Hook A",
      "mechanism": "question"
    },
    {
      "text": "Hook B",
      "mechanism": "contrast"
    },
    {
      "text": "Hook C",
      "mechanism": "payoff"
    }
  ],
  "pairs": [
    {
      "title": "Fixture A",
      "visual": "A visual",
      "mechanism": "question",
      "score": 9
    },
    {
      "title": "Fixture B",
      "visual": "B visual",
      "mechanism": "contrast",
      "score": 9
    },
    {
      "title": "Fixture C",
      "visual": "C visual",
      "mechanism": "payoff",
      "score": 9
    }
  ],
  "selected_pair": 0,
  "selected_hook": "Hook A",
  "claims": [
    {
      "id": "C1",
      "wording": "Synthetic assertion",
      "evidence_class": "ILLUSTRATIVE",
      "source_ref": "fixture-only",
      "scope": "Synthetic test, no real claim",
      "reviewed": true
    }
  ],
  "promise": "Synthetic promise",
  "payoff": "Synthetic payoff",
  "script_ref": "fixture",
  "storyboard_ref": "fixture",
  "duration_rationale": "fixture",
  "primary_metric": "stayed_to_watch",
  "hypothesis": "fixture",
  "rights_review_ref": "fixture",
  "editorial_review_ref": "fixture",
  "promise_review": "PASS",
  "rights_status": "PASS",
  "editorial_status": "PASS",
  "publish_authority": "NONE"
};
fixture.knowledge_review={status:"REVIEWED_RELEVANT",summary:"Synthetic fixture, no private source content.",disclosure_status:"PASS"};
test("valid fixture",()=>{const b=JSON.parse(JSON.stringify(fixture));(b=>{})(b);assert.equal(validateGrowthBrief(b).ok,true);});
test("wrong brand",()=>{const b=JSON.parse(JSON.stringify(fixture));(b=>b.brand="Other")(b);assert.equal(validateGrowthBrief(b).ok,false);});
test("duplicate title",()=>{const b=JSON.parse(JSON.stringify(fixture));(b=>b.titles[2]=b.titles[1])(b);assert.equal(validateGrowthBrief(b).ok,false);});
test("novelty pending",()=>{const b=JSON.parse(JSON.stringify(fixture));(b=>b.novelty_status="PENDING")(b);assert.equal(validateGrowthBrief(b).ok,false);});
test("unreviewed claim",()=>{const b=JSON.parse(JSON.stringify(fixture));(b=>b.claims[0].reviewed=false)(b);assert.equal(validateGrowthBrief(b).ok,false);});
test("missing hook",()=>{const b=JSON.parse(JSON.stringify(fixture));(b=>b.hooks.pop())(b);assert.equal(validateGrowthBrief(b).ok,false);});
test("no publisher authority",()=>{const b=JSON.parse(JSON.stringify(fixture));(b=>b.publish_authority="PUBLISH")(b);assert.equal(validateGrowthBrief(b).ok,false);});
test("long form needs ten titles",()=>{const b=JSON.parse(JSON.stringify(fixture));(b=>b.format="LONG_FORM")(b);assert.equal(validateGrowthBrief(b).ok,false);});
test("missing rights",()=>{const b=JSON.parse(JSON.stringify(fixture));(b=>b.rights_status="PENDING")(b);assert.equal(validateGrowthBrief(b).ok,false);});
test("missing proof reference",()=>{const b=JSON.parse(JSON.stringify(fixture));(b=>b.claims[0].source_ref="")(b);assert.equal(validateGrowthBrief(b).ok,false);});
test("missing script",()=>{const b=JSON.parse(JSON.stringify(fixture));(b=>b.script_ref="")(b);assert.equal(validateGrowthBrief(b).ok,false);});
test("duplicate mechanism",()=>{const b=JSON.parse(JSON.stringify(fixture));(b=>b.pairs[1].mechanism=b.pairs[0].mechanism)(b);assert.equal(validateGrowthBrief(b).ok,false);});
test("invalid chosen pair",()=>{const b=JSON.parse(JSON.stringify(fixture));(b=>b.selected_pair=8)(b);assert.equal(validateGrowthBrief(b).ok,false);});
test("unknown evidence",()=>{const b=JSON.parse(JSON.stringify(fixture));(b=>b.claims[0].evidence_class="UNKNOWN")(b);assert.equal(validateGrowthBrief(b).ok,false);});

test("missing knowledge review blocks",()=>{const b=JSON.parse(JSON.stringify(fixture));delete b.knowledge_review;assert.equal(validateGrowthBrief(b).ok,false);});
test("unavailable knowledge blocks",()=>{const b=JSON.parse(JSON.stringify(fixture));b.knowledge_review.status="BLOCKED";assert.equal(validateGrowthBrief(b).ok,false);});
test("reviewed no match permitted",()=>{const b=JSON.parse(JSON.stringify(fixture));b.knowledge_review.status="REVIEWED_NO_MATCH";assert.equal(validateGrowthBrief(b).ok,true);});
test("disclosure pending blocks",()=>{const b=JSON.parse(JSON.stringify(fixture));b.knowledge_review.disclosure_status="PENDING";assert.equal(validateGrowthBrief(b).ok,false);});
test("empty summary blocks",()=>{const b=JSON.parse(JSON.stringify(fixture));b.knowledge_review.summary="";assert.equal(validateGrowthBrief(b).ok,false);});
test("private metadata field rejected",()=>{const b=JSON.parse(JSON.stringify(fixture));b.knowledge_review.private_refs=["fixture"];assert.equal(validateGrowthBrief(b).ok,false);});
