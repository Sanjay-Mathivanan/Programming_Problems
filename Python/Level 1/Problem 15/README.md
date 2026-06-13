# Problem 15 - Reverse the Last Two Digits of a Four-Digit Number

## Problem Statement

Question : Get a four-digit number from user and only reverse the first two digits of the number, then print the number.

Testcase : Input: 9561 Output 9516. Input: 3859 Output: 3895

---

## Examples

### Example 1

**Input**

```text
9561
```

**Output**

```text
9516
```

### Example 2

**Input**

```text
3859
```

**Output**

```text
3895
```

## Explanation

The program takes a four-digit number from the user. Then it keeps the first two digits the same and swaps the last two digits.

## Algorithm

1. Read a four-digit number from the user.
2. Convert the input into an integer.
3. Keep the first two digits in place.
4. Swap the last two digits.
5. Print the final number.

## Python Code

```text
See main.py
```

## Code Explanation

* `input()` reads the number from the user.
* `int()` converts the input text into an integer.
* `number` stores the value entered by the user.
* `number // 100` gets the first two digits.
* `number % 10` gets the last digit.
* `(number // 10) % 10` gets the third digit.
* `result = ...` rebuilds the number with the last two digits reversed.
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
result = 9516
```

**Output**

```text
Result = 9516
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
