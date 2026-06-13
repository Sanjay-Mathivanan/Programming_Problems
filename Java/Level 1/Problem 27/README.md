# Problem 27 - Print Success When the Sum of Digits Is 10 for a Three-Digit Number

## Problem Statement

Question : Get a three-digit number from user. If the sum of the digits is 10 then print "Success", otherwise print "Failure".

Testcase :
Input: 956 - Output: Failure.  Input: 127 - Output: Success.

---

### Example 1

**Input**

```text
956
```

**Output**

```text
Failure
```

### Example 2

**Input**

```text
127
```

**Output**

```text
Success
```

---

## Explanation

The program reads the number, checks the required condition, and prints Success or Failure based on that check.

## Algorithm

1. Read the number from the user.
2. Convert the input into an integer.
3. Check the required condition.
4. Store Success or Failure in a variable.
5. Print the result.

## Java Code

```text
See Main.java
```

## Code Explanation

* Scanner reads the number from the user.
* number stores the input value.
* Division and remainder extract the digits needed for the check.
* if and else decide whether the condition is satisfied.
* System.out.println() prints Success or Failure.

## Dry Run

**Input**

```text
956
```

**Execution**

```text
number = 956
condition is checked
result = Failure
```

**Output**

```text
Result = Failure
```

## Concepts Used

* Variables
* Scanner
* Arithmetic Operators
* Division
* Modulus Operator
* Conditional Statements
* System.out.println

## Time Complexity

```text
O(1)
```

## Space Complexity

```text
O(1)
```
