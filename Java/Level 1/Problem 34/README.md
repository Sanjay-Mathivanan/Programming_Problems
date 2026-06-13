# Problem 34 - Print the Difference Between the Ones and Hundreds Digits

## Problem Statement

Question : Get two 3-digit numbers from user. Print the difference between the one's digit and hundred's digit of the number whose ten's digit is bigger than the other number's ten's digit

Testcase :
Input: 856 978 " Output: 1
Input: 128 365 - Output: 2

---

### Example 1

**Input**

```text
856 978
```

**Output**

```text
1
```

### Example 2

**Input**

```text
128 365
```

**Output**

```text
2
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
result = 1
```

**Output**

```text
Result = 1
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
