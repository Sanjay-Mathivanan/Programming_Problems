# Problem 19 - Make the One's Digit 2

## Problem Statement

Question : Get a three-digit number from user and make the one's digit as 2, then print it.

Testcase : Input: 695 Output 692. Input: 182 Output: 182

---

## Examples

### Example 1

**Input**

```text
695
```

**Output**

```text
692
```

### Example 2

**Input**

```text
182
```

**Output**

```text
182
```

## Explanation

The program takes a three-digit number from the user. Then it changes the ones digit to 2.

## Algorithm

1. Read a three-digit number from the user.
2. Convert the input into an integer.
3. Remove the ones digit.
4. Add 2 at the end.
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
* `result = (number // 10) * 10 + 2` makes the ones digit 2.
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
result = 692
```

**Output**

```text
Result = 692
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
