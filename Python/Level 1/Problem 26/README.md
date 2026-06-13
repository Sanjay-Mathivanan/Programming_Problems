# Problem 26 - Print Success When the Sum of Digits Is 10

## Problem Statement

Question : Get a two-digit number from user. If the sum of the digits is 10 then print ?Success?, otherwise print ?Failure?.

Testcase : Input: 56 - Output Failure. Input: 37 - Output: Success.

---

## Examples

### Example 1

**Input**

```text
56
```

**Output**

```text
Failure
```

### Example 2

**Input**

```text
37
```

**Output**

```text
Success
```

## Explanation

The program takes a two-digit number from the user. If the sum of the digits is 10, it prints Success. Otherwise, it prints Failure.

## Algorithm

1. Read a two-digit number from the user.
2. Convert the input into an integer.
3. Find the sum of the digits.
4. Check whether the sum is 10.
5. Store Success or Failure in a variable.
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
* `if digit_sum == 10` checks whether the sum is 10.
* `result = "Success"` is used when the condition is true.
* `result = "Failure"` is used when the condition is false.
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
result = Failure
```

**Output**

```text
Result = Failure
```

## Concepts Used

* Variables
* input()
* int()
* print()
* Conditional Statements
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
