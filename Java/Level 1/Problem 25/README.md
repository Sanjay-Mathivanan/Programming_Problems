# Problem 25 - Subtract 5 If the Ten's Digit and Hundreds Digit Are the Same

## Problem Statement

Question : Get a four-digit number from user and subtract 5 from that number if ten's digit position and 100's digit position is same, then print the result. Do not use "if".

Testcase : Input: 7595 Output 7595. Input: 3772 Output: 3767

---

### Example 1

**Input**

```text
7595
```

**Output**

```text
7595
```

### Example 2

**Input**

```text
3772
```

**Output**

```text
3767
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
7595
```

**Execution**

```text
number = 7595
remainder value is used to decide whether 5 is subtracted
result = 7595
```

**Output**

```text
Result = 7595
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
