# Problem 20 - Make the Ten's Digit 0

## Problem Statement

Question : Get a three-digit number from user and make the ten's digit as 0, then print it.

Testcase : Input: 695 Output 605. Input: 182 Output: 102

---

## Examples

### Example 1

**Input**

```text
695
```

**Output**

```text
605
```

### Example 2

**Input**

```text
182
```

**Output**

```text
102
```

## Explanation

The program takes a three-digit number from the user. Then it changes the tens digit to 0 and keeps the other digits the same.

## Algorithm

1. Read a three-digit number from the user.
2. Convert the input into an integer.
3. Keep the hundreds digit.
4. Make the tens digit 0.
5. Keep the ones digit.
6. Print the final number.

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
* `result = (number // 100) * 100 + (number % 10)` makes the tens digit 0.
* `print()` displays the final answer.

## Dry Run

**Input**

```text
695
```

**Execution**

```text
number = 695
result = ...
result = 605
```

**Output**

```text
Result = 605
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
