# Problem 32 - Print the Sum or Difference of Two Two-Digit Numbers

## Problem Statement

Question : Get two 2-digit numbers from user. If the sum of the numbers is less than 100, then print the sum, otherwise print the difference.

Testcase : Input: 56 78 ? Output: 22 Input: 14 65 - Output: 79

---

## Examples

### Example 1

**Input**

```text
56 78
```

**Output**

```text
22
```

### Example 2

**Input**

```text
14 65
```

**Output**

```text
79
```

## Explanation

The program takes two two-digit numbers from the user. If their sum is less than 100, it prints the sum. Otherwise, it prints the absolute difference between the two numbers.

## Algorithm

1. Read two two-digit numbers from the user.
2. Convert both inputs into integers.
3. Find the sum of the two numbers.
4. If the sum is less than 100, keep the sum.
5. Otherwise, find the difference between the numbers.
6. Print the result.

## Python Code

```text
See main.py
```

## Code Explanation

* `input()` reads the numbers from the user.
* `int()` converts the input text into integers.
* `first_number` and `second_number` store the entered values.
* `sum_numbers = first_number + second_number` finds the sum.
* `if sum_numbers < 100` checks whether the sum is less than 100.
* `if first_number > second_number` checks which number is bigger when the sum is 100 or more.
* `result = first_number - second_number` or `result = second_number - first_number` stores the difference when needed.
* `print()` displays the final answer.

## Dry Run

**Input**

```text
56 78
```

**Execution**

```text
number = 56
result = ...
result = 22
```

**Output**

```text
Result = 22
```

## Concepts Used

* Variables
* input()
* int()
* print()
* Conditional Statements
* Arithmetic Operators

## Time Complexity

```text
O(1)
```

## Space Complexity

```text
O(1)
```
