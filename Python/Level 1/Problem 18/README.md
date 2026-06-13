# Problem 18 - Make the Ten's Digit 1

## Problem Statement

Question : Get a two-digit number from user and make the ten's digit 1, then print it.

Testcase : Input: 95 Output 15. Input: 82 Output: 12

---

## Examples

### Example 1

**Input**

```text
95
```

**Output**

```text
15
```

### Example 2

**Input**

```text
82
```

**Output**

```text
12
```

## Explanation

The program takes a two-digit number from the user. Then it changes the tens digit to 1 and keeps the ones digit the same.

## Algorithm

1. Read a two-digit number from the user.
2. Convert the input into an integer.
3. Find the ones digit.
4. Place 1 in the tens position.
5. Print the final number.

## Python Code

```text
See main.py
```

## Code Explanation

* `input()` reads the number from the user.
* `int()` converts the input text into an integer.
* `number` stores the value entered by the user.
* `number % 10` gets the ones digit.
* `result = 10 + (number % 10)` makes the tens digit 1.
* `print()` displays the final answer.

## Dry Run

**Input**

```text
95
```

**Execution**

```text
number = 95
result = ...
result = 15
```

**Output**

```text
Result = 15
```

## Concepts Used

* Variables
* input()
* int()
* print()
* Arithmetic Operators
* Modulus Operator

## Time Complexity

```text
O(1)
```

## Space Complexity

```text
O(1)
```
