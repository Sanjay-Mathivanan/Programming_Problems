def main():
    first_number = int(input("Enter Number: "))
    second_number = int(input("Enter Number: "))

    if first_number >= second_number:
        bigger_number = first_number
    else:
        bigger_number = second_number

    result = (bigger_number // 10) + (bigger_number % 10)

    print(f"Result = {result}")


if __name__ == "__main__":
    main()
