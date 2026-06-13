# Problem 16 - Reverse the First Two Digits of a Four-Digit Number

## Problem Statement

Question : Get a four-digit number from user and only reverse the last two digits of the number, then print the number.

Testcase : Input: 9561 Output 5961. Input: 3859 Output: 8359

---

## Examples

### Example 1

**Input**

```text
9561
```

**Output**

```text
5961
```

### Example 2

**Input**

```text
3859
```

**Output**

```text
8359
```

## Explanation

The program takes a four-digit number from the user. Then it swaps the first two digits and keeps the last two digits the same.

## Algorithm

1. Read a four-digit number from the user.
2. Convert the input into an integer.
3. Swap the first two digits.
4. Keep the last two digits the same.
5. Print the final number.

## Python Code

```text
See main.py
```

## Code Explanation

* `input()` reads the number from the user.
* `int()` converts the input text into an integer.
* `number` stores the value entered by the user.
* `(number // 100) % 10` gets the hundreds digit.
* `number // 1000` gets the thousands digit.
* `number % 100` keeps the last two digits.
* `result = ...` rebuilds the number with the first two digits reversed.
* `print()` displays the final answer.

## Dry Run

**Input**

```text
9561
```

**Execution**

```text
number = 9561
result = ...
result = 5961
```

**Output**

```text
Result = 5961
```

## Concepts Used

* Variables
* input()
* int()
* print()
* Arithmetic Operators
* Modulus Operator
* Floor Division

## Time Complexity

```text
O(1)
```

## Space Complexity

```text
O(1)
```
