# Problem 04 - Divide by 6 and Print the Quotient

## Problem Statement

Question : Get a number from user and divide by the number by 6 and print the quotient.

Testcase : Input: 45 Output 7. Input: 143 Output: 23

---

## Examples

### Example 1

**Input**

```text
45
```

**Output**

```text
7
```

### Example 2

**Input**

```text
143
```

**Output**

```text
23
```

## Explanation

The program takes one number from the user. Then it divides the number by 6 and prints the quotient.

## Algorithm

1. Read a number from the user.
2. Convert the input into an integer.
3. Divide the number by 6 using floor division.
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
* `result = number // 6` divides the number by 6 and keeps the whole quotient.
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
result = 7
```

**Output**

```text
Result = 7
```

## Concepts Used

* Variables
* input()
* int()
* print()
* Floor Division

## Time Complexity

```text
O(1)
```

## Space Complexity

```text
O(1)
```
