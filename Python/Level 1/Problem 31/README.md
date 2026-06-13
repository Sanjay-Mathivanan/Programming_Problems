# Problem 31 - Print the Single-Digit Sum of a Three-Digit Number

## Problem Statement

Question : Get a three-digit number from user. If the sum of the digits is less than 10, then print the sum, otherwise add the digits of the sum. If the sum of the digits is less than 10, then print the sum, otherwise add the digits of the sum, and print the sum.
Note: The result should be always single digit only.

Testcase :
Input: 123 ? Output: 6
Input: 149 - Output: 5 (149:1+4+9 = 14: 1+4 = 5)
Input: 991 - Output: 1 (991: 9+9+1 = 19: 1+9 = 10: 1+0 = 1)

---

## Examples

### Example 1

**Input**

```text
123
```

**Output**

```text
6
```

### Example 2

**Input**

```text
149
```

**Output**

```text
5
```

## Explanation

The program takes a three-digit number from the user. It adds the digits. If the result still has two digits, it adds those digits again. This continues until only one digit remains.

## Algorithm

1. Read a three-digit number from the user.
2. Convert the input into an integer.
3. Add the three digits.
4. Repeat the digit-summing step while the result has more than one digit.
5. Print the final single-digit result.

## Python Code

```text
See main.py
```

## Code Explanation

* `input()` reads the number from the user.
* `int()` converts the input text into an integer.
* `number` stores the value entered by the user.
* `result = ...` finds the sum of the three digits.
* `while result >= 10` repeats the process when the number still has two digits.
* `result = (result // 10) + (result % 10)` adds the digits of the intermediate result.
* `print()` displays the final answer.

## Dry Run

**Input**

```text
123
```

**Execution**

```text
number = 123
result = ...
result = 6
```

**Output**

```text
Result = 6
```

## Concepts Used

* Variables
* input()
* int()
* print()
* Conditional Statements
* while Loop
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
