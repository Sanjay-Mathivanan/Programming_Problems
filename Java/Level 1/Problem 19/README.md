# Problem 19 - Make the One's Digit 2

## Problem Statement

Question : Get a three-digit number from user and make the one's digit as 2, then print it.

Testcase : Input: 695 Output 692. Input: 182 Output: 182

---

### Example 1

**Input**

```text
695
```

**Output**

```text
692
```

### Example 2

**Input**

```text
182
```

**Output**

```text
182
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
695
```

**Execution**

```text
number = 695
unchanged digits are kept in place
result = 692
```

**Output**

```text
Result = 692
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
