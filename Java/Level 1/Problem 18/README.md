# Problem 18 - Make the Ten's Digit 1

## Problem Statement

Question : Get a two-digit number from user and make the ten's digit 1, then print it.

Testcase : Input: 95 Output 15. Input: 82 Output: 12

---

### Example 1

**Input**

```text
95
```

**Output**

```text
15
```

### Example 2

**Input**

```text
82
```

**Output**

```text
12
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
result = 15
```

**Output**

```text
Result = 15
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
