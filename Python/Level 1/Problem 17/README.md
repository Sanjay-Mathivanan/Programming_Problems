# Problem 17 - Make the One's Digit 0

## Problem Statement

Question : Get a two-digit number from user and make the one's digit as 0, then print it.

Testcase : Input: 95 Output 90. Input: 18 Output: 10

---

## Examples

### Example 1

**Input**

```text
95
```

**Output**

```text
90
```

### Example 2

**Input**

```text
18
```

**Output**

```text
10
```

## Explanation

The program takes a two-digit number from the user. Then it changes the ones digit to 0.

## Algorithm

1. Read a two-digit number from the user.
2. Convert the input into an integer.
3. Remove the ones digit.
4. Add 0 at the end.
5. Print the final number.

## Python Code

```text
See main.py
```

## Code Explanation

* `input()` reads the number from the user.
* `int()` converts the input text into an integer.
* `number` stores the value entered by the user.
* `number // 10` removes the ones digit.
* `result = (number // 10) * 10` makes the ones digit 0.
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
result = 90
```

**Output**

```text
Result = 90
```

## Concepts Used

* Variables
* input()
* int()
* print()
* Arithmetic Operators
* Floor Division

## Time Complexity

```text
O(1)
```

## Space Complexity

```text
O(1)
```
