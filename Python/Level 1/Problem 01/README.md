# Problem 01 - Add 2 to a Number

## Problem Statement

Question : Get a number from user and add 2 to that number and print the result.

Testcase : Input :45 Output 47.

Input:56789 Output:56791

---

## Examples

### Example 1

**Input**

```text
45
```

**Output**

```text
47
```

### Example 2

**Input**

```text
56789
```

**Output**

```text
56791
```

## Explanation

The program takes one number from the user. Then it adds 2 to that number and prints the final result.

## Algorithm

1. Read a number from the user.
2. Convert the input into an integer.
3. Add 2 to the number.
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
* `result = number + 2` adds 2 to the number.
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
result = number + 2
result = 47
```

**Output**

```text
Result = 47
```

## Concepts Used

* Variables
* input()
* int()
* print()
* Arithmetic Operators

## Time Complexity

```text
O(1)
```

## Space Complexity

```text
O(1)
```