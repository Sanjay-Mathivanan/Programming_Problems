# Problem 25 - Subtract 5 If the Ten's Digit and Hundreds Digit Are the Same

## Problem Statement

Question : Get a four-digit number from user and subtract 5 from that number if ten's digit position and 100's digit position is same, then print the result. Do not use ?if?.

Testcase : Input: 7595 Output 7595. Input: 3772 Output: 3767

---

## Examples

### Example 1

**Input**

```text
7595
```

**Output**

```text
7595
```

### Example 2

**Input**

```text
3772
```

**Output**

```text
3767
```

## Explanation

The program takes a four-digit number from the user. If the tens digit and the hundreds digit are the same, it subtracts 5 from the number.

## Algorithm

1. Read a four-digit number from the user.
2. Convert the input into an integer.
3. Find the hundreds digit.
4. Find the tens digit.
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
* `(number // 10) % 10` gets the tens digit.
* `(number // 100) % 10` gets the hundreds digit.
* `int(tens_digit == hundreds_digit)` converts the comparison result to 1 or 0.
* `result = number - int(...) * 5` subtracts 5 only when the digits match.
* `print()` displays the final answer.

## Dry Run

**Input**

```text
7595
```

**Execution**

```text
number = 7595
result = ...
result = 7595
```

**Output**

```text
Result = 7595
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
