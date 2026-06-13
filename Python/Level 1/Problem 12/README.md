# Problem 12 - Sum the Digits of a Three-Digit Number

## Problem Statement

Question : Get a three-digit number from user and print sum the digits.

Testcase : Input: 562 Output 13. Input: 469 Output: 19

---

## Examples

### Example 1

**Input**

```text
562
```

**Output**

```text
13
```

### Example 2

**Input**

```text
469
```

**Output**

```text
19
```

## Explanation

The program takes a three-digit number from the user. Then it adds the hundreds digit, tens digit, and ones digit.

## Algorithm

1. Read a three-digit number from the user.
2. Convert the input into an integer.
3. Find the hundreds digit.
4. Find the tens digit.
5. Find the ones digit.
6. Add all three digits and print the result.

## Python Code

```text
See main.py
```

## Code Explanation

* `input()` reads the number from the user.
* `int()` converts the input text into an integer.
* `number` stores the value entered by the user.
* `number // 100` gets the hundreds digit.
* `(number // 10) % 10` gets the tens digit.
* `number % 10` gets the ones digit.
* `result = ...` adds all three digits.
* `print()` displays the final answer.

## Dry Run

**Input**

```text
562
```

**Execution**

```text
number = 562
result = ...
result = 13
```

**Output**

```text
Result = 13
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
