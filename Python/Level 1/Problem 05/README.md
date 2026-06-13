# Problem 05 - Find the Remainder after Dividing by 8

## Problem Statement

Question : Get a number from user and divide by the number by 8 and print the remainder.

Testcase : Input: 45 Output 5. Input: 143 Output: 7

---

## Examples

### Example 1

**Input**

```text
45
```

**Output**

```text
5
```

### Example 2

**Input**

```text
143
```

**Output**

```text
7
```

## Explanation

The program takes one number from the user. Then it finds the remainder when the number is divided by 8.

## Algorithm

1. Read a number from the user.
2. Convert the input into an integer.
3. Find the remainder after dividing by 8.
4. Store the answer in a variable.
5. Print the result.

## Python Code

```text
See main.py
```

## Code Explanation

* `input()` reads the number from the user.
* `int()` converts the input text into an integer.
* `number` stores the value entered by the user.
* `result = number % 8` finds the remainder after dividing by 8.
* `print()` displays the final answer.
* `print(f"Result = {result}")` prints the output in the required format.

## Dry Run

**Input**

```text
45
```

**Execution**

```text
number = 45
result = ...
result = 5
```

**Output**

```text
Result = 5
```

## Concepts Used

* Variables
* input()
* int()
* print()
* Modulus Operator

## Time Complexity

```text
O(1)
```

## Space Complexity

```text
O(1)
```
