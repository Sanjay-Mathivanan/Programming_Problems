def main():
    number = int(input("Enter Number: "))

    digit_sum = (number // 10) + (number % 10)
    result = number - (digit_sum % 2) * 5

    print(f"Result = {result}")


if __name__ == "__main__":
    main()
