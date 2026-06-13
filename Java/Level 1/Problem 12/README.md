# Problem 12 - Sum the Digits of a Three-Digit Number

## Problem Statement

Question : Get a three-digit number from user and print sum the digits.

Testcase : Input: 562 Output 13. Input: 469 Output: 19

---

### Example 1

**Input**

```text
562
```

**Output**

```text
13
```

### Example 2

**Input**

```text
469
```

**Output**

```text
19
```

---

## Explanation

The program reads a number, extracts its digits, adds them, and prints the sum.

## Algorithm

1. Read a number from the user.
2. Convert the input into an integer.
3. Extract the digits.
4. Add the digits.
5. Print the result.

## Java Code

```text
See Main.java
```

## Code Explanation

* Scanner reads the number from the user.
* number stores the input value.
* Division and remainder extract each digit.
* Arithmetic operators add the digits together.
* System.out.println() prints the result.

## Dry Run

**Input**

```text
562
```

**Execution**

```text
number = 562
digits are extracted
result = 13
```

**Output**

```text
Result = 13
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
