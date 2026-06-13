# Problem 24 - Subtract 5 If the Ones Digit and Hundreds Digit Are the Same

## Problem Statement

Question : Get a three-digit number from user and subtract 5 from that number if one's digit number and 100's digit number are same, then print the result. Do not use ?if?.

Testcase : Input: 595 Output 590. Input: 372 Output: 372

---

## Examples

### Example 1

**Input**

```text
595
```

**Output**

```text
590
```

### Example 2

**Input**

```text
372
```

**Output**

```text
372
```

## Explanation

The program takes a three-digit number from the user. If the ones digit and the hundreds digit are the same, it subtracts 5 from the number.

## Algorithm

1. Read a three-digit number from the user.
2. Convert the input into an integer.
3. Find the hundreds digit.
4. Find the ones digit.
5. Compare both digits.
6. Subtract 5 only when both digits are the same.
7. Print the result.

## Python Code

```text
See main.py
```

## Code Explanation

* `input()` reads the number from the user.
* `int()` converts the input text into an integer.
* `number` stores the value entered by the user.
* `number // 100` gets the hundreds digit.
* `number % 10` gets the ones digit.
* `number % 10 == number // 100` becomes True when both digits are the same.
* `int(...)` converts True to 1 and False to 0.
* `result = number - int(...) * 5` subtracts 5 only when the digits match.
* `print()` displays the final answer.

## Dry Run

**Input**

```text
595
```

**Execution**

```text
number = 595
result = ...
result = 590
```

**Output**

```text
Result = 590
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
