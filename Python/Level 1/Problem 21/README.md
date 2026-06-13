# Problem 21 - Subtract 5 If the Number Is Odd

## Problem Statement

Question : Get a number from user and subtract 5 from that number if the number is odd, then print the result. Do not use ?if?.

Testcase : Input: 695 Output 690. Input: 182 Output: 182

---

## Examples

### Example 1

**Input**

```text
695
```

**Output**

```text
690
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

The program takes a number from the user. If the number is odd, it subtracts 5. If the number is even, it keeps the same number.

## Algorithm

1. Read a number from the user.
2. Convert the input into an integer.
3. Check whether the number is odd by using the remainder after dividing by 2.
4. Subtract 5 only when the number is odd.
5. Print the result.

## Python Code

```text
See main.py
```

## Code Explanation

* `input()` reads the number from the user.
* `int()` converts the input text into an integer.
* `number` stores the value entered by the user.
* `number % 2` gives 1 for odd numbers and 0 for even numbers.
* `result = number - (number % 2) * 5` subtracts 5 only for odd numbers.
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
result = 690
```

**Output**

```text
Result = 690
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
