# Problem 23 - Subtract 5 If the Sum of Digits Is Odd

## Problem Statement

Question : Get a two digit number from user and subtract 5 from that number if the sum of the digits of the number is odd, then print the result. Do not use ?if?.

Testcase : Input: 95 Output 95. Input: 72 Output: 67

---

## Examples

### Example 1

**Input**

```text
95
```

**Output**

```text
95
```

### Example 2

**Input**

```text
72
```

**Output**

```text
67
```

## Explanation

The program takes a two-digit number from the user. If the sum of the digits is odd, it subtracts 5 from the number.

## Algorithm

1. Read a two-digit number from the user.
2. Convert the input into an integer.
3. Add the digits of the number.
4. Check whether the sum is odd.
5. Subtract 5 only when the sum is odd.
6. Print the result.

## Python Code

```text
See main.py
```

## Code Explanation

* `input()` reads the number from the user.
* `int()` converts the input text into an integer.
* `number` stores the value entered by the user.
* `digit_sum = (number // 10) + (number % 10)` finds the sum of the digits.
* `digit_sum % 2` becomes 1 when the sum is odd.
* `result = number - (digit_sum % 2) * 5` subtracts 5 only when the sum is odd.
* `print()` displays the final answer.

## Dry Run

**Input**

```text
95
```

**Execution**

```text
number = 95
result = ...
result = 95
```

**Output**

```text
Result = 95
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
