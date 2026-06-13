# Problem 14 - Reverse a Three-Digit Number

## Problem Statement

Question : Get a three-digit number from user and print the reverse of the number.

Testcase : Input: 561 Output 165. Input: 859 Output: 958

---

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

---

## Explanation

The program reads a number, separates its digits, rebuilds them in reverse order, and prints the result.

## Algorithm

1. Read a number from the user.
2. Convert the input into an integer.
3. Separate the digits.
4. Rebuild the number in reverse order.
5. Print the result.

## Java Code

```text
See Main.java
```

## Code Explanation

* Scanner reads the number from the user.
* number stores the input value.
* Division and remainder separate the digits.
* Arithmetic operators rebuild the number in reverse order.
* System.out.println() prints the result.

## Dry Run

**Input**

```text
561
```

**Execution**

```text
number = 561
digits are separated
result = 165
```

**Output**

```text
Result = 165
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
