# Problem 17 - Make the One's Digit 0

## Problem Statement

Question : Get a two-digit number from user and make the one's digit as 0, then print it.

Testcase : Input: 95 Output 90. Input: 18 Output: 10

---

### Example 1

**Input**

```text
95
```

**Output**

```text
90
```

### Example 2

**Input**

```text
18
```

**Output**

```text
10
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
95
```

**Execution**

```text
number = 95
unchanged digits are kept in place
result = 90
```

**Output**

```text
Result = 90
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
