# Problem 10 - Get the Ten's Digit of a Three-Digit Number

## Problem Statement

Question : Get a three-digit number from user and print the ten's digit.

Testcase : Input: 456 Output 5. Input: 569 Output: 6

---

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

---

## Explanation

The program reads a number, extracts the requested digit using division or remainder, and prints it.

## Algorithm

1. Read a number from the user.
2. Convert the input into an integer.
3. Extract the required digit.
4. Store the answer in a variable.
5. Print the result.

## Java Code

```text
See Main.java
```

## Code Explanation

* Scanner reads the number from the user.
* number stores the input value.
* Division and remainder isolate the required digit.
* result stores the digit that was extracted.
* System.out.println() prints the result.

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
* Scanner
* Arithmetic Operators
* Division
* Modulus Operator
* System.out.println

## Time Complexity

```text
O(1)
```

## Space Complexity

```text
O(1)
```
