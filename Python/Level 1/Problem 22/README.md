# Problem 22 - Subtract 5 If the Ten's Digit Is Odd

## Problem Statement

Question : Get a number from user and subtract 5 from that number if the number's ten's position digit is odd, then print the result. Do not use ?if?.

Testcase : Input: 685 Output 685. Input: 89172 Output: 89167

---

## Examples

### Example 1

**Input**

```text
685
```

**Output**

```text
685
```

### Example 2

**Input**

```text
89172
```

**Output**

```text
89167
```

## Explanation

The program takes a number from the user. If the digit in the tens place is odd, it subtracts 5 from the number.

## Algorithm

1. Read a number from the user.
2. Convert the input into an integer.
3. Find the tens digit.
4. Check whether the tens digit is odd.
5. Subtract 5 only when the tens digit is odd.
6. Print the result.

## Python Code

```text
See main.py
```

## Code Explanation

* `input()` reads the number from the user.
* `int()` converts the input text into an integer.
* `number` stores the value entered by the user.
* `(number // 10) % 10` gets the tens digit.
* `((number // 10) % 10) % 2` becomes 1 when the tens digit is odd.
* `result = number - (((number // 10) % 10) % 2) * 5` subtracts 5 only when the tens digit is odd.
* `print()` displays the final answer.

## Dry Run

**Input**

```text
685
```

**Execution**

```text
number = 685
result = ...
result = 685
```

**Output**

```text
Result = 685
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
