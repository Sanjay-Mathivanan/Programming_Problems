# Problem 15 - Reverse the Last Two Digits of a Four-Digit Number

## Problem Statement

Question : Get a four-digit number from user and only reverse the first two digits of the number, then print the number.

Testcase : Input: 9561 Output 9516. Input: 3859 Output: 3895

---

### Example 1

**Input**

```text
9561
```

**Output**

```text
9516
```

### Example 2

**Input**

```text
3859
```

**Output**

```text
3895
```

---

## Explanation

The program reads a number, keeps the unchanged digits in place, changes the requested digit, and prints the new number.

## Algorithm

1. Read a number from the user.
2. Convert the input into an integer.
3. Keep the required digits unchanged.
4. Change the requested digit.
5. Print the result.

## Java Code

```text
See Main.java
```

## Code Explanation

* Scanner reads the number from the user.
* number stores the input value.
* Division and remainder isolate the digits.
* Arithmetic operators rebuild the number with the changed digit.
* System.out.println() prints the result.

## Dry Run

**Input**

```text
9561
```

**Execution**

```text
number = 9561
unchanged digits are kept in place
result = 9516
```

**Output**

```text
Result = 9516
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
