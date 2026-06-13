# Problem 22 - Subtract 5 If the Ten's Digit Is Odd

## Problem Statement

Question : Get a number from user and subtract 5 from that number if the number's ten's position digit is odd, then print the result. Do not use "if".

Testcase : Input: 685 Output 685. Input: 89172 Output: 89167

---

### Example 1

**Input**

```text
685
```

**Output**

```text
685
```

### Example 2

**Input**

```text
89172
```

**Output**

```text
89167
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
685
```

**Execution**

```text
number = 685
remainder value is used to decide whether 5 is subtracted
result = 685
```

**Output**

```text
Result = 685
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
