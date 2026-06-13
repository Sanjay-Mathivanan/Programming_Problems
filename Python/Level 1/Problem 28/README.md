# Problem 28 - Print Success When the Sum of the Ones and Hundreds Digits Is Less Than 10

## Problem Statement

Question : Get a three-digit number from user. If the sum of the one's digit and hundred's digit is less than 10, then print ?Success?, otherwise print ?Failure?.

Testcase : Input: 569 - Output Failure. Input: 316 - Output: Success.

---

## Examples

### Example 1

**Input**

```text
569
```

**Output**

```text
Failure
```

### Example 2

**Input**

```text
316
```

**Output**

```text
Success
```

## Explanation

The program takes a three-digit number from the user. If the sum of the ones digit and the hundreds digit is less than 10, it prints Success. Otherwise, it prints Failure.

## Algorithm

1. Read a three-digit number from the user.
2. Convert the input into an integer.
3. Find the hundreds digit.
4. Find the ones digit.
5. Add the two digits.
6. Check whether the sum is less than 10.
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
* `digit_sum = (number // 100) + (number % 10)` adds those digits.
* `if digit_sum < 10` checks whether the sum is less than 10.
* `print()` displays the final answer.

## Dry Run

**Input**

```text
569
```

**Execution**

```text
number = 569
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
