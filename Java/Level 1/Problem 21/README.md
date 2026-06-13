# Problem 21 - Subtract 5 If the Number Is Odd

## Problem Statement

Question : Get a number from user and subtract 5 from that number if the number is odd, then print the result. Do not use "if".

Testcase : Input: 695 Output 690. Input: 182 Output: 182

---

### Example 1

**Input**

```text
695
```

**Output**

```text
690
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
695
```

**Execution**

```text
number = 695
remainder value is used to decide whether 5 is subtracted
result = 690
```

**Output**

```text
Result = 690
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
