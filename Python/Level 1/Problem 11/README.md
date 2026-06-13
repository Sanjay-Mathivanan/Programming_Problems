# Problem 11 - Sum the Digits of a Two-Digit Number

## Problem Statement

Question : Get a two-digit number from user and print sum the digits.

Testcase : Input: 56 Output 11. Input: 69 Output: 15

---

## Examples

### Example 1

**Input**

```text
56
```

**Output**

```text
11
```

### Example 2

**Input**

```text
69
```

**Output**

```text
15
```

## Explanation

The program takes a two-digit number from the user. Then it adds the tens digit and the ones digit.

## Algorithm

1. Read a two-digit number from the user.
2. Convert the input into an integer.
3. Find the tens digit.
4. Find the ones digit.
5. Add both digits and print the result.

## Python Code

```text
See main.py
```

## Code Explanation

* `input()` reads the number from the user.
* `int()` converts the input text into an integer.
* `number` stores the value entered by the user.
* `number // 10` gets the tens digit.
* `number % 10` gets the ones digit.
* `result = (number // 10) + (number % 10)` adds both digits.
* `print()` displays the final answer.

## Dry Run

**Input**

```text
56
```

**Execution**

```text
number = 56
result = ...
result = 11
```

**Output**

```text
Result = 11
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
