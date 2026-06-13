# Problem 23 - Subtract 5 If the Sum of Digits Is Odd

## Problem Statement

Question : Get a two digit number from user and subtract 5 from that number if the sum of the digits of the number is odd, then print the result. Do not use "if".

Testcase : Input: 95 Output 95. Input: 72 Output: 67

---

### Example 1

**Input**

```text
95
```

**Output**

```text
95
```

### Example 2

**Input**

```text
72
```

**Output**

```text
67
```

---

## Explanation

The program uses remainder-based arithmetic to decide whether 5 should be subtracted, then prints the result.

## Algorithm

1. Read a number from the user.
2. Convert the input into an integer.
3. Use remainder-based arithmetic to decide whether 5 should be subtracted.
4. Compute the final value.
5. Print the result.

## Java Code

```text
See Main.java
```

## Code Explanation

* Scanner reads the number from the user.
* number stores the input value.
* Remainder finds whether the chosen digit is odd.
* Arithmetic uses that 0 or 1 value to subtract 5 when needed.
* System.out.println() prints the result.

## Dry Run

**Input**

```text
95
```

**Execution**

```text
number = 95
remainder value is used to decide whether 5 is subtracted
result = 95
```

**Output**

```text
Result = 95
```

## Concepts Used

* Variables
* Scanner
* Arithmetic Operators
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
