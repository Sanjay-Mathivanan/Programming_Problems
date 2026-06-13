# Problem 30 - Print Success When the Sum of the Tens and Hundreds Digits Is 10 and One Digit Is Greater Than 7

## Problem Statement

Question : Get a four-digit number from user. If the sum of the ten's digit and hundred's digit is equal to 10, and one of the digits is more than 7 then print ?Success?, otherwise print ?Failure?.

Testcase : Input: 4649 ? Output: Failure. Input: 9286 - Output: Success.

---

## Examples

### Example 1

**Input**

```text
4649
```

**Output**

```text
Failure
```

### Example 2

**Input**

```text
9286
```

**Output**

```text
Success
```

## Explanation

The program takes a four-digit number from the user. If the sum of the tens digit and the hundreds digit is 10, and one of those digits is greater than 7, it prints Success. Otherwise, it prints Failure.

## Algorithm

1. Read a four-digit number from the user.
2. Convert the input into an integer.
3. Find the hundreds digit.
4. Find the tens digit.
5. Add the two digits.
6. Check whether the sum is 10 and one digit is greater than 7.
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
* `if digit_sum == 10 and (tens_digit > 7 or hundreds_digit > 7)` checks both conditions.
* `print()` displays the final answer.

## Dry Run

**Input**

```text
4649
```

**Execution**

```text
number = 4649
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
