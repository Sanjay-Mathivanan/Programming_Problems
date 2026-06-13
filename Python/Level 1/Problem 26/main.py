def main():
    number = int(input("Enter Number: "))

    digit_sum = (number // 10) + (number % 10)

    if digit_sum == 10:
        result = "Success"
    else:
        result = "Failure"

    print(f"Result = {result}")


if __name__ == "__main__":
    main()
