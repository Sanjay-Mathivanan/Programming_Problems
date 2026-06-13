# Problem 27 - Print Success When the Sum of Digits Is 10 for a Three-Digit Number

## Problem Statement

Question : Get a three-digit number from user. If the sum of the digits is 10 then print ?Success?, otherwise print ?Failure?.

Testcase :
Input: 956 - Output: Failure.  Input: 127 - Output: Success.

---

## Examples

### Example 1

**Input**

```text
956
```

**Output**

```text
Failure
```

### Example 2

**Input**

```text
127
```

**Output**

```text
Success
```

## Explanation

The program takes a three-digit number from the user. If the sum of all three digits is 10, it prints Success. Otherwise, it prints Failure.

## Algorithm

1. Read a three-digit number from the user.
2. Convert the input into an integer.
3. Find the sum of all three digits.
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
* `number // 100` gets the hundreds digit.
* `(number // 10) % 10` gets the tens digit.
* `number % 10` gets the ones digit.
* `digit_sum = ...` adds all three digits.
* `if digit_sum == 10` checks whether the sum is 10.
* `print()` displays the final answer.

## Dry Run

**Input**

```text
956
```

**Execution**

```text
number = 956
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
