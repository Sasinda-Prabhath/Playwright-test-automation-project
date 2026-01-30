# Test Execution Report

## Test Summary
This document records the execution results of all automated test cases according to Appendix 2 standards.

## Standard Execution Steps (Appendix 2)
1. Enter the Singlish text in the "Singlish" input field
2. Observe that the Sinhala output is generated automatically in real-time without pressing a convert button
3. Record the generated Sinhala output as the Actual Output

## Test Execution Results

### Positive Functional Tests

| Test Case ID | Description | Input (Singlish) | Expected Output (Sinhala) | Actual Output | Status |
|---|---|---|---|---|---|
| Pos_Fun_0001 | Convert simple daily action sentence | mama raeeta vaeda karanavaa. | මම රෑට වැඩ කරනවා. | [Auto-filled during execution] | [PASS/FAIL] |
| Pos_Fun_0002 | Convert compound activity sentence | api gedhara giyaa saha raeeta kanna bath hadhanavaa. | අපි ගෙදර ගියා සහ රෑට කන්න බත් හදනවා. | [Auto-filled during execution] | [PASS/FAIL] |
| Pos_Fun_0003 | Convert conditional complex sentence | oya velaava thiyenavaanam api hamu vemu. | ඔය වෙලාව තියෙනවානම් අපි හමු වෙමු. | [Auto-filled during execution] | [PASS/FAIL] |
| Pos_Fun_0004 | Convert interrogative greeting | oyaa hari da? | ඔයා හරිද? | [Auto-filled during execution] | [PASS/FAIL] |
| Pos_Fun_0005 | Convert direct command | issarahata yanna. | ඉස්සරහට යන්න. | [Auto-filled during execution] | [PASS/FAIL] |

### Negative Functional Tests

| Test Case ID | Description | Input (Singlish) | Expected Output (Sinhala) | Actual Output | Status |
|---|---|---|---|---|---|
| Neg_Fun_0001 | Convert without spaces | mamagamanaavaa | මම ගමන ආවා | [Auto-filled during execution] | [PASS/FAIL] |
| Neg_Fun_0003 | Handle extra letters | elaaaa vaedeee | එල වැඩෙ | [Auto-filled during execution] | [PASS/FAIL] |
| Neg_Fun_0004 | Handle excessive punctuation | adha vaessadha??? | අද වැස්සද? | [Auto-filled during execution] | [PASS/FAIL] |

---

**Note**: This report template follows the test case execution standards outlined in Appendix 2.
Actual output values and status are automatically populated during test execution.
