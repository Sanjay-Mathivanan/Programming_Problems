# Problem 13 - Reverse a Two-Digit Number

## Problem Statement

Question : Get a two-digit number from user and print the reverse of the number.

Testcase : Input: 56 Output 65. Input: 59 Output: 95

---

## Examples

### Example 1

**Input**

```text
56
```

**Output**

```text
65
```

### Example 2

**Input**

```text
59
```

**Output**

```text
95
```

## Explanation

The program takes a two-digit number from the user. Then it swaps the tens digit and the ones digit.

## Algorithm

1. Read a two-digit number from the user.
2. Convert the input into an integer.
3. Extract the tens digit.
4. Extract the ones digit.
5. Swap the digits and print the result.

## Python Code

```text
See main.py
```

## Code Explanation

* `input()` reads the number from the user.
* `int()` converts the input text into an integer.
* `number` stores the value entered by the user.
* `number % 10` gets the ones digit.
* `number // 10` gets the tens digit.
* `result = (number % 10) * 10 + (number // 10)` builds the reversed number.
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
result = 65
```

**Output**

```text
Result = 65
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
