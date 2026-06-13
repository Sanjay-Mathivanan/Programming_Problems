# Problem 30 - Print Success When the Sum of the Tens and Hundreds Digits Is 10 and One Digit Is Greater Than 7

## Problem Statement

Question : Get a four-digit number from user. If the sum of the ten's digit and hundred's digit is equal to 10, and one of the digits is more than 7 then print "Success", otherwise print "Failure".

Testcase : Input: 4649 " Output: Failure. Input: 9286 - Output: Success.

---

### Example 1

**Input**

```text
4649
```

**Output**

```text
Failure
```

### Example 2

**Input**

```text
9286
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
4649
```

**Execution**

```text
number = 4649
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
