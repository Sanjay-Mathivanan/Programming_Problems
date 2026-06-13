def main():
    first_number = int(input("Enter Number: "))
    second_number = int(input("Enter Number: "))

    sum_numbers = first_number + second_number

    if sum_numbers < 100:
        result = sum_numbers
    else:
        result = abs(first_number - second_number)

    print(f"Result = {result}")


if __name__ == "__main__":
    main()
