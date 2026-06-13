def main():
    number = int(input("Enter Number: "))

    tens_digit = (number // 10) % 10
    hundreds_digit = (number // 100) % 10
    result = number - int(tens_digit == hundreds_digit) * 5

    print(f"Result = {result}")


if __name__ == "__main__":
    main()
