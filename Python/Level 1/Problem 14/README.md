# Problem 14 - Reverse a Three-Digit Number

## Problem Statement

Question : Get a three-digit number from user and print the reverse of the number.

Testcase : Input: 561 Output 165. Input: 859 Output: 958

---

## Examples

### Example 1

**Input**

```text
561
```

**Output**

```text
165
```

### Example 2

**Input**

```text
859
```

**Output**

```text
958
```

## Explanation

The program takes a three-digit number from the user. Then it rearranges the digits in reverse order.

## Algorithm

1. Read a three-digit number from the user.
2. Convert the input into an integer.
3. Extract the hundreds digit.
4. Extract the tens digit.
5. Extract the ones digit.
6. Build the reversed number and print it.

## Python Code

```text
See main.py
```

## Code Explanation

* `input()` reads the number from the user.
* `int()` converts the input text into an integer.
* `number` stores the value entered by the user.
* `number % 10` gets the ones digit.
* `(number // 10) % 10` gets the tens digit.
* `number // 100` gets the hundreds digit.
* `result = ...` puts the digits in reverse order.
* `print()` displays the final answer.

## Dry Run

**Input**

```text
561
```

**Execution**

```text
number = 561
result = ...
result = 165
```

**Output**

```text
Result = 165
```

## Concepts Used

* Variables
* input()
* int()
* print()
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
