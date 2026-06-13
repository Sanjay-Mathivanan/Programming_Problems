# Problem 08 - Get the One's Digit of a Three-Digit Number

## Problem Statement

Question : Get a three-digit number from user and print the one's digit.

Testcase : Input: 456 Output 6. Input: 569 Output: 9

---

## Examples

### Example 1

**Input**

```text
456
```

**Output**

```text
6
```

### Example 2

**Input**

```text
569
```

**Output**

```text
9
```

## Explanation

The program takes a three-digit number from the user. Then it prints the digit in the ones place.

## Algorithm

1. Read a three-digit number from the user.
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
456
```

**Execution**

```text
number = 456
result = ...
result = 6
```

**Output**

```text
Result = 6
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
