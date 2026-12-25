const assert = require("node:assert/strict");
const fs = require("node:fs");
const test = require("node:test");
const vm = require("node:vm");

function page() {
    const elements = {};
    const alerts = [];
    function element() {
        return {
            children: [], classList: { add() {} }, reset() {}, scrollIntoView() {},
            addEventListener(event, handler) { this[event] = handler; },
            replaceChildren() { this.children = []; },
            appendChild(child) { this.children.push(child); },
        };
    }
    const document = {
        querySelector: key => elements[key] ??= element(),
        querySelectorAll: () => [],
        createElement: element,
    };
    const context = vm.createContext({document, alert: message => alerts.push(message)});
    vm.runInContext(fs.readFileSync("js/script.js", "utf8"), context);
    return {elements, alerts, select: values => vm.runInContext(
        `[selectedTime, selectedEnergy, selectedCategory] = ${JSON.stringify(values)}`, context
    )};
}

test("missing choices and empty results give distinct feedback", () => {
    const {elements, alerts, select} = page();
    elements["#find-button"].click();
    select(["5 min", "high", "move"]);
    elements["#find-button"].click();
    assert.match(alerts[0], /Please choose/);
    assert.match(alerts[1], /No activity/);
});

test("single result survives retry", () => {
    const {elements, select} = page();
    select(["5 min", "low", "move"]);
    elements["#find-button"].click();
    elements["#try-again-button"].click();
    assert.equal(elements["#result-title"].textContent, "Try this: Stretch for a Few Minutes");
});

test("retry chooses another matching activity when possible", () => {
    const {elements, select} = page();
    select(["10 min", "normal", "learn"]);
    elements["#find-button"].click();
    const title = elements["#result-title"].textContent;
    elements["#try-again-button"].click();
    assert.notEqual(elements["#result-title"].textContent, title);
    assert.equal(elements["#result-category"].textContent, "Goal: learn");
});

test("a custom moment replaces the empty message", () => {
    const {elements} = page();
    const list = elements["#moments-list"];
    assert.equal(list.children.length, 1);
    assert.equal(list.children[0].id, "empty-moments");
    elements["#activity-name"].value = "  Read  ";
    elements["#activity-time"].value = "5 min";
    elements["#activity-energy"].value = "low";
    elements["#activity-category"].value = "learn";
    elements["#moment-form"].submit({preventDefault() {}});
    assert.equal(list.children.length, 1);
    assert.equal(list.children[0].children[0].textContent, "Read");
});
