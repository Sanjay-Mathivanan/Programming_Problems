def main():
    number = int(input("Enter Number: "))

    hundreds_digit = (number // 100) % 10
    tens_digit = (number // 10) % 10
    digit_sum = hundreds_digit + tens_digit

    if digit_sum == 10 and (hundreds_digit > 7 or tens_digit > 7):
        result = "Success"
    else:
        result = "Failure"

    print(f"Result = {result}")


if __name__ == "__main__":
    main()
