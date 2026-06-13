# Problem 34 - Print the Difference Between the Ones and Hundreds Digits

## Problem Statement

Question : Get two 3-digit numbers from user. Print the difference between the one's digit and hundred's digit of the number whose ten's digit is bigger than the other number's ten's digit

Testcase :
Input: 856 978 ? Output: 1
Input: 128 365 - Output: 2

---

## Examples

### Example 1

**Input**

```text
856 978
```

**Output**

```text
1
```

### Example 2

**Input**

```text
128 365
```

**Output**

```text
2
```

## Explanation

The program takes two three-digit numbers from the user. It compares their tens digits. Then it chooses the number with the bigger tens digit and prints the difference between its ones digit and hundreds digit.

## Algorithm

1. Read two three-digit numbers from the user.
2. Convert both inputs into integers.
3. Find the tens digit of each number.
4. Choose the number with the bigger tens digit.
5. Find the hundreds digit and ones digit of the chosen number.
6. Print the absolute difference between those digits.

## Python Code

```text
See main.py
```

## Code Explanation

* `input()` reads the numbers from the user.
* `int()` converts the input text into integers.
* `first_number` and `second_number` store the entered values.
* `(number // 10) % 10` gets the tens digit.
* `if first_tens > second_tens` checks which number has the bigger tens digit.
* `(selected_number // 100) % 10` gets the hundreds digit.
* `selected_number % 10` gets the ones digit.
* `abs(...)` finds the difference between the two digits.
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
result = 1
```

**Output**

```text
Result = 1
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
* abs()

## Time Complexity

```text
O(1)
```

## Space Complexity

```text
O(1)
```
