# Problem 33 - Print the Sum of Digits of the Bigger Two-Digit Number

## Problem Statement

Question : Get two 2-digit numbers from user. Print the sum of digits of the biggest number.

Testcase :
Input: 56 78 " Output: 15
Input: 14 65 - Output: 11

---

### Example 1

**Input**

```text
56 78
```

**Output**

```text
15
```

### Example 2

**Input**

```text
14 65
```

**Output**

```text
11
```

---

## Explanation

The program compares selected digits from the two numbers, chooses one number, and prints the final value.

## Algorithm

1. Read two numbers from the user.
2. Convert both inputs into integers.
3. Compare the required digits or digit sums.
4. Choose the correct number.
5. Print the result.

## Java Code

```text
See Main.java
```

## Code Explanation

* Scanner reads two numbers from the user.
* firstNumber and secondNumber store the inputs.
* Division and remainder extract the needed digits or digit sums.
* if and else choose the correct number.
* Math.abs() or arithmetic computes the final value.
* System.out.println() prints the result.

## Dry Run

**Input**

```text
56 78
```

**Execution**

```text
firstNumber = 56
secondNumber = 78
the correct number is selected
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
* Conditional Statements
* Math.abs()
* System.out.println

## Time Complexity

```text
O(1)
```

## Space Complexity

```text
O(1)
```
