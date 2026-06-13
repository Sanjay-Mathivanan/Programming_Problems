# Problem 35 - Print the Sum of Digits of the Number with the Bigger Ones-and-Hundreds Sum

## Problem Statement

Question : Get two 3-digit numbers from user. Add the one's and hundred's digits of both the numbers. Print the sum of all the digits of the number whose sum of one's and hundred's digits is bigger.

Testcase :
Input: 856 978 " Output: 24
Input: 128 365 - Output: 11

---

### Example 1

**Input**

```text
856 978
```

**Output**

```text
24
```

### Example 2

**Input**

```text
128 365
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
856 978
```

**Execution**

```text
firstNumber = 856
secondNumber = 978
the correct number is selected
result = 24
```

**Output**

```text
Result = 24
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
