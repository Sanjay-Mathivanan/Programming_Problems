# Problem 33 - Print the Sum of Digits of the Bigger Two-Digit Number

## Problem Statement

Question : Get two 2-digit numbers from user. Print the sum of digits of the biggest number.

Testcase :
Input: 56 78 ? Output: 15
Input: 14 65 - Output: 11

---

## Examples

### Example 1

**Input**

```text
56 78
```

**Output**

```text
15
```

### Example 2

**Input**

```text
14 65
```

**Output**

```text
11
```

## Explanation

The program takes two two-digit numbers from the user. It selects the bigger number and then adds its tens digit and ones digit.

## Algorithm

1. Read two two-digit numbers from the user.
2. Convert both inputs into integers.
3. Find the bigger number.
4. Add the digits of the bigger number.
5. Print the result.

## Python Code

```text
See main.py
```

## Code Explanation

* `input()` reads the numbers from the user.
* `int()` converts the input text into integers.
* `first_number` and `second_number` store the entered values.
* `if first_number >= second_number` checks which number is bigger.
* `bigger_number` stores the larger value.
* `bigger_number // 10` gets the tens digit.
* `bigger_number % 10` gets the ones digit.
* `result = ...` adds both digits.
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
* Conditional Statements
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
