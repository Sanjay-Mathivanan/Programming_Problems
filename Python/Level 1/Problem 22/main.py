def main():
    number = int(input("Enter Number: "))

    tens_digit = (number // 10) % 10
    result = number - (tens_digit % 2) * 5

    print(f"Result = {result}")


if __name__ == "__main__":
    main()
