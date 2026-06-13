# Problem 10 - Get the Ten's Digit of a Three-Digit Number

## Problem Statement

Question : Get a three-digit number from user and print the ten's digit.

Testcase : Input: 456 Output 5. Input: 569 Output: 6

---

## Examples

### Example 1

**Input**

```text
456
```

**Output**

```text
5
```

### Example 2

**Input**

```text
569
```

**Output**

```text
6
```

## Explanation

The program takes a three-digit number from the user. Then it prints the digit in the tens place.

## Algorithm

1. Read a three-digit number from the user.
2. Convert the input into an integer.
3. Remove the ones digit and then get the tens digit.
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
* `result = (number // 10) % 10` gets the tens digit.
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
* Floor Division
* Modulus Operator

## Time Complexity

```text
O(1)
```

## Space Complexity

```text
O(1)
```
