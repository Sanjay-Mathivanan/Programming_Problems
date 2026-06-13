# Problem 07 - Get the Ten's Digit of a Two-Digit Number

## Problem Statement

Question : Get a two-digit number from user and print the ten's digit.

Testcase : Input: 45 Output 4. Input: 56 Output: 5

---

### Example 1

**Input**

```text
45
```

**Output**

```text
4
```

### Example 2

**Input**

```text
56
```

**Output**

```text
5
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
45
```

**Execution**

```text
number = 45
result = ...
result = 4
```

**Output**

```text
Result = 4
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
