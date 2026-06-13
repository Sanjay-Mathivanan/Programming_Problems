# Problem 31 - Print the Single-Digit Sum of a Three-Digit Number

## Problem Statement

Question : Get a three-digit number from user. If the sum of the digits is less than 10, then print the sum, otherwise add the digits of the sum. If the sum of the digits is less than 10, then print the sum, otherwise add the digits of the sum, and print the sum.
Note: The result should be always single digit only.

Testcase :
Input: 123 " Output: 6
Input: 149 - Output: 5 (149:1+4+9 = 14: 1+4 = 5)
Input: 991 - Output: 1 (991: 9+9+1 = 19: 1+9 = 10: 1+0 = 1)

---

### Example 1

**Input**

```text
123
```

**Output**

```text
6
```

### Example 2

**Input**

```text
149
```

**Output**

```text
5
```

---

## Explanation

The program keeps adding digits until only one digit remains, then prints the final single-digit result.

## Algorithm

1. Read a number from the user.
2. Convert the input into an integer.
3. Add the digits.
4. Repeat the digit-summing step until one digit remains.
5. Print the result.

## Java Code

```text
See Main.java
```

## Code Explanation

* Scanner reads the number from the user.
* number stores the input value.
* Division and remainder add the digits.
* while repeats the digit-summing step until one digit remains.
* System.out.println() prints the final result.

## Dry Run

**Input**

```text
123
```

**Execution**

```text
number = 123
digits are added repeatedly
result = 6
```

**Output**

```text
Result = 6
```

## Concepts Used

* Variables
* Scanner
* Arithmetic Operators
* Division
* Modulus Operator
* while Loop
* System.out.println

## Time Complexity

```text
O(1)
```

## Space Complexity

```text
O(1)
```
