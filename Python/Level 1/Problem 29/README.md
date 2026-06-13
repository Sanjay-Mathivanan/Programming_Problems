# Problem 29 - Print Success When the Sum of the Tens and Hundreds Digits Is Greater Than 10

## Problem Statement

Question : Get a four-digit number from user. If the sum of the ten's digit and hundred's digit is greater than 10, then print ?Success?, otherwise print ?Failure?.

Testcase :
Input: 7529 ? Output: Failure. Input: 9386 - Output: Success.

---

## Examples

### Example 1

**Input**

```text
7529
```

**Output**

```text
Failure
```

### Example 2

**Input**

```text
9386
```

**Output**

```text
Success
```

## Explanation

The program takes a four-digit number from the user. If the sum of the hundreds digit and the tens digit is greater than 10, it prints Success. Otherwise, it prints Failure.

## Algorithm

1. Read a four-digit number from the user.
2. Convert the input into an integer.
3. Find the hundreds digit.
4. Find the tens digit.
5. Add the two digits.
6. Check whether the sum is greater than 10.
7. Print the result.

## Python Code

```text
See main.py
```

## Code Explanation

* `input()` reads the number from the user.
* `int()` converts the input text into an integer.
* `number` stores the value entered by the user.
* `(number // 100) % 10` gets the hundreds digit.
* `(number // 10) % 10` gets the tens digit.
* `digit_sum = ...` adds those digits.
* `if digit_sum > 10` checks whether the sum is greater than 10.
* `print()` displays the final answer.

## Dry Run

**Input**

```text
7529
```

**Execution**

```text
number = 7529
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
