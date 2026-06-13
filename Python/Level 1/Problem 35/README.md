# Problem 35 - Print the Sum of Digits of the Number with the Bigger Ones-and-Hundreds Sum

## Problem Statement

Question : Get two 3-digit numbers from user. Add the one's and hundred's digits of both the numbers. Print the sum of all the digits of the number whose sum of one's and hundred's digits is bigger.

Testcase :
Input: 856 978 ? Output: 24
Input: 128 365 - Output: 11

---

## Examples

### Example 1

**Input**

```text
856 978
```

**Output**

```text
24
```

### Example 2

**Input**

```text
128 365
```

**Output**

```text
11
```

## Explanation

The program takes two three-digit numbers from the user. It compares the sum of the hundreds digit and ones digit of each number. Then it prints the sum of all the digits of the number with the bigger value.

## Algorithm

1. Read two three-digit numbers from the user.
2. Convert both inputs into integers.
3. Find the hundreds digit and ones digit of each number.
4. Add the hundreds digit and ones digit for both numbers.
5. Choose the number with the bigger sum.
6. Add all the digits of that number and print the result.

## Python Code

```text
See main.py
```

## Code Explanation

* `input()` reads the numbers from the user.
* `int()` converts the input text into integers.
* `first_number` and `second_number` store the entered values.
* `(number // 100) % 10` gets the hundreds digit.
* `number % 10` gets the ones digit.
* `first_edge_sum` and `second_edge_sum` store the sums of the hundreds and ones digits.
* `if first_edge_sum >= second_edge_sum` checks which number should be used.
* `selected_number // 100`, `(selected_number // 10) % 10`, and `selected_number % 10` get all three digits.
* `result = ...` adds all digits of the selected number.
* `print()` displays the final answer.

## Dry Run

**Input**

```text
856 978
```

**Execution**

```text
number = 856
result = ...
result = 24
```

**Output**

```text
Result = 24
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
