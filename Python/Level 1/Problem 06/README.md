# Problem 06 - Get the One's Digit of a Two-Digit Number

## Problem Statement

Question : Get a two-digit number from user and print the one's digit.

Testcase : Input: 45 Output 5. Input: 56 Output: 6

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
56
```

**Output**

```text
6
```

## Explanation

The program takes a two-digit number from the user. Then it prints the digit in the ones place.

## Algorithm

1. Read a two-digit number from the user.
2. Convert the input into an integer.
3. Extract the ones digit using the modulus operator.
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
* `result = number % 10` gets the ones digit.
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
