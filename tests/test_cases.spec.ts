import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('https://www.pixelssuite.com/chat-translator');
});

const testCases = [
  // 1–10
  { id: 'Neg_0001', input: 'oyata kohomda', expected: 'ඔයාට කොහොමද' },
  { id: 'Neg_0002', input: 'mama yanw', expected: 'මම යනවා' },
  { id: 'Neg_0003', input: 'api enm', expected: 'අපි එනවා' },
  { id: 'Neg_0004', input: 'kohmd oy', expected: 'කොහොමද ඔය' },
  { id: 'Neg_0005', input: 'hari bn', expected: 'හරි බං' },
  { id: 'Neg_0006', input: 'mata onee', expected: 'මට ඕනේ' },
  { id: 'Neg_0007', input: 'oyta kiyannm', expected: 'ඔයාට කියන්නම්' },
  { id: 'Neg_0008', input: 'mn awa', expected: 'මං ආවා' },
  { id: 'Neg_0009', input: 'enna plz', expected: 'එන්න' },
  { id: 'Neg_0010', input: 'gihin enm', expected: 'ගිහින් එනවා' },
  { id: 'Neg_0011', input: 'uba kohmda bn', expected: 'උඹ කොහොමද බං' },
  { id: 'Neg_0012', input: 'machan awd', expected: 'මචං ආවද' },
  { id: 'Neg_0013', input: 'ane manda bn', expected: 'අනේ මන්දා බං' },
  { id: 'Neg_0014', input: 'ela kiri', expected: 'එළකිරි' },
  { id: 'Neg_0015', input: 'supiri wadk', expected: 'සුපිරි වැඩක්' },
  { id: 'Neg_0016', input: 'pattama bn', expected: 'පට්ටම බං' },
  { id: 'Neg_0017', input: 'awlk ne', expected: 'අවුලක් නෑ' },
  { id: 'Neg_0018', input: 'hari hari bn', expected: 'හරි හරි බං' },
  { id: 'Neg_0019', input: 'oyge wadk hodai', expected: 'ඔයාගේ වැඩක් හොදයි' },
  { id: 'Neg_0020', input: 'mama set wenm', expected: 'මම සෙට් වෙනවා' },
  { id: 'Neg_0021', input: 'mama office ekata yanwa today', expected: 'මම office එකට යනවා today' },
  { id: 'Neg_0022', input: 'api meeting ekak set karamu', expected: 'අපි meeting එකක් set කරමු' },
  { id: 'Neg_0023', input: 'oyata call ekak denna', expected: 'ඔයාට call එකක් දෙන්න' },
  { id: 'Neg_0024', input: 'mama bus eken office yanne', expected: 'මම bus එකෙන් office යන්නේ' },
  { id: 'Neg_0025', input: 'api lunch ekata yamu', expected: 'අපි lunch එකට යමු' },
  { id: 'Neg_0026', input: 'email ekak ewanna plz', expected: 'email එකක් එවන්න' },
  { id: 'Neg_0027', input: 'mama report eka submit kala', expected: 'මම report එක submit කළා' },
  { id: 'Neg_0028', input: 'oyata message ekak dama', expected: 'ඔයාට message එකක් දැම්මා' },
  { id: 'Neg_0029', input: 'mama zoom eken join wenm', expected: 'මම zoom එකෙන් join වෙනවා' },
  { id: 'Neg_0030', input: 'meeting eka cancel una', expected: 'meeting එක cancel වුණා' },
  { id: 'Neg_0031', input: 'mama 2k awa', expected: 'මම දෙකක් ආවා' },
  { id: 'Neg_0032', input: 'api 3k yamu', expected: 'අපි තුනක් යමු' },
  { id: 'Neg_0033', input: 'meeting eka 7pm', expected: 'meeting එක 7pm' },
  { id: 'Neg_0034', input: 'mama 100k gatta', expected: 'මම 100ක් ගත්තා' },
  { id: 'Neg_0035', input: 'api 1st dawas yamu', expected: 'අපි පළවෙනි දවස යමු' },
  { id: 'Neg_0036', input: 'exam eka 2025-05-10', expected: 'exam එක 2025-05-10' },
  { id: 'Neg_0037', input: 'mama 5km giya', expected: 'මම 5km ගියා' },
  { id: 'Neg_0038', input: 'bus eka 12pm', expected: 'bus එක 12pm' },
  { id: 'Neg_0039', input: 'Rs 500 denna', expected: 'රුපියල් 500 දෙන්න' },
  { id: 'Neg_0040', input: 'USD 10k thiyenwa', expected: 'USD 10ක් තියෙනවා' },
  { id: 'Neg_0041', input: 'mama sathutui 😅', expected: 'මම සතුටුයි 😅' },
  { id: 'Neg_0042', input: 'mata duka 😢', expected: 'මට දුකයි 😢' },
  { id: 'Neg_0043', input: 'uba pissu 😡', expected: 'උඹ පිස්සු 😡' },
  { id: 'Neg_0044', input: 'mama enawa... oyath enawda', expected: 'මම එනවා... ඔයත් එනවද' },
  { id: 'Neg_0045', input: 'ane! mata help ekak denna', expected: 'අනේ! මට help එකක් දෙන්න' },
  { id: 'Neg_0046', input: 'link eka balanna https://test.com', expected: 'link එක බලන්න https://test.com' },
  { id: 'Neg_0047', input: '@kasun oyata kiyanna', expected: '@kasun ඔයාට කියන්න' },
  { id: 'Neg_0048', input: 'mama email eka ewanna one', expected: 'මම email එක එවන්න ඕනේ' },
  { id: 'Neg_0049', input: 'mama ada gedara yanne nathnam heta yanne kiyala hithanne', expected: 'මම අද ගෙදර යන්නේ නැත්නම් හෙට යන්නේ කියලා හිතන්නේ' },
  { id: 'Neg_0050', input: 'api okkoma set wela trip ekak yamu kiyala plan karamu', expected: 'අපි ඔක්කොම සෙට් වෙලා trip එකක් යමු කියලා plan කරමු' },
];

testCases.forEach((testCase) => {
  test(`${testCase.id} – Translation test`, async ({ page }) => {
    const input = page.locator('textarea').first();
    const output = page.locator('div.whitespace-pre-wrap').first();

    await input.fill(testCase.input);
    await page.waitForTimeout(1000); // Wait for translation

    await expect(output).toContainText(testCase.expected);
  });
});
