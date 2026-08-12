import { test, expect } from '@playwright/test';

test('test case1', async ({ page }) => {

    await page.goto("https://www.google.com");
    await page.waitForTimeout(5000);
    await page.getByRole('combobox').fill('Playwright');

});

test("working withClick, Double Click, Hover, Tooltip, Static Dropdown", async ({ page }) => {
    await page.goto("https://playwright-mastery-academy-app.vercel.app/practice/sandbox-basic");

    await page.waitForTimeout(2000);
    await page.getByTestId("single-click-btn").click();
    await page.getByText("Single click completed").isVisible();

    await page.waitForTimeout(2000);
    await page.getByTestId("double-click-btn").dblclick();
    await page.getByText("Double click completed").isVisible();

    await page.waitForTimeout(2000);
    await page.getByTestId("hover-btn").hover();
    await page.getByText("Hover completed").isVisible();

    await page.waitForTimeout(2000);
    await page.getByTestId("tooltip-trigger-btn").hover();
    await page.getByText("Tooltip verified", { exact: true }).isVisible();
    await page.getByText("Tooltip verified successfully.").isVisible();

    await page.waitForTimeout(2000);
    await page.getByTestId("static-practice-select").selectOption("Easy - Basic locator targeting");
    await page.getByText("Static dropdown selected: Easy.").isVisible();
});

test("working with Inputs, Checkbox, Radio, Dropdown", async ({ page }) => {
    await page.goto("https://playwright-mastery-academy-app.vercel.app/practice/sandbox-basic");

    const name = "Ezhil";
    const email = "ezhil@gmail.co";
    const dropdownVal = "API + UI";

    await page.waitForTimeout(2000);
    await page.getByTestId("name-input").fill(name);
    await page.getByTestId("email-input").fill(email);
    await page.getByTestId("track-select").selectOption(dropdownVal);
    await page.getByTestId("remember-checkbox").check();

    await page.getByTestId("mode-ui-radio").check();
    await page.getByTestId("submit-form-btn").click();
    await page.getByText(`${name} submitted (${email}) for (${dropdownVal}).`).isVisible();
});

test("Handling Static Waits, Keyboard", async ({ page }) => {
    await page.goto("https://playwright-mastery-academy-app.vercel.app/practice/sandbox-basic");

    //        await page.getByTestId("async-status").click();
    //        await page.waitForTimeout(15000);
    //       await expect(page.getByText("Async result loaded successfully.")).toBeVisible();

    await page.getByTestId("keyboard-input").fill("Hello mastery academy");
    await page.getByTestId("keyboard-input").press("Enter");

    await expect(page.getByText("Command submitted: Hello mastery academy")).toBeVisible();
});

test("working with Text and Attribute Extraction", async ({ page }) => {

    await page.goto("https://playwright-mastery-academy-app.vercel.app/practice/sandbox-basic");

    const InnerTxtValue = await page.getByTestId("extract-textcontent-target").innerText();

    console.log("Inner Text Value : " + InnerTxtValue);

    const InputVal = await page.getByTestId("extract-inputvalue-target").inputValue();
    console.log("Input Value : " + InputVal);

    const attrValue = await page.getByTestId("extract-attribute-target").getAttribute("title");

    console.log("Attribute Value : " + attrValue);

    const allInnerTextsValue = await page.getByTestId("extract-list-item").allInnerTexts();
    console.log("All Inner Texts Value : " + allInnerTextsValue);

    const allTextContens = await page.getByTestId("extract-list-item").allTextContents();
    console.log("All  Texts content  Value : " + allTextContens);

});

test("Working with isEditable,isChecked", async ({ page }) => {

    await page.goto("https://playwright-mastery-academy-app.vercel.app/practice/sandbox-basic");

    await page.getByTestId("remember-checkbox").check();
    const CheckedorNot = await page.getByTestId("remember-checkbox").isChecked();
    console.log("Given check box is selected or not:" + CheckedorNot);

    const Editable = await page.getByTestId("name-input").isEditable();
    console.log("Given Textbox is editable or not:" + Editable);

});

test("Working with isHidden,isDisabled,isVisible", async ({ page }) => {

    await page.goto("https://playwright-mastery-academy-app.vercel.app/practice/sandbox-advanced")

    const Disabled = await page.getByTestId("dynamic-option-select").isDisabled();
    console.log("Disabled box:" + Disabled);

    const HiddenBox = await page.getByTestId("hidden-dropdown-select").isHidden();
    console.log("Hidden box:" + HiddenBox);

    const VisibleBox = await page.getByTestId("hidden-dropdown-select").isVisible();
    console.log("Visible boxOrNot:" + VisibleBox);

});